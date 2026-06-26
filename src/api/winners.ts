import { request } from './client';
import type { PaginatedResponse, SortOrder, Winner, WinnerPayload, WinnerSort } from '../types/api';

type WinnersQuery = {
  page: number;
  limit: number;
  sort: WinnerSort;
  order: SortOrder;
};

export async function getWinners(query: WinnersQuery): Promise<PaginatedResponse<Winner>> {
  const response = await request<Winner[]>('/winners', {
    query: {
      _page: query.page,
      _limit: query.limit,
      _sort: query.sort,
      _order: query.order,
    },
  });

  return {
    items: response.data,
    totalCount: Number(response.headers.get('X-Total-Count') ?? response.data.length),
  };
}

export async function getWinner(id: number) {
  const response = await request<Winner>(`/winners/${id}`);
  return response.data;
}

export async function createWinner(payload: WinnerPayload) {
  const response = await request<Winner>('/winners', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  return response.data;
}

export async function updateWinner(payload: WinnerPayload) {
  const response = await request<Winner>(`/winners/${payload.id}`, {
    method: 'PUT',
    body: JSON.stringify({
      wins: payload.wins,
      time: payload.time,
    }),
  });

  return response.data;
}

export async function deleteWinner(id: number) {
  await request<Record<string, never>>(`/winners/${id}`, {
    method: 'DELETE',
  });
}
