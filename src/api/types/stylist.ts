import type { ColorName, FashionStyle, Occasion, WeatherCondition } from '../../models/enums';
import type { OutfitDto } from './outfit';

export type StylistRequestDto = {
  occasion: Occasion;
  weather: WeatherCondition;
  preferred_colors: ColorName[];
  style: FashionStyle;
  seed: number;
};

export type StylistResponseDto = {
  outfits: OutfitDto[];
  provider: 'local' | 'multimodal';
  generated_at: string;
};
