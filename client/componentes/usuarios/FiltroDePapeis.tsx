import { Fieldset, Group, SimpleGrid, Text, ThemeIcon, UnstyledButton } from '@mantine/core';
import { IconUsers } from '@tabler/icons-react';
import type { Papel, Usuario } from '../../dominio/usuario';
import estilos from './FiltroDePapeis.module.css';
import { PAPEIS_DETALHADOS } from './papeis';

interface FiltroDePapeisProps {
  usuarios: Usuario[];
  selecionado: Papel | null;
  aoSelecionar: (papel: Papel | null) => void;
}

export function FiltroDePapeis({ usuarios, selecionado, aoSelecionar }: FiltroDePapeisProps) {
  const filtros = [
    { papel: null, plural: 'Todos', cor: 'gray', icone: IconUsers, total: usuarios.length },
    ...PAPEIS_DETALHADOS.map(({ papel, plural, cor, icone }) => ({
      papel,
      plural,
      cor,
      icone,
      total: usuarios.filter((usuario) => usuario.papel === papel).length,
    })),
  ];

  return (
    <Fieldset variant="unstyled" aria-label="Filtrar por perfil">
      <SimpleGrid cols={{ base: 2, md: 4 }}>
        {filtros.map(({ papel, plural, cor, icone: Icone, total }) => (
          <UnstyledButton
            key={plural}
            className={estilos.filtro}
            style={{ '--cor': `var(--mantine-color-${cor}-filled)` }}
            aria-pressed={selecionado === papel}
            onClick={() => aoSelecionar(papel)}
          >
            <Group justify="space-between" wrap="nowrap" align="flex-start">
              <div>
                <span className={estilos.total}>{total}</span>
                <Text size="sm" c="dimmed">
                  {plural}
                </Text>
              </div>
              <ThemeIcon variant="light" color={cor} size={38} visibleFrom="xs">
                <Icone size={20} aria-hidden />
              </ThemeIcon>
            </Group>
          </UnstyledButton>
        ))}
      </SimpleGrid>
    </Fieldset>
  );
}
