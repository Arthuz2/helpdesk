import {
  Button,
  CloseButton,
  Group,
  Modal,
  SegmentedControl,
  SimpleGrid,
  Skeleton,
  Stack,
  TextInput,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconSearch, IconUserPlus, IconUsers } from '@tabler/icons-react';
import { useState } from 'react';
import { ListaVazia } from '../componentes/feedback/ListaVazia';
import { MensagemErro } from '../componentes/feedback/MensagemErro';
import { CabecalhoPagina } from '../componentes/layout/CabecalhoPagina';
import { FiltroDePapeis } from '../componentes/usuarios/FiltroDePapeis';
import { FormularioUsuario } from '../componentes/usuarios/FormularioUsuario';
import { ListaDeUsuarios } from '../componentes/usuarios/ListaDeUsuarios';
import { MudarSituacaoDoUsuario } from '../componentes/usuarios/MudarSituacaoDoUsuario';
import type { Papel, Usuario } from '../dominio/usuario';
import { useUsuarios } from '../hooks/useUsuarios';
import { contemTermo } from '../nucleo/busca';
import { useSessao } from '../sessao/useSessao';

const CARTOES_ESQUELETO = ['todos', 'solicitantes', 'tecnicos', 'administradores'];
const LINHAS_ESQUELETO = ['primeira', 'segunda', 'terceira', 'quarta', 'quinta'];

type Situacao = 'ativos' | 'inativos';

export function Usuarios() {
  const { usuario: usuarioLogado } = useSessao();
  const { data: usuarios, isPending, error, refetch } = useUsuarios();

  const [situacao, setSituacao] = useState<Situacao>('ativos');
  const [busca, setBusca] = useState('');
  const [papel, setPapel] = useState<Papel | null>(null);

  const [emEdicao, setEmEdicao] = useState<Usuario | null>(null);
  const [formularioAberto, formulario] = useDisclosure();

  const [emMudanca, setEmMudanca] = useState<Usuario | null>(null);
  const [confirmacaoAberta, confirmacao] = useDisclosure();

  function abrirFormulario(usuario: Usuario | null) {
    setEmEdicao(usuario);
    formulario.open();
  }

  function pedirConfirmacao(usuario: Usuario) {
    setEmMudanca(usuario);
    confirmacao.open();
  }

  function limparFiltros() {
    setBusca('');
    setPapel(null);
  }

  const ativos = (usuarios ?? []).filter((usuario) => usuario.ativo);
  const inativos = (usuarios ?? []).filter((usuario) => !usuario.ativo);
  const daSituacao = situacao === 'ativos' ? ativos : inativos;
  const encontrados = daSituacao.filter(
    (usuario) =>
      (!papel || usuario.papel === papel) &&
      (contemTermo(usuario.nome, busca) || contemTermo(usuario.email, busca)),
  );

  return (
    <Stack gap="lg" maw={1200} mx="auto">
      <CabecalhoPagina
        titulo="Usuários"
        descricao="Crie acessos, ajuste perfis e desative quem saiu."
      >
        <Button
          leftSection={<IconUserPlus size={18} aria-hidden />}
          onClick={() => abrirFormulario(null)}
        >
          Novo usuário
        </Button>
      </CabecalhoPagina>

      {error && <MensagemErro erro={error} aoTentarDeNovo={() => void refetch()} />}

      {isPending && (
        <Stack component="output" gap="lg" aria-label="Carregando usuários">
          <SimpleGrid cols={{ base: 2, md: 4 }}>
            {CARTOES_ESQUELETO.map((cartao) => (
              <Skeleton key={cartao} height={88} radius="lg" />
            ))}
          </SimpleGrid>
          <Stack gap="xs">
            {LINHAS_ESQUELETO.map((linha) => (
              <Skeleton key={linha} height={56} radius="md" />
            ))}
          </Stack>
        </Stack>
      )}

      {usuarios && (
        <>
          <FiltroDePapeis usuarios={daSituacao} selecionado={papel} aoSelecionar={setPapel} />

          <Group>
            <TextInput
              flex="1 1 240px"
              aria-label="Buscar por nome ou e-mail"
              placeholder="Buscar por nome ou e-mail"
              leftSection={<IconSearch size={16} aria-hidden />}
              rightSection={
                busca && (
                  <CloseButton size="sm" aria-label="Limpar busca" onClick={() => setBusca('')} />
                )
              }
              value={busca}
              onChange={(evento) => setBusca(evento.currentTarget.value)}
            />
            <SegmentedControl
              aria-label="Situação"
              value={situacao}
              onChange={(valor) => setSituacao(valor === 'inativos' ? 'inativos' : 'ativos')}
              data={[
                { value: 'ativos', label: `Ativos (${ativos.length})` },
                { value: 'inativos', label: `Inativos (${inativos.length})` },
              ]}
            />
          </Group>

          {encontrados.length > 0 ? (
            <ListaDeUsuarios
              usuarios={encontrados}
              busca={busca.trim()}
              idDoUsuarioLogado={usuarioLogado?.id}
              aoEditar={abrirFormulario}
              aoMudarSituacao={pedirConfirmacao}
            />
          ) : (
            <ListaVazia
              titulo="Nenhum usuário encontrado"
              descricao={busca || papel ? 'Tente mudar a busca ou o perfil.' : undefined}
              icone={<IconUsers size={26} />}
            >
              {(busca || papel) && (
                <Button variant="light" size="xs" onClick={limparFiltros}>
                  Limpar filtros
                </Button>
              )}
            </ListaVazia>
          )}
        </>
      )}

      <Modal
        opened={formularioAberto}
        onClose={formulario.close}
        title={emEdicao ? 'Editar usuário' : 'Novo usuário'}
        size="lg"
        centered
        closeOnClickOutside={false}
      >
        <FormularioUsuario
          key={emEdicao?.id ?? 'novo'}
          usuario={emEdicao}
          aoConcluir={formulario.close}
          aoCancelar={formulario.close}
        />
      </Modal>

      {emMudanca && (
        <MudarSituacaoDoUsuario
          key={`${emMudanca.id}-${emMudanca.ativo}`}
          usuario={emMudanca}
          aberto={confirmacaoAberta}
          aoFechar={confirmacao.close}
        />
      )}
    </Stack>
  );
}
