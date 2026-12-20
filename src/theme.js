import { alpha, createTheme } from '@mui/material/styles';

export const FONT_BODY =
  '"Inter", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';

export const FONT_DISPLAY =
  '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", Palatino, Georgia, "Times New Roman", serif';

export const THEME_COLORS = {
  light: '#f4eee4',
  dark: '#12100d',
};

const LIGHT_PALETTE = {
  primary: { main: '#961b23', light: '#be3b42', dark: '#7a131b', contrastText: '#fffaf5' },
  secondary: { main: '#a8782b', light: '#c39a55', dark: '#86601f', contrastText: '#fffaf5' },
  success: { main: '#1f7a4d', light: '#54a579', dark: '#145d39', contrastText: '#ffffff' },
  error: { main: '#b3261e', light: '#d75a52', dark: '#921c16', contrastText: '#ffffff' },
  warning: { main: '#a8782b', light: '#c39a55', dark: '#86601f', contrastText: '#fffaf5' },
  info: { main: '#2f6f9f', light: '#5b97c4', dark: '#1f547c', contrastText: '#ffffff' },
  background: { default: '#f4eee4', paper: '#fffdf9' },
  text: { primary: '#241d17', secondary: '#675949' },
  divider: '#e4dacb',
};

const DARK_PALETTE = {
  // Nền tối dùng primary sáng + contrastText tối theo đúng convention của MUI dark theme.
  primary: { main: '#f08c84', light: '#ffb7b0', dark: '#cf6e67', contrastText: '#2a0b09' },
  secondary: { main: '#e0b35a', light: '#f2cd85', dark: '#b98a36', contrastText: '#201a12' },
  success: { main: '#63c995', light: '#9be3ba', dark: '#3ba875', contrastText: '#082015' },
  error: { main: '#f28b82', light: '#ffb3ac', dark: '#d56a62', contrastText: '#2a0908' },
  warning: { main: '#e0b35a', light: '#f2cd85', dark: '#b98a36', contrastText: '#201a12' },
  info: { main: '#7bb7e0', light: '#a6d2f0', dark: '#4b91bf', contrastText: '#0b1c2a' },
  background: { default: '#12100d', paper: '#1c1814' },
  text: { primary: '#f6efe5', secondary: '#b3a492' },
  divider: 'rgba(246, 239, 229, 0.12)',
};

export function createAppTheme(mode) {
  const isDark = mode === 'dark';
  const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;

  return createTheme({
    palette: { mode, ...palette },
    typography: {
      fontFamily: FONT_BODY,
      h1: { fontFamily: FONT_DISPLAY, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 },
      h2: { fontFamily: FONT_DISPLAY, fontWeight: 700, letterSpacing: '-0.015em', lineHeight: 1.2 },
      h3: { fontFamily: FONT_DISPLAY, fontWeight: 700 },
      button: { textTransform: 'none', fontWeight: 700, letterSpacing: 0 },
      overline: { fontWeight: 800, letterSpacing: '0.12em', fontSize: 11, lineHeight: 1.5 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: { scrollBehavior: 'smooth' },
          body: {
            minWidth: 320,
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
            backgroundImage: isDark
              ? 'radial-gradient(900px 520px at 8% -10%, rgba(240, 140, 132, 0.10), transparent 64%), radial-gradient(760px 460px at 96% 0%, rgba(224, 179, 90, 0.07), transparent 62%)'
              : 'radial-gradient(900px 520px at 8% -10%, rgba(150, 27, 35, 0.07), transparent 64%), radial-gradient(760px 460px at 96% 0%, rgba(168, 120, 43, 0.11), transparent 62%)',
            backgroundAttachment: 'fixed',
          },
          '::selection': { backgroundColor: alpha(palette.primary.main, 0.26) },
        },
      },
      MuiPaper: {
        styleOverrides: { root: { backgroundImage: 'none' } },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: alpha(palette.background.default, isDark ? 0.86 : 0.84),
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            borderBottom: `1px solid ${palette.divider}`,
            boxShadow: 'none',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '12px',
            boxShadow: 'none',
            '&:hover': { boxShadow: 'none' },
          },
          containedPrimary: { '&:hover': { backgroundColor: palette.primary.dark } },
          containedError: { '&:hover': { backgroundColor: palette.error.dark } },
        },
      },
      MuiIconButton: {
        styleOverrides: { root: { borderRadius: '12px' } },
      },
      MuiChip: {
        styleOverrides: { root: { fontWeight: 700 } },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            height: 8,
            borderRadius: '999px',
            backgroundColor: alpha(palette.primary.main, 0.14),
          },
          bar: { borderRadius: '999px' },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: '22px',
            border: `1px solid ${palette.divider}`,
            backgroundImage: 'none',
          },
        },
      },
      MuiAccordion: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: `1px solid ${palette.divider}`,
            borderRadius: '12px',
            '&:before': { display: 'none' },
            '&.Mui-expanded': { margin: 0 },
          },
        },
      },
      MuiAccordionSummary: {
        styleOverrides: {
          root: { minHeight: 60, '&.Mui-expanded': { minHeight: 60 } },
          content: { margin: '10px 0' },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: { borderRadius: '8px', fontSize: 12, padding: '6px 10px' },
        },
      },
    },
  });
}
