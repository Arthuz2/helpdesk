import { Group, Stack, Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';

interface CabecalhoPaginaProps {
  titulo: string;
  descricao?: string;
  children?: ReactNode;
}

export function CabecalhoPagina({ titulo, descricao, children }: CabecalhoPaginaProps) {
  return (
    <Group justify="space-between" align="flex-end" mb="lg" gap="md">
      <Stack gap={4}>
        <Title order={1}>{titulo}</Title>
        {descricao && (
          <Text c="dimmed" size="sm">
            {descricao}
          </Text>
        )}
      </Stack>
      {children && <Group gap="sm">{children}</Group>}
    </Group>
  );
}
