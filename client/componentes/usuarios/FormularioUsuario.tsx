import {
  Box,
  Button,
  Group,
  PasswordInput,
  Radio,
  Select,
  Stack,
  Text,
  TextInput,
} from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { z } from 'zod';
import type { DadosUsuario } from '../../api/usuarios';
import { PAPEIS, type Usuario } from '../../dominio/usuario';
import { useSetoresAtivos } from '../../hooks/useSetores';
import { useAtualizarUsuario, useCriarUsuario } from '../../hooks/useUsuarios';
import { MensagemErro } from '../feedback/MensagemErro';
import estilos from './FormularioUsuario.module.css';
import { PAPEIS_DETALHADOS } from './papeis';

const SENHA_MINIMO = 8;

const senhaSchema = z
  .string()
  .min(SENHA_MINIMO, { error: `Use pelo menos ${SENHA_MINIMO} caracteres` })
  .max(256, { error: 'Use no máximo 256 caracteres' });

const novoUsuarioSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(3, { error: 'Use pelo menos 3 letras' })
    .max(120, { error: 'Use no máximo 120 letras' }),
  email: z
    .string()
    .trim()
    .pipe(z.email({ error: 'Digite um e-mail válido' }).max(160, { error: 'E-mail muito longo' })),
  senha: senhaSchema,
  papel: z.enum(PAPEIS),
  setorId: z.string({ error: 'Escolha um setor' }),
});

const edicaoSchema = novoUsuarioSchema.extend({ senha: z.union([z.literal(''), senhaSchema]) });

interface FormularioUsuarioProps {
  usuario: Usuario | null;
  aoConcluir: () => void;
  aoCancelar: () => void;
}

export function FormularioUsuario({ usuario, aoConcluir, aoCancelar }: FormularioUsuarioProps) {
  const setores = useSetoresAtivos();
  const criar = useCriarUsuario();
  const atualizar = useAtualizarUsuario();
  const schema = usuario ? edicaoSchema : novoUsuarioSchema;

  const form = useForm({
    initialValues: {
      nome: usuario?.nome ?? '',
      email: usuario?.email ?? '',
      senha: '',
      papel: usuario?.papel ?? 'SOLICITANTE',
      setorId: usuario ? String(usuario.setor.id) : null,
    },
    validate: schemaResolver(schema, { sync: true }),
  });

  const opcoesDeSetor = (setores.data ?? []).map(({ id, nome }) => ({
    value: String(id),
    label: nome,
  }));

  if (usuario && !usuario.setor.ativo) {
    opcoesDeSetor.push({
      value: String(usuario.setor.id),
      label: `${usuario.setor.nome} (inativo)`,
    });
  }

  function concluir(mensagem: string) {
    notifications.show({ color: 'green', message: mensagem });
    aoConcluir();
  }

  function salvar(valores: typeof form.values) {
    const { senha, setorId, ...dados } = schema.parse(valores);
    const setorEscolhido = Number(setorId);

    if (!usuario) {
      criar.mutate(
        { ...dados, senha, setorId: setorEscolhido },
        { onSuccess: () => concluir('Usuário criado') },
      );
      return;
    }

    const alteracoes: Partial<DadosUsuario> = { ...dados };
    if (senha) alteracoes.senha = senha;
    if (setorEscolhido !== usuario.setor.id) alteracoes.setorId = setorEscolhido;

    atualizar.mutate(
      { id: usuario.id, dados: alteracoes },
      { onSuccess: () => concluir('Usuário atualizado') },
    );
  }

  const erro = criar.error ?? atualizar.error;

  return (
    <form noValidate onSubmit={form.onSubmit(salvar)}>
      <Stack>
        {erro && <MensagemErro erro={erro} titulo="Não foi possível salvar" />}
        <TextInput
          label="Nome completo"
          placeholder="Ex.: Ana Clara Souza"
          withAsterisk
          data-autofocus
          {...form.getInputProps('nome')}
        />
        <TextInput
          type="email"
          label="E-mail"
          placeholder="nome@empresa.com"
          autoComplete="off"
          withAsterisk
          {...form.getInputProps('email')}
        />
        <PasswordInput
          label={usuario ? 'Nova senha (opcional)' : 'Senha inicial'}
          placeholder={
            usuario ? 'Deixe em branco para manter' : `Mínimo de ${SENHA_MINIMO} caracteres`
          }
          autoComplete="new-password"
          withAsterisk={!usuario}
          visibilityToggleButtonProps={{ 'aria-label': 'Mostrar ou esconder a senha' }}
          {...form.getInputProps('senha')}
        />
        <Radio.Group label="Perfil" withAsterisk {...form.getInputProps('papel')}>
          <Stack gap="xs" mt={6}>
            {PAPEIS_DETALHADOS.map(({ papel, rotulo, descricao, icone: Icone }) => (
              <Radio.Card key={papel} value={papel} className={estilos.perfil} aria-label={rotulo}>
                <Group wrap="nowrap">
                  <Icone size={20} aria-hidden />
                  <Box flex={1}>
                    <Text size="sm" fw={600}>
                      {rotulo}
                    </Text>
                    <Text size="xs" c="dimmed">
                      {descricao}
                    </Text>
                  </Box>
                  <Radio.Indicator />
                </Group>
              </Radio.Card>
            ))}
          </Stack>
        </Radio.Group>
        <Select
          label="Setor"
          placeholder={setores.isPending ? 'Carregando setores...' : 'Escolha um setor'}
          data={opcoesDeSetor}
          allowDeselect={false}
          searchable
          nothingFoundMessage="Nenhum setor encontrado"
          withAsterisk
          {...form.getInputProps('setorId')}
        />
        {setores.error && (
          <MensagemErro erro={setores.error} aoTentarDeNovo={() => void setores.refetch()} />
        )}
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={aoCancelar}>
            Cancelar
          </Button>
          <Button type="submit" loading={criar.isPending || atualizar.isPending}>
            {usuario ? 'Salvar alterações' : 'Criar usuário'}
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
