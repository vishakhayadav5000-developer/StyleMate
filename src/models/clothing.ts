import type { ClothingCategory, ColorName, FashionStyle, Season } from './enums';

export type ClothingItem = {
  id: string;
  name: string;
  category: ClothingCategory;
  color: ColorName;
  brand: string;
  season: Season;
  style: FashionStyle;
  imageUri: string;
  isFavourite: boolean;
  notes: string;
  createdAt: string;
  updatedAt: string;
};
