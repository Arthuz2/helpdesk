import { notifications } from '@mantine/notifications';
import type { Usuario } from '../../dominio/usuario';
import { useDesativarUsuario, useReativarUsuario } from '../../hooks/useUsuarios';
import { ConfirmarAcao } from '../feedback/ConfirmarAcao';

interface MudarSituacaoDoUsuarioProps {
  usuario: Usuario;
  aberto: boolean;
  aoFechar: () => void;
}

export function MudarSituacaoDoUsuario({ usuario, aberto, aoFechar }: MudarSituacaoDoUsuarioProps) {
  const desativar = useDesativarUsuario();
  const reativar = useReativarUsuario();
  const acao = usuario.ativo ? desativar : reativar;

  function confirmar() {
    acao.mutate(usuario.id, {
      onSuccess: () => {
        notifications.show({
          color: 'green',
          message: usuario.ativo ? 'Usuário desativado' : 'Usuário reativado',
        });
        aoFechar();
      },
    });
  }

  return (
    <ConfirmarAcao
      aberto={aberto}
      titulo={usuario.ativo ? `Desativar ${usuario.nome}?` : `Reativar ${usuario.nome}?`}
      mensagem={
        usuario.ativo
          ? 'A pessoa perde o acesso na hora. Os chamados e o histórico dela continuam.'
          : 'A pessoa volta a entrar com o mesmo e-mail e senha.'
      }
      textoConfirmar={usuario.ativo ? 'Desativar' : 'Reativar'}
      cor={usuario.ativo ? 'red' : 'green'}
      carregando={acao.isPending}
      erro={acao.error}
      aoConfirmar={confirmar}
      aoFechar={aoFechar}
    />
  );
}
