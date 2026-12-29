import type { UserProfile } from '../models/profile';
import type { ClothingItem } from '../models/clothing';
import type { Outfit } from '../models/outfit';
import { CLOTHING_CATEGORIES } from '../models/enums';

export type ProfileStatsUi = {
  itemCount: number;
  favouriteCount: number;
  outfitCount: number;
  wornThisMonth: number;
  categoryCounts: { category: string; count: number }[];
};

export function toProfileStats(
  wardrobe: ClothingItem[],
  outfits: Outfit[],
  monthPrefix: string,
): ProfileStatsUi {
  return {
    itemCount: wardrobe.length,
    favouriteCount: wardrobe.filter((item) => item.isFavourite).length,
    outfitCount: outfits.length,
    wornThisMonth: outfits.reduce(
      (total, outfit) => total + outfit.wornDates.filter((date) => date.startsWith(monthPrefix)).length,
      0,
    ),
    categoryCounts: CLOTHING_CATEGORIES.map((category) => ({
      category,
      count: wardrobe.filter((item) => item.category === category).length,
    })),
  };
}
