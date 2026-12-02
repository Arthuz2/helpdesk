import {
  Button,
  Group,
  Input,
  Paper,
  SegmentedControl,
  Select,
  SimpleGrid,
  Stack,
  Textarea,
  TextInput,
} from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { IconSend } from '@tabler/icons-react';
import { z } from 'zod';
import type { DadosAbrirChamado } from '../../api/chamados';
import { PRIORIDADES, ROTULO_PRIORIDADE } from '../../dominio/chamado';
import type { Usuario } from '../../dominio/usuario';
import { useCategoriasAtivas } from '../../hooks/useCategorias';
import { MensagemErro } from '../feedback/MensagemErro';

const schema = z.object({
  titulo: z
    .string()
    .trim()
    .min(5, { error: 'Use pelo menos 5 letras' })
    .max(120, { error: 'Use no máximo 120 letras' }),
  categoriaId: z.string({ error: 'Escolha uma categoria' }),
  prioridade: z.enum(PRIORIDADES),
  descricao: z.string().trim().min(1, { error: 'Descreva o problema' }),
});

const OPCOES_DE_PRIORIDADE = PRIORIDADES.map((prioridade) => ({
  value: prioridade,
  label: ROTULO_PRIORIDADE[prioridade],
}));

interface FormularioAbrirChamadoProps {
  solicitante: Usuario;
  enviando: boolean;
  erro: Error | null;
  aoEnviar: (dados: DadosAbrirChamado) => void;
}

export function FormularioAbrirChamado({
  solicitante,
  enviando,
  erro,
  aoEnviar,
}: FormularioAbrirChamadoProps) {
  const categorias = useCategoriasAtivas();

  const form = useForm({
    initialValues: {
      titulo: '',
      categoriaId: null as string | null,
      prioridade: 'MEDIA' as DadosAbrirChamado['prioridade'],
      descricao: '',
    },
    validate: schemaResolver(schema, { sync: true }),
  });

  function enviar(valores: typeof form.values) {
    const { categoriaId, ...dados } = schema.parse(valores);
    aoEnviar({ ...dados, categoriaId: Number(categoriaId) });
  }

  const opcoesDeCategoria = (categorias.data ?? []).map(({ id, nome }) => ({
    value: String(id),
    label: nome,
  }));

  return (
    <Paper withBorder p={{ base: 'md', sm: 'xl' }}>
      <form noValidate onSubmit={form.onSubmit(enviar)}>
        <Stack gap="lg">
          {erro && <MensagemErro erro={erro} titulo="Não foi possível abrir o chamado" />}

          <SimpleGrid cols={{ base: 1, sm: 2 }}>
            <TextInput label="Solicitante" value={solicitante.nome} variant="filled" readOnly />
            <TextInput label="Setor" value={solicitante.setor.nome} variant="filled" readOnly />
          </SimpleGrid>

          <TextInput
            label="Título"
            placeholder="Ex.: Impressora do 2º andar não imprime"
            description="Resuma o problema em uma frase"
            maxLength={120}
            withAsterisk
            data-autofocus
            {...form.getInputProps('titulo')}
          />

          <SimpleGrid cols={{ base: 1, sm: 2 }}>
            <Select
              label="Categoria"
              placeholder={
                categorias.isPending ? 'Carregando categorias...' : 'Escolha uma categoria'
              }
              data={opcoesDeCategoria}
              allowDeselect={false}
              searchable
              nothingFoundMessage="Nenhuma categoria encontrada"
              withAsterisk
              {...form.getInputProps('categoriaId')}
            />
            <Input.Wrapper label="Prioridade" withAsterisk>
              <SegmentedControl
                fullWidth
                mt={4}
                aria-label="Prioridade"
                data={OPCOES_DE_PRIORIDADE}
                {...form.getInputProps('prioridade')}
              />
            </Input.Wrapper>
          </SimpleGrid>

          {categorias.error && (
            <MensagemErro
              erro={categorias.error}
              aoTentarDeNovo={() => void categorias.refetch()}
            />
          )}

          <Textarea
            label="Descrição"
            placeholder="O que aconteceu, desde quando e o que você já tentou. Se for um equipamento, diga qual."
            autosize
            minRows={5}
            maxRows={12}
            withAsterisk
            {...form.getInputProps('descricao')}
          />

          <Group justify="flex-end">
            <Button
              type="submit"
              size="md"
              loading={enviando}
              rightSection={<IconSend size={18} aria-hidden />}
            >
              Abrir chamado
            </Button>
          </Group>
        </Stack>
      </form>
    </Paper>
  );
}
