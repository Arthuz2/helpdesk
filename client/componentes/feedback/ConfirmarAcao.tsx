import { Button, Group, Modal, Text } from '@mantine/core';
import type { ReactNode } from 'react';

interface ConfirmarAcaoProps {
  aberto: boolean;
  titulo: string;
  mensagem: ReactNode;
  textoConfirmar?: string;
  cor?: string;
  carregando?: boolean;
  aoConfirmar: () => void;
  aoFechar: () => void;
}

export function ConfirmarAcao({
  aberto,
  titulo,
  mensagem,
  textoConfirmar = 'Confirmar',
  cor = 'red',
  carregando = false,
  aoConfirmar,
  aoFechar,
}: ConfirmarAcaoProps) {
  return (
    <Modal opened={aberto} onClose={aoFechar} title={titulo} centered>
      <Text size="sm">{mensagem}</Text>
      <Group justify="flex-end" mt="lg">
        <Button variant="default" onClick={aoFechar} disabled={carregando}>
          Cancelar
        </Button>
        <Button color={cor} onClick={aoConfirmar} loading={carregando}>
          {textoConfirmar}
        </Button>
      </Group>
    </Modal>
  );
}
