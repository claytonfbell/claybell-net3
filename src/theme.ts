import { createTheme } from '@mui/material/styles'

export const fonts = {
  display: '"Archivo Variable", "Helvetica Neue", Arial, sans-serif',
  mono: '"JetBrains Mono Variable", "SFMono-Regular", Consolas, monospace',
}

export const colors = {
  background: '#0b0e10',
  paper: '#12171a',
  ink: '#f3efe6',
  muted: '#98a1a6',
  line: 'rgba(243, 239, 230, 0.14)',
  accent: '#27aae1',
  brass: '#c7a56a',
}

export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'dark',
    primary: {
      main: colors.accent,
      light: '#67c7ef',
      dark: '#157aa6',
      contrastText: '#04141c',
    },
    secondary: {
      main: colors.brass,
      contrastText: '#171208',
    },
    background: {
      default: colors.background,
      paper: colors.paper,
    },
    text: {
      primary: colors.ink,
      secondary: colors.muted,
    },
    divider: colors.line,
  },
  shape: {
    borderRadius: 2,
  },
  typography: {
    fontFamily: fonts.display,
    h1: {
      fontWeight: 800,
      letterSpacing: '-0.055em',
      lineHeight: 0.92,
    },
    h2: {
      fontWeight: 760,
      letterSpacing: '-0.045em',
      lineHeight: 0.96,
    },
    h3: {
      fontWeight: 700,
      letterSpacing: '-0.025em',
      lineHeight: 1.05,
    },
    h4: {
      fontWeight: 650,
      letterSpacing: '-0.02em',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.7,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.65,
    },
    button: {
      fontFamily: fonts.mono,
      fontWeight: 500,
      fontSize: '0.72rem',
      letterSpacing: '0.09em',
      textTransform: 'uppercase',
    },
    overline: {
      fontFamily: fonts.mono,
      fontWeight: 500,
      fontSize: '0.68rem',
      lineHeight: 1.5,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          backgroundColor: colors.background,
          colorScheme: 'dark',
          scrollPaddingTop: '96px',
        },
        body: {
          backgroundColor: colors.background,
          backgroundImage:
            'radial-gradient(60rem 42rem at 88% -12%, rgba(39, 170, 225, 0.11), transparent 62%), radial-gradient(45rem 34rem at -8% 32%, rgba(199, 165, 106, 0.06), transparent 66%)',
          backgroundAttachment: 'fixed',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
          textRendering: 'optimizeLegibility',
        },
        '::selection': {
          backgroundColor: colors.accent,
          color: '#04141c',
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          minHeight: 44,
          paddingInline: 22,
          borderRadius: 2,
          letterSpacing: '0.1em',
        },
        contained: {
          color: '#04141c',
          '&:hover': {
            backgroundColor: '#67c7ef',
          },
        },
        outlined: {
          borderColor: colors.line,
          '&:hover': {
            borderColor: colors.ink,
            backgroundColor: 'rgba(243, 239, 230, 0.05)',
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 2,
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          textUnderlineOffset: '0.2em',
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          paddingInline: 14,
          paddingBlock: 8,
          borderColor: colors.line,
          borderRadius: 0,
          color: colors.muted,
          fontFamily: fonts.mono,
          fontSize: '0.7rem',
          fontWeight: 500,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          '&:hover': {
            color: colors.ink,
            backgroundColor: 'rgba(243, 239, 230, 0.045)',
          },
          '&.Mui-selected': {
            color: '#071014',
            backgroundColor: colors.ink,
            '&:hover': {
              backgroundColor: '#ffffff',
            },
          },
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          flexWrap: 'wrap',
        },
        grouped: {
          '&:not(:first-of-type)': {
            marginLeft: '-1px',
            borderLeftColor: colors.line,
          },
          '&:first-of-type': {
            borderTopLeftRadius: 0,
            borderBottomLeftRadius: 0,
          },
          '&:last-of-type': {
            borderTopRightRadius: 0,
            borderBottomRightRadius: 0,
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none',
        },
      },
    },
  },
})
