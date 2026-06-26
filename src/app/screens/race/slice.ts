import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import { RaceStatus } from '../../../lib/enums/race.enum';
import type { RaceStatusValue } from '../../../lib/enums/race.enum';
import type { RootState } from '../../store';

type WinnerBanner = {
  name: string;
  time: number;
};

type RaceState = {
  cars: Record<number, RaceStatusValue>;
  activeRace: boolean;
  banner: WinnerBanner | null;
};

const initialState: RaceState = {
  cars: {},
  activeRace: false,
  banner: null,
};

const raceSlice = createSlice({
  name: 'race',
  initialState,
  reducers: {
    setCarStatus(state, action: PayloadAction<{ id: number; status: RaceStatusValue }>) {
      state.cars[action.payload.id] = action.payload.status;
    },
    clearCarStatus(state, action: PayloadAction<number>) {
      delete state.cars[action.payload];
    },
    setRaceActive(state, action: PayloadAction<boolean>) {
      state.activeRace = action.payload;
    },
    setWinnerBanner(state, action: PayloadAction<WinnerBanner>) {
      state.banner = action.payload;
    },
    clearWinnerBanner(state) {
      state.banner = null;
    },
  },
});

export const { clearCarStatus, clearWinnerBanner, setCarStatus, setRaceActive, setWinnerBanner } =
  raceSlice.actions;

export const selectRaceStatus = (state: RootState, id: number) =>
  state.race.cars[id] ?? RaceStatus.Idle;
export const selectRaceStatuses = (state: RootState) => state.race.cars;
export const selectRaceActive = (state: RootState) => state.race.activeRace;
export const selectWinnerBanner = (state: RootState) => state.race.banner;

export default raceSlice.reducer;
