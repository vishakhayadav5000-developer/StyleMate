import { toProfileStats } from '../../../mappers/profileMapper';
import type { UserProfile } from '../../../models/profile';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { updateProfile } from '../profileSlice';

export function useProfile() {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.profile.profile);
  const wardrobe = useAppSelector((state) => state.wardrobe.items);
  const outfits = useAppSelector((state) => state.planner.outfits);
  const monthPrefix = new Date().toISOString().slice(0, 7);

  return {
    profile,
    stats: toProfileStats(wardrobe, outfits, monthPrefix),
    save: (patch: Partial<UserProfile>) => dispatch(updateProfile(patch)),
  };
}
