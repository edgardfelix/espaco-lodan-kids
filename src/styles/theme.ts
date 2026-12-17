export const theme = {
  colors: {
    night: '#08131F', night2: '#0D1E30', teal: '#00C2A8', tealDark: '#00806E',
    coral: '#FF5A5F', amber: '#FFB020', sky: '#38BDF8', paper: '#F4F8FB',
    ink: '#0B1B2A', muted: '#5B7186',
    glass: 'rgba(255,255,255,0.10)', glassLine: 'rgba(255,255,255,0.28)',
  },
  radius: { sm: '10px', md: '16px', lg: '24px' },
  font: {
    display: "'Avenir Next','Segoe UI',system-ui,-apple-system,sans-serif",
    body: "'Segoe UI',system-ui,-apple-system,Roboto,sans-serif",
  },
};
export type Theme = typeof theme;
declare module 'styled-components' { export interface DefaultTheme extends Theme {} }
