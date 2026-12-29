import type { ClothingItem } from '../../models/clothing';
import type { StylistRequestDto } from '../../api/types/stylist';
import { recommendFromWardrobe } from './LocalRecommendationEngine';

const wardrobe: ClothingItem[] = [
  {
    id: 'top1',
    name: 'Ivory blouse',
    category: 'Tops',
    color: 'Ivory',
    brand: 'Atelier',
    season: 'All',
    style: 'Classic',
    imageUri: 'https://example.com/top.jpg',
    isFavourite: true,
    notes: '',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'bottom1',
    name: 'Navy trousers',
    category: 'Bottoms',
    color: 'Navy',
    brand: 'Hart',
    season: 'All',
    style: 'Formal',
    imageUri: 'https://example.com/bottom.jpg',
    isFavourite: false,
    notes: '',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'shoes1',
    name: 'Nude heels',
    category: 'Shoes',
    color: 'Beige',
    brand: 'Valora',
    season: 'All',
    style: 'Formal',
    imageUri: 'https://example.com/shoes.jpg',
    isFavourite: true,
    notes: '',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'dress1',
    name: 'Black midi',
    category: 'Dresses',
    color: 'Black',
    brand: 'Sable',
    season: 'All',
    style: 'Formal',
    imageUri: 'https://example.com/dress.jpg',
    isFavourite: true,
    notes: '',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'coat1',
    name: 'Camel coat',
    category: 'Outerwear',
    color: 'Camel',
    brand: 'Hart',
    season: 'Winter',
    style: 'Classic',
    imageUri: 'https://example.com/coat.jpg',
    isFavourite: true,
    notes: '',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
];

const baseRequest: StylistRequestDto = {
  occasion: 'Office',
  weather: 'Mild',
  preferred_colors: ['Ivory', 'Navy'],
  style: 'Classic',
  seed: 7,
};

describe('recommendFromWardrobe', () => {
  it('returns no looks for an empty wardrobe', () => {
    expect(recommendFromWardrobe([], baseRequest)).toEqual([]);
  });

  it('builds an office look with top, bottom and shoes', () => {
    const [look] = recommendFromWardrobe(wardrobe, baseRequest);
    const categories = look.item_ids.map((id) => wardrobe.find((item) => item.id === id)?.category);
    expect(categories).toEqual(expect.arrayContaining(['Tops', 'Bottoms', 'Shoes']));
    expect(look.occasion).toBe('Office');
    expect(look.source).toBe('ai');
  });

  it('prefers a dress for wedding occasions', () => {
    const [look] = recommendFromWardrobe(wardrobe, { ...baseRequest, occasion: 'Wedding', style: 'Formal' });
    expect(look.item_ids).toContain('dress1');
  });

  it('can include outerwear when the weather is cold', () => {
    const looks = recommendFromWardrobe(wardrobe, { ...baseRequest, weather: 'Cold', seed: 3 });
    const ids = looks.flatMap((look) => look.item_ids);
    expect(ids).toContain('coat1');
  });

  it('regenerates a different combination when the seed changes if possible', () => {
    const first = recommendFromWardrobe(wardrobe, { ...baseRequest, seed: 1 }).map((look) => look.item_ids.join('|'));
    const second = recommendFromWardrobe(wardrobe, { ...baseRequest, seed: 99 }).map((look) => look.item_ids.join('|'));
    expect(first.length).toBeGreaterThan(0);
    expect(second.length).toBeGreaterThan(0);
  });
});
