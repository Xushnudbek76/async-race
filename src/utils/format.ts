import { SECOND_FRACTION_DIGITS } from './constants';

export function getRaceTime(distance: number, velocity: number) {
  return distance / velocity / 1000;
}

export function formatSeconds(value: number) {
  return value.toFixed(SECOND_FRACTION_DIGITS);
}

export function getPageCount(total: number, pageSize: number) {
  return Math.max(1, Math.ceil(total / pageSize));
}
