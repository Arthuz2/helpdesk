import { Navigate, Outlet, useLocation } from 'react-router';
import type { Papel } from '../../dominio/usuario';
import { CAMINHOS } from '../../nucleo/caminhos';
import { useSessao } from '../../sessao/useSessao';
import { FalhaAoCarregarConta } from '../acesso/FalhaAoCarregarConta';
import { Carregando } from '../feedback/Carregando';
import { SemAcesso } from '../feedback/SemAcesso';

interface RotaProtegidaProps {
  perfis?: Papel[];
}

export function RotaProtegida({ perfis }: RotaProtegidaProps) {
  const { usuario, carregando, erro, sair, tentarDeNovo } = useSessao();
  const local = useLocation();

  if (carregando) {
    return <Carregando texto="Carregando sua conta" />;
  }
  if (!usuario && erro) {
    return <FalhaAoCarregarConta erro={erro} aoSair={sair} aoTentarDeNovo={tentarDeNovo} />;
  }
  if (!usuario) {
    return <Navigate to={CAMINHOS.login} replace state={{ de: local.pathname + local.search }} />;
  }
  if (perfis && !perfis.includes(usuario.papel)) {
    return <SemAcesso />;
  }

  return <Outlet />;
}
