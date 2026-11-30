import {
  ActionIcon,
  AppShell,
  Badge,
  type CSSVariablesResolver,
  Card,
  Checkbox,
  createTheme,
  defaultVariantColorsResolver,
  Modal,
  Pagination,
  Paper,
  Radio,
  ThemeIcon,
} from '@mantine/core';

const COR_PRINCIPAL = 'roxo';
const TEXTO_SOBRE_ROXO = 'var(--texto-sobre-roxo)';

export const tema = createTheme({
  primaryColor: COR_PRINCIPAL,
  primaryShade: { light: 6, dark: 5 },
  autoContrast: true,
  luminanceThreshold: 0.2,
  defaultRadius: 'sm',
  colors: {
    roxo: [
      '#f0dbff',
      '#e7c9ff',
      '#ddb7ff',
      '#d09eff',
      '#c385ff',
      '#b76dff',
      '#842bd2',
      '#7c03d3',
      '#6900b3',
      '#490080',
    ],
    dark: [
      '#e2e2e9',
      '#d8d0df',
      '#cfc2d6',
      '#988d9f',
      '#33353a',
      '#282a2f',
      '#1a1b21',
      '#111318',
      '#0c0e13',
      '#08090d',
    ],
  },
  fontFamily: '"Inter Variable", system-ui, sans-serif',
  fontFamilyMonospace: '"JetBrains Mono Variable", ui-monospace, monospace',
  headings: {
    fontFamily: '"Plus Jakarta Sans Variable", system-ui, sans-serif',
    fontWeight: '600',
    sizes: {
      h1: { fontSize: '1.75rem', lineHeight: '2.25rem' },
      h2: { fontSize: '1.25rem', lineHeight: '1.75rem' },
      h3: { fontSize: '1rem', lineHeight: '1.5rem' },
    },
  },
  variantColorResolver: (entrada) => {
    const cores = defaultVariantColorsResolver(entrada);
    const usaCorPrincipal = (entrada.color ?? COR_PRINCIPAL) === COR_PRINCIPAL;

    if (entrada.variant !== 'filled' || !usaCorPrincipal) return cores;

    return {
      ...cores,
      color: TEXTO_SOBRE_ROXO,
      hover: 'var(--roxo-hover)',
    };
  },
  components: {
    AppShell: AppShell.extend({
      styles: { navbar: { backgroundColor: 'var(--fundo-menu)' } },
    }),
    ActionIcon: ActionIcon.extend({ defaultProps: { color: COR_PRINCIPAL } }),
    Badge: Badge.extend({ defaultProps: { color: COR_PRINCIPAL } }),
    ThemeIcon: ThemeIcon.extend({ defaultProps: { color: COR_PRINCIPAL } }),
    Checkbox: Checkbox.extend({ defaultProps: { iconColor: TEXTO_SOBRE_ROXO } }),
    Radio: Radio.extend({ defaultProps: { iconColor: TEXTO_SOBRE_ROXO } }),
    Pagination: Pagination.extend({
      vars: () => ({ root: { '--pagination-active-color': TEXTO_SOBRE_ROXO } }),
    }),
    Card: Card.extend({ defaultProps: { radius: 'md' } }),
    Paper: Paper.extend({ defaultProps: { radius: 'md' } }),
    Modal: Modal.extend({ defaultProps: { radius: 'md' } }),
  },
});

export const variaveisCss: CSSVariablesResolver = () => ({
  variables: {},
  light: {
    '--texto-sobre-roxo': 'var(--mantine-color-white)',
    '--roxo-hover': `var(--mantine-color-${COR_PRINCIPAL}-7)`,
    '--fundo-menu': 'var(--mantine-color-white)',
    '--mantine-color-body': '#faf8ff',
    '--mantine-color-text': '#1a1b21',
    '--mantine-color-dimmed': '#5f5766',
    '--mantine-color-error': 'var(--mantine-color-red-8)',
  },
  dark: {
    '--texto-sobre-roxo': '#400071',
    '--roxo-hover': `var(--mantine-color-${COR_PRINCIPAL}-4)`,
    '--fundo-menu': 'var(--mantine-color-dark-6)',
    '--mantine-color-anchor': `var(--mantine-color-${COR_PRINCIPAL}-2)`,
    '--mantine-color-default': 'var(--mantine-color-dark-5)',
    '--mantine-color-default-hover': 'var(--mantine-color-dark-4)',
  },
});
