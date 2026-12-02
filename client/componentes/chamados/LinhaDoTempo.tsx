import { Paper, Text, ThemeIcon, Timeline } from '@mantine/core';
import {
  IconArrowForwardUp,
  IconCircleCheck,
  IconCircleDot,
  IconLock,
  IconRefresh,
  IconTool,
} from '@tabler/icons-react';
import type { ReactNode } from 'react';
import type { RegistroDoHistorico } from '../../dominio/chamado';
import { formatarDataHora, formatarTempoRelativo } from '../../formatar';

interface Evento {
  titulo: string;
  cor: string;
  icone: ReactNode;
}

function descreverEvento({ statusAnterior, statusNovo }: RegistroDoHistorico): Evento {
  if (statusAnterior === null) {
    return { titulo: 'Chamado aberto', cor: 'blue', icone: <IconCircleDot size={14} /> };
  }
  if (statusAnterior === statusNovo) {
    return { titulo: 'Encaminhado', cor: 'violet', icone: <IconArrowForwardUp size={14} /> };
  }
  if (statusAnterior === 'RESOLVIDO' && statusNovo === 'EM_ATENDIMENTO') {
    return { titulo: 'Chamado reaberto', cor: 'orange', icone: <IconRefresh size={14} /> };
  }
  if (statusNovo === 'EM_ATENDIMENTO') {
    return { titulo: 'Técnico assumiu', cor: 'orange', icone: <IconTool size={14} /> };
  }
  if (statusNovo === 'RESOLVIDO') {
    return { titulo: 'Chamado resolvido', cor: 'teal', icone: <IconCircleCheck size={14} /> };
  }
  return { titulo: 'Solução confirmada', cor: 'gray', icone: <IconLock size={14} /> };
}

interface LinhaDoTempoProps {
  historico: RegistroDoHistorico[];
}

export function LinhaDoTempo({ historico }: LinhaDoTempoProps) {
  return (
    <Timeline active={historico.length - 1} bulletSize={26} lineWidth={2}>
      {historico.map((registro) => {
        const evento = descreverEvento(registro);

        return (
          <Timeline.Item
            key={registro.id}
            color={evento.cor}
            bullet={
              <ThemeIcon color={evento.cor} size={26} radius="xl">
                {evento.icone}
              </ThemeIcon>
            }
            title={evento.titulo}
          >
            <Text size="sm" c="dimmed">
              por {registro.usuario.nome}
            </Text>
            <Text size="xs" c="dimmed">
              {formatarDataHora(registro.criadoEm)} · {formatarTempoRelativo(registro.criadoEm)}
            </Text>
            {registro.comentario && (
              <Paper withBorder p="sm" mt="xs" radius="md">
                <Text size="sm" style={{ whiteSpace: 'pre-wrap' }}>
                  {registro.comentario}
                </Text>
              </Paper>
            )}
          </Timeline.Item>
        );
      })}
    </Timeline>
  );
}
