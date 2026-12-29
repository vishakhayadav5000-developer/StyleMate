import { useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { outfitDtoToDomain, outfitToUi } from '../../../mappers/outfitMapper';
import type { OutfitDto } from '../../../api/types/outfit';
import type { Occasion } from '../../../models/enums';
import { createId } from '../../../utils/id';
import { toDateKey } from '../../../utils/date';
import {
  assignOutfitToDate,
  clearDate,
  markWorn,
  removeOutfit,
  toggleOutfitFavourite,
  upsertOutfit,
} from '../plannerSlice';

export function usePlanner() {
  const dispatch = useAppDispatch();
  const outfits = useAppSelector((state) => state.planner.outfits);
  const calendar = useAppSelector((state) => state.planner.calendar);
  const wardrobe = useAppSelector((state) => state.wardrobe.items);

  const uiOutfits = useMemo(
    () => outfits.map((outfit) => outfitToUi(outfit, wardrobe)),
    [outfits, wardrobe],
  );

  return {
    outfits: uiOutfits,
    favouriteOutfits: uiOutfits.filter((outfit) => outfit.isFavourite),
    wornOutfits: uiOutfits.filter((outfit) => outfit.wornDates.length > 0),
    calendar,
    outfitById: (id: string) => {
      const outfit = outfits.find((entry) => entry.id === id);
      return outfit ? outfitToUi(outfit, wardrobe) : undefined;
    },
    outfitsByOccasion: (occasion: Occasion) => uiOutfits.filter((outfit) => outfit.occasion === occasion),
    saveGenerated: (dto: OutfitDto) => {
      dispatch(upsertOutfit(outfitDtoToDomain(dto)));
    },
    saveCustom: (name: string, itemIds: string[], occasion: Occasion) => {
      dispatch(
        upsertOutfit({
          id: createId('look'),
          name,
          itemIds,
          occasion,
          weather: 'Mild',
          style: 'Classic',
          rationale: 'A custom combination from your closet.',
          isFavourite: false,
          source: 'custom',
          createdAt: new Date().toISOString(),
          wornDates: [],
        }),
      );
    },
    toggleFavourite: (id: string) => dispatch(toggleOutfitFavourite(id)),
    deleteOutfit: (id: string) => dispatch(removeOutfit(id)),
    assignToDate: (outfitId: string, date: string) => dispatch(assignOutfitToDate({ outfitId, date })),
    clearDate: (date: string) => dispatch(clearDate(date)),
    markWorn: (outfitId: string, date?: string) => dispatch(markWorn({ outfitId, date })),
    outfitForDate: (date: string) => {
      const entry = calendar.find((item) => item.date === date);
      if (!entry) {
        return undefined;
      }
      const outfit = outfits.find((item) => item.id === entry.outfitId);
      return outfit ? outfitToUi(outfit, wardrobe) : undefined;
    },
    todayOutfit: () => {
      const date = toDateKey();
      const entry = calendar.find((item) => item.date === date);
      const planned = entry ? outfits.find((item) => item.id === entry.outfitId) : undefined;
      const fallback = outfits[0];
      const chosen = planned ?? fallback;
      return chosen ? outfitToUi(chosen, wardrobe) : undefined;
    },
  };
}
