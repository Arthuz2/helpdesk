import { Navigate } from 'react-router';
import { paginaInicial } from '../nucleo/caminhos';
import { useSessao } from '../sessao/useSessao';

export function PaginaInicial() {
  const { usuario } = useSessao();

  return usuario ? <Navigate to={paginaInicial(usuario.papel)} replace /> : null;
}
