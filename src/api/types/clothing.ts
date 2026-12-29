import type { ClothingCategory, ColorName, FashionStyle, Season } from '../../models/enums';

export type ClothingDto = {
  id: string;
  name: string;
  category: ClothingCategory;
  color: ColorName;
  brand: string;
  season: Season;
  style: FashionStyle;
  image_uri: string;
  is_favourite: boolean;
  notes: string;
  created_at: string;
  updated_at: string;
};

export type ClothingWriteDto = {
  name: string;
  category: ClothingCategory;
  color: ColorName;
  brand: string;
  season: Season;
  style: FashionStyle;
  image_uri: string;
  notes: string;
};
