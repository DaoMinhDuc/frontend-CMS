'use client';
import React from 'react';
import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Skeleton,
  Typography,
} from '@mui/material';

// ============ Types ============

export interface ColumnDef<T> {
  /** Unique key for the column */
  key: string;
  /** Header label */
  label: string;
  /** Alignment */
  align?: 'left' | 'center' | 'right';
  /** Custom width */
  width?: number | string;
  /** Render cell content */
  render: (row: T, index: number) => React.ReactNode;
}

interface AppTableProps<T> {
  columns: ColumnDef<T>[];
  data: T[];
  loading?: boolean;
  skeletonRows?: number;
  emptyMessage?: string;
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
}

// ============ Sub-components ============

function AppTableHeader<T>({ columns }: { columns: ColumnDef<T>[] }) {
  return (
    <TableHead>
      <TableRow>
        {columns.map((col) => (
          <TableCell
            key={col.key}
            align={col.align || 'left'}
            sx={{ width: col.width }}
          >
            {col.label}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

function AppTableSkeleton<T>({
  columns,
  rows = 3,
}: {
  columns: ColumnDef<T>[];
  rows?: number;
}) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <TableRow key={`skeleton-${i}`}>
          {columns.map((col) => (
            <TableCell key={col.key} align={col.align || 'left'}>
              <Skeleton sx={{ bgcolor: 'rgba(124,77,255,0.05)' }} />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}

function NoDataRow({
  colSpan,
  message = 'Không có dữ liệu',
}: {
  colSpan: number;
  message?: string;
}) {
  return (
    <TableRow>
      <TableCell colSpan={colSpan} align="center" sx={{ py: 6 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {message}
        </Typography>
      </TableCell>
    </TableRow>
  );
}

function AppTableRow<T>({
  row,
  index,
  columns,
  onClick,
}: {
  row: T;
  index: number;
  columns: ColumnDef<T>[];
  onClick?: (row: T) => void;
}) {
  return (
    <TableRow
      hover
      sx={{
        cursor: onClick ? 'pointer' : 'default',
        '&:hover': { backgroundColor: 'rgba(124,77,255,0.04)' },
      }}
      onClick={() => onClick?.(row)}
    >
      {columns.map((col) => (
        <TableCell key={col.key} align={col.align || 'left'}>
          {col.render(row, index)}
        </TableCell>
      ))}
    </TableRow>
  );
}

// ============ Main Component ============

export default function AppTable<T>({
  columns,
  data,
  loading = false,
  skeletonRows = 3,
  emptyMessage = 'Không có dữ liệu',
  rowKey,
  onRowClick,
}: AppTableProps<T>) {
  return (
    <Card>
      <CardContent sx={{ p: 0 }}>
        <TableContainer>
          <Table>
            <AppTableHeader columns={columns} />
            <TableBody>
              {loading ? (
                <AppTableSkeleton columns={columns} rows={skeletonRows} />
              ) : data.length === 0 ? (
                <NoDataRow colSpan={columns.length} message={emptyMessage} />
              ) : (
                data.map((row, index) => (
                  <AppTableRow
                    key={rowKey(row)}
                    row={row}
                    index={index}
                    columns={columns}
                    onClick={onRowClick}
                  />
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}

// Re-export sub-components for standalone use
export { AppTableHeader, AppTableSkeleton, NoDataRow, AppTableRow };
