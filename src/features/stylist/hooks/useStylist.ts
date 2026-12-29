import { useCallback, useState } from 'react';
import type { StylistRequestDto } from '../../../api/types/stylist';
import type { OutfitDto } from '../../../api/types/outfit';
import { outfitDtoToDomain, outfitToUi, type OutfitUiModel } from '../../../mappers/outfitMapper';
import { createAiStylistService } from '../../../services/ai/providerAdapter';
import { useAppSelector } from '../../../store/hooks';

const stylist = createAiStylistService();

export function useStylist() {
  const wardrobe = useAppSelector((state) => state.wardrobe.items);
  const [loading, setLoading] = useState(false);
  const [looks, setLooks] = useState<OutfitUiModel[]>([]);
  const [rawLooks, setRawLooks] = useState<OutfitDto[]>([]);
  const [seed, setSeed] = useState(1);

  const requestLooks = useCallback(
    async (request: Omit<StylistRequestDto, 'seed'>, nextSeed = seed) => {
      setLoading(true);
      try {
        const response = await stylist.recommend({ ...request, seed: nextSeed }, wardrobe);
        setRawLooks(response.outfits);
        setLooks(response.outfits.map((dto) => outfitToUi(outfitDtoToDomain(dto), wardrobe)));
        setSeed(nextSeed + 1);
        return response.outfits;
      } finally {
        setLoading(false);
      }
    },
    [seed, wardrobe],
  );

  return { loading, looks, rawLooks, requestLooks };
}
