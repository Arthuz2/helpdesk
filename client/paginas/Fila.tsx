import { Button, Group, Stack, Text } from '@mantine/core';
import { IconCoffee, IconInbox, IconUser } from '@tabler/icons-react';
import { avisarChamadoAssumido, avisarFalhaAoAssumir } from '../componentes/chamados/avisos';
import { CardChamado } from '../componentes/chamados/CardChamado';
import { SecaoDeChamados } from '../componentes/chamados/SecaoDeChamados';
import { CabecalhoPagina } from '../componentes/layout/CabecalhoPagina';
import type { ChamadoNaFila } from '../dominio/chamado';
import { useAssumirChamado } from '../hooks/useAcoesChamado';
import { useAtendendo, useFila } from '../hooks/useFilaDeChamados';
import { useSessao } from '../sessao/useSessao';

function Solicitante({ chamado }: { chamado: ChamadoNaFila }) {
  return (
    <Group gap={4} wrap="nowrap">
      <IconUser size={14} aria-hidden />
      <Text size="xs">{chamado.solicitante.nome}</Text>
    </Group>
  );
}

export function Fila() {
  const { usuario } = useSessao();
  const ehTecnico = usuario?.papel === 'TECNICO';
  const fila = useFila();
  const atendendo = useAtendendo(ehTecnico);
  const assumir = useAssumirChamado();

  function assumirChamado(chamado: ChamadoNaFila) {
    assumir.mutate(chamado.id, {
      onSuccess: () => avisarChamadoAssumido(chamado.id),
      onError: (erro) => avisarFalhaAoAssumir(chamado.id, erro),
    });
  }

  return (
    <Stack gap="xl" maw={960} mx="auto">
      <CabecalhoPagina
        titulo="Fila de chamados"
        descricao={
          ehTecnico
            ? 'Assuma os chamados abertos, começando pelos mais antigos.'
            : 'Chamados abertos esperando um técnico, dos mais antigos para os mais novos.'
        }
      />

      <SecaoDeChamados
        titulo="Aguardando atendimento"
        total={fila.data?.length}
        carregando={fila.isPending}
        erro={fila.error}
        aoTentarDeNovo={() => void fila.refetch()}
        vazia={{
          titulo: 'Fila vazia',
          descricao: 'Nenhum chamado esperando atendimento agora.',
          icone: <IconCoffee size={26} />,
        }}
      >
        {fila.data?.map((chamado) => (
          <CardChamado
            key={chamado.id}
            chamado={chamado}
            detalhe={<Solicitante chamado={chamado} />}
          >
            {ehTecnico && (
              <Button
                size="xs"
                loading={assumir.isPending && assumir.variables === chamado.id}
                disabled={assumir.isPending && assumir.variables !== chamado.id}
                onClick={() => assumirChamado(chamado)}
              >
                Assumir
              </Button>
            )}
          </CardChamado>
        ))}
      </SecaoDeChamados>

      {ehTecnico && (
        <SecaoDeChamados
          titulo="Estou atendendo"
          total={atendendo.data?.length}
          carregando={atendendo.isPending}
          erro={atendendo.error}
          aoTentarDeNovo={() => void atendendo.refetch()}
          vazia={{
            titulo: 'Nenhum chamado com você',
            descricao: 'Assuma um chamado da fila para começar.',
            icone: <IconInbox size={26} />,
          }}
        >
          {atendendo.data?.map((chamado) => (
            <CardChamado
              key={chamado.id}
              chamado={chamado}
              detalhe={<Solicitante chamado={chamado} />}
            />
          ))}
        </SecaoDeChamados>
      )}
    </Stack>
  );
}
