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
import { IconArrowUp, IconCircleCheck, IconCircleOff, IconEdit } from '@tabler/icons-react';
import { useState } from 'react';
import type { ItemDeCadastro } from '../../dominio/cadastro';
import estilos from './ListaDeCadastro.module.css';
import type { Cadastro } from './tipos';

interface ListaDeCadastroProps {
  cadastro: Cadastro;
  itens: ItemDeCadastro[];
  busca: string;
  aoEditar: (item: ItemDeCadastro) => void;
  aoMudarSituacao: (item: ItemDeCadastro) => void;
}

interface ItemProps {
  cadastro: Cadastro;
  item: ItemDeCadastro;
}

function Situacao({ cadastro, item }: ItemProps) {
  return (
    <Badge variant="dot" color={item.ativo ? 'green' : 'gray'} tt="none">
      {item.ativo ? cadastro.textos.ativo : cadastro.textos.inativo}
    </Badge>
  );
}

function Nome({ cadastro, item, busca }: ItemProps & { busca: string }) {
  const Icone = cadastro.icone;

  return (
    <Group gap="sm" wrap="nowrap" miw={0}>
      <Icone size={18} aria-hidden opacity={0.6} />
      <Highlight highlight={busca} size="sm" fw={600} truncate>
        {item.nome}
      </Highlight>
    </Group>
  );
}

function Acoes({
  item,
  aoEditar,
  aoMudarSituacao,
}: Pick<ListaDeCadastroProps, 'aoEditar' | 'aoMudarSituacao'> & { item: ItemDeCadastro }) {
  const rotuloSituacao = item.ativo ? 'Desativar' : 'Reativar';
  const IconeSituacao = item.ativo ? IconCircleOff : IconCircleCheck;

  return (
    <Group gap={4} justify="flex-end" wrap="nowrap">
      <Tooltip label="Editar">
        <ActionIcon
          variant="subtle"
          size="lg"
          aria-label={`Editar ${item.nome}`}
          onClick={() => aoEditar(item)}
        >
          <IconEdit size={18} aria-hidden />
        </ActionIcon>
      </Tooltip>
      <Tooltip label={rotuloSituacao}>
        <ActionIcon
          variant="subtle"
          size="lg"
          color={item.ativo ? 'red' : 'green'}
          aria-label={`${rotuloSituacao} ${item.nome}`}
          onClick={() => aoMudarSituacao(item)}
        >
          <IconeSituacao size={18} aria-hidden />
        </ActionIcon>
      </Tooltip>
    </Group>
  );
}

export function ListaDeCadastro({
  cadastro,
  itens,
  busca,
  aoEditar,
  aoMudarSituacao,
}: ListaDeCadastroProps) {
  const [crescente, setCrescente] = useState(true);
  const ordenados = itens.toSorted(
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
            {ordenados.map((item) => (
              <Table.Tr key={item.id} className={estilos.linha}>
                <Table.Td>
                  <Nome cadastro={cadastro} item={item} busca={busca} />
                </Table.Td>
                <Table.Td>
                  <Situacao cadastro={cadastro} item={item} />
                </Table.Td>
                <Table.Td>
                  <Acoes item={item} aoEditar={aoEditar} aoMudarSituacao={aoMudarSituacao} />
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>

      <Stack hiddenFrom="sm" gap="sm">
        {ordenados.map((item) => (
          <Paper key={item.id} className={estilos.moldura} p="md">
            <Group justify="space-between" wrap="nowrap">
              <Stack gap={6} miw={0}>
                <Nome cadastro={cadastro} item={item} busca={busca} />
                <Situacao cadastro={cadastro} item={item} />
              </Stack>
              <Acoes item={item} aoEditar={aoEditar} aoMudarSituacao={aoMudarSituacao} />
            </Group>
          </Paper>
        ))}
      </Stack>
    </>
  );
}
