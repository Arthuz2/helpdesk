import { Alert, Button, Group, Text } from '@mantine/core';
import { IconAlertTriangle, IconRefresh } from '@tabler/icons-react';
import { mensagemDoErro } from '../../api/erros';

interface MensagemErroProps {
  erro: unknown;
  titulo?: string;
  aoTentarDeNovo?: () => void;
}

export function MensagemErro({
  erro,
  titulo = 'Algo deu errado',
  aoTentarDeNovo,
}: MensagemErroProps) {
  return (
    <Alert color="red" variant="light" title={titulo} icon={<IconAlertTriangle size={20} />}>
      <Group justify="space-between" align="center" gap="sm">
        <Text size="sm" style={{ whiteSpace: 'pre-line' }}>
          {mensagemDoErro(erro)}
        </Text>
        {aoTentarDeNovo && (
          <Button
            size="xs"
            variant="light"
            color="red"
            leftSection={<IconRefresh size={14} />}
            onClick={aoTentarDeNovo}
          >
            Tentar de novo
          </Button>
        )}
      </Group>
    </Alert>
  );
}
