import { Button, Group, Stack, Text, ThemeIcon, Title } from '@mantine/core';
import { IconAlertTriangle } from '@tabler/icons-react';
import { mensagemDoErro } from '../../api/erros';
import { PaginaDeAcesso } from './PaginaDeAcesso';

interface FalhaAoCarregarContaProps {
  erro: Error;
  aoSair: () => void;
  aoTentarDeNovo: () => void;
}

export function FalhaAoCarregarConta({ erro, aoSair, aoTentarDeNovo }: FalhaAoCarregarContaProps) {
  return (
    <PaginaDeAcesso>
      <Stack align="center" ta="center" gap="lg">
        <ThemeIcon variant="light" color="red" size={64}>
          <IconAlertTriangle size={32} aria-hidden />
        </ThemeIcon>
        <Stack gap={4}>
          <Title order={1} size="h2">
            Não deu para carregar sua conta
          </Title>
          <Text size="sm" c="dimmed">
            {mensagemDoErro(erro)}
          </Text>
        </Stack>
        <Group>
          <Button variant="default" onClick={aoSair}>
            Sair
          </Button>
          <Button onClick={aoTentarDeNovo}>Tentar de novo</Button>
        </Group>
      </Stack>
    </PaginaDeAcesso>
  );
}
