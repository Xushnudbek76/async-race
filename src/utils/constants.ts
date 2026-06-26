export const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:3000';

export const GARAGE_PAGE_SIZE = 7;
export const WINNERS_PAGE_SIZE = 10;
export const RANDOM_CARS_COUNT = 100;
export const MAX_CAR_NAME_LENGTH = 40;
export const DEFAULT_CAR_COLOR = '#e53935';
export const DEFAULT_EDIT_COLOR = '#1e88e5';
export const TOTAL_SCORE = 400;
export const SECOND_FRACTION_DIGITS = 2;
export const TRACK_PADDING = 16;

export const ROUTES = {
  garage: '/',
  winners: '/winners',
} as const;

export const HTTP_STATUS = {
  notFound: 404,
  serverError: 500,
} as const;

export const BRAND_PARTS = [
  'Tesla',
  'Ford',
  'BMW',
  'Audi',
  'Toyota',
  'Honda',
  'Nissan',
  'Porsche',
  'Ferrari',
  'Lamborghini',
  'Mercedes',
  'Subaru',
];

export const MODEL_PARTS = [
  'Model S',
  'Mustang',
  'Civic',
  'Supra',
  'Skyline',
  'Cayenne',
  'Aventador',
  'Impreza',
  'Corolla',
  'AMG GT',
  'R8',
  'Roadster',
];
