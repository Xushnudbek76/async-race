import type { RootState } from '../../store';

export const selectWinners = (state: RootState) => state.winners;
