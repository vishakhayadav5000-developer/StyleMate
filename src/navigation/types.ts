import type { NavigatorScreenParams } from '@react-navigation/native';
import type { Occasion } from '../models/enums';

export type TabParamList = {
  Home: undefined;
  Wardrobe: undefined;
  Stylist: { occasion?: Occasion } | undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>;
  ClothingDetails: { itemId: string };
  AddEditClothing: { itemId?: string };
  OutfitDetails: { outfitId: string };
  Planner: undefined;
  CreateOutfit: undefined;
};
