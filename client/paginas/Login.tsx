import { Alert, Box, Button, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { IconArrowRight, IconClock, IconKey, IconMail } from '@tabler/icons-react';
import { useMutation } from '@tanstack/react-query';
import { Navigate, useLocation, useNavigate } from 'react-router';
import { z } from 'zod';
import { VitrineDeAcesso } from '../componentes/acesso/VitrineDeAcesso';
import { MensagemErro } from '../componentes/feedback/MensagemErro';
import { Logo } from '../componentes/layout/Logo';
import { paginaInicial } from '../nucleo/caminhos';
import { surgir } from '../nucleo/surgir';
import { useSessao } from '../sessao/useSessao';
import estilos from './Login.module.css';

const schema = z.object({
  email: z
    .string()
    .trim()
    .pipe(z.email({ error: 'Digite um e-mail válido' })),
  senha: z.string().min(1, { error: 'Digite sua senha' }),
});

function destinoSalvo(estado: unknown) {
  if (typeof estado === 'object' && estado !== null && 'de' in estado) {
    return typeof estado.de === 'string' ? estado.de : undefined;
  }

  return undefined;
}

export function Login() {
  const { usuario, expirou, entrar } = useSessao();
  const navigate = useNavigate();
  const destino = destinoSalvo(useLocation().state);

  const form = useForm({
    initialValues: { email: '', senha: '' },
    validate: schemaResolver(schema, { sync: true }),
  });

  const acesso = useMutation({
    mutationFn: entrar,
    onSuccess: (usuarioLogado) => {
      void navigate(destino ?? paginaInicial(usuarioLogado.papel), { replace: true });
    },
  });

  if (usuario && !acesso.isPending) {
    return <Navigate to={destino ?? paginaInicial(usuario.papel)} replace />;
  }

  return (
    <div className={estilos.pagina}>
      <VitrineDeAcesso className={estilos.vitrine} />
      <main className={estilos.acesso}>
        <Stack className={estilos.formulario} gap="lg">
          <Box hiddenFrom="md" mb="md">
            <Logo />
          </Box>
          <div {...surgir(0)}>
            <Title order={1}>Boas-vindas de volta</Title>
            <Text c="dimmed">Entre com seu e-mail e senha para acessar os chamados.</Text>
          </div>

          {acesso.isError ? (
            <div key={acesso.submittedAt} className={estilos.tremer}>
              <MensagemErro erro={acesso.error} titulo="Não foi possível entrar" />
            </div>
          ) : (
            expirou && (
              <Alert color="yellow" icon={<IconClock aria-hidden />}>
                Sua sessão expirou. Entre de novo para continuar.
              </Alert>
            )
          )}

          <form
            noValidate
            onSubmit={form.onSubmit((valores) => acesso.mutate(valores))}
            {...surgir(1)}
          >
            <Stack>
              <TextInput
                type="email"
                label="E-mail"
                placeholder="voce@empresa.com"
                autoComplete="username"
                size="md"
                leftSection={<IconMail size={18} aria-hidden />}
                {...form.getInputProps('email')}
              />
              <PasswordInput
                label="Senha"
                placeholder="Sua senha"
                autoComplete="current-password"
                size="md"
                leftSection={<IconKey size={18} aria-hidden />}
                visibilityToggleButtonProps={{ 'aria-label': 'Mostrar ou esconder a senha' }}
                {...form.getInputProps('senha')}
              />
              <Button
                type="submit"
                size="md"
                fullWidth
                mt="xs"
                loading={acesso.isPending}
                rightSection={<IconArrowRight className={estilos.seta} size={18} aria-hidden />}
              >
                Entrar
              </Button>
            </Stack>
          </form>

          <Text size="sm" c="dimmed" {...surgir(2)}>
            Ainda não tem acesso ou esqueceu a senha? Fale com o administrador.
          </Text>
        </Stack>
      </main>
    </div>
  );
}
