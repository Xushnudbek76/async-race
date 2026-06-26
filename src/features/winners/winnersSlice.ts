import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import { ApiError } from '../../api/client';
import { getCar } from '../../api/garage';
import { createWinner, getWinner, getWinners, updateWinner } from '../../api/winners';
import type { RootState } from '../../app/store';
import type { SortOrder, WinnerRow, WinnerSort } from '../../types/api';
import { HTTP_STATUS, WINNERS_PAGE_SIZE } from '../../utils/constants';

type WinnersState = {
  rows: WinnerRow[];
  total: number;
  page: number;
  sort: WinnerSort;
  order: SortOrder;
  status: 'idle' | 'loading' | 'failed';
  error: string;
};

type LoadWinnersParams = {
  page: number;
  sort: WinnerSort;
  order: SortOrder;
};

const initialState: WinnersState = {
  rows: [],
  total: 0,
  page: 1,
  sort: 'wins',
  order: 'DESC',
  status: 'idle',
  error: '',
};

export const loadWinners = createAsyncThunk('winners/load', async (params: LoadWinnersParams) => {
  const response = await getWinners({
    ...params,
    limit: WINNERS_PAGE_SIZE,
  });

  const rows = await Promise.all(
    response.items.map(async (winner) => {
      try {
        return {
          ...winner,
          car: await getCar(winner.id),
        };
      } catch {
        return {
          ...winner,
          car: null,
        };
      }
    }),
  );

  return {
    rows,
    totalCount: response.totalCount,
  };
});

export const upsertWinner = createAsyncThunk(
  'winners/upsert',
  async ({ id, time }: { id: number; time: number }) => {
    try {
      const current = await getWinner(id);
      return await updateWinner({
        id,
        wins: current.wins + 1,
        time: Math.min(current.time, time),
      });
    } catch (error) {
      if (error instanceof ApiError && error.status === HTTP_STATUS.notFound) {
        return createWinner({
          id,
          wins: 1,
          time,
        });
      }

      throw error;
    }
  },
);

const winnersSlice = createSlice({
  name: 'winners',
  initialState,
  reducers: {
    setWinnersPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    toggleWinnerSort(state, action: PayloadAction<WinnerSort>) {
      if (state.sort === action.payload) {
        state.order = state.order === 'ASC' ? 'DESC' : 'ASC';
      } else {
        state.sort = action.payload;
        state.order = action.payload === 'wins' ? 'DESC' : 'ASC';
      }
      state.page = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadWinners.pending, (state) => {
        state.status = 'loading';
        state.error = '';
      })
      .addCase(loadWinners.fulfilled, (state, action) => {
        state.status = 'idle';
        state.rows = action.payload.rows;
        state.total = action.payload.totalCount;
      })
      .addCase(loadWinners.rejected, (state) => {
        state.status = 'failed';
        state.error = 'Winners could not be loaded.';
      });
  },
});

export const { setWinnersPage, toggleWinnerSort } = winnersSlice.actions;
export const selectWinners = (state: RootState) => state.winners;

export default winnersSlice.reducer;
