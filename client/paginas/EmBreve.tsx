import { IconHammer } from '@tabler/icons-react';
import { ListaVazia } from '../componentes/feedback/ListaVazia';
import { CabecalhoPagina } from '../componentes/layout/CabecalhoPagina';

interface EmBreveProps {
  titulo: string;
}

export function EmBreve({ titulo }: EmBreveProps) {
  return (
    <>
      <CabecalhoPagina titulo={titulo} />
      <ListaVazia
        titulo="Tela em construção"
        descricao="Esta tela ainda vai ser feita."
        icone={<IconHammer size={26} />}
      />
    </>
  );
}
