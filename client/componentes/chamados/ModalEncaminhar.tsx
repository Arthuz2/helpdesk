import { Button, Group, Modal, Select, Stack, Text, Textarea } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { z } from 'zod';
import type { DadosEncaminharChamado } from '../../api/chamados';
import type { Tecnico } from '../../dominio/chamado';
import { useTecnicos } from '../../hooks/useTecnicos';
import { MensagemErro } from '../feedback/MensagemErro';

const schema = z.object({
  tecnicoId: z.string({ error: 'Escolha um técnico' }),
  comentario: z.string().trim().min(1, { error: 'Explique por que está encaminhando' }),
});

interface ModalEncaminharProps {
  aberto: boolean;
  idDoUsuarioLogado: number;
  enviando: boolean;
  erro: unknown;
  aoEnviar: (dados: DadosEncaminharChamado, tecnico: Tecnico) => void;
  aoFechar: () => void;
}

export function ModalEncaminhar({
  aberto,
  idDoUsuarioLogado,
  enviando,
  erro,
  aoEnviar,
  aoFechar,
}: ModalEncaminharProps) {
  const tecnicos = useTecnicos(aberto);
  const outrosTecnicos = (tecnicos.data ?? []).filter(
    ({ usuario }) => usuario.id !== idDoUsuarioLogado,
  );

  const form = useForm({
    initialValues: { tecnicoId: null as string | null, comentario: '' },
    validate: schemaResolver(schema, { sync: true }),
  });

  function enviar(valores: typeof form.values) {
    const dados = schema.parse(valores);
    const tecnico = outrosTecnicos.find(({ id }) => String(id) === dados.tecnicoId);
    if (tecnico) {
      aoEnviar({ tecnicoId: tecnico.id, comentario: dados.comentario }, tecnico);
    }
  }

  function textoDoCampo() {
    if (tecnicos.isPending) {
      return 'Carregando técnicos...';
    }
    return outrosTecnicos.length > 0 ? 'Escolha quem vai atender' : 'Nenhum outro técnico ativo';
  }

  return (
    <Modal
      opened={aberto}
      onClose={aoFechar}
      onExitTransitionEnd={form.reset}
      title="Encaminhar chamado"
      centered
      size="lg"
    >
      <form noValidate onSubmit={form.onSubmit(enviar)}>
        <Stack>
          <Text size="sm" c="dimmed">
            O chamado continua em atendimento, mas passa a ser do técnico escolhido.
          </Text>
          {Boolean(erro) && <MensagemErro erro={erro} titulo="Não foi possível encaminhar" />}
          {tecnicos.error && (
            <MensagemErro erro={tecnicos.error} aoTentarDeNovo={() => void tecnicos.refetch()} />
          )}
          <Select
            label="Técnico"
            placeholder={textoDoCampo()}
            data={outrosTecnicos.map(({ id, usuario }) => ({
              value: String(id),
              label: usuario.nome,
            }))}
            disabled={outrosTecnicos.length === 0}
            allowDeselect={false}
            searchable
            nothingFoundMessage="Nenhum técnico encontrado"
            withAsterisk
            data-autofocus
            {...form.getInputProps('tecnicoId')}
          />
          <Textarea
            label="Comentário"
            placeholder="Ex.: A Bruna cuida das impressoras do 2º andar."
            autosize
            minRows={3}
            maxRows={8}
            withAsterisk
            {...form.getInputProps('comentario')}
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={aoFechar} disabled={enviando}>
              Cancelar
            </Button>
            <Button type="submit" loading={enviando}>
              Encaminhar
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
