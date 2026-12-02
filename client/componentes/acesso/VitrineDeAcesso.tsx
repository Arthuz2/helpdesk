import { Group, Text } from '@mantine/core';
import { IconCheck, IconInbox, IconTool, IconUserCheck } from '@tabler/icons-react';
import { LinhaDePulso } from '../feedback/LinhaDePulso';
import { Logo } from '../layout/Logo';
import estilos from './VitrineDeAcesso.module.css';

const etapas = [
  { rotulo: 'Chamado aberto', icone: IconInbox },
  { rotulo: 'Técnico assumiu', icone: IconUserCheck },
  { rotulo: 'Problema resolvido', icone: IconTool },
  { rotulo: 'Solução confirmada', icone: IconCheck },
];

export function VitrineDeAcesso({ className }: { className?: string }) {
  return (
    <aside className={`${estilos.vitrine} ${className ?? ''}`}>
      <div className={estilos.brilho} aria-hidden />
      <Logo />
      <div>
        <Text className={estilos.frase} ff="heading">
          O suporte de TI no pulso da empresa.
        </Text>
        <LinhaDePulso duracao="3.2s" />
      </div>
      <div className={estilos.chamado} aria-hidden>
        <Group justify="space-between">
          <Text fw={600}>Impressora travada</Text>
          <Text size="xs" c="dimmed" ff="monospace">
            exemplo
          </Text>
        </Group>
        <ol className={estilos.etapas}>
          {etapas.map(({ rotulo, icone: Icone }, ordem) => (
            <li key={rotulo} className={estilos.etapa} style={{ '--ordem': ordem }}>
              <span className={estilos.ponto}>
                <Icone size={14} />
              </span>
              {rotulo}
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}
