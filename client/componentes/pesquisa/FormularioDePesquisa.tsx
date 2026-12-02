import { Button, Group, Paper, Select, SimpleGrid, TextInput } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { IconSearch, IconX } from '@tabler/icons-react';
import { z } from 'zod';
import type { FiltrosDaPesquisa } from '../../api/chamados';
import {
  PRIORIDADES,
  ROTULO_PRIORIDADE,
  ROTULO_STATUS,
  STATUS_CHAMADO,
} from '../../dominio/chamado';
import { useCategoriasAtivas } from '../../hooks/useCategorias';
import { useSetoresAtivos } from '../../hooks/useSetores';
import { useTecnicos } from '../../hooks/useTecnicos';

const schema = z
  .object({
    texto: z.string(),
    status: z.enum(STATUS_CHAMADO).nullable(),
    prioridade: z.enum(PRIORIDADES).nullable(),
    categoriaId: z.string().nullable(),
    setorId: z.string().nullable(),
    tecnicoId: z.string().nullable(),
    abertoDe: z.string(),
    abertoAte: z.string(),
  })
  .refine(({ abertoDe, abertoAte }) => !abertoDe || !abertoAte || abertoDe <= abertoAte, {
    error: 'Escolha uma data depois da inicial',
    path: ['abertoAte'],
  });

type Valores = z.infer<typeof schema>;

const OPCOES_DE_STATUS = STATUS_CHAMADO.map((status) => ({
  value: status,
  label: ROTULO_STATUS[status],
}));

const OPCOES_DE_PRIORIDADE = PRIORIDADES.map((prioridade) => ({
  value: prioridade,
  label: ROTULO_PRIORIDADE[prioridade],
}));

function opcoes(itens: { id: number; nome: string }[] = []) {
  return itens.map(({ id, nome }) => ({ value: String(id), label: nome }));
}

function paraValores(filtros: FiltrosDaPesquisa): Valores {
  return {
    texto: filtros.texto ?? '',
    status: filtros.status ?? null,
    prioridade: filtros.prioridade ?? null,
    categoriaId: filtros.categoriaId ? String(filtros.categoriaId) : null,
    setorId: filtros.setorId ? String(filtros.setorId) : null,
    tecnicoId: filtros.tecnicoId ? String(filtros.tecnicoId) : null,
    abertoDe: filtros.abertoDe ?? '',
    abertoAte: filtros.abertoAte ?? '',
  };
}

function paraFiltros(valores: Valores): FiltrosDaPesquisa {
  return {
    texto: valores.texto.trim() || undefined,
    status: valores.status ?? undefined,
    prioridade: valores.prioridade ?? undefined,
    categoriaId: valores.categoriaId ? Number(valores.categoriaId) : undefined,
    setorId: valores.setorId ? Number(valores.setorId) : undefined,
    tecnicoId: valores.tecnicoId ? Number(valores.tecnicoId) : undefined,
    abertoDe: valores.abertoDe || undefined,
    abertoAte: valores.abertoAte || undefined,
  };
}

interface FormularioDePesquisaProps {
  filtros: FiltrosDaPesquisa;
  podeLimpar: boolean;
  aoPesquisar: (filtros: FiltrosDaPesquisa) => void;
  aoLimpar: () => void;
}

export function FormularioDePesquisa({
  filtros,
  podeLimpar,
  aoPesquisar,
  aoLimpar,
}: FormularioDePesquisaProps) {
  const categorias = useCategoriasAtivas();
  const setores = useSetoresAtivos();
  const tecnicos = useTecnicos(true);

  const form = useForm({
    initialValues: paraValores(filtros),
    validate: schemaResolver(schema, { sync: true }),
  });

  return (
    <Paper withBorder p="md">
      <form noValidate onSubmit={form.onSubmit((valores) => aoPesquisar(paraFiltros(valores)))}>
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }}>
          <TextInput
            label="Texto"
            placeholder="No título ou na descrição"
            leftSection={<IconSearch size={16} aria-hidden />}
            {...form.getInputProps('texto')}
          />
          <Select
            label="Status"
            placeholder="Todos"
            data={OPCOES_DE_STATUS}
            clearable
            {...form.getInputProps('status')}
          />
          <Select
            label="Prioridade"
            placeholder="Todas"
            data={OPCOES_DE_PRIORIDADE}
            clearable
            {...form.getInputProps('prioridade')}
          />
          <Select
            label="Categoria"
            placeholder="Todas"
            data={opcoes(categorias.data)}
            searchable
            clearable
            nothingFoundMessage="Nenhuma categoria encontrada"
            {...form.getInputProps('categoriaId')}
          />
          <Select
            label="Setor do solicitante"
            placeholder="Todos"
            data={opcoes(setores.data)}
            searchable
            clearable
            nothingFoundMessage="Nenhum setor encontrado"
            {...form.getInputProps('setorId')}
          />
          <Select
            label="Técnico"
            placeholder="Todos"
            data={(tecnicos.data ?? []).map(({ id, usuario }) => ({
              value: String(id),
              label: usuario.nome,
            }))}
            searchable
            clearable
            nothingFoundMessage="Nenhum técnico encontrado"
            {...form.getInputProps('tecnicoId')}
          />
          <TextInput type="date" label="Aberto de" {...form.getInputProps('abertoDe')} />
          <TextInput type="date" label="Aberto até" {...form.getInputProps('abertoAte')} />
        </SimpleGrid>
        <Group justify="flex-end" mt="md">
          <Button
            variant="default"
            leftSection={<IconX size={16} aria-hidden />}
            onClick={aoLimpar}
            disabled={!podeLimpar && !form.isDirty()}
          >
            Limpar
          </Button>
          <Button type="submit" leftSection={<IconSearch size={16} aria-hidden />}>
            Pesquisar
          </Button>
        </Group>
      </form>
    </Paper>
  );
}
