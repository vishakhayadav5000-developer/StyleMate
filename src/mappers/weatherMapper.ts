import type { WeatherDto } from '../api/types/weather';
import type { WeatherCondition } from '../models/enums';

export type WeatherUiModel = {
  condition: WeatherCondition;
  temperatureLabel: string;
  location: string;
  summary: string;
};

export function weatherToUi(dto: WeatherDto): WeatherUiModel {
  return {
    condition: dto.condition,
    temperatureLabel: `${dto.temperature_c}°`,
    location: dto.location_label,
    summary: dto.summary,
  };
}
