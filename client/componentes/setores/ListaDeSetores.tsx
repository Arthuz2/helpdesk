import {
  ActionIcon,
  Badge,
  Group,
  Highlight,
  Paper,
  Stack,
  Table,
  Tooltip,
  UnstyledButton,
} from '@mantine/core';
import {
  IconArrowUp,
  IconBuilding,
  IconCircleCheck,
  IconCircleOff,
  IconEdit,
} from '@tabler/icons-react';
import { useState } from 'react';
import type { Setor } from '../../dominio/setor';
import { surgir } from '../../nucleo/surgir';
import estilos from './ListaDeSetores.module.css';

interface ListaDeSetoresProps {
  setores: Setor[];
  busca: string;
  aoEditar: (setor: Setor) => void;
  aoMudarSituacao: (setor: Setor) => void;
}

function Situacao({ setor }: { setor: Setor }) {
  return (
    <Badge variant="dot" color={setor.ativo ? 'green' : 'gray'} tt="none">
      {setor.ativo ? 'Ativo' : 'Inativo'}
    </Badge>
  );
}

function Nome({ setor, busca }: { setor: Setor; busca: string }) {
  return (
    <Group gap="sm" wrap="nowrap" miw={0}>
      <IconBuilding size={18} aria-hidden opacity={0.6} />
      <Highlight highlight={busca} size="sm" fw={600} truncate>
        {setor.nome}
      </Highlight>
    </Group>
  );
}

function Acoes({
  setor,
  aoEditar,
  aoMudarSituacao,
}: Omit<ListaDeSetoresProps, 'setores' | 'busca'> & { setor: Setor }) {
  const rotuloSituacao = setor.ativo ? 'Desativar' : 'Reativar';
  const IconeSituacao = setor.ativo ? IconCircleOff : IconCircleCheck;

  return (
    <Group gap={4} justify="flex-end" wrap="nowrap">
      <Tooltip label="Editar">
        <ActionIcon
          variant="subtle"
          size="lg"
          aria-label={`Editar ${setor.nome}`}
          onClick={() => aoEditar(setor)}
        >
          <IconEdit size={18} aria-hidden />
        </ActionIcon>
      </Tooltip>
      <Tooltip label={rotuloSituacao}>
        <ActionIcon
          variant="subtle"
          size="lg"
          color={setor.ativo ? 'red' : 'green'}
          aria-label={`${rotuloSituacao} ${setor.nome}`}
          onClick={() => aoMudarSituacao(setor)}
        >
          <IconeSituacao size={18} aria-hidden />
        </ActionIcon>
      </Tooltip>
    </Group>
  );
}

export function ListaDeSetores({ setores, busca, aoEditar, aoMudarSituacao }: ListaDeSetoresProps) {
  const [crescente, setCrescente] = useState(true);
  const ordenados = setores.toSorted(
    (a, b) => a.nome.localeCompare(b.nome, 'pt-BR') * (crescente ? 1 : -1),
  );

  return (
    <>
      <Paper className={estilos.moldura} visibleFrom="sm">
        <Table verticalSpacing="sm" horizontalSpacing="lg">
          <Table.Thead className={estilos.cabecalho}>
            <Table.Tr>
              <Table.Th aria-sort={crescente ? 'ascending' : 'descending'}>
                <UnstyledButton
                  className={estilos.ordenar}
                  onClick={() => setCrescente(!crescente)}
                >
                  Nome
                  <IconArrowUp className={estilos.seta} size={14} aria-hidden />
                </UnstyledButton>
              </Table.Th>
              <Table.Th w={160}>Situação</Table.Th>
              <Table.Th w={120} ta="right">
                Ações
              </Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {ordenados.map((setor, ordem) => {
              const animacao = surgir(ordem);

              return (
                <Table.Tr
                  key={setor.id}
                  style={animacao.style}
                  className={`${animacao.className} ${estilos.linha}`}
                >
                  <Table.Td>
                    <Nome setor={setor} busca={busca} />
                  </Table.Td>
                  <Table.Td>
                    <Situacao setor={setor} />
                  </Table.Td>
                  <Table.Td>
                    <Acoes setor={setor} aoEditar={aoEditar} aoMudarSituacao={aoMudarSituacao} />
                  </Table.Td>
                </Table.Tr>
              );
            })}
          </Table.Tbody>
        </Table>
      </Paper>

      <Stack hiddenFrom="sm" gap="sm">
        {ordenados.map((setor, ordem) => {
          const animacao = surgir(ordem);

          return (
            <Paper
              key={setor.id}
              style={animacao.style}
              className={`${animacao.className} ${estilos.moldura}`}
              p="md"
            >
              <Group justify="space-between" wrap="nowrap">
                <Stack gap={6} miw={0}>
                  <Nome setor={setor} busca={busca} />
                  <Situacao setor={setor} />
                </Stack>
                <Acoes setor={setor} aoEditar={aoEditar} aoMudarSituacao={aoMudarSituacao} />
              </Group>
            </Paper>
          );
        })}
      </Stack>
    </>
  );
}
