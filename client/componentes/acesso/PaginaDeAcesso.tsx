import { Paper, Text } from '@mantine/core';
import type { ReactNode } from 'react';
import { Logo } from '../layout/Logo';
import estilos from './PaginaDeAcesso.module.css';

interface PaginaDeAcessoProps {
  children: ReactNode;
}

export function PaginaDeAcesso({ children }: PaginaDeAcessoProps) {
  return (
    <div className={estilos.pagina}>
      <header>
        <Logo />
      </header>
      <Paper
        component="main"
        className={`surgir ${estilos.cartao}`}
        shadow="xl"
        p={{ base: 'lg', xs: 'xl' }}
      >
        {children}
      </Paper>
      <Text component="footer" size="xs" c="dimmed">
        DeskPulse © 2026
      </Text>
    </div>
  );
}
