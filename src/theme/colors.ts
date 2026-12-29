export type ThemeColors = {
  background: string;
  surface: string;
  card: string;
  ivory: string;
  charcoal: string;
  beige: string;
  gold: string;
  text: string;
  muted: string;
  border: string;
  overlay: string;
  danger: string;
  inverse: string;
};

export const lightColors: ThemeColors = {
  background: '#F4EEE4',
  surface: '#FBF7F0',
  card: '#FFFCF7',
  ivory: '#F7F1E8',
  charcoal: '#2C241C',
  beige: '#D8C4A8',
  gold: '#C4A574',
  text: '#2C241C',
  muted: '#8A7E70',
  border: '#E7DCCE',
  overlay: 'rgba(44, 36, 28, 0.45)',
  danger: '#9B4A3C',
  inverse: '#FFFCF7',
};

export const darkColors: ThemeColors = {
  background: '#161310',
  surface: '#1F1A16',
  card: '#2A241E',
  ivory: '#F7F1E8',
  charcoal: '#F3EDE4',
  beige: '#B9A48A',
  gold: '#D2B48C',
  text: '#F3EDE4',
  muted: '#B2A496',
  border: '#3A322A',
  overlay: 'rgba(0, 0, 0, 0.5)',
  danger: '#E08A7A',
  inverse: '#1A1612',
};
