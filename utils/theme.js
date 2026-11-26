export const getTheme = (dark) =>
  dark
    ? { bg: '#121212', card: '#1e1e1e', text: '#f2f2f2', field: '#2a2a2a', snake: '#4caf50', head: '#a5d6a7', food: '#ef5350', accent: '#4caf50', border: '#333' }
    : { bg: '#f5f5f5', card: '#ffffff', text: '#1a1a1a', field: '#dfe7df', snake: '#2e7d32', head: '#1b5e20', food: '#d32f2f', accent: '#2e7d32', border: '#ddd' };
