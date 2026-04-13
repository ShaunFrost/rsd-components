import { css } from 'react-strict-dom';

export const colors = css.defineVars({
  primary: {
    default: '#2563eb',
    '@media (prefers-color-scheme: dark)': '#60a5fa',
  },
  primaryText: {
    default: '#ffffff',
    '@media (prefers-color-scheme: dark)': '#0f172a',
  },
  surface: {
    default: '#f1f5f9',
    '@media (prefers-color-scheme: dark)': '#1e293b',
  },
});

export const spacing = css.defineVars({
  sm: '8',   // numbers = px in RSD
  md: '12',
  lg: '16',
});

export const radius = css.defineVars({
  base: '8',
});