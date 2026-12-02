import estilos from './LinhaDePulso.module.css';

const TRACADO =
  'M0 40 H70 L82 30 L94 40 H112 L124 8 L140 70 L152 40 H176 L188 32 L200 40 H270 L282 30 L294 40 H312 L324 14 L338 64 L350 40 H400';

interface LinhaDePulsoProps {
  duracao?: string;
}

export function LinhaDePulso({ duracao = '2.4s' }: LinhaDePulsoProps) {
  return (
    <svg
      className={estilos.linha}
      style={{ '--duracao': duracao }}
      viewBox="0 0 400 80"
      aria-hidden
    >
      <path className={estilos.trilho} d={TRACADO} />
      <path className={estilos.batida} d={TRACADO} pathLength={1} />
    </svg>
  );
}
