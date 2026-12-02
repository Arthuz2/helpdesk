import { ActionIcon, Tooltip, useComputedColorScheme, useMantineColorScheme } from '@mantine/core';
import { IconMoon, IconSun } from '@tabler/icons-react';
import estilos from './BotaoTema.module.css';

export function BotaoTema() {
  const { toggleColorScheme } = useMantineColorScheme();
  const temaAtual = useComputedColorScheme('dark', { getInitialValueInEffect: false });
  const rotulo = temaAtual === 'dark' ? 'Usar tema claro' : 'Usar tema escuro';
  const Icone = temaAtual === 'dark' ? IconSun : IconMoon;

  return (
    <Tooltip label={rotulo}>
      <ActionIcon variant="subtle" size="lg" onClick={toggleColorScheme} aria-label={rotulo}>
        <Icone key={temaAtual} className={estilos.icone} size={20} aria-hidden />
      </ActionIcon>
    </Tooltip>
  );
}
