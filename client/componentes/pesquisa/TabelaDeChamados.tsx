import { Anchor, Paper, Stack, Table, Text, Tooltip } from '@mantine/core';
import { IconUser } from '@tabler/icons-react';
import { Link } from 'react-router';
import type { ChamadoCompleto } from '../../dominio/chamado';
import { formatarDataHora, formatarNumeroChamado, formatarTempoRelativo } from '../../formatar';
import { CAMINHOS } from '../../nucleo/caminhos';
import estilos from '../cadastros/ListaDeCadastro.module.css';
import { CardChamado } from '../chamados/CardChamado';
import { EtiquetaPrioridade } from '../chamados/EtiquetaPrioridade';
import { EtiquetaStatus } from '../chamados/EtiquetaStatus';

interface TabelaDeChamadosProps {
  chamados: ChamadoCompleto[];
}

export function TabelaDeChamados({ chamados }: TabelaDeChamadosProps) {
  return (
    <>
      <Paper className={estilos.moldura} visibleFrom="md">
        <Table.ScrollContainer minWidth={960}>
          <Table verticalSpacing="sm" horizontalSpacing="md">
            <Table.Thead className={estilos.cabecalho}>
              <Table.Tr>
                <Table.Th>Chamado</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Prioridade</Table.Th>
                <Table.Th>Categoria</Table.Th>
                <Table.Th>Solicitante</Table.Th>
                <Table.Th>Técnico</Table.Th>
                <Table.Th>Aberto</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {chamados.map((chamado) => (
                <Table.Tr key={chamado.id} className={estilos.linha}>
                  <Table.Td maw={340}>
                    <Text size="xs" c="dimmed" ff="monospace">
                      {formatarNumeroChamado(chamado.id)}
                    </Text>
                    <Anchor
                      component={Link}
                      to={CAMINHOS.chamado(chamado.id)}
                      size="sm"
                      fw={600}
                      c="var(--mantine-color-text)"
                      lineClamp={1}
                    >
                      {chamado.titulo}
                    </Anchor>
                  </Table.Td>
                  <Table.Td>
                    <EtiquetaStatus status={chamado.status} />
                  </Table.Td>
                  <Table.Td>
                    <EtiquetaPrioridade prioridade={chamado.prioridade} />
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{chamado.categoria.nome}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{chamado.solicitante.nome}</Text>
                    <Text size="xs" c="dimmed">
                      {chamado.solicitante.setor.nome}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm" c={chamado.tecnico ? undefined : 'dimmed'}>
                      {chamado.tecnico?.usuario.nome ?? 'Sem técnico'}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Tooltip label={formatarDataHora(chamado.abertoEm)}>
                      <Text size="sm" w="fit-content">
                        {formatarTempoRelativo(chamado.abertoEm)}
                      </Text>
                    </Tooltip>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      </Paper>

      <Stack hiddenFrom="md" gap="sm">
        {chamados.map((chamado) => (
          <CardChamado
            key={chamado.id}
            chamado={chamado}
            detalhe={
              <Text size="xs" span>
                <IconUser size={14} aria-hidden style={{ verticalAlign: 'middle' }} />{' '}
                {chamado.solicitante.nome} · {chamado.solicitante.setor.nome}
              </Text>
            }
          />
        ))}
      </Stack>
    </>
  );
}
