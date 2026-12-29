import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ClothingItem } from '../../models/clothing';

type WardrobeState = {
  items: ClothingItem[];
  hydrated: boolean;
};

const initialState: WardrobeState = {
  items: [],
  hydrated: false,
};

const wardrobeSlice = createSlice({
  name: 'wardrobe',
  initialState,
  reducers: {
    hydrateWardrobe(state, action: PayloadAction<ClothingItem[]>) {
      state.items = action.payload;
      state.hydrated = true;
    },
    addClothing(state, action: PayloadAction<ClothingItem>) {
      state.items.unshift(action.payload);
    },
    updateClothing(state, action: PayloadAction<ClothingItem>) {
      const index = state.items.findIndex((item) => item.id === action.payload.id);
      if (index >= 0) {
        state.items[index] = action.payload;
      }
    },
    removeClothing(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    toggleClothingFavourite(state, action: PayloadAction<string>) {
      const item = state.items.find((entry) => entry.id === action.payload);
      if (item) {
        item.isFavourite = !item.isFavourite;
        item.updatedAt = new Date().toISOString();
      }
    },
  },
});

export const {
  hydrateWardrobe,
  addClothing,
  updateClothing,
  removeClothing,
  toggleClothingFavourite,
} = wardrobeSlice.actions;

export const wardrobeReducer = wardrobeSlice.reducer;
