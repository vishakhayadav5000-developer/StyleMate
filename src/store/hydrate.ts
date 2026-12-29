import { clothingDtoToDomain } from '../mappers/clothingMapper';
import { SEED_WARDROBE } from '../data/mock/seedWardrobe';
import { DEFAULT_PROFILE } from '../data/mock/seedProfile';
import { hydratePlanner } from '../features/planner/plannerSlice';
import { hydrateProfile } from '../features/profile/profileSlice';
import { hydrateWardrobe } from '../features/wardrobe/wardrobeSlice';
import { loadPersistedState, savePersistedState } from '../services/storage/persist';
import { store } from './store';

let persistTimer: ReturnType<typeof setTimeout> | null = null;

export async function hydrateAppStore(): Promise<void> {
  const persisted = await loadPersistedState();
  if (persisted) {
    store.dispatch(hydrateWardrobe(persisted.wardrobe));
    store.dispatch(hydratePlanner({ outfits: persisted.outfits, calendar: persisted.calendar }));
    store.dispatch(hydrateProfile(persisted.profile));
  } else {
    store.dispatch(hydrateWardrobe(SEED_WARDROBE.map(clothingDtoToDomain)));
    store.dispatch(hydratePlanner({ outfits: [], calendar: [] }));
    store.dispatch(hydrateProfile(DEFAULT_PROFILE));
  }

  store.subscribe(() => {
    const state = store.getState();
    if (persistTimer) {
      clearTimeout(persistTimer);
    }
    persistTimer = setTimeout(() => {
      void savePersistedState({
        wardrobe: state.wardrobe.items,
        outfits: state.planner.outfits,
        calendar: state.planner.calendar,
        profile: state.profile.profile,
      });
    }, 250);
  });
}
