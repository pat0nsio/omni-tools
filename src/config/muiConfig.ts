import { createTheme } from '@mui/material';
import { mezcla } from './accent';

// Paleta "yami" de pat0top (kitty/walker/waybar): oscuro cálido, bordes de 1px, sin redondeo.
export const yami = {
  base: '#161313',
  surface: '#1d1a1a',
  line: '#3a3534',
  text: '#d8d2d0',
  bright: '#ede7e3',
  muted: '#89807f',
  dim: '#625958',
  urgent: '#ff5a4c',
  green: '#81b473',
  yellow: '#d0a04c'
};

export const fontFamily =
  '"GeistMono Nerd Font Propo", "Geist Mono", "Terminess Nerd Font Mono", monospace';

export function yamiTheme(accent: string) {
  const soft = mezcla(yami.base, accent, 0.3);
  return createTheme({
    shape: { borderRadius: 0 },
    shadows: Array(25).fill('none') as any,
    typography: {
      fontFamily,
      fontSize: 13,
      button: { textTransform: 'none', fontWeight: 700 }
    },
    zIndex: { snackbar: 100000 },
    palette: {
      mode: 'dark',
      primary: { main: accent, contrastText: yami.base },
      secondary: { main: yami.muted, contrastText: yami.base },
      error: { main: yami.urgent },
      success: { main: yami.green },
      warning: { main: yami.yellow },
      divider: yami.line,
      background: {
        default: yami.base,
        paper: yami.surface,
        hover: soft,
        lightSecondary: yami.surface,
        darkSecondary: yami.surface
      },
      text: { primary: yami.text, secondary: yami.muted, disabled: yami.dim },
      action: { hover: soft, selected: soft }
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          ':root': { '--accent': accent, '--accent-soft': soft },
          '::selection': { background: soft, color: yami.bright }
        }
      },
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: { backgroundImage: 'none', border: `1px solid ${yami.line}` }
        }
      },
      MuiAppBar: { styleOverrides: { root: { border: 'none' } } },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          outlined: {
            borderColor: yami.line,
            color: yami.text,
            '&:hover': { borderColor: accent, background: 'transparent' }
          }
        }
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            background: yami.base,
            '& .MuiOutlinedInput-notchedOutline': { borderColor: yami.line },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: accent }
          }
        }
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            background: yami.surface,
            border: `1px solid ${yami.line}`,
            color: yami.text
          }
        }
      }
    }
  });
}
