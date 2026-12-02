import { Button } from '@mantine/core';
import { IconMapOff } from '@tabler/icons-react';
import { Link } from 'react-router';
import { ListaVazia } from '../componentes/feedback/ListaVazia';

export function NaoEncontrada() {
  return (
    <ListaVazia
      titulo="Página não encontrada"
      descricao="O endereço que você tentou abrir não existe ou mudou de lugar."
      icone={<IconMapOff size={26} />}
    >
      <Button component={Link} to="/" variant="light" mt="sm">
        Voltar ao início
      </Button>
    </ListaVazia>
  );
}
