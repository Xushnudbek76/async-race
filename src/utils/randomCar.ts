import { BRAND_PARTS, MODEL_PARTS } from './constants';
import type { CarPayload } from '../types/api';

function getRandomIndex(length: number) {
  return Math.floor(Math.random() * length);
}

function getRandomChannel() {
  return getRandomIndex(256).toString(16).padStart(2, '0');
}

export function getRandomColor() {
  return `#${getRandomChannel()}${getRandomChannel()}${getRandomChannel()}`;
}

export function createRandomCar(): CarPayload {
  const brand = BRAND_PARTS[getRandomIndex(BRAND_PARTS.length)] ?? BRAND_PARTS[0];
  const model = MODEL_PARTS[getRandomIndex(MODEL_PARTS.length)] ?? MODEL_PARTS[0];

  return {
    name: `${brand} ${model}`,
    color: getRandomColor(),
  };
}
