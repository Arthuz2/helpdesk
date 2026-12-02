import { Center, Stack, Text } from '@mantine/core';
import { LinhaDePulso } from './LinhaDePulso';

interface CarregandoProps {
  texto?: string;
}

export function Carregando({ texto = 'Carregando' }: CarregandoProps) {
  return (
    <Center component="output" mih="40dvh">
      <Stack w={180} gap={4} align="center">
        <LinhaDePulso duracao="1.2s" />
        <Text size="sm" c="dimmed">
          {texto}
        </Text>
      </Stack>
    </Center>
  );
}
