import { Group, Paper, Text, ThemeIcon } from '@mantine/core';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import estilos from './Dashboard.module.css';

interface CartaoIndicadorProps {
  rotulo: string;
  valor: string;
  cor: string;
  icone: ReactNode;
  detalhe?: string;
  destino?: string;
}

export function CartaoIndicador({
  rotulo,
  valor,
  cor,
  icone,
  detalhe,
  destino,
}: CartaoIndicadorProps) {
  const conteudo = (
    <>
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <Text size="sm" c="dimmed" fw={500}>
          {rotulo}
        </Text>
        <ThemeIcon variant="light" color={cor} size={32} radius="md" aria-hidden>
          {icone}
        </ThemeIcon>
      </Group>
      <Text fz={32} fw={700} lh={1.1} mt="xs" ff="heading">
        {valor}
      </Text>
      {detalhe && (
        <Text size="xs" c="dimmed" mt={4}>
          {detalhe}
        </Text>
      )}
    </>
  );

  if (destino) {
    return (
      <Paper
        withBorder
        p="md"
        className={estilos.cartao}
        component={Link}
        to={destino}
        data-clicavel
      >
        {conteudo}
      </Paper>
    );
  }

  return (
    <Paper withBorder p="md" className={estilos.cartao}>
      {conteudo}
    </Paper>
  );
}
