import type { WeatherCondition } from '../../models/enums';

export type WeatherDto = {
  condition: WeatherCondition;
  temperature_c: number;
  location_label: string;
  summary: string;
  fetched_at: string;
};
