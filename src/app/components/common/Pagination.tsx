import { ChevronLeft, ChevronRight } from 'lucide-react';

import Button from './Button';
import { getPageCount } from '../../../lib/utils/format';

type PaginationProps = {
  page: number;
  total: number;
  pageSize: number;
  disabled?: boolean;
  onChange: (page: number) => void;
};

function Pagination({ disabled = false, onChange, page, pageSize, total }: PaginationProps) {
  const pageCount = getPageCount(total, pageSize);
  const isPreviousDisabled = disabled || page <= 1;
  const isNextDisabled = disabled || page >= pageCount;

  return (
    <div className="pagination" aria-label="Pagination">
      <Button
        aria-label="Previous page"
        disabled={isPreviousDisabled}
        icon={<ChevronLeft size={16} />}
        onClick={() => onChange(page - 1)}
        variant="ghost"
      >
        Prev
      </Button>
      <span className="page-indicator">
        Page {page} / {pageCount}
      </span>
      <Button
        aria-label="Next page"
        disabled={isNextDisabled}
        icon={<ChevronRight size={16} />}
        onClick={() => onChange(page + 1)}
        variant="ghost"
      >
        Next
      </Button>
    </div>
  );
}

export default Pagination;
