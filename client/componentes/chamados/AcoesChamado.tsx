import { Button, Group } from '@mantine/core';
import {
  IconArrowForwardUp,
  IconCircleCheck,
  IconHandGrab,
  IconLock,
  IconRefresh,
} from '@tabler/icons-react';
import { useState } from 'react';
import type { ChamadoCompleto } from '../../dominio/chamado';
import {
  useAssumirChamado,
  useConfirmarSolucao,
  useEncaminharChamado,
  useReabrirChamado,
  useResolverChamado,
} from '../../hooks/useAcoesChamado';
import { useSessao } from '../../sessao/useSessao';
import { ConfirmarAcao } from '../feedback/ConfirmarAcao';
import { avisarChamadoAssumido, avisarFalhaAoAssumir, avisarSucesso } from './avisos';
import { ModalDeComentario } from './ModalDeComentario';
import { ModalEncaminhar } from './ModalEncaminhar';

type Acao = 'encaminhar' | 'resolver' | 'confirmar' | 'reabrir';

interface AcoesChamadoProps {
  chamado: ChamadoCompleto;
}

export function AcoesChamado({ chamado }: AcoesChamadoProps) {
  const { usuario } = useSessao();
  const [acaoAberta, setAcaoAberta] = useState<Acao | null>(null);
  const assumir = useAssumirChamado();
  const encaminhar = useEncaminharChamado(chamado.id);
  const resolver = useResolverChamado(chamado.id);
  const confirmar = useConfirmarSolucao(chamado.id);
  const reabrir = useReabrirChamado(chamado.id);

  if (!usuario) {
    return null;
  }

  const podeAssumir = chamado.status === 'ABERTO' && usuario.papel === 'TECNICO';
  const ehResponsavel =
    chamado.status === 'EM_ATENDIMENTO' && chamado.tecnico?.usuario.id === usuario.id;
  const ehDonoDoResolvido = chamado.status === 'RESOLVIDO' && chamado.solicitante.id === usuario.id;

  if (!podeAssumir && !ehResponsavel && !ehDonoDoResolvido) {
    return null;
  }

  function abrir(acao: Acao) {
    encaminhar.reset();
    resolver.reset();
    confirmar.reset();
    reabrir.reset();
    setAcaoAberta(acao);
  }

  function concluir(mensagem: string) {
    setAcaoAberta(null);
    avisarSucesso(mensagem);
  }

  const fechar = () => setAcaoAberta(null);

  return (
    <>
      <Group gap="sm">
        {podeAssumir && (
          <Button
            leftSection={<IconHandGrab size={18} aria-hidden />}
            loading={assumir.isPending}
            onClick={() =>
              assumir.mutate(chamado.id, {
                onSuccess: () => avisarChamadoAssumido(chamado.id),
                onError: (erro) => avisarFalhaAoAssumir(chamado.id, erro),
              })
            }
          >
            Assumir
          </Button>
        )}
        {ehResponsavel && (
          <>
            <Button
              variant="default"
              leftSection={<IconArrowForwardUp size={18} aria-hidden />}
              onClick={() => abrir('encaminhar')}
            >
              Encaminhar
            </Button>
            <Button
              color="teal"
              leftSection={<IconCircleCheck size={18} aria-hidden />}
              onClick={() => abrir('resolver')}
            >
              Resolver
            </Button>
          </>
        )}
        {ehDonoDoResolvido && (
          <>
            <Button
              variant="default"
              leftSection={<IconRefresh size={18} aria-hidden />}
              onClick={() => abrir('reabrir')}
            >
              Reabrir
            </Button>
            <Button
              color="teal"
              leftSection={<IconLock size={18} aria-hidden />}
              onClick={() => abrir('confirmar')}
            >
              Confirmar solução
            </Button>
          </>
        )}
      </Group>

      <ModalEncaminhar
        aberto={acaoAberta === 'encaminhar'}
        idDoUsuarioLogado={usuario.id}
        enviando={encaminhar.isPending}
        erro={encaminhar.error}
        aoEnviar={(dados, tecnico) =>
          encaminhar.mutate(dados, {
            onSuccess: () => concluir(`Chamado encaminhado para ${tecnico.usuario.nome}`),
          })
        }
        aoFechar={fechar}
      />

      <ModalDeComentario
        aberto={acaoAberta === 'resolver'}
        titulo="Resolver chamado"
        descricao="Conte o que foi feito. Quem abriu o chamado vai ler isto para confirmar a solução."
        rotulo="Solução"
        placeholder="Ex.: Troquei o rolo de tração e testei a impressão."
        textoConfirmar="Resolver"
        cor="teal"
        enviando={resolver.isPending}
        erro={resolver.error}
        aoEnviar={(comentario) =>
          resolver.mutate(comentario, { onSuccess: () => concluir('Chamado resolvido') })
        }
        aoFechar={fechar}
      />

      <ModalDeComentario
        aberto={acaoAberta === 'reabrir'}
        titulo="Reabrir chamado"
        descricao="O chamado volta para o mesmo técnico. Diga o que ainda não está funcionando."
        rotulo="Motivo"
        placeholder="Ex.: A impressora voltou a travar hoje de manhã."
        textoConfirmar="Reabrir"
        cor="orange"
        enviando={reabrir.isPending}
        erro={reabrir.error}
        aoEnviar={(comentario) =>
          reabrir.mutate(comentario, { onSuccess: () => concluir('Chamado reaberto') })
        }
        aoFechar={fechar}
      />

      <ConfirmarAcao
        aberto={acaoAberta === 'confirmar'}
        titulo="Confirmar solução"
        mensagem="O chamado será finalizado e não poderá mais ser reaberto."
        textoConfirmar="Confirmar e finalizar"
        cor="teal"
        carregando={confirmar.isPending}
        erro={confirmar.error}
        aoConfirmar={() =>
          confirmar.mutate(undefined, { onSuccess: () => concluir('Chamado finalizado') })
        }
        aoFechar={fechar}
      />
    </>
  );
}
