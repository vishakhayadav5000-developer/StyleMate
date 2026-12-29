export const CLOTHING_CATEGORIES = [
  'Tops',
  'Bottoms',
  'Dresses',
  'Shoes',
  'Accessories',
  'Outerwear',
] as const;

export type ClothingCategory = (typeof CLOTHING_CATEGORIES)[number];

export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter', 'All'] as const;
export type Season = (typeof SEASONS)[number];

export const FASHION_STYLES = [
  'Minimal',
  'Classic',
  'Street',
  'Bohemian',
  'Formal',
  'Romantic',
  'Sporty',
] as const;
export type FashionStyle = (typeof FASHION_STYLES)[number];

export const OCCASIONS = ['Office', 'Casual', 'Party', 'Wedding', 'Travel'] as const;
export type Occasion = (typeof OCCASIONS)[number];

export const WEATHER_CONDITIONS = ['Sunny', 'Cloudy', 'Rainy', 'Hot', 'Mild', 'Cold'] as const;
export type WeatherCondition = (typeof WEATHER_CONDITIONS)[number];

export const COLOR_PALETTE = [
  'Ivory',
  'Beige',
  'Camel',
  'Charcoal',
  'Black',
  'White',
  'Navy',
  'Blush',
  'Gold',
  'Olive',
  'Burgundy',
  'Denim',
] as const;
export type ColorName = (typeof COLOR_PALETTE)[number];
