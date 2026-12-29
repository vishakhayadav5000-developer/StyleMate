import { configureStore } from '@reduxjs/toolkit';
import { plannerReducer } from '../features/planner/plannerSlice';
import { profileReducer } from '../features/profile/profileSlice';
import { wardrobeReducer } from '../features/wardrobe/wardrobeSlice';

export const store = configureStore({
  reducer: {
    wardrobe: wardrobeReducer,
    planner: plannerReducer,
    profile: profileReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
