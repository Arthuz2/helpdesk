import {
  Avatar,
  Badge,
  Box,
  Group,
  Highlight,
  Paper,
  Stack,
  Table,
  UnstyledButton,
} from '@mantine/core';
import { IconArrowUp } from '@tabler/icons-react';
import { useState } from 'react';
import { ROTULO_PAPEL, type Usuario } from '../../dominio/usuario';
import estilos from '../cadastros/ListaDeCadastro.module.css';
import { AcoesDoUsuario } from './AcoesDoUsuario';
import { corDoPapel } from './papeis';

type Coluna = 'nome' | 'papel' | 'setor';

const COLUNAS: { coluna: Coluna; rotulo: string }[] = [
  { coluna: 'nome', rotulo: 'Nome' },
  { coluna: 'papel', rotulo: 'Perfil' },
  { coluna: 'setor', rotulo: 'Setor' },
];

const VALOR_DA_COLUNA: Record<Coluna, (usuario: Usuario) => string> = {
  nome: ({ nome }) => nome,
  papel: ({ papel }) => ROTULO_PAPEL[papel],
  setor: ({ setor }) => setor.nome,
};

interface ListaDeUsuariosProps {
  usuarios: Usuario[];
  busca: string;
  idDoUsuarioLogado?: number;
  aoEditar: (usuario: Usuario) => void;
  aoMudarSituacao: (usuario: Usuario) => void;
}

function Identidade({ usuario, busca }: { usuario: Usuario; busca: string }) {
  return (
    <Group gap="sm" wrap="nowrap" miw={0}>
      <Avatar name={usuario.nome} color="initials" size={38} aria-hidden />
      <Box miw={0}>
        <Highlight highlight={busca} size="sm" fw={600} truncate>
          {usuario.nome}
        </Highlight>
        <Highlight highlight={busca} size="xs" c="dimmed" truncate>
          {usuario.email}
        </Highlight>
      </Box>
    </Group>
  );
}

function EtiquetaDoPapel({ usuario }: { usuario: Usuario }) {
  return (
    <Badge variant="light" color={corDoPapel(usuario.papel)} tt="none">
      {ROTULO_PAPEL[usuario.papel]}
    </Badge>
  );
}

export function ListaDeUsuarios({
  usuarios,
  busca,
  idDoUsuarioLogado,
  aoEditar,
  aoMudarSituacao,
}: ListaDeUsuariosProps) {
  const [ordenacao, setOrdenacao] = useState<{ coluna: Coluna; crescente: boolean }>({
    coluna: 'nome',
    crescente: true,
  });

  const valor = VALOR_DA_COLUNA[ordenacao.coluna];
  const sentido = ordenacao.crescente ? 1 : -1;
  const ordenados = usuarios.toSorted(
    (a, b) => valor(a).localeCompare(valor(b), 'pt-BR') * sentido,
  );

  function ordenarPor(coluna: Coluna) {
    setOrdenacao((atual) => ({
      coluna,
      crescente: atual.coluna === coluna ? !atual.crescente : true,
    }));
  }

  function sentidoDaColuna(coluna: Coluna) {
    if (coluna !== ordenacao.coluna) return 'none';
    return ordenacao.crescente ? 'ascending' : 'descending';
  }

  function acoes(usuario: Usuario) {
    return (
      <AcoesDoUsuario
        usuario={usuario}
        podeMudarSituacao={usuario.id !== idDoUsuarioLogado}
        aoEditar={aoEditar}
        aoMudarSituacao={aoMudarSituacao}
      />
    );
  }

  return (
    <>
      <Paper className={estilos.moldura} visibleFrom="sm">
        <Table verticalSpacing="sm" horizontalSpacing="lg">
          <Table.Thead className={estilos.cabecalho}>
            <Table.Tr>
              {COLUNAS.map(({ coluna, rotulo }) => (
                <Table.Th key={coluna} aria-sort={sentidoDaColuna(coluna)}>
                  <UnstyledButton className={estilos.ordenar} onClick={() => ordenarPor(coluna)}>
                    {rotulo}
                    <IconArrowUp className={estilos.seta} size={14} aria-hidden />
                  </UnstyledButton>
                </Table.Th>
              ))}
              <Table.Th>Situação</Table.Th>
              <Table.Th ta="right">Ações</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {ordenados.map((usuario) => (
              <Table.Tr key={usuario.id} className={estilos.linha}>
                <Table.Td maw={320}>
                  <Identidade usuario={usuario} busca={busca} />
                </Table.Td>
                <Table.Td>
                  <EtiquetaDoPapel usuario={usuario} />
                </Table.Td>
                <Table.Td>{usuario.setor.nome}</Table.Td>
                <Table.Td>
                  <Badge variant="dot" color={usuario.ativo ? 'green' : 'gray'} tt="none">
                    {usuario.ativo ? 'Ativo' : 'Inativo'}
                  </Badge>
                </Table.Td>
                <Table.Td>{acoes(usuario)}</Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>

      <Stack hiddenFrom="sm" gap="sm">
        {ordenados.map((usuario) => (
          <Paper key={usuario.id} className={estilos.moldura} p="md">
            <Group justify="space-between" wrap="nowrap">
              <Identidade usuario={usuario} busca={busca} />
              {acoes(usuario)}
            </Group>
            <Group gap="xs" mt="sm">
              <EtiquetaDoPapel usuario={usuario} />
              <Badge variant="light" color="gray" tt="none">
                {usuario.setor.nome}
              </Badge>
            </Group>
          </Paper>
        ))}
      </Stack>
    </>
  );
}
