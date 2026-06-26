import { request } from './client';
import type { DriveData, EngineData, EngineMode } from '../types/api';

async function patchEngine<T>(id: number, status: EngineMode) {
  const response = await request<T>('/engine', {
    method: 'PATCH',
    query: {
      id,
      status,
    },
  });

  return response.data;
}

export function startEngine(id: number) {
  return patchEngine<EngineData>(id, 'started');
}

export function stopEngine(id: number) {
  return patchEngine<EngineData>(id, 'stopped');
}

export function driveEngine(id: number) {
  return patchEngine<DriveData>(id, 'drive');
}
