import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Outfit } from '../../models/outfit';
import type { CalendarEntry } from '../../models/planner';
import { toDateKey } from '../../utils/date';

type PlannerState = {
  outfits: Outfit[];
  calendar: CalendarEntry[];
};

const initialState: PlannerState = {
  outfits: [],
  calendar: [],
};

const plannerSlice = createSlice({
  name: 'planner',
  initialState,
  reducers: {
    hydratePlanner(state, action: PayloadAction<PlannerState>) {
      state.outfits = action.payload.outfits;
      state.calendar = action.payload.calendar;
    },
    upsertOutfit(state, action: PayloadAction<Outfit>) {
      const index = state.outfits.findIndex((outfit) => outfit.id === action.payload.id);
      if (index >= 0) {
        state.outfits[index] = action.payload;
      } else {
        state.outfits.unshift(action.payload);
      }
    },
    removeOutfit(state, action: PayloadAction<string>) {
      state.outfits = state.outfits.filter((outfit) => outfit.id !== action.payload);
      state.calendar = state.calendar.filter((entry) => entry.outfitId !== action.payload);
    },
    toggleOutfitFavourite(state, action: PayloadAction<string>) {
      const outfit = state.outfits.find((entry) => entry.id === action.payload);
      if (outfit) {
        outfit.isFavourite = !outfit.isFavourite;
      }
    },
    assignOutfitToDate(state, action: PayloadAction<{ date: string; outfitId: string }>) {
      const existing = state.calendar.find((entry) => entry.date === action.payload.date);
      if (existing) {
        existing.outfitId = action.payload.outfitId;
      } else {
        state.calendar.push(action.payload);
      }
    },
    clearDate(state, action: PayloadAction<string>) {
      state.calendar = state.calendar.filter((entry) => entry.date !== action.payload);
    },
    markWorn(state, action: PayloadAction<{ outfitId: string; date?: string }>) {
      const outfit = state.outfits.find((entry) => entry.id === action.payload.outfitId);
      const date = action.payload.date ?? toDateKey();
      if (outfit && !outfit.wornDates.includes(date)) {
        outfit.wornDates.push(date);
      }
    },
    pruneClothingFromOutfits(state, action: PayloadAction<string>) {
      state.outfits.forEach((outfit) => {
        outfit.itemIds = outfit.itemIds.filter((id) => id !== action.payload);
      });
      state.outfits = state.outfits.filter((outfit) => outfit.itemIds.length > 0);
    },
  },
});

export const {
  hydratePlanner,
  upsertOutfit,
  removeOutfit,
  toggleOutfitFavourite,
  assignOutfitToDate,
  clearDate,
  markWorn,
  pruneClothingFromOutfits,
} = plannerSlice.actions;

export const plannerReducer = plannerSlice.reducer;
