import { request } from './client';
import type { Car, CarPayload, PaginatedResponse } from '../../lib/types/race';

class GarageService {
  static async getCars(page: number, limit: number): Promise<PaginatedResponse<Car>> {
    const response = await request<Car[]>('/garage', {
      query: {
        _page: page,
        _limit: limit,
      },
    });

    return {
      items: response.data,
      totalCount: Number(response.headers.get('X-Total-Count') ?? response.data.length),
    };
  }

  static async getCar(id: number) {
    const response = await request<Car>(`/garage/${id}`);
    return response.data;
  }

  static async createCar(payload: CarPayload) {
    const response = await request<Car>('/garage', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    return response.data;
  }

  static async updateCar(id: number, payload: CarPayload) {
    const response = await request<Car>(`/garage/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });

    return response.data;
  }

  static async deleteCar(id: number) {
    await request<Record<string, never>>(`/garage/${id}`, {
      method: 'DELETE',
    });
  }
}

export default GarageService;
