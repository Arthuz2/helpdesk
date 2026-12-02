import { Button, Group, Paper, Stack, Text, ThemeIcon, Title } from '@mantine/core';
import { IconArrowRight, IconCircleCheck, IconPlus } from '@tabler/icons-react';
import { Link } from 'react-router';
import type { Chamado } from '../../dominio/chamado';
import { formatarNumeroChamado } from '../../formatar';
import { CAMINHOS } from '../../nucleo/caminhos';

interface ChamadoAbertoProps {
  chamado: Chamado;
  aoAbrirOutro: () => void;
}

export function ChamadoAberto({ chamado, aoAbrirOutro }: ChamadoAbertoProps) {
  return (
    <Paper withBorder p="xl">
      <Stack align="center" ta="center" gap="lg">
        <ThemeIcon variant="light" color="green" size={64} radius="xl">
          <IconCircleCheck size={36} aria-hidden />
        </ThemeIcon>
        <Stack gap={4}>
          <Title order={2}>Chamado {formatarNumeroChamado(chamado.id)} aberto</Title>
          <Text c="dimmed">
            “{chamado.titulo}” entrou na fila. Um técnico vai assumir em breve.
          </Text>
        </Stack>
        <Group>
          <Button
            variant="default"
            leftSection={<IconPlus size={18} aria-hidden />}
            onClick={aoAbrirOutro}
          >
            Abrir outro chamado
          </Button>
          <Button
            component={Link}
            to={CAMINHOS.chamado(chamado.id)}
            rightSection={<IconArrowRight size={18} aria-hidden />}
          >
            Ver chamado
          </Button>
        </Group>
      </Stack>
    </Paper>
  );
}
