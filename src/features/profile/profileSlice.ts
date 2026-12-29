import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { DEFAULT_PROFILE } from '../../data/mock/seedProfile';
import type { UserProfile } from '../../models/profile';

type ProfileState = {
  profile: UserProfile;
};

const initialState: ProfileState = {
  profile: DEFAULT_PROFILE,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    hydrateProfile(state, action: PayloadAction<UserProfile>) {
      state.profile = action.payload;
    },
    updateProfile(state, action: PayloadAction<Partial<UserProfile>>) {
      state.profile = { ...state.profile, ...action.payload };
    },
  },
});

export const { hydrateProfile, updateProfile } = profileSlice.actions;
export const profileReducer = profileSlice.reducer;
