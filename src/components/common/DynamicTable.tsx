
"use client";

import type { ReactNode } from "react";

import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
  Skeleton,
  Paper,
} from "@mui/material";
import { useLocale, useTranslations } from "next-intl";

export type DynamicTableColumn<T> = {
  id: string;
  label: string;
  width?: string | number;
  align?: "left" | "center" | "right";
  render?: (row: T, index: number) => ReactNode;
};

type DynamicTableProps<T> = {
  columns: DynamicTableColumn<T>[];
  rows: T[];
  getRowId: (row: T) => string | number;

  loading?: boolean;
  emptyMessage?: string;

  page?: number;
  rowsPerPage?: number;
  totalCount?: number;

  onPageChange?: (page: number) => void;
  onRowsPerPageChange?: (rowsPerPage: number) => void;

  pagination?: boolean;
};

export default function DynamicTable<T,>({
  columns,
  rows,
  getRowId,
  loading = false,
  emptyMessage = "داده‌ای برای نمایش وجود ندارد",
  page = 0,
  rowsPerPage = 10,
  totalCount,
  onPageChange,
  onRowsPerPageChange,
  pagination = true,
}: DynamicTableProps<T>) {
  const count = totalCount ?? rows.length;
  const t = useTranslations("table");
  const locale = useLocale();
  return (
    <Paper
      variant="outlined"
      sx={{
        borderRadius: 2,
        overflow: "hidden",
        borderColor: "divider",
      }}
    >
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow
              sx={{
                bgcolor: "action.hover",
                "& th": {
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  py: 2,
                },
              }}
            >
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align ?? "right"}
                  sx={{ width: column.width }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              Array.from({ length: rowsPerPage }).map((_, index) => (
                <TableRow key={`skeleton-${index}`}>
                  {columns.map((column) => (
                    <TableCell key={column.id}>
                      <Skeleton height={28} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : rows.length > 0 ? (
              rows.map((row, index) => (
                <TableRow
                  key={getRowId(row)}
                  hover
                  sx={{
                    "&:last-child td": {
                      borderBottom: 0,
                    },
                  }}
                >
                  {columns.map((column) => (
                    <TableCell
                      key={column.id}
                      align={column.align ?? "right"}
                      sx={{
                        py: 1.8,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {column.render
                        ? column.render(row, index)
                        : String(
                            (row as Record<string, unknown>)[column.id] ?? "-"
                          )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length}>
                  <Box
                    sx={{
                      py: 6,
                      textAlign: "center",
                    }}
                  >
                    <Typography color="text.secondary">
                      {emptyMessage}
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {pagination && (
        <TablePagination
          component="div"
          count={count}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={(_, nextPage) => onPageChange?.(nextPage)}
          onRowsPerPageChange={(event) =>
            onRowsPerPageChange?.(Number(event.target.value))
          }
          rowsPerPageOptions={[5, 10, 25, 50]}
          labelRowsPerPage={t('rowsPerPage')}
          labelDisplayedRows={({ from, to, count }) =>
            `${from} ${t('to')} ${to} ${t('of')} ${count === -1 ? t('more') : count}`
          }
        />
      )}
    </Paper>
  );
}
