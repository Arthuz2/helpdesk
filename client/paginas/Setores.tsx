import {
  Button,
  CloseButton,
  Group,
  Modal,
  SegmentedControl,
  Skeleton,
  Stack,
  TextInput,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconBuilding, IconPlus, IconSearch } from '@tabler/icons-react';
import { useState } from 'react';
import { ListaVazia } from '../componentes/feedback/ListaVazia';
import { MensagemErro } from '../componentes/feedback/MensagemErro';
import { CabecalhoPagina } from '../componentes/layout/CabecalhoPagina';
import { FormularioSetor } from '../componentes/setores/FormularioSetor';
import { ListaDeSetores } from '../componentes/setores/ListaDeSetores';
import { MudarSituacaoDoSetor } from '../componentes/setores/MudarSituacaoDoSetor';
import type { Setor } from '../dominio/setor';
import { useTodosSetores } from '../hooks/useSetores';
import { contemTermo } from '../nucleo/busca';

const LINHAS_ESQUELETO = ['primeira', 'segunda', 'terceira', 'quarta'];

type Situacao = 'ativos' | 'inativos';

export function Setores() {
  const { data: setores, isPending, error, refetch } = useTodosSetores();
  const [situacao, setSituacao] = useState<Situacao>('ativos');
  const [busca, setBusca] = useState('');

  const [emEdicao, setEmEdicao] = useState<Setor | null>(null);
  const [formularioAberto, formulario] = useDisclosure();

  const [emMudanca, setEmMudanca] = useState<Setor | null>(null);
  const [confirmacaoAberta, confirmacao] = useDisclosure();

  function abrirFormulario(setor: Setor | null) {
    setEmEdicao(setor);
    formulario.open();
  }

  function pedirConfirmacao(setor: Setor) {
    setEmMudanca(setor);
    confirmacao.open();
  }

  const ativos = (setores ?? []).filter((setor) => setor.ativo);
  const inativos = (setores ?? []).filter((setor) => !setor.ativo);
  const encontrados = (situacao === 'ativos' ? ativos : inativos).filter((setor) =>
    contemTermo(setor.nome, busca),
  );

  return (
    <Stack gap="lg" maw={960} mx="auto">
      <CabecalhoPagina
        titulo="Setores"
        descricao="As áreas da empresa. Cada usuário pertence a um setor."
      >
        <Button
          leftSection={<IconPlus size={18} aria-hidden />}
          onClick={() => abrirFormulario(null)}
        >
          Novo setor
        </Button>
      </CabecalhoPagina>

      {error && <MensagemErro erro={error} aoTentarDeNovo={() => void refetch()} />}

      {isPending && (
        <Stack component="output" gap="xs" aria-label="Carregando setores">
          {LINHAS_ESQUELETO.map((linha) => (
            <Skeleton key={linha} height={52} radius="md" />
          ))}
        </Stack>
      )}

      {setores && (
        <>
          <Group>
            <TextInput
              flex="1 1 240px"
              aria-label="Buscar setor"
              placeholder="Buscar setor"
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
            <ListaDeSetores
              key={situacao}
              setores={encontrados}
              busca={busca.trim()}
              aoEditar={abrirFormulario}
              aoMudarSituacao={pedirConfirmacao}
            />
          ) : (
            <ListaVazia
              titulo={
                busca
                  ? 'Nenhum setor encontrado'
                  : `Nenhum setor ${situacao === 'ativos' ? 'ativo' : 'inativo'}`
              }
              descricao={busca ? 'Tente buscar por outro nome.' : undefined}
              icone={<IconBuilding size={26} />}
            >
              {busca && (
                <Button variant="light" size="xs" onClick={() => setBusca('')}>
                  Limpar busca
                </Button>
              )}
            </ListaVazia>
          )}
        </>
      )}

      <Modal
        opened={formularioAberto}
        onClose={formulario.close}
        title={emEdicao ? 'Editar setor' : 'Novo setor'}
        centered
      >
        <FormularioSetor
          key={emEdicao?.id ?? 'novo'}
          setor={emEdicao}
          aoConcluir={formulario.close}
          aoCancelar={formulario.close}
        />
      </Modal>

      {emMudanca && (
        <MudarSituacaoDoSetor
          key={`${emMudanca.id}-${emMudanca.ativo}`}
          setor={emMudanca}
          aberto={confirmacaoAberta}
          aoFechar={confirmacao.close}
        />
      )}
    </Stack>
  );
}
