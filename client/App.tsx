import { BrowserRouter, Route, Routes } from 'react-router';
import { CAMINHOS } from './nucleo/caminhos';
import { Layout } from './componentes/layout/Layout';
import { RotaProtegida } from './componentes/layout/RotaProtegida';
import { AbrirChamado } from './paginas/AbrirChamado';
import { Categorias } from './paginas/Categorias';
import { Chamado } from './paginas/Chamado';
import { EmBreve } from './paginas/EmBreve';
import { Fila } from './paginas/Fila';
import { Login } from './paginas/Login';
import { Pesquisa } from './paginas/Pesquisa';
import { MeusChamados } from './paginas/MeusChamados';
import { NaoEncontrada } from './paginas/NaoEncontrada';
import { PaginaInicial } from './paginas/PaginaInicial';
import { Setores } from './paginas/Setores';
import { Usuarios } from './paginas/Usuarios';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={CAMINHOS.login} element={<Login />} />

        <Route element={<RotaProtegida />}>
          <Route element={<Layout />}>
            <Route index element={<PaginaInicial />} />
            <Route path={CAMINHOS.abrirChamado} element={<AbrirChamado />} />
            <Route path={CAMINHOS.meusChamados} element={<MeusChamados />} />
            <Route path="/chamados/:id" element={<Chamado />} />

            <Route element={<RotaProtegida perfis={['TECNICO', 'ADMIN']} />}>
              <Route path={CAMINHOS.fila} element={<Fila />} />
              <Route path={CAMINHOS.pesquisa} element={<Pesquisa />} />
            </Route>

            <Route element={<RotaProtegida perfis={['ADMIN']} />}>
              <Route path={CAMINHOS.dashboard} element={<EmBreve titulo="Dashboard" />} />
              <Route path={CAMINHOS.usuarios} element={<Usuarios />} />
              <Route path={CAMINHOS.setores} element={<Setores />} />
              <Route path={CAMINHOS.categorias} element={<Categorias />} />
            </Route>

            <Route path="*" element={<NaoEncontrada />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
