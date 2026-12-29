import { useEffect, useMemo, useState } from 'react';
import { greetingForHour } from '../../../utils/greeting';
import { mockWeatherService } from '../../../services/weather/mockWeatherService';
import { weatherToUi, type WeatherUiModel } from '../../../mappers/weatherMapper';
import { recommendFromWardrobe } from '../../../services/ai/LocalRecommendationEngine';
import { outfitDtoToDomain, outfitToUi } from '../../../mappers/outfitMapper';
import { OCCASIONS } from '../../../models/enums';
import { useAppSelector } from '../../../store/hooks';
import { usePlanner } from '../../planner/hooks/usePlanner';
import { useWardrobe } from '../../wardrobe/hooks/useWardrobe';

export function useHomeDashboard() {
  const profile = useAppSelector((state) => state.profile.profile);
  const wardrobe = useAppSelector((state) => state.wardrobe.items);
  const { recents } = useWardrobe();
  const { favouriteOutfits, todayOutfit } = usePlanner();
  const [weather, setWeather] = useState<WeatherUiModel | null>(null);

  useEffect(() => {
    void mockWeatherService.getCurrent().then((dto) => setWeather(weatherToUi(dto)));
  }, []);

  const weatherLook = useMemo(() => {
    if (!weather || wardrobe.length === 0) {
      return undefined;
    }
    const [look] = recommendFromWardrobe(wardrobe, {
      occasion: 'Casual',
      weather: weather.condition,
      preferred_colors: profile.favouriteColors,
      style: profile.preferredStyles[0] ?? 'Classic',
      seed: 21,
    });
    return look ? outfitToUi(outfitDtoToDomain(look), wardrobe) : undefined;
  }, [weather, wardrobe, profile]);

  const occasionInspiration = useMemo(
    () =>
      OCCASIONS.map((occasion) => {
        const [look] = recommendFromWardrobe(wardrobe, {
          occasion,
          weather: weather?.condition ?? 'Mild',
          preferred_colors: profile.favouriteColors,
          style: profile.preferredStyles[0] ?? 'Classic',
          seed: occasion.length,
        });
        return {
          occasion,
          look: look ? outfitToUi(outfitDtoToDomain(look), wardrobe) : undefined,
        };
      }),
    [wardrobe, weather, profile],
  );

  return {
    greeting: `${greetingForHour()}, ${profile.displayName}`,
    profile,
    weather,
    todayLook: todayOutfit(),
    weatherLook,
    recents,
    favouriteOutfits,
    occasionInspiration,
  };
}
