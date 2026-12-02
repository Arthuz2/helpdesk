import { Card, Group, Stack, Text, Tooltip } from '@mantine/core';
import { IconCategory, IconClock } from '@tabler/icons-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import type { Chamado } from '../../dominio/chamado';
import { formatarDataHora, formatarNumeroChamado, formatarTempoRelativo } from '../../formatar';
import { CAMINHOS } from '../../nucleo/caminhos';
import estilos from './CardChamado.module.css';
import { EtiquetaPrioridade } from './EtiquetaPrioridade';
import { EtiquetaStatus } from './EtiquetaStatus';

interface CardChamadoProps {
  chamado: Chamado;
  detalhe?: ReactNode;
  children?: ReactNode;
}

export function CardChamado({ chamado, detalhe, children }: CardChamadoProps) {
  return (
    <Card withBorder padding="md" className={estilos.cartao}>
      <Group justify="space-between" align="flex-start" wrap="nowrap" gap="md">
        <Stack gap={6} miw={0}>
          <Group gap="xs" wrap="nowrap">
            <Text size="xs" c="dimmed" ff="monospace">
              {formatarNumeroChamado(chamado.id)}
            </Text>
            <EtiquetaStatus status={chamado.status} />
            <EtiquetaPrioridade prioridade={chamado.prioridade} />
          </Group>
          <Text
            component={Link}
            to={CAMINHOS.chamado(chamado.id)}
            className={estilos.titulo}
            fw={600}
            lineClamp={2}
          >
            {chamado.titulo}
          </Text>
          <Group gap="md" c="dimmed">
            <Group gap={4} wrap="nowrap">
              <IconCategory size={14} aria-hidden />
              <Text size="xs">{chamado.categoria.nome}</Text>
            </Group>
            <Tooltip label={formatarDataHora(chamado.abertoEm)}>
              <Group gap={4} wrap="nowrap">
                <IconClock size={14} aria-hidden />
                <Text size="xs">Aberto {formatarTempoRelativo(chamado.abertoEm)}</Text>
              </Group>
            </Tooltip>
            {detalhe}
          </Group>
        </Stack>
        {children && <div className={estilos.acoes}>{children}</div>}
      </Group>
    </Card>
  );
}
