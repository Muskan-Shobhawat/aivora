'use client';
import { createTheme } from '@mui/material/styles';

// Brand palette sampled from the AIVORA logo
export const brand = {
  cyan: '#22C3F7',
  sky: '#0EA5EC',
  blue: '#0A7FD9',
  navy: '#0450A0',
  gradient: 'linear-gradient(135deg, #22C3F7 0%, #0A7FD9 55%, #0450A0 100%)',
  gradientText: 'linear-gradient(90deg, #22C3F7 0%, #0A7FD9 60%, #0450A0 100%)',
};

const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: brand.blue, light: brand.cyan, dark: brand.navy, contrastText: '#fff' },
        secondary: { main: brand.cyan, contrastText: '#04213F' },
        background: { default: '#F5F9FE', paper: '#FFFFFF' },
        text: { primary: '#0A1A2F', secondary: '#4B5D73' },
        divider: 'rgba(10, 127, 217, 0.12)',
      },
    },
    dark: {
      palette: {
        primary: { main: '#2BA6F3', light: brand.cyan, dark: brand.blue, contrastText: '#fff' },
        secondary: { main: brand.cyan, contrastText: '#04213F' },
        background: { default: '#050C17', paper: '#0B1626' },
        text: { primary: '#E7F0FA', secondary: '#9AB0C7' },
        divider: 'rgba(43, 166, 243, 0.16)',
      },
    },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: 'var(--font-body), system-ui, sans-serif',
    h1: { fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)', lineHeight: 1.08, letterSpacing: '-0.03em' },
    h2: { fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(1.9rem, 4vw, 3rem)', lineHeight: 1.15, letterSpacing: '-0.02em' },
    h3: { fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', lineHeight: 1.2 },
    h4: { fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(1.3rem, 2.4vw, 1.6rem)' },
    h5: { fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem' },
    h6: { fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem' },
    subtitle1: { fontSize: '1.1rem', lineHeight: 1.7 },
    body1: { lineHeight: 1.75 },
    overline: { fontWeight: 700, letterSpacing: '0.16em' },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 22, paddingBlock: 10 },
        sizeLarge: { paddingInline: 30, paddingBlock: 13, fontSize: '1rem' },
        containedPrimary: {
          backgroundImage: brand.gradient,
          boxShadow: '0 10px 30px -10px rgba(10,127,217,.6)',
          transition: 'transform .25s ease, box-shadow .25s ease',
          '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 16px 36px -10px rgba(10,127,217,.75)' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 20,
          border: `1px solid ${theme.vars.palette.divider}`,
          backgroundImage: 'none',
          boxShadow: '0 1px 2px rgba(0,0,0,.04)',
        }),
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiTextField: { defaultProps: { variant: 'outlined', fullWidth: true } },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 12 } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
    MuiAccordion: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 16,
          border: `1px solid ${theme.vars.palette.divider}`,
          boxShadow: 'none',
          marginBottom: 12,
          '&:before': { display: 'none' },
          '&.Mui-expanded': { marginTop: 0 },
        }),
      },
    },
  },
});

export default theme;
