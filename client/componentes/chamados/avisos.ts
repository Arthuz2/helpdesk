import { notifications } from '@mantine/notifications';
import { mensagemDoErro, statusDoErro } from '../../api/erros';
import { formatarNumeroChamado } from '../../formatar';

export function avisarSucesso(mensagem: string) {
  notifications.show({ color: 'green', message: mensagem });
}

export function avisarChamadoAssumido(id: number) {
  avisarSucesso(`Chamado ${formatarNumeroChamado(id)} assumido`);
}

export function avisarFalhaAoAssumir(id: number, erro: unknown) {
  if (statusDoErro(erro) === 409) {
    notifications.show({
      color: 'yellow',
      title: 'Outro técnico assumiu antes',
      message: `O chamado ${formatarNumeroChamado(id)} já saiu da fila.`,
    });
    return;
  }

  notifications.show({
    color: 'red',
    title: 'Não foi possível assumir',
    message: mensagemDoErro(erro),
  });
}
