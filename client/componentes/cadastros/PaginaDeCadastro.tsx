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
import { IconPlus, IconSearch } from '@tabler/icons-react';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import type { ItemDeCadastro } from '../../dominio/cadastro';
import { contemTermo } from '../../nucleo/busca';
import { ListaVazia } from '../feedback/ListaVazia';
import { MensagemErro } from '../feedback/MensagemErro';
import { CabecalhoPagina } from '../layout/CabecalhoPagina';
import { FormularioDeCadastro } from './FormularioDeCadastro';
import { ListaDeCadastro } from './ListaDeCadastro';
import { MudarSituacaoDoCadastro } from './MudarSituacaoDoCadastro';
import type { Cadastro } from './tipos';

const LINHAS_ESQUELETO = ['primeira', 'segunda', 'terceira', 'quarta'];

type Situacao = 'ativos' | 'inativos';

interface PaginaDeCadastroProps {
  cadastro: Cadastro;
}

export function PaginaDeCadastro({ cadastro }: PaginaDeCadastroProps) {
  const { textos, chave, api, icone: Icone } = cadastro;
  const {
    data: itens,
    isPending,
    error,
    refetch,
  } = useQuery({ queryKey: [chave, 'todos'], queryFn: api.listarTodos });
  const [situacao, setSituacao] = useState<Situacao>('ativos');
  const [busca, setBusca] = useState('');

  const [emEdicao, setEmEdicao] = useState<ItemDeCadastro | null>(null);
  const [formularioAberto, formulario] = useDisclosure();

  const [emMudanca, setEmMudanca] = useState<ItemDeCadastro | null>(null);
  const [confirmacaoAberta, confirmacao] = useDisclosure();

  function abrirFormulario(item: ItemDeCadastro | null) {
    setEmEdicao(item);
    formulario.open();
  }

  function pedirConfirmacao(item: ItemDeCadastro) {
    setEmMudanca(item);
    confirmacao.open();
  }

  const ativos = (itens ?? []).filter((item) => item.ativo);
  const inativos = (itens ?? []).filter((item) => !item.ativo);
  const encontrados = (situacao === 'ativos' ? ativos : inativos).filter((item) =>
    contemTermo(item.nome, busca),
  );
  const tituloVazio = situacao === 'ativos' ? textos.nenhumAtivo : textos.nenhumInativo;

  return (
    <Stack gap="lg" maw={960} mx="auto">
      <CabecalhoPagina titulo={textos.titulo} descricao={textos.descricao}>
        <Button
          leftSection={<IconPlus size={18} aria-hidden />}
          onClick={() => abrirFormulario(null)}
        >
          {textos.novo}
        </Button>
      </CabecalhoPagina>

      {error && <MensagemErro erro={error} aoTentarDeNovo={() => void refetch()} />}

      {isPending && (
        <Stack component="output" gap="xs" aria-label={textos.carregando}>
          {LINHAS_ESQUELETO.map((linha) => (
            <Skeleton key={linha} height={52} radius="md" />
          ))}
        </Stack>
      )}

      {itens && (
        <>
          <Group>
            <TextInput
              flex="1 1 240px"
              aria-label={textos.buscar}
              placeholder={textos.buscar}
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
                { value: 'ativos', label: `${textos.ativos} (${ativos.length})` },
                { value: 'inativos', label: `${textos.inativos} (${inativos.length})` },
              ]}
            />
          </Group>

          {encontrados.length > 0 ? (
            <ListaDeCadastro
              cadastro={cadastro}
              itens={encontrados}
              busca={busca.trim()}
              aoEditar={abrirFormulario}
              aoMudarSituacao={pedirConfirmacao}
            />
          ) : (
            <ListaVazia
              titulo={busca ? textos.nenhumEncontrado : tituloVazio}
              descricao={busca ? 'Tente buscar por outro nome.' : undefined}
              icone={<Icone size={26} />}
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
        title={emEdicao ? textos.editar : textos.novo}
        centered
      >
        <FormularioDeCadastro
          key={emEdicao?.id ?? 'novo'}
          cadastro={cadastro}
          item={emEdicao}
          aoConcluir={formulario.close}
          aoCancelar={formulario.close}
        />
      </Modal>

      {emMudanca && (
        <MudarSituacaoDoCadastro
          key={`${emMudanca.id}-${emMudanca.ativo}`}
          cadastro={cadastro}
          item={emMudanca}
          aberto={confirmacaoAberta}
          aoFechar={confirmacao.close}
        />
      )}
    </Stack>
  );
}
