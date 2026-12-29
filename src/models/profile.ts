import type { ClothingCategory, ColorName, FashionStyle } from './enums';

export type ThemePreference = 'light' | 'dark';

export type UserProfile = {
  displayName: string;
  bio: string;
  preferredStyles: FashionStyle[];
  favouriteColors: ColorName[];
  preferredCategories: ClothingCategory[];
  themePreference: ThemePreference;
};
