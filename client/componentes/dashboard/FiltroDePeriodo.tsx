import { Button, Group, TextInput } from '@mantine/core';
import { IconX } from '@tabler/icons-react';
import { useState } from 'react';
import type { Periodo } from '../../dominio/dashboard';

interface FiltroDePeriodoProps {
  periodo: Periodo;
  aoMudar: (periodo: Periodo) => void;
}

export function FiltroDePeriodo({ periodo, aoMudar }: FiltroDePeriodoProps) {
  const [de, setDe] = useState(periodo.de ?? '');
  const [ate, setAte] = useState(periodo.ate ?? '');
  const invertido = Boolean(de && ate && de > ate);

  function mudar(novoDe: string, novoAte: string) {
    setDe(novoDe);
    setAte(novoAte);
    if (!novoDe || !novoAte || novoDe <= novoAte) {
      aoMudar({ de: novoDe || undefined, ate: novoAte || undefined });
    }
  }

  return (
    <Group gap="sm" align="flex-end">
      <TextInput
        type="date"
        label="De"
        value={de}
        onChange={(evento) => mudar(evento.currentTarget.value, ate)}
      />
      <TextInput
        type="date"
        label="Até"
        value={ate}
        error={invertido ? 'Escolha uma data depois da inicial' : undefined}
        onChange={(evento) => mudar(de, evento.currentTarget.value)}
      />
      <Button
        variant="default"
        leftSection={<IconX size={16} aria-hidden />}
        disabled={!de && !ate}
        onClick={() => mudar('', '')}
        mb={invertido ? 22 : 0}
      >
        Todo o período
      </Button>
    </Group>
  );
}
