import { LineChart } from '@mantine/charts';
import { Paper, Text, Title } from '@mantine/core';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { TotalPorDia } from '../../dominio/dashboard';
import estilos from './Dashboard.module.css';

const LIMITE_PARA_PONTOS = 45;

interface GraficoPorDiaProps {
  dias: TotalPorDia[];
}

export function GraficoPorDia({ dias }: GraficoPorDiaProps) {
  const dados = dias.map(({ dia, total }) => ({
    dia: format(parseISO(dia), 'dd/MM', { locale: ptBR }),
    data: format(parseISO(dia), "EEEE, dd 'de' MMMM", { locale: ptBR }),
    total,
  }));

  return (
    <Paper withBorder p="lg" className={estilos.grafico}>
      <Title order={2} size="h5" mb="md">
        Chamados abertos por dia
      </Title>
      {dados.length === 0 ? (
        <Text size="sm" c="dimmed" py="xl" ta="center">
          Nenhum chamado aberto no período.
        </Text>
      ) : (
        <LineChart
          h={260}
          data={dados}
          dataKey="dia"
          series={[
            { name: 'total', label: 'Chamados', color: 'var(--mantine-primary-color-filled)' },
          ]}
          curveType="linear"
          valueFormatter={(valor) => valor.toLocaleString('pt-BR')}
          strokeWidth={2}
          lineProps={{ isAnimationActive: false }}
          withDots={dados.length <= LIMITE_PARA_PONTOS}
          dotProps={{ r: 4 }}
          activeDotProps={{ r: 5, strokeWidth: 2, stroke: 'var(--fundo-cartao)' }}
          gridAxis="y"
          yAxisProps={{ allowDecimals: false, width: 32 }}
          xAxisProps={{ minTickGap: 24 }}
          tooltipAnimationDuration={0}
          tooltipProps={{
            labelFormatter: (_rotulo, itens) => {
              const primeiro: unknown = itens[0]?.payload;
              return primeiro && typeof primeiro === 'object' && 'data' in primeiro
                ? String(primeiro.data)
                : '';
            },
          }}
        />
      )}
    </Paper>
  );
}
