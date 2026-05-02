'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { Box, TextField, IconButton, Chip, Typography } from '@mui/material';
import {
  Add as AddIcon,
  Visibility as ViewIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
} from '@mui/icons-material';
import { Controller } from 'react-hook-form';
import {
  PageHeader, AppTable, AppSnackbar, FormDialog, AppButton,
  ColumnDef,
} from '@/components/shared';
import { useParents, Parent } from '@/hooks';

export default function ParentsPage() {
  const router = useRouter();
  const {
    parents, loading, dialogOpen, openDialog, closeDialog,
    form, handleSubmit, snack, closeSnack,
  } = useParents();

  const columns: ColumnDef<Parent>[] = [
    {
      key: 'name',
      label: 'Họ tên',
      render: (row) => (
        <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.name}</Typography>
      ),
    },
    {
      key: 'phone',
      label: 'Điện thoại',
      render: (row) => (
        <Chip
          icon={<PhoneIcon sx={{ fontSize: 14 }} />}
          label={row.phone}
          size="small"
          variant="outlined"
          sx={{ borderColor: 'rgba(148,163,184,0.2)' }}
        />
      ),
    },
    {
      key: 'email',
      label: 'Email',
      render: (row) => (
        <Chip
          icon={<EmailIcon sx={{ fontSize: 14 }} />}
          label={row.email}
          size="small"
          variant="outlined"
          sx={{ borderColor: 'rgba(148,163,184,0.2)' }}
        />
      ),
    },
    {
      key: 'students',
      label: 'Số con',
      render: (row) => (
        <Chip
          label={`${row.students?.length || 0} học sinh`}
          size="small"
          sx={{ backgroundColor: 'rgba(0,229,255,0.1)', color: '#00E5FF', fontWeight: 600 }}
        />
      ),
    },
    {
      key: 'actions',
      label: 'Thao tác',
      align: 'right',
      render: (row) => (
        <IconButton
          size="small"
          onClick={(e) => { e.stopPropagation(); router.push(`/parents/${row.id}`); }}
          sx={{ color: 'primary.main' }}
        >
          <ViewIcon fontSize="small" />
        </IconButton>
      ),
    },
  ];

  return (
    <Box>
      <PageHeader
        title="Phụ huynh"
        subtitle="Quản lý thông tin phụ huynh"
        action={
          <AppButton variant="contained" startIcon={<AddIcon />} onClick={openDialog} id="btn-add-parent">
            Thêm phụ huynh
          </AppButton>
        }
      />

      <AppTable
        columns={columns}
        data={parents}
        loading={loading}
        emptyMessage='Chưa có phụ huynh nào. Nhấn "Thêm phụ huynh" để bắt đầu.'
        rowKey={(row) => row.id}
        onRowClick={(row) => router.push(`/parents/${row.id}`)}
      />

      <FormDialog
        open={dialogOpen}
        onClose={closeDialog}
        onSubmit={handleSubmit}
        title="Thêm phụ huynh mới"
        submitId="btn-submit-parent"
      >
        <Controller
          name="name"
          control={form.control}
          rules={{ required: 'Vui lòng nhập họ tên' }}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Họ tên"
              fullWidth
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              id="input-parent-name"
            />
          )}
        />
        <Controller
          name="phone"
          control={form.control}
          rules={{ required: 'Vui lòng nhập số điện thoại' }}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Số điện thoại"
              fullWidth
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              id="input-parent-phone"
            />
          )}
        />
        <Controller
          name="email"
          control={form.control}
          rules={{
            required: 'Vui lòng nhập email',
            pattern: { value: /^\S+@\S+$/i, message: 'Email không hợp lệ' },
          }}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              label="Email"
              fullWidth
              type="email"
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              id="input-parent-email"
            />
          )}
        />
      </FormDialog>

      <AppSnackbar state={snack} onClose={closeSnack} />
    </Box>
  );
}
