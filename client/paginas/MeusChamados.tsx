import {
  Button,
  CloseButton,
  Group,
  SegmentedControl,
  Select,
  Skeleton,
  Stack,
  TextInput,
} from '@mantine/core';
import { IconClipboardList, IconPlus, IconSearch } from '@tabler/icons-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { CardChamado } from '../componentes/chamados/CardChamado';
import { ListaVazia } from '../componentes/feedback/ListaVazia';
import { MensagemErro } from '../componentes/feedback/MensagemErro';
import { CabecalhoPagina } from '../componentes/layout/CabecalhoPagina';
import type { Chamado } from '../dominio/chamado';
import { useMeusChamados } from '../hooks/useMeusChamados';
import { contemTermo } from '../nucleo/busca';
import { CAMINHOS } from '../nucleo/caminhos';

const LINHAS_ESQUELETO = ['primeira', 'segunda', 'terceira'];

const FILTROS = {
  andamento: {
    rotulo: 'Em andamento',
    aceita: (chamado: Chamado) =>
      chamado.status === 'ABERTO' || chamado.status === 'EM_ATENDIMENTO',
  },
  resolvidos: {
    rotulo: 'Resolvidos',
    aceita: (chamado: Chamado) => chamado.status === 'RESOLVIDO',
  },
  finalizados: {
    rotulo: 'Finalizados',
    aceita: (chamado: Chamado) => chamado.status === 'FINALIZADO',
  },
  todos: { rotulo: 'Todos', aceita: () => true },
};

type Filtro = keyof typeof FILTROS;

function ehFiltro(valor: string): valor is Filtro {
  return valor in FILTROS;
}

function BotaoNovoChamado({ texto }: { texto: string }) {
  return (
    <Button
      component={Link}
      to={CAMINHOS.abrirChamado}
      leftSection={<IconPlus size={18} aria-hidden />}
    >
      {texto}
    </Button>
  );
}

export function MeusChamados() {
  const { data: chamados, isPending, error, refetch } = useMeusChamados();
  const [filtro, setFiltro] = useState<Filtro>('andamento');
  const [busca, setBusca] = useState('');

  const encontrados = (chamados ?? []).filter(
    (chamado) => FILTROS[filtro].aceita(chamado) && contemTermo(chamado.titulo, busca),
  );

  const opcoesDeFiltro = Object.entries(FILTROS).map(([valor, { rotulo, aceita }]) => ({
    value: valor,
    label: `${rotulo} (${(chamados ?? []).filter(aceita).length})`,
  }));

  return (
    <Stack gap="lg" maw={960} mx="auto">
      <CabecalhoPagina titulo="Meus chamados" descricao="Acompanhe os chamados que você abriu.">
        <BotaoNovoChamado texto="Novo chamado" />
      </CabecalhoPagina>

      {error && <MensagemErro erro={error} aoTentarDeNovo={() => void refetch()} />}

      {isPending && (
        <Stack component="output" gap="sm" aria-label="Carregando chamados">
          {LINHAS_ESQUELETO.map((linha) => (
            <Skeleton key={linha} height={104} radius="lg" />
          ))}
        </Stack>
      )}

      {chamados?.length === 0 && (
        <ListaVazia
          titulo="Você ainda não abriu nenhum chamado"
          descricao="Quando algo der problema, abra um chamado e acompanhe por aqui."
          icone={<IconClipboardList size={26} />}
        >
          <BotaoNovoChamado texto="Abrir meu primeiro chamado" />
        </ListaVazia>
      )}

      {chamados && chamados.length > 0 && (
        <>
          <Group>
            <TextInput
              flex="1 1 240px"
              aria-label="Buscar pelo título"
              placeholder="Buscar pelo título"
              leftSection={<IconSearch size={16} aria-hidden />}
              rightSection={
                busca && (
                  <CloseButton size="sm" aria-label="Limpar busca" onClick={() => setBusca('')} />
                )
              }
              value={busca}
              onChange={(evento) => setBusca(evento.currentTarget.value)}
            />
            <SegmentedControl
              visibleFrom="md"
              aria-label="Situação"
              value={filtro}
              onChange={(valor) => ehFiltro(valor) && setFiltro(valor)}
              data={opcoesDeFiltro}
            />
            <Select
              hiddenFrom="md"
              flex="1 1 200px"
              aria-label="Situação"
              value={filtro}
              onChange={(valor) => valor && ehFiltro(valor) && setFiltro(valor)}
              data={opcoesDeFiltro}
              allowDeselect={false}
            />
          </Group>

          {encontrados.length > 0 ? (
            <Stack gap="sm">
              {encontrados.map((chamado) => (
                <CardChamado key={chamado.id} chamado={chamado} />
              ))}
            </Stack>
          ) : (
            <ListaVazia
              titulo="Nenhum chamado encontrado"
              descricao={
                busca ? 'Tente buscar por outro título.' : 'Nenhum chamado nesta situação.'
              }
              icone={<IconClipboardList size={26} />}
            />
          )}
        </>
      )}
    </Stack>
  );
}
