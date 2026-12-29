import type { WeatherDto } from '../../api/types/weather';
import type { WeatherService } from './WeatherService';

let cache: { fetchedAt: number; data: WeatherDto } | null = null;
const CACHE_MS = 30 * 60 * 1000;

function mockByHour(hour: number): Omit<WeatherDto, 'fetched_at'> {
  if (hour < 8) {
    return {
      condition: 'Cold',
      temperature_c: 16,
      location_label: 'Your city',
      summary: 'Crisp morning. Coat weather.',
    };
  }
  if (hour < 16) {
    return {
      condition: 'Mild',
      temperature_c: 24,
      location_label: 'Your city',
      summary: 'Soft light and mild air.',
    };
  }
  return {
    condition: 'Cloudy',
    temperature_c: 21,
    location_label: 'Your city',
    summary: 'A cooler evening layer will help.',
  };
}

export class MockWeatherService implements WeatherService {
  async getCurrent(): Promise<WeatherDto> {
    if (cache && Date.now() - cache.fetchedAt < CACHE_MS) {
      return cache.data;
    }

    const data: WeatherDto = {
      ...mockByHour(new Date().getHours()),
      fetched_at: new Date().toISOString(),
    };
    cache = { fetchedAt: Date.now(), data };
    return data;
  }
}

export const mockWeatherService = new MockWeatherService();
