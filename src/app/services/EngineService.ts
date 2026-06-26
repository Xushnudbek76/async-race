import { request } from './client';
import type { DriveData, EngineData, EngineMode } from '../../lib/types/race';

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

class EngineService {
  static startEngine(id: number) {
    return patchEngine<EngineData>(id, 'started');
  }

  static stopEngine(id: number) {
    return patchEngine<EngineData>(id, 'stopped');
  }

  static driveEngine(id: number) {
    return patchEngine<DriveData>(id, 'drive');
  }
}

export default EngineService;
