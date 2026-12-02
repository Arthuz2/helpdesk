import { Button, Group, Stack, TextInput } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { z } from 'zod';
import type { Setor } from '../../dominio/setor';
import { useAtualizarSetor, useCriarSetor } from '../../hooks/useSetores';
import { MensagemErro } from '../feedback/MensagemErro';

const NOME_MINIMO = 2;
const NOME_MAXIMO = 80;

const schema = z.object({
  nome: z
    .string()
    .trim()
    .min(NOME_MINIMO, { error: `Use pelo menos ${NOME_MINIMO} letras` })
    .max(NOME_MAXIMO, { error: `Use no máximo ${NOME_MAXIMO} letras` }),
});

interface FormularioSetorProps {
  setor: Setor | null;
  aoConcluir: () => void;
  aoCancelar: () => void;
}

export function FormularioSetor({ setor, aoConcluir, aoCancelar }: FormularioSetorProps) {
  const criar = useCriarSetor();
  const atualizar = useAtualizarSetor();

  const form = useForm({
    initialValues: { nome: setor?.nome ?? '' },
    validate: schemaResolver(schema, { sync: true }),
  });

  function concluir(mensagem: string) {
    notifications.show({ color: 'green', message: mensagem });
    aoConcluir();
  }

  function salvar(valores: typeof form.values) {
    const dados = schema.parse(valores);

    if (setor) {
      atualizar.mutate({ id: setor.id, dados }, { onSuccess: () => concluir('Setor atualizado') });
    } else {
      criar.mutate(dados, { onSuccess: () => concluir('Setor criado') });
    }
  }

  const erro = criar.error ?? atualizar.error;

  return (
    <form noValidate onSubmit={form.onSubmit(salvar)}>
      <Stack>
        {erro && <MensagemErro erro={erro} titulo="Não foi possível salvar" />}
        <TextInput
          label="Nome do setor"
          placeholder="Ex.: Financeiro"
          description={`De ${NOME_MINIMO} a ${NOME_MAXIMO} letras`}
          maxLength={NOME_MAXIMO}
          withAsterisk
          data-autofocus
          {...form.getInputProps('nome')}
        />
        <Group justify="flex-end" mt="sm">
          <Button variant="default" onClick={aoCancelar}>
            Cancelar
          </Button>
          <Button type="submit" loading={criar.isPending || atualizar.isPending}>
            {setor ? 'Salvar alterações' : 'Criar setor'}
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
