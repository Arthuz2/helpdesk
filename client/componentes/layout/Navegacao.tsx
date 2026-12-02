import { Badge, NavLink, Text, Tooltip } from '@mantine/core';
import { Link, useLocation } from 'react-router';
import type { Papel } from '../../dominio/usuario';
import { secoesDoPerfil } from './itensMenu';
import estilos from './Layout.module.css';

interface NavegacaoProps {
  papel: Papel;
  recolhida: boolean;
  aoNavegar: () => void;
}

export function Navegacao({ papel, recolhida, aoNavegar }: NavegacaoProps) {
  const { pathname } = useLocation();

  return (
    <div>
      {secoesDoPerfil(papel).map((secao) => (
        <div key={secao.titulo} className={recolhida ? estilos.recolhido : undefined}>
          <Text
            size="xs"
            c="dimmed"
            fw={500}
            px="sm"
            pt="md"
            pb={6}
            ta={recolhida ? 'center' : undefined}
          >
            {recolhida ? '·' : secao.titulo}
          </Text>
          {secao.itens.map((item) => {
            const atual = pathname === item.caminho;

            return (
              <Tooltip
                key={item.caminho}
                label={item.rotulo}
                position="right"
                disabled={!recolhida}
              >
                <div>
                  <NavLink
                    component={Link}
                    to={item.caminho}
                    onClick={aoNavegar}
                    className={estilos.item}
                    data-em-construcao={item.emConstrucao || undefined}
                    aria-label={item.rotulo}
                    aria-current={atual ? 'page' : undefined}
                    active={atual}
                    label={item.rotulo}
                    leftSection={
                      <span className={estilos.icone}>
                        <item.icone size={20} aria-hidden />
                      </span>
                    }
                    rightSection={
                      item.emConstrucao && !recolhida ? (
                        <Badge size="xs" variant="light" color="gray" tt="none">
                          em breve
                        </Badge>
                      ) : null
                    }
                    disableRightSectionRotation
                  />
                </div>
              </Tooltip>
            );
          })}
        </div>
      ))}
    </div>
  );
}
