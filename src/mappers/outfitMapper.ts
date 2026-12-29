import type { OutfitDto } from '../api/types/outfit';
import type { ClothingItem } from '../models/clothing';
import type { Outfit } from '../models/outfit';
import type { ClothingUiModel } from './clothingMapper';
import { clothingToUi } from './clothingMapper';

export type OutfitUiModel = {
  id: string;
  title: string;
  caption: string;
  occasion: Outfit['occasion'];
  weather: Outfit['weather'];
  style: Outfit['style'];
  rationale: string;
  isFavourite: boolean;
  source: Outfit['source'];
  wornDates: string[];
  pieces: ClothingUiModel[];
};

export function outfitDtoToDomain(dto: OutfitDto): Outfit {
  return {
    id: dto.id,
    name: dto.name,
    itemIds: dto.item_ids,
    occasion: dto.occasion,
    weather: dto.weather,
    style: dto.style,
    rationale: dto.rationale,
    isFavourite: dto.is_favourite,
    source: dto.source,
    createdAt: dto.created_at,
    wornDates: dto.worn_dates,
  };
}

export function outfitDomainToDto(outfit: Outfit): OutfitDto {
  return {
    id: outfit.id,
    name: outfit.name,
    item_ids: outfit.itemIds,
    occasion: outfit.occasion,
    weather: outfit.weather,
    style: outfit.style,
    rationale: outfit.rationale,
    is_favourite: outfit.isFavourite,
    source: outfit.source,
    created_at: outfit.createdAt,
    worn_dates: outfit.wornDates,
  };
}

export function outfitToUi(outfit: Outfit, wardrobe: ClothingItem[]): OutfitUiModel {
  const pieces = outfit.itemIds
    .map((id) => wardrobe.find((item) => item.id === id))
    .filter((item): item is ClothingItem => Boolean(item))
    .map(clothingToUi);

  return {
    id: outfit.id,
    title: outfit.name,
    caption: `${outfit.occasion} · ${outfit.style}`,
    occasion: outfit.occasion,
    weather: outfit.weather,
    style: outfit.style,
    rationale: outfit.rationale,
    isFavourite: outfit.isFavourite,
    source: outfit.source,
    wornDates: outfit.wornDates,
    pieces,
  };
}
