import { Button, Group, Modal, Stack, Text } from '@mantine/core';
import type { ReactNode } from 'react';
import { MensagemErro } from './MensagemErro';

interface ConfirmarAcaoProps {
  aberto: boolean;
  titulo: string;
  mensagem: ReactNode;
  textoConfirmar?: string;
  cor?: string;
  carregando?: boolean;
  erro?: unknown;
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
  erro,
  aoConfirmar,
  aoFechar,
}: ConfirmarAcaoProps) {
  return (
    <Modal opened={aberto} onClose={aoFechar} title={titulo} centered>
      <Stack>
        <Text size="sm">{mensagem}</Text>
        {Boolean(erro) && <MensagemErro erro={erro} titulo="Não foi possível concluir" />}
        <Group justify="flex-end">
          <Button variant="default" onClick={aoFechar} disabled={carregando}>
            Cancelar
          </Button>
          <Button color={cor} onClick={aoConfirmar} loading={carregando}>
            {textoConfirmar}
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
