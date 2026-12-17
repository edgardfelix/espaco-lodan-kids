export const theme = {
  colors: {
    teal: '#0A5C73',
    tealDark: '#073E4E',
    tealSoft: '#E2F1F4',
    coral: '#FF6B4A',
    coralDark: '#D94F30',
    coralSoft: '#FFE9E2',
    sun: '#FFC53D',
    sunSoft: '#FFF3D6',
    cream: '#FFF8EE',
    paper: '#FFFFFF',
    ink: '#2B2118',
    night: '#12303A',
    muted: '#6E5F52',
    line: '#F0E2CE',
  },
  radius: { sm: '8px', md: '12px', lg: '18px' },
  shadow: {
    card: '0 10px 30px rgba(18, 48, 58, 0.09)',
    lift: '0 20px 46px rgba(18, 48, 58, 0.18)',
    glowCoral: '0 0 42px rgba(255, 107, 74, 0.42)',
    glowTeal: '0 0 42px rgba(10, 92, 115, 0.38)',
    glowSun: '0 0 42px rgba(255, 197, 61, 0.5)',
  },
  font: {
    display: "'Avenir Next', 'Segoe UI', system-ui, -apple-system, sans-serif",
    body: "'Segoe UI', system-ui, -apple-system, Roboto, sans-serif",
  },
};

export type Theme = typeof theme;

declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
}
