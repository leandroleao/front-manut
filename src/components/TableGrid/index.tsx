import type { ReactNode } from 'react';
import styles from './TableGrid.module.css';

export type Column = {
  key: string;
  label: string;
  align?: 'left' | 'center' | 'right';
  mono?: boolean;
  width?: string;
};

export type RowAction = {
  label: string;
  variant?: 'primary' | 'default';
  icon?: ReactNode;
  onClick: (row: Record<string, unknown>) => void;
};

type TableGridProps = {
  columns: Column[];
  data: Record<string, unknown>[];
  actions?: RowAction[];
  selectable?: boolean;
  selectedIds?: string[];
  idKey?: string;
  onToggleSelect?: (id: string) => void;
  onToggleSelectAll?: (checked: boolean) => void;
};

function TableGrid({
  columns,
  data,
  actions,
  selectable = false,
  selectedIds = [],
  idKey = 'id',
  onToggleSelect,
  onToggleSelectAll,
}: TableGridProps) {
  const allSelected = data.length > 0 && selectedIds.length === data.length;

  return (
    <div className={styles.tableWrapper}>
      <table>
        <thead className={styles.thead}>
          <tr>
            {selectable && (
              <th className={styles.center} style={{ width: 40 }}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={allSelected}
                  onChange={(e) => onToggleSelectAll?.(e.target.checked)}
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                className={col.align === 'center' ? styles.center : col.align === 'right' ? styles.right : ''}
                style={col.width ? { width: col.width } : undefined}
              >
                {col.label}
              </th>
            ))}
            {actions && actions.length > 0 && <th />}
          </tr>
        </thead>
        <tbody className={styles.tbody}>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (selectable ? 1 : 0) + (actions ? 1 : 0)}
                className={styles.emptyState}
              >
                Nenhum registro encontrado
              </td>
            </tr>
          ) : (
            data.map((row, idx) => {
              const rowId = String(row[idKey] ?? idx);
              const isSelected = selectedIds.includes(rowId);

              return (
                <tr key={rowId}>
                  {selectable && (
                    <td className={styles.center}>
                      <input
                        type="checkbox"
                        className={styles.checkbox}
                        checked={isSelected}
                        onChange={() => onToggleSelect?.(rowId)}
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={[
                        col.mono ? styles.mono : '',
                        col.align === 'center' ? styles.center : '',
                        col.align === 'right' ? styles.right : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    >
                      {String(row[col.key] ?? '')}
                    </td>
                  ))}
                  {actions && actions.length > 0 && (
                    <td>
                      <div className={styles.rowActions}>
                        {actions.map((action) => (
                          <button
                            key={action.label}
                            type="button"
                            className={`${styles.btnSm} ${action.variant === 'primary' ? styles.primary : ''}`}
                            onClick={() => action.onClick(row)}
                          >
                            {action.icon}
                            {action.label}
                          </button>
                        ))}
                      </div>
                    </td>
                  )}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TableGrid;
