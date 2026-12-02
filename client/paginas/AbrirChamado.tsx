import { Stack } from '@mantine/core';
import { ChamadoAberto } from '../componentes/chamados/ChamadoAberto';
import { FormularioAbrirChamado } from '../componentes/chamados/FormularioAbrirChamado';
import { CabecalhoPagina } from '../componentes/layout/CabecalhoPagina';
import { useAbrirChamado } from '../hooks/useAbrirChamado';
import { useSessao } from '../sessao/useSessao';

export function AbrirChamado() {
  const { usuario } = useSessao();
  const abertura = useAbrirChamado();

  if (!usuario) return null;

  return (
    <Stack gap="lg" maw={820} mx="auto">
      <CabecalhoPagina
        titulo="Abrir chamado"
        descricao="Conte o que está acontecendo. Quanto mais detalhes, mais rápido o atendimento."
      />
      {abertura.data ? (
        <ChamadoAberto chamado={abertura.data} aoAbrirOutro={abertura.reset} />
      ) : (
        <FormularioAbrirChamado
          solicitante={usuario}
          enviando={abertura.isPending}
          erro={abertura.error}
          aoEnviar={(dados) => abertura.mutate(dados)}
        />
      )}
    </Stack>
  );
}
