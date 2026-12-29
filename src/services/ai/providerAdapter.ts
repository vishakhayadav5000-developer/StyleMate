import type { StylistRequestDto, StylistResponseDto } from '../../api/types/stylist';
import type { ClothingItem } from '../../models/clothing';
import { apiClient } from '../../api/client';
import type { AiStylistService } from './AiStylistService';
import { localRecommendationEngine } from './LocalRecommendationEngine';

/**
 * Swap this adapter to a multimodal provider later.
 * The UI always talks to AiStylistService, never to a vendor SDK.
 */
export class MultimodalAiProvider implements AiStylistService {
  async recommend(request: StylistRequestDto, wardrobe: ClothingItem[]): Promise<StylistResponseDto> {
    try {
      const response = await apiClient.post<StylistResponseDto>('/v1/stylist/recommend', {
        ...request,
        wardrobe_ids: wardrobe.map((item) => item.id),
      });
      return { ...response.data, provider: 'multimodal' };
    } catch {
      return localRecommendationEngine.recommend(request, wardrobe);
    }
  }
}

export function createAiStylistService(): AiStylistService {
  if (process.env.EXPO_PUBLIC_AI_PROVIDER === 'multimodal') {
    return new MultimodalAiProvider();
  }
  return localRecommendationEngine;
}
