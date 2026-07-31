import styles from './Pagination.module.css';

type PaginationProps = {
  total: number;
  page: number;
  pageSize?: number;
  onPageChange: (page: number) => void;
};

function buildPages(current: number, totalPages: number): (number | '...')[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);

  const pages: (number | '...')[] = [1];

  if (current > 3) pages.push('...');

  const start = Math.max(2, current - 1);
  const end = Math.min(totalPages - 1, current + 1);

  for (let i = start; i <= end; i++) pages.push(i);

  if (current < totalPages - 2) pages.push('...');

  pages.push(totalPages);
  return pages;
}

function Pagination({ total, page, pageSize = 10, onPageChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const pages = buildPages(page, totalPages);

  return (
    <div className={styles.footer}>
      <div className={styles.totalRecords}>Total de registros: {total}</div>
      <div className={styles.paginationRow}>
        <button
          className={styles.pageBtn}
          onClick={() => onPageChange(1)}
          disabled={page === 1}
          title="Primeira página"
          type="button"
        >
          «
        </button>
        <button
          className={styles.pageBtn}
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          title="Página anterior"
          type="button"
        >
          ‹
        </button>

        {pages.map((p, idx) =>
          p === '...' ? (
            <span key={`ellipsis-${idx}`} className={styles.pageBtnEllipsis}>
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              className={`${styles.pageBtn} ${p === page ? styles.active : ''}`}
              onClick={() => onPageChange(p as number)}
            >
              {p}
            </button>
          )
        )}

        <button
          className={styles.pageBtn}
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          title="Próxima página"
          type="button"
        >
          ›
        </button>

        <div className={styles.pageSize}>{pageSize} por página</div>
      </div>
    </div>
  );
}

export default Pagination;
