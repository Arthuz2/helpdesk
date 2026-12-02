import { Avatar, Group, Menu, Text, UnstyledButton } from '@mantine/core';
import { IconChevronDown, IconLogout } from '@tabler/icons-react';
import { ROTULO_PAPEL, type Usuario } from '../../dominio/usuario';
import estilos from './Layout.module.css';

interface MenuDaContaProps {
  usuario: Usuario;
  aoSair: () => void;
}

export function MenuDaConta({ usuario, aoSair }: MenuDaContaProps) {
  return (
    <Menu
      position="bottom-end"
      width={240}
      shadow="lg"
      transitionProps={{ transition: 'pop-top-right' }}
    >
      <Menu.Target>
        <UnstyledButton className={estilos.conta} aria-label={`Conta de ${usuario.nome}`}>
          <Group gap="xs" wrap="nowrap">
            <Avatar name={usuario.nome} color="initials" size={34} />
            <Text size="sm" fw={500} truncate maw={160} visibleFrom="sm">
              {usuario.nome}
            </Text>
            <IconChevronDown size={16} aria-hidden />
          </Group>
        </UnstyledButton>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>
          <Text size="sm" fw={600} c="var(--mantine-color-text)" truncate>
            {usuario.nome}
          </Text>
          <Text size="xs" truncate>
            {usuario.email}
          </Text>
          <Text size="xs">
            {ROTULO_PAPEL[usuario.papel]} · {usuario.setor.nome}
          </Text>
        </Menu.Label>
        <Menu.Divider />
        <Menu.Item color="red" leftSection={<IconLogout size={16} aria-hidden />} onClick={aoSair}>
          Sair
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
