import { createTheme } from '@mui/material/styles';

/**
 * Theme tokens transcribed 1:1 from Shared_Design_System.md so that this
 * component renders identically to the rest of the Leafora app (Catalog &
 * Discovery, etc). Only light mode is wired up here; the dark tokens are
 * left as comments so whoever adds dark-mode support later has them ready.
 */
const palette = {
  mode: 'light',
  background: {
    default: '#F7F4EC', // Background — main page background
    paper: '#FFFFFF', // Surface — cards, header, fields
  },
  primary: {
    main: '#245747', // Primary — main actions and active states
    dark: '#173F35', // Primary Dark — deeper green / emphasis
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#D98262', // Secondary — warm terracotta accent, highlights
    contrastText: '#19312C',
  },
  info: { main: '#5C8D9E' },
  warning: { main: '#DCA64B' },
  success: { main: '#4F8A61' },
  error: { main: '#B95855' },
  text: {
    primary: '#19312C', // Main Text — headings and body text
    secondary: '#4C6560',
  },
};

const theme = createTheme({
  palette,
  shape: {
    borderRadius: 16, // "xl" rounded corners baseline for cards
  },
  typography: {
    fontFamily: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'].join(','),
    h1: { fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.05 },
    h5: { fontWeight: 700, letterSpacing: '-0.01em' },
    h6: { fontWeight: 700, letterSpacing: '-0.01em' },
    body1: { fontSize: '1.05rem', lineHeight: 1.75 },
    body2: { fontSize: '0.95rem', lineHeight: 1.7 },
    overline: {
      fontSize: '0.75rem',
      fontWeight: 700,
      letterSpacing: '0.08em',
    },
    subtitle1: { fontSize: '1.12rem', lineHeight: 1.4, fontWeight: 600 }, // product/item titles
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999, // pill-shaped
          textTransform: 'none',
          fontWeight: 600,
          paddingInline: 20,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 999 }, // pill-shaped
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20, // large rounded corners (xl)
          border: '1px solid rgba(25,49,44,0.08)', // very light, low-opacity border
          boxShadow: '0 8px 24px rgba(23,63,53,0.06)', // soft shadow, no default elevation
          backgroundImage: 'none',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12, // rounded lg
        },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined' },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
    MuiStepIcon: {
      styleOverrides: {
        root: {
          '&.Mui-active': { color: '#245747' },
          '&.Mui-completed': { color: '#245747' },
        },
      },
    },
  },
});

export default theme;

/* Dark theme tokens (for future dark-mode support):
Background #0F1F1B, Surface #172B26, Surface Variant #223A33,
Primary #9BC4A9, Primary Dark #76A68A, Secondary #F0A384,
Accent #B4CDAE, Main Text #EDF5EF, Info #7BB5C6,
Success #78B887, Warning #EDBF67, Error #E98984 */
