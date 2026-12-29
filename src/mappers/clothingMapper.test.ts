import type { ClothingDto } from '../api/types/clothing';
import { clothingDtoToDomain, clothingToUi, clothingWriteToDomain } from './clothingMapper';

const dto: ClothingDto = {
  id: 'cloth_1',
  name: 'Ivory silk blouse',
  category: 'Tops',
  color: 'Ivory',
  brand: 'Atelier No.9',
  season: 'All',
  style: 'Classic',
  image_uri: 'https://example.com/blouse.jpg',
  is_favourite: true,
  notes: 'Soft drape',
  created_at: '2026-12-01T10:00:00.000Z',
  updated_at: '2026-12-01T10:00:00.000Z',
};

describe('clothingMapper', () => {
  it('maps API fields into domain and only UI-needed labels', () => {
    const domain = clothingDtoToDomain(dto);
    expect(domain.imageUri).toBe(dto.image_uri);
    expect(domain.isFavourite).toBe(true);

    const ui = clothingToUi(domain);
    expect(ui).toEqual({
      id: 'cloth_1',
      title: 'Ivory silk blouse',
      subtitle: 'Ivory · Tops',
      category: 'Tops',
      color: 'Ivory',
      brand: 'Atelier No.9',
      season: 'All',
      style: 'Classic',
      imageUri: dto.image_uri,
      isFavourite: true,
      notes: 'Soft drape',
    });
  });

  it('keeps identity when updating an existing piece', () => {
    const existing = clothingDtoToDomain(dto);
    const updated = clothingWriteToDomain(
      {
        name: 'Ivory blouse',
        category: 'Tops',
        color: 'Ivory',
        brand: 'Atelier',
        season: 'Summer',
        style: 'Minimal',
        image_uri: dto.image_uri,
        notes: '',
      },
      existing,
    );
    expect(updated.id).toBe(existing.id);
    expect(updated.createdAt).toBe(existing.createdAt);
    expect(updated.name).toBe('Ivory blouse');
  });
});
