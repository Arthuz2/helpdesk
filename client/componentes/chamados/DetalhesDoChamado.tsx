import { Avatar, Group, Paper, Stack, Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';
import type { ChamadoCompleto } from '../../dominio/chamado';
import { formatarDataHora } from '../../formatar';
import { EtiquetaPrioridade } from './EtiquetaPrioridade';
import { EtiquetaStatus } from './EtiquetaStatus';

function Campo({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <Stack gap={4}>
      <Text size="xs" c="dimmed" fw={500}>
        {rotulo}
      </Text>
      {children}
    </Stack>
  );
}

function PessoaComAvatar({ nome, detalhe }: { nome: string; detalhe?: string }) {
  return (
    <Group gap="sm" wrap="nowrap">
      <Avatar name={nome} color="initials" size={32} aria-hidden />
      <div>
        <Text size="sm" fw={500}>
          {nome}
        </Text>
        {detalhe && (
          <Text size="xs" c="dimmed">
            {detalhe}
          </Text>
        )}
      </div>
    </Group>
  );
}

interface DetalhesDoChamadoProps {
  chamado: ChamadoCompleto;
}

export function DetalhesDoChamado({ chamado }: DetalhesDoChamadoProps) {
  return (
    <Paper withBorder p="lg">
      <Stack gap="md">
        <Title order={2} size="h4">
          Detalhes
        </Title>
        <Campo rotulo="Status">
          <EtiquetaStatus status={chamado.status} />
        </Campo>
        <Campo rotulo="Prioridade">
          <EtiquetaPrioridade prioridade={chamado.prioridade} />
        </Campo>
        <Campo rotulo="Categoria">
          <Text size="sm">{chamado.categoria.nome}</Text>
        </Campo>
        <Campo rotulo="Solicitante">
          <PessoaComAvatar
            nome={chamado.solicitante.nome}
            detalhe={chamado.solicitante.setor.nome}
          />
        </Campo>
        <Campo rotulo="Técnico">
          {chamado.tecnico ? (
            <PessoaComAvatar nome={chamado.tecnico.usuario.nome} />
          ) : (
            <Text size="sm" c="dimmed">
              Aguardando técnico
            </Text>
          )}
        </Campo>
        <Campo rotulo="Aberto em">
          <Text size="sm">{formatarDataHora(chamado.abertoEm)}</Text>
        </Campo>
        <Campo rotulo="Finalizado em">
          <Text size="sm" c={chamado.finalizadoEm ? undefined : 'dimmed'}>
            {chamado.finalizadoEm ? formatarDataHora(chamado.finalizadoEm) : 'Ainda não finalizado'}
          </Text>
        </Campo>
      </Stack>
    </Paper>
  );
}
