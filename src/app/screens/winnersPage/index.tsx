import { useEffect } from 'react';
import { ArrowDownUp } from 'lucide-react';

import Button from '../../components/common/Button';
import CarIcon from '../../components/common/CarIcon';
import Pagination from '../../components/common/Pagination';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { WINNERS_PAGE_SIZE } from '../../../lib/config';
import type { WinnerSort } from '../../../lib/types/race';
import { formatSeconds } from '../../../lib/utils/format';
import { selectWinners } from './selector';
import { loadWinners, setWinnersPage, toggleWinnerSort } from './slice';
import '../../../css/winners.css';

function WinnersView() {
  const dispatch = useAppDispatch();
  const winners = useAppSelector(selectWinners);

  useEffect(() => {
    void dispatch(loadWinners({ page: winners.page, sort: winners.sort, order: winners.order }));
  }, [dispatch, winners.order, winners.page, winners.sort]);

  const sortLabel = (field: WinnerSort) => {
    if (winners.sort !== field) return '';
    return winners.order === 'ASC' ? 'ascending' : 'descending';
  };

  return (
    <section className="view">
      <div className="view-header">
        <div>
          <p className="eyebrow">Winners</p>
          <h2>Winners ({winners.total})</h2>
        </div>
      </div>

      {winners.error ? <p className="form-error">{winners.error}</p> : null}

      <div className="table-wrap">
        <table className="winners-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Car</th>
              <th>Name</th>
              <th>
                <Button
                  aria-label="Sort by wins"
                  icon={<ArrowDownUp size={15} />}
                  onClick={() => dispatch(toggleWinnerSort('wins'))}
                  variant="ghost"
                >
                  Wins {sortLabel('wins')}
                </Button>
              </th>
              <th>
                <Button
                  aria-label="Sort by best time"
                  icon={<ArrowDownUp size={15} />}
                  onClick={() => dispatch(toggleWinnerSort('time'))}
                  variant="ghost"
                >
                  Best time {sortLabel('time')}
                </Button>
              </th>
            </tr>
          </thead>
          <tbody>
            {winners.rows.map((row, index) => (
              <tr key={row.id}>
                <td>{(winners.page - 1) * WINNERS_PAGE_SIZE + index + 1}</td>
                <td>
                  <CarIcon className="winner-car" color={row.car?.color ?? '#6b7280'} />
                </td>
                <td>{row.car?.name ?? `Deleted car #${row.id}`}</td>
                <td>{row.wins}</td>
                <td>{formatSeconds(row.time)}s</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!winners.rows.length && winners.status !== 'loading' ? (
        <p className="empty-state">No winners yet. Start a race in the garage.</p>
      ) : null}

      <Pagination
        onChange={(page) => dispatch(setWinnersPage(page))}
        page={winners.page}
        pageSize={WINNERS_PAGE_SIZE}
        total={winners.total}
      />
    </section>
  );
}

export default WinnersView;
