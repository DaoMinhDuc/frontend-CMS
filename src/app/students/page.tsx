'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { Box, TextField, MenuItem, IconButton, Chip, Typography } from '@mui/material';
import {
  Add as AddIcon,
  Visibility as ViewIcon,
} from '@mui/icons-material';
import { Controller } from 'react-hook-form';
import {
  PageHeader, AppTable, AppSnackbar, FormDialog, AppButton,
  ColumnDef,
} from '@/components/shared';
import { useStudents, Student } from '@/hooks';

export default function StudentsPage() {
  const router = useRouter();
  const {
    students, parentOptions, loading, dialogOpen, openDialog, closeDialog,
    form, handleSubmit, snack, closeSnack,
  } = useStudents();

  const columns: ColumnDef<Student>[] = [
    {
      key: 'name',
      label: 'Họ tên',
      render: (row) => <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.name}</Typography>,
    },
    {
      key: 'dob',
      label: 'Ngày sinh',
      render: (row) => <>{row.dob}</>,
    },
    {
      key: 'gender',
      label: 'Giới tính',
      render: (row) => (
        <Chip
          label={row.gender}
          size="small"
          sx={{
            backgroundColor: row.gender === 'Nam' ? 'rgba(68,138,255,0.1)' : 'rgba(255,105,180,0.1)',
            color: row.gender === 'Nam' ? '#448AFF' : '#FF69B4',
            fontWeight: 600,
          }}
        />
      ),
    },
    {
      key: 'grade',
      label: 'Lớp',
      render: (row) => <Chip label={row.currentGrade} size="small" variant="outlined" />,
    },
    {
      key: 'parent',
      label: 'Phụ huynh',
      render: (row) => (
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {row.parent?.name || '—'}
        </Typography>
      ),
    },
    {
      key: 'actions',
      label: 'Thao tác',
      align: 'right',
      render: (row) => (
        <IconButton
          size="small"
          onClick={(e) => { e.stopPropagation(); router.push(`/students/${row.id}`); }}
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
        title="Học sinh"
        subtitle="Quản lý thông tin học sinh"
        action={
          <AppButton variant="contained" startIcon={<AddIcon />} onClick={openDialog} id="btn-add-student">
            Thêm học sinh
          </AppButton>
        }
      />

      <AppTable
        columns={columns}
        data={students}
        loading={loading}
        emptyMessage="Chưa có học sinh nào"
        rowKey={(row) => row.id}
        onRowClick={(row) => router.push(`/students/${row.id}`)}
      />

      <FormDialog
        open={dialogOpen}
        onClose={closeDialog}
        onSubmit={handleSubmit}
        title="Thêm học sinh mới"
        submitId="btn-submit-student"
      >
        <Controller name="name" control={form.control} rules={{ required: 'Vui lòng nhập họ tên' }}
          render={({ field, fieldState }) => (
            <TextField {...field} label="Họ tên" fullWidth error={!!fieldState.error}
              helperText={fieldState.error?.message} id="input-student-name" />
          )} />
        <Controller name="dob" control={form.control} rules={{ required: 'Vui lòng chọn ngày sinh' }}
          render={({ field, fieldState }) => (
            <TextField {...field} label="Ngày sinh" type="date" fullWidth error={!!fieldState.error}
              helperText={fieldState.error?.message} slotProps={{ inputLabel: { shrink: true } }}
              id="input-student-dob" />
          )} />
        <Controller name="gender" control={form.control} rules={{ required: 'Vui lòng chọn giới tính' }}
          render={({ field, fieldState }) => (
            <TextField {...field} select label="Giới tính" fullWidth error={!!fieldState.error}
              helperText={fieldState.error?.message} id="input-student-gender">
              <MenuItem value="Nam">Nam</MenuItem>
              <MenuItem value="Nữ">Nữ</MenuItem>
            </TextField>
          )} />
        <Controller name="currentGrade" control={form.control} rules={{ required: 'Vui lòng nhập lớp' }}
          render={({ field, fieldState }) => (
            <TextField {...field} label="Lớp hiện tại" fullWidth error={!!fieldState.error}
              helperText={fieldState.error?.message} id="input-student-grade" />
          )} />
        <Controller name="parentId" control={form.control} rules={{ required: 'Vui lòng chọn phụ huynh' }}
          render={({ field, fieldState }) => (
            <TextField {...field} select label="Phụ huynh" fullWidth error={!!fieldState.error}
              helperText={fieldState.error?.message} id="input-student-parent">
              {parentOptions.map((p) => <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>)}
            </TextField>
          )} />
      </FormDialog>

      <AppSnackbar state={snack} onClose={closeSnack} />
    </Box>
  );
}
