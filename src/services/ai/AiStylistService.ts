import type { StylistRequestDto, StylistResponseDto } from '../../api/types/stylist';
import type { ClothingItem } from '../../models/clothing';

export interface AiStylistService {
  recommend(request: StylistRequestDto, wardrobe: ClothingItem[]): Promise<StylistResponseDto>;
}
