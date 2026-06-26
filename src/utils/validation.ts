import { MAX_CAR_NAME_LENGTH } from './constants';

export function getCarNameError(name: string) {
  const trimmedName = name.trim();

  if (!trimmedName) {
    return 'Name is required.';
  }

  if (trimmedName.length > MAX_CAR_NAME_LENGTH) {
    return `Use ${MAX_CAR_NAME_LENGTH} characters or fewer.`;
  }

  return '';
}
