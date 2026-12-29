import type { FashionStyle, Occasion, WeatherCondition } from '../../models/enums';
import type { OutfitSource } from '../../models/outfit';

export type OutfitDto = {
  id: string;
  name: string;
  item_ids: string[];
  occasion: Occasion;
  weather: WeatherCondition;
  style: FashionStyle;
  rationale: string;
  is_favourite: boolean;
  source: OutfitSource;
  created_at: string;
  worn_dates: string[];
};
