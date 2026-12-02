import { Button, Group, Stack, TextInput } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { z } from 'zod';
import type { DadosDeCadastro, ItemDeCadastro } from '../../dominio/cadastro';
import { useAcaoDeCadastro } from '../../hooks/useAcaoDeCadastro';
import { MensagemErro } from '../feedback/MensagemErro';
import type { Cadastro } from './tipos';

const NOME_MINIMO = 2;
const NOME_MAXIMO = 80;

const schema = z.object({
  nome: z
    .string()
    .trim()
    .min(NOME_MINIMO, { error: `Use pelo menos ${NOME_MINIMO} letras` })
    .max(NOME_MAXIMO, { error: `Use no máximo ${NOME_MAXIMO} letras` }),
});

interface FormularioDeCadastroProps {
  cadastro: Cadastro;
  item: ItemDeCadastro | null;
  aoConcluir: () => void;
  aoCancelar: () => void;
}

export function FormularioDeCadastro({
  cadastro: { textos, chave, api },
  item,
  aoConcluir,
  aoCancelar,
}: FormularioDeCadastroProps) {
  const criar = useAcaoDeCadastro(chave, api.criar);
  const atualizar = useAcaoDeCadastro(
    chave,
    ({ id, dados }: { id: number; dados: DadosDeCadastro }) => api.atualizar(id, dados),
  );

  const form = useForm({
    initialValues: { nome: item?.nome ?? '' },
    validate: schemaResolver(schema, { sync: true }),
  });

  function concluir(mensagem: string) {
    notifications.show({ color: 'green', message: mensagem });
    aoConcluir();
  }

  function salvar(valores: typeof form.values) {
    const dados = schema.parse(valores);

    if (item) {
      atualizar.mutate({ id: item.id, dados }, { onSuccess: () => concluir(textos.atualizado) });
    } else {
      criar.mutate(dados, { onSuccess: () => concluir(textos.criado) });
    }
  }

  const erro = criar.error ?? atualizar.error;

  return (
    <form noValidate onSubmit={form.onSubmit(salvar)}>
      <Stack>
        {erro && <MensagemErro erro={erro} titulo="Não foi possível salvar" />}
        <TextInput
          label={textos.rotuloNome}
          placeholder={textos.exemploNome}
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
            {item ? 'Salvar alterações' : textos.criar}
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
