import { notifications } from '@mantine/notifications';
import type { ItemDeCadastro } from '../../dominio/cadastro';
import { useAcaoDeCadastro } from '../../hooks/useAcaoDeCadastro';
import { ConfirmarAcao } from '../feedback/ConfirmarAcao';
import type { Cadastro } from './tipos';

interface MudarSituacaoDoCadastroProps {
  cadastro: Cadastro;
  item: ItemDeCadastro;
  aberto: boolean;
  aoFechar: () => void;
}

export function MudarSituacaoDoCadastro({
  cadastro: { textos, chave, api },
  item,
  aberto,
  aoFechar,
}: MudarSituacaoDoCadastroProps) {
  const desativar = useAcaoDeCadastro(chave, api.desativar);
  const reativar = useAcaoDeCadastro(chave, api.reativar);
  const acao = item.ativo ? desativar : reativar;

  function confirmar() {
    acao.mutate(item.id, {
      onSuccess: () => {
        notifications.show({
          color: 'green',
          message: item.ativo ? textos.desativado : textos.reativado,
        });
        aoFechar();
      },
    });
  }

  return (
    <ConfirmarAcao
      aberto={aberto}
      titulo={item.ativo ? `Desativar ${item.nome}?` : `Reativar ${item.nome}?`}
      mensagem={item.ativo ? textos.avisoDesativar : textos.avisoReativar}
      textoConfirmar={item.ativo ? 'Desativar' : 'Reativar'}
      cor={item.ativo ? 'red' : 'green'}
      carregando={acao.isPending}
      erro={acao.error}
      aoConfirmar={confirmar}
      aoFechar={aoFechar}
    />
  );
}
