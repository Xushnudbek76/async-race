import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import { ApiError } from '../../api/client';
import { createCar, deleteCar, getCars, updateCar } from '../../api/garage';
import { deleteWinner } from '../../api/winners';
import type { RootState } from '../../app/store';
import type { Car, CarPayload } from '../../types/api';
import {
  DEFAULT_CAR_COLOR,
  DEFAULT_EDIT_COLOR,
  GARAGE_PAGE_SIZE,
  HTTP_STATUS,
  RANDOM_CARS_COUNT,
} from '../../utils/constants';
import { createRandomCar } from '../../utils/randomCar';

type GarageState = {
  cars: Car[];
  total: number;
  page: number;
  createName: string;
  createColor: string;
  editName: string;
  editColor: string;
  selectedCarId: number | null;
  status: 'idle' | 'loading' | 'failed';
  isGenerating: boolean;
  error: string;
};

const initialState: GarageState = {
  cars: [],
  total: 0,
  page: 1,
  createName: '',
  createColor: DEFAULT_CAR_COLOR,
  editName: '',
  editColor: DEFAULT_EDIT_COLOR,
  selectedCarId: null,
  status: 'idle',
  isGenerating: false,
  error: '',
};

export const loadGarage = createAsyncThunk('garage/load', async (page: number) =>
  getCars(page, GARAGE_PAGE_SIZE),
);

export const createCarThunk = createAsyncThunk('garage/create', async (payload: CarPayload) =>
  createCar(payload),
);

export const updateCarThunk = createAsyncThunk(
  'garage/update',
  async ({ id, payload }: { id: number; payload: CarPayload }) => updateCar(id, payload),
);

export const deleteCarThunk = createAsyncThunk('garage/delete', async (id: number) => {
  await deleteCar(id);

  try {
    await deleteWinner(id);
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== HTTP_STATUS.notFound) {
      throw error;
    }
  }

  return id;
});

export const generateCarsThunk = createAsyncThunk('garage/generate', async () => {
  const payloads = Array.from({ length: RANDOM_CARS_COUNT }, createRandomCar);
  await Promise.all(payloads.map((payload) => createCar(payload)));
});

const garageSlice = createSlice({
  name: 'garage',
  initialState,
  reducers: {
    setGaragePage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    setCreateName(state, action: PayloadAction<string>) {
      state.createName = action.payload;
    },
    setCreateColor(state, action: PayloadAction<string>) {
      state.createColor = action.payload;
    },
    setEditName(state, action: PayloadAction<string>) {
      state.editName = action.payload;
    },
    setEditColor(state, action: PayloadAction<string>) {
      state.editColor = action.payload;
    },
    setSelectedCar(state, action: PayloadAction<Car | null>) {
      const car = action.payload;
      state.selectedCarId = car?.id ?? null;
      state.editName = car?.name ?? '';
      state.editColor = car?.color ?? DEFAULT_EDIT_COLOR;
    },
    clearGarageError(state) {
      state.error = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadGarage.pending, (state) => {
        state.status = 'loading';
        state.error = '';
      })
      .addCase(loadGarage.fulfilled, (state, action) => {
        state.status = 'idle';
        state.cars = action.payload.items;
        state.total = action.payload.totalCount;
      })
      .addCase(loadGarage.rejected, (state) => {
        state.status = 'failed';
        state.error = 'Start the Async Race API server at http://127.0.0.1:3000.';
      })
      .addCase(generateCarsThunk.pending, (state) => {
        state.isGenerating = true;
      })
      .addCase(generateCarsThunk.fulfilled, (state) => {
        state.isGenerating = false;
      })
      .addCase(generateCarsThunk.rejected, (state) => {
        state.isGenerating = false;
        state.error = 'Random cars could not be created.';
      });
  },
});

export const {
  clearGarageError,
  setCreateColor,
  setCreateName,
  setEditColor,
  setEditName,
  setGaragePage,
  setSelectedCar,
} = garageSlice.actions;

export const selectGarage = (state: RootState) => state.garage;

export default garageSlice.reducer;
