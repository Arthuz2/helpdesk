import { Button, Group, Modal, Stack, Text, Textarea } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { z } from 'zod';
import { MensagemErro } from '../feedback/MensagemErro';

const schema = z.object({
  comentario: z.string().trim().min(1, { error: 'Escreva um comentário' }),
});

interface ModalDeComentarioProps {
  aberto: boolean;
  titulo: string;
  descricao: string;
  rotulo: string;
  placeholder: string;
  textoConfirmar: string;
  cor?: string;
  enviando: boolean;
  erro: unknown;
  aoEnviar: (comentario: string) => void;
  aoFechar: () => void;
}

export function ModalDeComentario({
  aberto,
  titulo,
  descricao,
  rotulo,
  placeholder,
  textoConfirmar,
  cor,
  enviando,
  erro,
  aoEnviar,
  aoFechar,
}: ModalDeComentarioProps) {
  const form = useForm({
    initialValues: { comentario: '' },
    validate: schemaResolver(schema, { sync: true }),
  });

  return (
    <Modal
      opened={aberto}
      onClose={aoFechar}
      onExitTransitionEnd={form.reset}
      title={titulo}
      centered
      size="lg"
    >
      <form
        noValidate
        onSubmit={form.onSubmit((valores) => aoEnviar(schema.parse(valores).comentario))}
      >
        <Stack>
          <Text size="sm" c="dimmed">
            {descricao}
          </Text>
          {Boolean(erro) && <MensagemErro erro={erro} titulo="Não foi possível concluir" />}
          <Textarea
            label={rotulo}
            placeholder={placeholder}
            autosize
            minRows={4}
            maxRows={10}
            withAsterisk
            data-autofocus
            {...form.getInputProps('comentario')}
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={aoFechar} disabled={enviando}>
              Cancelar
            </Button>
            <Button type="submit" color={cor} loading={enviando}>
              {textoConfirmar}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
