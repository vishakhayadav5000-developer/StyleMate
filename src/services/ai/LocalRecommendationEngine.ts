import type { ClothingDto } from '../../api/types/clothing';
import type { OutfitDto } from '../../api/types/outfit';
import type { StylistRequestDto, StylistResponseDto } from '../../api/types/stylist';
import type { ClothingItem } from '../../models/clothing';
import type { ClothingCategory, Occasion, Season, WeatherCondition } from '../../models/enums';
import { clothingDomainToDto } from '../../mappers/clothingMapper';
import { createId } from '../../utils/id';
import { mulberry32, pickScored } from '../../utils/prng';
import type { AiStylistService } from './AiStylistService';

const WEATHER_SEASONS: Record<WeatherCondition, Season[]> = {
  Sunny: ['Spring', 'Summer', 'All'],
  Hot: ['Summer', 'All'],
  Mild: ['Spring', 'Autumn', 'All'],
  Cloudy: ['Autumn', 'Spring', 'All'],
  Rainy: ['Autumn', 'Winter', 'All'],
  Cold: ['Winter', 'Autumn', 'All'],
};

type Recipe = {
  required: ClothingCategory[];
  optional: ClothingCategory[];
  preferDress?: boolean;
};

const OCCASION_RECIPES: Record<Occasion, Recipe> = {
  Office: { required: ['Tops', 'Bottoms', 'Shoes'], optional: ['Outerwear', 'Accessories'] },
  Casual: { required: ['Tops', 'Bottoms', 'Shoes'], optional: ['Accessories', 'Outerwear'] },
  Party: { required: ['Shoes'], optional: ['Accessories', 'Outerwear'], preferDress: true },
  Wedding: { required: ['Shoes'], optional: ['Accessories', 'Outerwear'], preferDress: true },
  Travel: { required: ['Tops', 'Bottoms', 'Shoes'], optional: ['Outerwear', 'Accessories'] },
};

function inSeason(item: ClothingItem, weather: WeatherCondition): boolean {
  return WEATHER_SEASONS[weather].includes(item.season);
}

function scoreItem(item: ClothingItem, request: StylistRequestDto): number {
  let score = 1;
  if (item.style === request.style) {
    score += 4;
  }
  if (request.preferred_colors.includes(item.color)) {
    score += 3;
  }
  if (item.isFavourite) {
    score += 2;
  }
  if (inSeason(item, request.weather)) {
    score += 2;
  }
  if (request.weather === 'Cold' && item.category === 'Outerwear') {
    score += 2;
  }
  if (request.weather === 'Rainy' && item.category === 'Outerwear') {
    score += 2;
  }
  if (request.occasion === 'Office' && (item.style === 'Formal' || item.style === 'Classic' || item.style === 'Minimal')) {
    score += 2;
  }
  if (request.occasion === 'Wedding' && (item.style === 'Formal' || item.style === 'Romantic')) {
    score += 2;
  }
  return score;
}

function byCategory(wardrobe: ClothingItem[], category: ClothingCategory): ClothingItem[] {
  return wardrobe.filter((item) => item.category === category);
}

function uniquePick(
  items: ClothingItem[],
  request: StylistRequestDto,
  random: () => number,
  used: Set<string>,
): ClothingItem | undefined {
  const available = items.filter((item) => !used.has(item.id));
  const picked = pickScored(available, (item) => scoreItem(item, request), random);
  if (picked) {
    used.add(picked.id);
  }
  return picked;
}

function buildLook(
  wardrobe: ClothingItem[],
  request: StylistRequestDto,
  random: () => number,
): ClothingItem[] {
  const recipe = OCCASION_RECIPES[request.occasion];
  const used = new Set<string>();
  const pieces: ClothingItem[] = [];

  if (recipe.preferDress) {
    const dress = uniquePick(byCategory(wardrobe, 'Dresses'), request, random, used);
    if (dress) {
      pieces.push(dress);
    } else {
      const top = uniquePick(byCategory(wardrobe, 'Tops'), request, random, used);
      const bottom = uniquePick(byCategory(wardrobe, 'Bottoms'), request, random, used);
      if (top) {
        pieces.push(top);
      }
      if (bottom) {
        pieces.push(bottom);
      }
    }
  }

  for (const category of recipe.required) {
    if (pieces.some((item) => item.category === category)) {
      continue;
    }
    const picked = uniquePick(byCategory(wardrobe, category), request, random, used);
    if (picked) {
      pieces.push(picked);
    }
  }

  for (const category of recipe.optional) {
    const pool = byCategory(wardrobe, category).filter((item) => inSeason(item, request.weather) || item.season === 'All');
    if (pool.length === 0 || random() < 0.25) {
      continue;
    }
    const picked = uniquePick(pool, request, random, used);
    if (picked) {
      pieces.push(picked);
    }
  }

  return pieces;
}

function outfitName(request: StylistRequestDto, pieces: ClothingItem[]): string {
  const hero = pieces.find((item) => item.category === 'Dresses') ?? pieces.find((item) => item.category === 'Tops');
  if (hero) {
    return `${request.occasion} look with ${hero.name.toLowerCase()}`;
  }
  return `${request.occasion} edit`;
}

function rationale(request: StylistRequestDto, pieces: ClothingItem[]): string {
  const colors = [...new Set(pieces.map((item) => item.color))].join(', ');
  const weatherNote =
    request.weather === 'Cold'
      ? 'Layered for warmth.'
      : request.weather === 'Rainy'
        ? 'Prepared for wet weather.'
        : request.weather === 'Hot'
          ? 'Kept light for heat.'
          : 'Balanced for the day.';
  return `${request.style} ${request.occasion.toLowerCase()} palette in ${colors}. ${weatherNote}`;
}

export function recommendFromWardrobe(
  wardrobe: ClothingItem[],
  request: StylistRequestDto,
): OutfitDto[] {
  if (wardrobe.length === 0) {
    return [];
  }

  const random = mulberry32(request.seed);
  const looks: OutfitDto[] = [];
  const signatures = new Set<string>();

  for (let attempt = 0; attempt < 8 && looks.length < 3; attempt += 1) {
    const pieces = buildLook(wardrobe, request, random);
    if (pieces.length < 2) {
      continue;
    }
    const signature = pieces
      .map((item) => item.id)
      .sort()
      .join('|');
    if (signatures.has(signature)) {
      continue;
    }
    signatures.add(signature);
    looks.push({
      id: createId('look'),
      name: outfitName(request, pieces),
      item_ids: pieces.map((item) => item.id),
      occasion: request.occasion,
      weather: request.weather,
      style: request.style,
      rationale: rationale(request, pieces),
      is_favourite: false,
      source: 'ai',
      created_at: new Date().toISOString(),
      worn_dates: [],
    });
  }

  return looks;
}

export class LocalRecommendationEngine implements AiStylistService {
  async recommend(request: StylistRequestDto, wardrobe: ClothingItem[]): Promise<StylistResponseDto> {
    return {
      outfits: recommendFromWardrobe(wardrobe, request),
      provider: 'local',
      generated_at: new Date().toISOString(),
    };
  }
}

export function clothingDtosToItems(dtos: ClothingDto[]): ClothingItem[] {
  return dtos.map((dto) => ({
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
  }));
}

export const localRecommendationEngine = new LocalRecommendationEngine();

export function toClothingDtos(items: ClothingItem[]): ClothingDto[] {
  return items.map(clothingDomainToDto);
}
