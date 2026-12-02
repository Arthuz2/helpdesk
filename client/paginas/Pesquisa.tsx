import { Group, Pagination, Skeleton, Stack, Text } from '@mantine/core';
import { IconSearchOff } from '@tabler/icons-react';
import { useSearchParams } from 'react-router';
import type { FiltrosDaPesquisa } from '../api/chamados';
import { ListaVazia } from '../componentes/feedback/ListaVazia';
import { MensagemErro } from '../componentes/feedback/MensagemErro';
import { CabecalhoPagina } from '../componentes/layout/CabecalhoPagina';
import {
  lerFiltros,
  paraParametros,
  semPagina,
  temFiltro,
} from '../componentes/pesquisa/filtrosDaUrl';
import { FormularioDePesquisa } from '../componentes/pesquisa/FormularioDePesquisa';
import { TabelaDeChamados } from '../componentes/pesquisa/TabelaDeChamados';
import { usePesquisaChamados } from '../hooks/usePesquisaChamados';

function textoDoTotal(total: number) {
  if (total === 1) {
    return '1 chamado encontrado';
  }
  return `${total.toLocaleString('pt-BR')} chamados encontrados`;
}

export function Pesquisa() {
  const [parametros, setParametros] = useSearchParams();
  const filtros = lerFiltros(parametros);
  const pesquisa = usePesquisaChamados(filtros);
  const filtrado = temFiltro(filtros);

  function pesquisar(novos: FiltrosDaPesquisa) {
    setParametros(paraParametros(novos));
  }

  function mudarPagina(pagina: number) {
    setParametros(paraParametros({ ...filtros, pagina: pagina > 1 ? pagina : undefined }));
    window.scrollTo({ top: 0 });
  }

  const resultado = pesquisa.data;
  const totalDePaginas = resultado ? Math.ceil(resultado.total / resultado.porPagina) : 0;

  return (
    <Stack gap="lg" maw={1400} mx="auto">
      <CabecalhoPagina
        titulo="Pesquisa"
        descricao="Encontre qualquer chamado pelo título, status, prioridade, setor, técnico ou período."
      />

      <FormularioDePesquisa
        key={paraParametros(semPagina(filtros)).toString()}
        filtros={filtros}
        podeLimpar={filtrado}
        aoPesquisar={pesquisar}
        aoLimpar={() => setParametros(new URLSearchParams())}
      />

      {pesquisa.error && (
        <MensagemErro erro={pesquisa.error} aoTentarDeNovo={() => void pesquisa.refetch()} />
      )}

      {pesquisa.isPending && (
        <Stack component="output" gap="sm" aria-label="Carregando chamados">
          <Skeleton height={20} width={180} />
          <Skeleton height={360} radius="lg" />
        </Stack>
      )}

      {resultado && resultado.total === 0 && (
        <ListaVazia
          titulo="Nenhum chamado encontrado"
          descricao={
            filtrado
              ? 'Tente tirar algum filtro ou mudar o período.'
              : 'Ainda não há chamados abertos no sistema.'
          }
          icone={<IconSearchOff size={26} />}
        />
      )}

      {resultado && resultado.total > 0 && (
        <Stack gap="sm" style={{ opacity: pesquisa.isPlaceholderData ? 0.6 : 1 }}>
          <Text size="sm" c="dimmed" aria-live="polite">
            {textoDoTotal(resultado.total)}
          </Text>
          <TabelaDeChamados chamados={resultado.itens} />
          {totalDePaginas > 1 && (
            <Group justify="center" mt="sm">
              <Pagination
                total={totalDePaginas}
                value={resultado.pagina}
                onChange={mudarPagina}
                getControlProps={(controle) => ({
                  'aria-label': controle === 'next' ? 'Próxima página' : 'Página anterior',
                })}
              />
            </Group>
          )}
        </Stack>
      )}
    </Stack>
  );
}
