import type { FashionStyle, Occasion, WeatherCondition } from './enums';

export type OutfitSource = 'ai' | 'custom';

export type Outfit = {
  id: string;
  name: string;
  itemIds: string[];
  occasion: Occasion;
  weather: WeatherCondition;
  style: FashionStyle;
  rationale: string;
  isFavourite: boolean;
  source: OutfitSource;
  createdAt: string;
  wornDates: string[];
};
