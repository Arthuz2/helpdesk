import { Paper, Stack, Text, ThemeIcon, Title } from '@mantine/core';
import { IconInbox } from '@tabler/icons-react';
import type { ReactNode } from 'react';

interface ListaVaziaProps {
  titulo: string;
  descricao?: string;
  icone?: ReactNode;
  children?: ReactNode;
}

export function ListaVazia({ titulo, descricao, icone, children }: ListaVaziaProps) {
  return (
    <Paper withBorder p="xl">
      <Stack align="center" gap="xs" ta="center">
        <ThemeIcon variant="light" size={48} radius="xl">
          {icone ?? <IconInbox size={26} />}
        </ThemeIcon>
        <Title order={3}>{titulo}</Title>
        {descricao && (
          <Text size="sm" c="dimmed" maw={360}>
            {descricao}
          </Text>
        )}
        {children}
      </Stack>
    </Paper>
  );
}
