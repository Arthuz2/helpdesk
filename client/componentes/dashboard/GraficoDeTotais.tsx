import { BarChart } from '@mantine/charts';
import { Paper, Text, Title } from '@mantine/core';
import type { TotalPorItem } from '../../dominio/dashboard';
import estilos from './Dashboard.module.css';

const MAXIMO_DE_BARRAS = 8;
const ALTURA_DA_BARRA = 36;

function agruparOutros(itens: TotalPorItem[]) {
  if (itens.length <= MAXIMO_DE_BARRAS) {
    return itens.map(({ nome, total }) => ({ nome, total }));
  }

  const principais = itens.slice(0, MAXIMO_DE_BARRAS - 1);
  const outros = itens.slice(MAXIMO_DE_BARRAS - 1).reduce((soma, { total }) => soma + total, 0);

  return [
    ...principais.map(({ nome, total }) => ({ nome, total })),
    { nome: 'Outros', total: outros },
  ];
}

interface GraficoDeTotaisProps {
  titulo: string;
  itens: TotalPorItem[];
  vazio: string;
}

export function GraficoDeTotais({ titulo, itens, vazio }: GraficoDeTotaisProps) {
  const dados = agruparOutros(itens);

  return (
    <Paper withBorder p="lg" className={estilos.grafico}>
      <Title order={2} size="h5" mb="md">
        {titulo}
      </Title>
      {dados.length === 0 ? (
        <Text size="sm" c="dimmed" py="xl" ta="center">
          {vazio}
        </Text>
      ) : (
        <BarChart
          h={dados.length * ALTURA_DA_BARRA + 40}
          data={dados}
          dataKey="nome"
          orientation="vertical"
          series={[
            { name: 'total', label: 'Chamados', color: 'var(--mantine-primary-color-filled)' },
          ]}
          barProps={{ radius: [0, 4, 4, 0], isAnimationActive: false }}
          maxBarWidth={20}
          withBarValueLabel
          valueFormatter={(valor) => valor.toLocaleString('pt-BR')}
          valueLabelProps={{ fill: 'var(--mantine-color-text)' }}
          barChartProps={{ margin: { right: 32 } }}
          gridAxis="none"
          withXAxis={false}
          yAxisProps={{ width: 110 }}
          tooltipAnimationDuration={0}
        />
      )}
    </Paper>
  );
}
