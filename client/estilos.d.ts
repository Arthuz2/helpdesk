export type { CSSProperties } from 'react';

declare module 'react' {
  interface CSSProperties {
    [variavel: `--${string}`]: string | number | undefined;
  }
}
