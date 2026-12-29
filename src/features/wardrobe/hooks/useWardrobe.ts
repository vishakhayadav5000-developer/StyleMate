import { useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import type { ClothingWriteDto } from '../../../api/types/clothing';
import { clothingToUi, clothingWriteToDomain } from '../../../mappers/clothingMapper';
import type { ClothingCategory } from '../../../models/enums';
import { pruneClothingFromOutfits } from '../../planner/plannerSlice';
import {
  addClothing,
  removeClothing,
  toggleClothingFavourite,
  updateClothing,
} from '../wardrobeSlice';

export function useWardrobe(query = '', category: ClothingCategory | 'All' = 'All') {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.wardrobe.items);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesQuery =
        needle.length === 0 ||
        item.name.toLowerCase().includes(needle) ||
        item.brand.toLowerCase().includes(needle) ||
        item.color.toLowerCase().includes(needle) ||
        item.style.toLowerCase().includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [items, query, category]);

  return {
    items,
    uiItems: filtered.map(clothingToUi),
    recents: [...items]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 8)
      .map(clothingToUi),
    favourites: items.filter((item) => item.isFavourite).map(clothingToUi),
    getById: (id: string) => items.find((item) => item.id === id),
    saveItem: (input: ClothingWriteDto, existingId?: string) => {
      const existing = existingId ? items.find((item) => item.id === existingId) : undefined;
      const domain = clothingWriteToDomain(input, existing);
      if (existing) {
        dispatch(updateClothing(domain));
      } else {
        dispatch(addClothing(domain));
      }
      return domain.id;
    },
    deleteItem: (id: string) => {
      dispatch(removeClothing(id));
      dispatch(pruneClothingFromOutfits(id));
    },
    toggleFavourite: (id: string) => dispatch(toggleClothingFavourite(id)),
  };
}
