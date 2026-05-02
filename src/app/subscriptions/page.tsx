'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import {
  Box, TextField, MenuItem, Card, CardContent, Grid,
  Typography, Skeleton, Chip, LinearProgress,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { Controller } from 'react-hook-form';
import { PageHeader, AppSnackbar, FormDialog, AppButton } from '@/components/shared';
import { useSubscriptions, Sub } from '@/hooks';

function SubCard({ sub, onClick }: { sub: Sub; onClick: () => void }) {
  const remaining = sub.totalSessions - sub.usedSessions;
  const progress = (sub.usedSessions / sub.totalSessions) * 100;
  const expired = new Date(sub.endDate) < new Date();
  const isActive = !expired && remaining > 0;

  return (
    <Card
      sx={{
        cursor: 'pointer', position: 'relative', overflow: 'hidden',
        '&::before': {
          content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: 3,
          background: isActive
            ? 'linear-gradient(90deg, #27AE60, #2ECC71)'
            : 'linear-gradient(90deg, #E74C3C, #E17055)',
        },
      }}
      onClick={onClick}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1rem' }}>{sub.packageName}</Typography>
          <Chip
            label={isActive ? 'Đang dùng' : expired ? 'Hết hạn' : 'Hết buổi'}
            size="small"
            sx={{
              fontWeight: 600,
              backgroundColor: isActive ? 'rgba(39,174,96,0.08)' : 'rgba(231,76,60,0.08)',
              color: isActive ? '#27AE60' : '#E74C3C',
            }}
          />
        </Box>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
          🎓 {sub.student?.name || '—'}
        </Typography>
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>Đã dùng</Typography>
            <Typography variant="caption" sx={{ fontWeight: 600 }}>
              {sub.usedSessions}/{sub.totalSessions} buổi
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate" value={progress}
            sx={{
              height: 6, borderRadius: 3, backgroundColor: 'rgba(107,114,128,0.08)',
              '& .MuiLinearProgress-bar': {
                borderRadius: 3,
                background: progress > 80
                  ? 'linear-gradient(90deg, #E74C3C, #E17055)'
                  : 'linear-gradient(90deg, #6C5CE7, #00B4D8)',
              },
            }}
          />
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>{sub.startDate}</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>→ {sub.endDate}</Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

export default function SubscriptionsPage() {
  const router = useRouter();
  const {
    subs, studentOptions, loading, dialogOpen, openDialog, closeDialog,
    form, handleSubmit, snack, closeSnack,
  } = useSubscriptions();

  return (
    <Box>
      <PageHeader
        title="Gói học"
        subtitle="Quản lý gói học (subscription) của học sinh"
        action={
          <AppButton variant="contained" startIcon={<AddIcon />} onClick={openDialog} id="btn-add-subscription">
            Tạo gói mới
          </AppButton>
        }
      />

      <Grid container spacing={3}>
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={i}>
              <Skeleton variant="rounded" height={200} sx={{ borderRadius: 3 }} />
            </Grid>
          ))
        ) : subs.length === 0 ? (
          <Grid size={{ xs: 12 }}>
            <Card>
              <CardContent sx={{ py: 6, textAlign: 'center' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>Chưa có gói học nào</Typography>
              </CardContent>
            </Card>
          </Grid>
        ) : (
          subs.map((sub) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={sub.id}>
              <SubCard sub={sub} onClick={() => router.push(`/subscriptions/${sub.id}`)} />
            </Grid>
          ))
        )}
      </Grid>

      <FormDialog open={dialogOpen} onClose={closeDialog} onSubmit={handleSubmit}
        title="Tạo gói học mới" submitId="btn-submit-subscription">
        <Controller name="studentId" control={form.control} rules={{ required: 'Vui lòng chọn học sinh' }}
          render={({ field, fieldState }) => (
            <TextField {...field} select label="Học sinh" fullWidth error={!!fieldState.error}
              helperText={fieldState.error?.message} id="input-sub-student">
              {studentOptions.map((s) => <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>)}
            </TextField>
          )} />
        <Controller name="packageName" control={form.control} rules={{ required: 'Vui lòng nhập tên gói' }}
          render={({ field, fieldState }) => (
            <TextField {...field} label="Tên gói" fullWidth error={!!fieldState.error}
              helperText={fieldState.error?.message} id="input-sub-package" />
          )} />
        <Controller name="startDate" control={form.control} rules={{ required: 'Vui lòng chọn ngày bắt đầu' }}
          render={({ field, fieldState }) => (
            <TextField {...field} label="Ngày bắt đầu" type="date" fullWidth error={!!fieldState.error}
              helperText={fieldState.error?.message} slotProps={{ inputLabel: { shrink: true } }} id="input-sub-start" />
          )} />
        <Controller name="endDate" control={form.control} rules={{ required: 'Vui lòng chọn ngày kết thúc' }}
          render={({ field, fieldState }) => (
            <TextField {...field} label="Ngày kết thúc" type="date" fullWidth error={!!fieldState.error}
              helperText={fieldState.error?.message} slotProps={{ inputLabel: { shrink: true } }} id="input-sub-end" />
          )} />
        <Controller name="totalSessions" control={form.control}
          render={({ field }) => (
            <TextField {...field} label="Tổng số buổi" type="number" fullWidth
              onChange={(e) => field.onChange(parseInt(e.target.value) || 1)} id="input-sub-sessions" />
          )} />
      </FormDialog>

      <AppSnackbar state={snack} onClose={closeSnack} />
    </Box>
  );
}
