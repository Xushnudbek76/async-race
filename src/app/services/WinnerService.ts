import { request } from './client';
import type {
  PaginatedResponse,
  SortOrder,
  Winner,
  WinnerPayload,
  WinnerSort,
} from '../../lib/types/race';

type WinnersQuery = {
  page: number;
  limit: number;
  sort: WinnerSort;
  order: SortOrder;
};

class WinnerService {
  static async getWinners(query: WinnersQuery): Promise<PaginatedResponse<Winner>> {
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

  static async getWinner(id: number) {
    const response = await request<Winner>(`/winners/${id}`);
    return response.data;
  }

  static async createWinner(payload: WinnerPayload) {
    const response = await request<Winner>('/winners', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    return response.data;
  }

  static async updateWinner(payload: WinnerPayload) {
    const response = await request<Winner>(`/winners/${payload.id}`, {
      method: 'PUT',
      body: JSON.stringify({
        wins: payload.wins,
        time: payload.time,
      }),
    });

    return response.data;
  }

  static async deleteWinner(id: number) {
    await request<Record<string, never>>(`/winners/${id}`, {
      method: 'DELETE',
    });
  }
}

export default WinnerService;
