import { Button } from '@mantine/core';
import { IconLock } from '@tabler/icons-react';
import { Link } from 'react-router';
import { ListaVazia } from './ListaVazia';

export function SemAcesso() {
  return (
    <ListaVazia
      titulo="Você não tem acesso a esta página"
      descricao="Seu perfil não permite ver este conteúdo. Se achar que é um engano, fale com o administrador."
      icone={<IconLock size={26} />}
    >
      <Button component={Link} to="/" variant="light" mt="sm">
        Voltar ao início
      </Button>
    </ListaVazia>
  );
}
