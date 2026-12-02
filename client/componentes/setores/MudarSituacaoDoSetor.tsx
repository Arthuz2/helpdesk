import { notifications } from '@mantine/notifications';
import type { Setor } from '../../dominio/setor';
import { useDesativarSetor, useReativarSetor } from '../../hooks/useSetores';
import { ConfirmarAcao } from '../feedback/ConfirmarAcao';

interface MudarSituacaoDoSetorProps {
  setor: Setor;
  aberto: boolean;
  aoFechar: () => void;
}

export function MudarSituacaoDoSetor({ setor, aberto, aoFechar }: MudarSituacaoDoSetorProps) {
  const desativar = useDesativarSetor();
  const reativar = useReativarSetor();
  const acao = setor.ativo ? desativar : reativar;

  function confirmar() {
    acao.mutate(setor.id, {
      onSuccess: () => {
        notifications.show({
          color: 'green',
          message: setor.ativo ? 'Setor desativado' : 'Setor reativado',
        });
        aoFechar();
      },
    });
  }

  return (
    <ConfirmarAcao
      aberto={aberto}
      titulo={setor.ativo ? `Desativar ${setor.nome}?` : `Reativar ${setor.nome}?`}
      mensagem={
        setor.ativo
          ? 'O setor deixa de aparecer no cadastro de usuários. Quem já está nele continua como está.'
          : 'O setor volta a aparecer no cadastro de usuários.'
      }
      textoConfirmar={setor.ativo ? 'Desativar' : 'Reativar'}
      cor={setor.ativo ? 'red' : 'green'}
      carregando={acao.isPending}
      erro={acao.error}
      aoConfirmar={confirmar}
      aoFechar={aoFechar}
    />
  );
}
