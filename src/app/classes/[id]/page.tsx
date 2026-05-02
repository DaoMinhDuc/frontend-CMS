'use client';
import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box, Typography, Card, CardContent, Chip, Button, Grid,
  TextField, MenuItem, IconButton, Skeleton,
} from '@mui/material';
import {
  ArrowBack as BackIcon,
  PersonAdd as RegisterIcon,
  Delete as DeleteIcon,
  Schedule as ScheduleIcon,
  Person as TeacherIcon,
} from '@mui/icons-material';
import { AppTable, AppSnackbar, FormDialog, ColumnDef } from '@/components/shared';
import { useClassDetail, ClassRegistration } from '@/hooks';

export default function ClassDetailPage() {
  const params = useParams();
  const router = useRouter();
  const {
    cls, students, loading, dialogOpen, openDialog, closeDialog,
    selectedStudent, setSelectedStudent, handleRegister, handleCancel,
    registeredCount, isFull, snack, closeSnack,
  } = useClassDetail(params.id as string);

  if (loading) return <Skeleton variant="rounded" height={400} sx={{ borderRadius: 3 }} />;

  if (!cls) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" sx={{ color: 'text.secondary' }}>Không tìm thấy lớp</Typography>
        <Button onClick={() => router.push('/classes')} sx={{ mt: 2 }}>Quay lại</Button>
      </Box>
    );
  }

  const regColumns: ColumnDef<ClassRegistration>[] = [
    { key: 'index', label: '#', width: 50, render: (_, index) => <>{index + 1}</> },
    {
      key: 'name', label: 'Họ tên',
      render: (row) => <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.student?.name}</Typography>,
    },
    {
      key: 'grade', label: 'Lớp',
      render: (row) => <Chip label={row.student?.currentGrade} size="small" variant="outlined" />,
    },
    {
      key: 'registeredAt', label: 'Ngày đăng ký',
      render: (row) => (
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {new Date(row.registeredAt).toLocaleDateString('vi-VN')}
        </Typography>
      ),
    },
    {
      key: 'actions', label: 'Thao tác', align: 'right',
      render: (row) => (
        <IconButton size="small" onClick={(e) => { e.stopPropagation(); handleCancel(row.id); }}
          sx={{ color: 'error.main' }} title="Hủy đăng ký">
          <DeleteIcon fontSize="small" />
        </IconButton>
      ),
    },
  ];

  return (
    <Box>
      <Button startIcon={<BackIcon />} onClick={() => router.push('/classes')}
        sx={{ mb: 3, color: 'text.secondary' }}>
        Quay lại danh sách
      </Button>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>{cls.name}</Typography>
                  <Chip label={cls.subject} size="small"
                    sx={{ mt: 0.5, backgroundColor: 'rgba(108,92,231,0.08)', color: '#6C5CE7' }} />
                </Box>
                <Chip label={cls.dayOfWeek} sx={{ fontWeight: 700 }} color="primary" variant="outlined" />
              </Box>
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ScheduleIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>{cls.timeSlot}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TeacherIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>{cls.teacherName}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent sx={{ p: 3, textAlign: 'center' }}>
              <Typography variant="caption"
                sx={{ color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
                Sĩ số
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, mt: 1 }}>
                <Box component="span" sx={{ color: isFull ? 'error.main' : 'primary.main' }}>
                  {registeredCount}
                </Box>
                <Box component="span" sx={{ color: 'text.secondary', fontSize: '1.5rem' }}>/{cls.maxStudents}</Box>
              </Typography>
              <Box sx={{ mt: 2, height: 6, borderRadius: 3, backgroundColor: 'rgba(107,114,128,0.08)', overflow: 'hidden' }}>
                <Box sx={{
                  height: '100%', borderRadius: 3,
                  width: `${(registeredCount / cls.maxStudents) * 100}%`,
                  background: isFull
                    ? 'linear-gradient(90deg, #E74C3C, #E17055)'
                    : 'linear-gradient(90deg, #6C5CE7, #00B4D8)',
                  transition: 'width 0.5s ease',
                }} />
              </Box>
              <Button variant="contained" startIcon={<RegisterIcon />} fullWidth
                sx={{ mt: 2 }} onClick={openDialog} disabled={isFull} id="btn-register-student">
                {isFull ? 'Lớp đã đầy' : 'Đăng ký học sinh'}
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Học sinh đã đăng ký</Typography>
          <AppTable
            columns={regColumns}
            data={cls.registrations || []}
            rowKey={(row) => row.id}
            emptyMessage="Chưa có học sinh đăng ký"
          />
        </Grid>
      </Grid>

      <FormDialog open={dialogOpen} onClose={closeDialog} onSubmit={handleRegister}
        title="Đăng ký học sinh vào lớp" submitLabel="Đăng ký"
        submitDisabled={!selectedStudent} submitId="btn-confirm-register">
        <TextField select label="Chọn học sinh" fullWidth
          value={selectedStudent} onChange={(e) => setSelectedStudent(e.target.value)}
          id="select-student-register">
          {students.map((s) => <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>)}
        </TextField>
      </FormDialog>

      <AppSnackbar state={snack} onClose={closeSnack} />
    </Box>
  );
}
