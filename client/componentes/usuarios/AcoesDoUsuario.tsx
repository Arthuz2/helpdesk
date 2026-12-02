import { ActionIcon, Group, Tooltip } from '@mantine/core';
import { IconEdit, IconUserCheck, IconUserOff } from '@tabler/icons-react';
import type { Usuario } from '../../dominio/usuario';

interface AcoesDoUsuarioProps {
  usuario: Usuario;
  podeMudarSituacao: boolean;
  aoEditar: (usuario: Usuario) => void;
  aoMudarSituacao: (usuario: Usuario) => void;
}

export function AcoesDoUsuario({
  usuario,
  podeMudarSituacao,
  aoEditar,
  aoMudarSituacao,
}: AcoesDoUsuarioProps) {
  const rotuloSituacao = usuario.ativo ? 'Desativar' : 'Reativar';
  const IconeSituacao = usuario.ativo ? IconUserOff : IconUserCheck;

  return (
    <Group gap={4} justify="flex-end" wrap="nowrap">
      <Tooltip label="Editar">
        <ActionIcon
          variant="subtle"
          size="lg"
          aria-label={`Editar ${usuario.nome}`}
          onClick={() => aoEditar(usuario)}
        >
          <IconEdit size={18} aria-hidden />
        </ActionIcon>
      </Tooltip>
      {podeMudarSituacao && (
        <Tooltip label={rotuloSituacao}>
          <ActionIcon
            variant="subtle"
            size="lg"
            color={usuario.ativo ? 'red' : 'green'}
            aria-label={`${rotuloSituacao} ${usuario.nome}`}
            onClick={() => aoMudarSituacao(usuario)}
          >
            <IconeSituacao size={18} aria-hidden />
          </ActionIcon>
        </Tooltip>
      )}
    </Group>
  );
}
