import {
  ActionIcon,
  AppShell,
  Badge,
  type CSSVariablesResolver,
  Card,
  Checkbox,
  createTheme,
  defaultVariantColorsResolver,
  Drawer,
  Modal,
  Pagination,
  Paper,
  Radio,
  ThemeIcon,
} from '@mantine/core';

const COR_PRINCIPAL = 'roxo';
const FUNDO_SUAVE = 14;
const FUNDO_SUAVE_HOVER = 22;
const TEXTO_SOBRE_ROXO = 'var(--texto-sobre-roxo)';

function corTranslucida(cor: string, porcentagem: number) {
  return `color-mix(in srgb, var(--mantine-color-${cor}-filled) ${porcentagem}%, transparent)`;
}

export const tema = createTheme({
  primaryColor: COR_PRINCIPAL,
  primaryShade: { light: 6, dark: 5 },
  autoContrast: true,
  luminanceThreshold: 0.2,
  defaultRadius: 'md',
  respectReducedMotion: true,
  cursorType: 'pointer',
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
    const cor = entrada.color ?? COR_PRINCIPAL;

    if (entrada.variant === 'light' && cor in entrada.theme.colors) {
      return {
        ...cores,
        background: corTranslucida(cor, FUNDO_SUAVE),
        hover: corTranslucida(cor, FUNDO_SUAVE_HOVER),
        color: `var(--mantine-color-${cor}-light-color)`,
      };
    }

    const usaCorPrincipal = cor === COR_PRINCIPAL;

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
    Card: Card.extend({ defaultProps: { radius: 'lg' } }),
    Paper: Paper.extend({ defaultProps: { radius: 'lg' } }),
    Modal: Modal.extend({
      defaultProps: { radius: 'lg', overlayProps: { blur: 4, backgroundOpacity: 0.5 } },
    }),
    Drawer: Drawer.extend({
      defaultProps: { overlayProps: { blur: 4, backgroundOpacity: 0.5 } },
    }),
  },
});

export const variaveisCss: CSSVariablesResolver = () => ({
  variables: {},
  light: {
    '--texto-sobre-roxo': 'var(--mantine-color-white)',
    '--roxo-hover': `var(--mantine-color-${COR_PRINCIPAL}-7)`,
    '--fundo-menu': 'var(--mantine-color-white)',
    '--fundo-cartao': 'var(--mantine-color-white)',
    '--borda-suave': 'var(--mantine-color-gray-2)',
    '--mantine-color-body': '#faf8ff',
    '--mantine-color-text': '#1a1b21',
    '--mantine-color-dimmed': '#5f5766',
    '--mantine-color-error': 'var(--mantine-color-red-8)',
  },
  dark: {
    '--texto-sobre-roxo': '#400071',
    '--roxo-hover': `var(--mantine-color-${COR_PRINCIPAL}-4)`,
    '--fundo-menu': 'var(--mantine-color-dark-8)',
    '--fundo-cartao': 'var(--mantine-color-dark-6)',
    '--borda-suave': 'var(--mantine-color-dark-5)',
    '--mantine-color-anchor': `var(--mantine-color-${COR_PRINCIPAL}-2)`,
    '--mantine-color-default': 'var(--mantine-color-dark-5)',
    '--mantine-color-default-hover': 'var(--mantine-color-dark-4)',
  },
});
