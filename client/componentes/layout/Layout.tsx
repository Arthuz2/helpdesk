import {
  ActionIcon,
  AppShell,
  Burger,
  Button,
  Group,
  ScrollArea,
  Tooltip,
  VisuallyHidden,
} from '@mantine/core';
import { useDisclosure, useLocalStorage } from '@mantine/hooks';
import {
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconPlus,
} from '@tabler/icons-react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router';
import { CAMINHOS } from '../../nucleo/caminhos';
import { surgir } from '../../nucleo/surgir';
import { useSessao } from '../../sessao/useSessao';
import { BotaoTema } from './BotaoTema';
import estilos from './Layout.module.css';
import { Logo } from './Logo';
import { MenuDaConta } from './MenuDaConta';
import { Navegacao } from './Navegacao';

const LARGURA_ABERTA = 264;
const LARGURA_RECOLHIDA = 76;
const ROTULO_NOVO_CHAMADO = 'Novo chamado';

export function Layout() {
  const { usuario, sair } = useSessao();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [menuAberto, menu] = useDisclosure();
  const [recolhida, setRecolhida] = useLocalStorage({
    key: 'deskpulse.menu-recolhido',
    defaultValue: false,
    getInitialValueInEffect: false,
  });

  if (!usuario) return null;

  const compacta = recolhida && !menuAberto;
  const IconeRecolher = recolhida ? IconLayoutSidebarLeftExpand : IconLayoutSidebarLeftCollapse;
  const rotuloRecolher = recolhida ? 'Expandir menu' : 'Recolher menu';

  const aoSair = () => {
    sair();
    void navigate(CAMINHOS.login, { replace: true });
  };

  return (
    <AppShell
      layout="alt"
      header={{ height: 64 }}
      navbar={{
        width: { base: LARGURA_ABERTA, sm: recolhida ? LARGURA_RECOLHIDA : LARGURA_ABERTA },
        breakpoint: 'sm',
        collapsed: { mobile: !menuAberto },
      }}
      padding={{ base: 'md', sm: 'xl' }}
    >
      <AppShell.Header className={estilos.topo}>
        <Group h="100%" px="md" justify="space-between" wrap="nowrap">
          <Group gap="sm" wrap="nowrap">
            <Burger
              hiddenFrom="sm"
              opened={menuAberto}
              onClick={menu.toggle}
              size="sm"
              aria-label="Abrir menu"
              aria-expanded={menuAberto}
            />
            <Tooltip label={rotuloRecolher}>
              <ActionIcon
                variant="subtle"
                size="lg"
                visibleFrom="sm"
                onClick={() => setRecolhida(!recolhida)}
                aria-label={rotuloRecolher}
              >
                <IconeRecolher size={20} aria-hidden />
              </ActionIcon>
            </Tooltip>
          </Group>
          <Group gap="xs" wrap="nowrap">
            <BotaoTema />
            <MenuDaConta usuario={usuario} aoSair={aoSair} />
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar className={estilos.navegacao} aria-label="Menu principal">
        <AppShell.Section p="md" pb={0}>
          <Group justify={compacta ? 'center' : 'space-between'} wrap="nowrap" mih={36}>
            <Logo compacta={compacta} />
            <Burger
              opened
              onClick={menu.close}
              hiddenFrom="sm"
              size="sm"
              aria-label="Fechar menu"
            />
          </Group>
          <Tooltip label={ROTULO_NOVO_CHAMADO} position="right" disabled={!compacta}>
            <Button
              component={Link}
              to={CAMINHOS.abrirChamado}
              onClick={menu.close}
              leftSection={compacta ? undefined : <IconPlus size={18} aria-hidden />}
              fullWidth
              mt="lg"
              px={compacta ? 0 : undefined}
            >
              {compacta ? (
                <>
                  <IconPlus size={18} aria-hidden />
                  <VisuallyHidden>{ROTULO_NOVO_CHAMADO}</VisuallyHidden>
                </>
              ) : (
                ROTULO_NOVO_CHAMADO
              )}
            </Button>
          </Tooltip>
        </AppShell.Section>

        <AppShell.Section grow component={ScrollArea} p="sm" pt={0}>
          <Navegacao papel={usuario.papel} recolhida={compacta} aoNavegar={menu.close} />
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main className={estilos.principal}>
        <div key={pathname} {...surgir()}>
          <Outlet />
        </div>
      </AppShell.Main>
    </AppShell>
  );
}
