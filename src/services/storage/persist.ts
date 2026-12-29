import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ClothingItem } from '../../models/clothing';
import type { Outfit } from '../../models/outfit';
import type { CalendarEntry } from '../../models/planner';
import type { UserProfile } from '../../models/profile';

export const STORAGE_KEY = 'stylemate.v1.state';

export type PersistedState = {
  wardrobe: ClothingItem[];
  outfits: Outfit[];
  calendar: CalendarEntry[];
  profile: UserProfile;
};

export async function loadPersistedState(): Promise<PersistedState | null> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as PersistedState;
  } catch {
    return null;
  }
}

export async function savePersistedState(state: PersistedState): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
