export const MRN = {
  coral: '#F26A4A',
  coralDeep: '#D9532F',
  coralSoft: '#FBD7C8',
  cream: '#F5EFE6',
  card: '#FBF6EE',
  cardAlt: '#F1E9DC',
  ink: '#161311',
  inkSoft: '#3B342F',
  mute: '#8C8378',
  rule: 'rgba(22,19,17,0.08)',
  yellow: '#F5C24B',
  yellowSoft: '#FCEAB5',
  mint: '#9EC9A8',
  blush: '#F2C5B5',
  ok: '#3F8A57',
  font: 'Manrope'
};

export const lightTheme = {
  mode: 'light',
  ...MRN,
  background: MRN.cream,
  card: MRN.card,
  cardAlt: MRN.cardAlt,
  text: MRN.ink,
  textSoft: MRN.inkSoft,
  tabBar: MRN.ink
};

export const darkTheme = {
  mode: 'dark',
  ...MRN,
  background: '#14110f',
  card: '#1d1916',
  cardAlt: '#26211d',
  text: '#f5efe6',
  textSoft: '#cfc6bd',
  rule: 'rgba(245,239,230,0.08)',
  tabBar: '#0f0d0c'
};
