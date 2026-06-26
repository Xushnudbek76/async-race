import { request } from './client';
import type { Car, CarPayload, PaginatedResponse } from '../types/api';

export async function getCars(page: number, limit: number): Promise<PaginatedResponse<Car>> {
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

export async function getCar(id: number) {
  const response = await request<Car>(`/garage/${id}`);
  return response.data;
}

export async function createCar(payload: CarPayload) {
  const response = await request<Car>('/garage', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  return response.data;
}

export async function updateCar(id: number, payload: CarPayload) {
  const response = await request<Car>(`/garage/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });

  return response.data;
}

export async function deleteCar(id: number) {
  await request<Record<string, never>>(`/garage/${id}`, {
    method: 'DELETE',
  });
}
