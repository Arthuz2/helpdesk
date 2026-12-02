import { Grid, SimpleGrid, Skeleton, Stack } from '@mantine/core';
import { IconClockHour4 } from '@tabler/icons-react';
import { useSearchParams } from 'react-router';
import { APARENCIA_DO_STATUS } from '../componentes/chamados/aparenciaDoStatus';
import { CartaoIndicador } from '../componentes/dashboard/CartaoIndicador';
import { FiltroDePeriodo } from '../componentes/dashboard/FiltroDePeriodo';
import { GraficoDeTotais } from '../componentes/dashboard/GraficoDeTotais';
import { GraficoPorDia } from '../componentes/dashboard/GraficoPorDia';
import { MensagemErro } from '../componentes/feedback/MensagemErro';
import { CabecalhoPagina } from '../componentes/layout/CabecalhoPagina';
import { paraParametros } from '../componentes/pesquisa/filtrosDaUrl';
import { ROTULO_STATUS, STATUS_CHAMADO } from '../dominio/chamado';
import type { Periodo } from '../dominio/dashboard';
import { useDashboard } from '../hooks/useDashboard';
import { CAMINHOS } from '../nucleo/caminhos';

const DIA = /^\d{4}-\d{2}-\d{2}$/;

function lerPeriodo(parametros: URLSearchParams): Periodo {
  const de = parametros.get('de');
  const ate = parametros.get('ate');

  return {
    de: de && DIA.test(de) ? de : undefined,
    ate: ate && DIA.test(ate) ? ate : undefined,
  };
}

function formatarHoras(horas: number | null) {
  if (horas === null) {
    return 'Sem dados';
  }
  if (horas < 1) {
    return `${Math.round(horas * 60)} min`;
  }
  if (horas < 48) {
    return `${horas.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} h`;
  }
  return `${(horas / 24).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} dias`;
}

function EsqueletoDoDashboard() {
  return (
    <Stack component="output" gap="lg" aria-label="Carregando indicadores">
      <SimpleGrid cols={{ base: 2, sm: 3, lg: 5 }}>
        {STATUS_CHAMADO.map((status) => (
          <Skeleton key={status} height={118} radius="lg" />
        ))}
        <Skeleton height={118} radius="lg" />
      </SimpleGrid>
      <Skeleton height={330} radius="lg" />
    </Stack>
  );
}

export function Dashboard() {
  const [parametros, setParametros] = useSearchParams();
  const periodo = lerPeriodo(parametros);
  const dashboard = useDashboard(periodo);
  const indicadores = dashboard.data;

  function linkDaPesquisa(status: (typeof STATUS_CHAMADO)[number]) {
    const busca = paraParametros({ status, abertoDe: periodo.de, abertoAte: periodo.ate });
    return `${CAMINHOS.pesquisa}?${busca.toString()}`;
  }

  return (
    <Stack gap="lg" maw={1400} mx="auto">
      <CabecalhoPagina
        titulo="Dashboard"
        descricao="Como estão os chamados, pela data de abertura."
      >
        <FiltroDePeriodo
          periodo={periodo}
          aoMudar={(novo) => setParametros(paraParametros(novo), { replace: true })}
        />
      </CabecalhoPagina>

      {dashboard.error && (
        <MensagemErro erro={dashboard.error} aoTentarDeNovo={() => void dashboard.refetch()} />
      )}

      {dashboard.isPending && <EsqueletoDoDashboard />}

      {indicadores && (
        <Stack gap="lg" style={{ opacity: dashboard.isPlaceholderData ? 0.6 : 1 }}>
          <SimpleGrid cols={{ base: 2, sm: 3, lg: 5 }}>
            {STATUS_CHAMADO.map((status) => {
              const { cor, Icone } = APARENCIA_DO_STATUS[status];

              return (
                <CartaoIndicador
                  key={status}
                  rotulo={ROTULO_STATUS[status]}
                  valor={indicadores.porStatus[status].toLocaleString('pt-BR')}
                  cor={cor}
                  icone={<Icone size={18} />}
                  destino={linkDaPesquisa(status)}
                />
              );
            })}
            <CartaoIndicador
              rotulo="Tempo médio"
              valor={formatarHoras(indicadores.tempoMedioEmHoras)}
              cor="violet"
              icone={<IconClockHour4 size={18} />}
              detalhe="Da abertura à finalização"
            />
          </SimpleGrid>

          <GraficoPorDia dias={indicadores.porDia} />

          <Grid gap="lg">
            <Grid.Col span={{ base: 12, md: 6, xl: 4 }}>
              <GraficoDeTotais
                titulo="Por setor"
                itens={indicadores.porSetor}
                vazio="Nenhum chamado no período."
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 6, xl: 4 }}>
              <GraficoDeTotais
                titulo="Por categoria"
                itens={indicadores.porCategoria}
                vazio="Nenhum chamado no período."
              />
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 6, xl: 4 }}>
              <GraficoDeTotais
                titulo="Por técnico"
                itens={indicadores.porTecnico}
                vazio="Nenhum chamado foi assumido no período."
              />
            </Grid.Col>
          </Grid>
        </Stack>
      )}
    </Stack>
  );
}
