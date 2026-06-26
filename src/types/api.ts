export type Car = {
  id: number;
  name: string;
  color: string;
};

export type CarPayload = Omit<Car, 'id'>;

export type EngineMode = 'started' | 'stopped' | 'drive';

export type EngineData = {
  velocity: number;
  distance: number;
};

export type DriveData = {
  success: boolean;
};

export type Winner = {
  id: number;
  wins: number;
  time: number;
};

export type WinnerPayload = Winner;

export type WinnerSort = 'wins' | 'time';

export type SortOrder = 'ASC' | 'DESC';

export type PaginatedResponse<T> = {
  items: T[];
  totalCount: number;
};

export type WinnerRow = Winner & {
  car: Car | null;
};
