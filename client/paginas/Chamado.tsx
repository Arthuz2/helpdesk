import { Button, Grid, Group, Paper, Skeleton, Stack, Text, Title } from '@mantine/core';
import { IconArrowLeft, IconLock, IconMapOff } from '@tabler/icons-react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { statusDoErro } from '../api/erros';
import { AcoesChamado } from '../componentes/chamados/AcoesChamado';
import { DetalhesDoChamado } from '../componentes/chamados/DetalhesDoChamado';
import { EtiquetaStatus } from '../componentes/chamados/EtiquetaStatus';
import { LinhaDoTempo } from '../componentes/chamados/LinhaDoTempo';
import { ListaVazia } from '../componentes/feedback/ListaVazia';
import { MensagemErro } from '../componentes/feedback/MensagemErro';
import { formatarNumeroChamado } from '../formatar';
import { useChamado } from '../hooks/useChamado';
import { paginaInicial } from '../nucleo/caminhos';
import { useSessao } from '../sessao/useSessao';

function BotaoVoltar() {
  const navigate = useNavigate();
  const { key } = useLocation();
  const { usuario } = useSessao();

  function voltar() {
    if (key === 'default' && usuario) {
      void navigate(paginaInicial(usuario.papel));
    } else {
      void navigate(-1);
    }
  }

  return (
    <Button
      variant="subtle"
      color="gray"
      size="compact-sm"
      leftSection={<IconArrowLeft size={16} aria-hidden />}
      onClick={voltar}
      w="fit-content"
    >
      Voltar
    </Button>
  );
}

function ChamadoIndisponivel({ semPermissao }: { semPermissao: boolean }) {
  const { usuario } = useSessao();

  return (
    <ListaVazia
      titulo={semPermissao ? 'Você não pode ver este chamado' : 'Chamado não encontrado'}
      descricao={
        semPermissao
          ? 'Só quem abriu o chamado, os técnicos e os administradores podem acompanhá-lo.'
          : 'Confira o número do chamado. Ele pode não existir.'
      }
      icone={semPermissao ? <IconLock size={26} /> : <IconMapOff size={26} />}
    >
      {usuario && (
        <Button component={Link} to={paginaInicial(usuario.papel)} variant="light" mt="sm">
          Voltar ao início
        </Button>
      )}
    </ListaVazia>
  );
}

function EsqueletoDoChamado() {
  return (
    <Stack component="output" gap="lg" aria-label="Carregando chamado">
      <Skeleton height={56} width="60%" />
      <Grid>
        <Grid.Col span={{ base: 12, md: 8 }}>
          <Skeleton height={320} radius="lg" />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 4 }}>
          <Skeleton height={420} radius="lg" />
        </Grid.Col>
      </Grid>
    </Stack>
  );
}

export function Chamado() {
  const id = Number(useParams().id);
  const { data, error, refetch, isPending } = useChamado(id);
  const status = statusDoErro(error);

  if (!Number.isInteger(id) || id <= 0 || status === 404) {
    return <ChamadoIndisponivel semPermissao={false} />;
  }
  if (status === 403) {
    return <ChamadoIndisponivel semPermissao />;
  }
  if (error) {
    return <MensagemErro erro={error} aoTentarDeNovo={() => void refetch()} />;
  }
  if (isPending) {
    return <EsqueletoDoChamado />;
  }

  const { chamado, historico } = data;

  return (
    <Stack gap="lg" maw={1200} mx="auto">
      <Stack gap="xs">
        <BotaoVoltar />
        <Group gap="sm">
          <Text c="dimmed" ff="monospace">
            {formatarNumeroChamado(chamado.id)}
          </Text>
          <EtiquetaStatus status={chamado.status} />
        </Group>
        <Group justify="space-between" align="flex-start" gap="md">
          <Title order={1}>{chamado.titulo}</Title>
          <AcoesChamado chamado={chamado} />
        </Group>
      </Stack>

      <Grid gap="lg">
        <Grid.Col span={{ base: 12, md: 8 }}>
          <Stack gap="lg">
            <Paper withBorder p="lg">
              <Title order={2} size="h4" mb="sm">
                Descrição
              </Title>
              <Text style={{ whiteSpace: 'pre-wrap' }}>{chamado.descricao}</Text>
            </Paper>
            <Paper withBorder p="lg">
              <Title order={2} size="h4" mb="lg">
                Linha do tempo
              </Title>
              <LinhaDoTempo historico={historico} />
            </Paper>
          </Stack>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 4 }}>
          <DetalhesDoChamado chamado={chamado} />
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
