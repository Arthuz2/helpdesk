import { Badge, Group, Skeleton, Stack, Title } from '@mantine/core';
import type { ReactNode } from 'react';
import { ListaVazia } from '../feedback/ListaVazia';
import { MensagemErro } from '../feedback/MensagemErro';

const LINHAS_ESQUELETO = ['primeira', 'segunda', 'terceira'];

interface SecaoDeChamadosProps {
  titulo: string;
  total?: number;
  carregando: boolean;
  erro: Error | null;
  aoTentarDeNovo: () => void;
  vazia: { titulo: string; descricao: string; icone: ReactNode };
  children: ReactNode;
}

export function SecaoDeChamados({
  titulo,
  total,
  carregando,
  erro,
  aoTentarDeNovo,
  vazia,
  children,
}: SecaoDeChamadosProps) {
  return (
    <Stack component="section" gap="sm">
      <Group gap="xs">
        <Title order={2} size="h4">
          {titulo}
        </Title>
        {total !== undefined && (
          <Badge variant="light" color="gray" circle>
            {total}
          </Badge>
        )}
      </Group>
      {erro && <MensagemErro erro={erro} aoTentarDeNovo={aoTentarDeNovo} />}
      {carregando &&
        LINHAS_ESQUELETO.map((linha) => <Skeleton key={linha} height={104} radius="lg" />)}
      {total === 0 ? (
        <ListaVazia titulo={vazia.titulo} descricao={vazia.descricao} icone={vazia.icone} />
      ) : (
        children
      )}
    </Stack>
  );
}
