import { configureStore } from '@reduxjs/toolkit';

import garageReducer from './screens/garagePage/slice';
import raceReducer from './screens/race/slice';
import winnersReducer from './screens/winnersPage/slice';

export const store = configureStore({
  reducer: {
    garage: garageReducer,
    race: raceReducer,
    winners: winnersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
