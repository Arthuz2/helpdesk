import { Group, Text } from '@mantine/core';
import { IconActivityHeartbeat } from '@tabler/icons-react';
import estilos from './Logo.module.css';

interface LogoProps {
  compacta?: boolean;
}

export function Logo({ compacta = false }: LogoProps) {
  return (
    <Group gap="xs" wrap="nowrap">
      <div className={estilos.marca}>
        <IconActivityHeartbeat size={22} aria-hidden />
      </div>
      {!compacta && (
        <Text ff="heading" fw={700} size="lg">
          Desk
          <Text span inherit c="var(--mantine-color-anchor)">
            Pulse
          </Text>
        </Text>
      )}
    </Group>
  );
}
