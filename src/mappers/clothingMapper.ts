import type { ClothingDto, ClothingWriteDto } from '../api/types/clothing';
import type { ClothingItem } from '../models/clothing';
import { createId } from '../utils/id';

export type ClothingUiModel = {
  id: string;
  title: string;
  subtitle: string;
  category: ClothingItem['category'];
  color: ClothingItem['color'];
  brand: string;
  season: ClothingItem['season'];
  style: ClothingItem['style'];
  imageUri: string;
  isFavourite: boolean;
  notes: string;
};

export function clothingDtoToDomain(dto: ClothingDto): ClothingItem {
  return {
    id: dto.id,
    name: dto.name,
    category: dto.category,
    color: dto.color,
    brand: dto.brand,
    season: dto.season,
    style: dto.style,
    imageUri: dto.image_uri,
    isFavourite: dto.is_favourite,
    notes: dto.notes,
    createdAt: dto.created_at,
    updatedAt: dto.updated_at,
  };
}

export function clothingDomainToDto(item: ClothingItem): ClothingDto {
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    color: item.color,
    brand: item.brand,
    season: item.season,
    style: item.style,
    image_uri: item.imageUri,
    is_favourite: item.isFavourite,
    notes: item.notes,
    created_at: item.createdAt,
    updated_at: item.updatedAt,
  };
}

export function clothingWriteToDomain(input: ClothingWriteDto, existing?: ClothingItem): ClothingItem {
  const now = new Date().toISOString();
  return {
    id: existing?.id ?? createId('cloth'),
    name: input.name,
    category: input.category,
    color: input.color,
    brand: input.brand,
    season: input.season,
    style: input.style,
    imageUri: input.image_uri,
    isFavourite: existing?.isFavourite ?? false,
    notes: input.notes,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
}

export function clothingToUi(item: ClothingItem): ClothingUiModel {
  return {
    id: item.id,
    title: item.name,
    subtitle: `${item.color} · ${item.category}`,
    category: item.category,
    color: item.color,
    brand: item.brand,
    season: item.season,
    style: item.style,
    imageUri: item.imageUri,
    isFavourite: item.isFavourite,
    notes: item.notes,
  };
}
