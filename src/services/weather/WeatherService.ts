import type { WeatherDto } from '../../api/types/weather';

export interface WeatherService {
  getCurrent(): Promise<WeatherDto>;
}
