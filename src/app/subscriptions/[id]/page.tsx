'use client';
import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box, Typography, Card, CardContent, Chip, Button, Grid,
  LinearProgress, Skeleton,
} from '@mui/material';
import {
  ArrowBack as BackIcon,
  PlayArrow as UseIcon,
} from '@mui/icons-material';
import { AppSnackbar } from '@/components/shared';
import { useSubscriptionDetail } from '@/hooks';

export default function SubscriptionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const {
    sub, loading, remaining, progress, expired, isActive,
    handleUseSession, snack, closeSnack,
  } = useSubscriptionDetail(params.id as string);

  if (loading) return <Skeleton variant="rounded" height={400} sx={{ borderRadius: 3 }} />;

  if (!sub) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" sx={{ color: 'text.secondary' }}>Không tìm thấy gói học</Typography>
        <Button onClick={() => router.push('/subscriptions')} sx={{ mt: 2 }}>Quay lại</Button>
      </Box>
    );
  }

  return (
    <Box>
      <Button startIcon={<BackIcon />} onClick={() => router.push('/subscriptions')}
        sx={{ mb: 3, color: 'text.secondary' }}>
        Quay lại danh sách
      </Button>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>{sub.packageName}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                    🎓 {sub.student?.name || '—'}
                    {sub.student?.currentGrade && ` • ${sub.student.currentGrade}`}
                  </Typography>
                </Box>
                <Chip
                  label={isActive ? 'Đang hoạt động' : expired ? 'Hết hạn' : 'Hết buổi'}
                  sx={{
                    fontWeight: 700,
                    backgroundColor: isActive ? 'rgba(39,174,96,0.1)' : 'rgba(231,76,60,0.1)',
                    color: isActive ? '#27AE60' : '#E74C3C',
                    fontSize: '0.8rem',
                  }}
                />
              </Box>
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <Chip label={`Bắt đầu: ${sub.startDate}`} variant="outlined" size="small" />
                <Chip label={`Kết thúc: ${sub.endDate}`} variant="outlined" size="small" />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent sx={{ p: 3, textAlign: 'center' }}>
              <Typography variant="caption"
                sx={{ color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
                Buổi học
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, mt: 1 }}>
                <Box component="span" sx={{ color: remaining > 0 ? '#27AE60' : '#E74C3C' }}>
                  {remaining}
                </Box>
                <Box component="span" sx={{ color: 'text.secondary', fontSize: '1.2rem' }}> còn lại</Box>
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                {sub.usedSessions} đã dùng / {sub.totalSessions} tổng
              </Typography>
              <LinearProgress
                variant="determinate" value={progress}
                sx={{
                  height: 8, borderRadius: 4, mb: 2, backgroundColor: 'rgba(107,114,128,0.08)',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 4,
                    background: progress > 80
                      ? 'linear-gradient(90deg, #E74C3C, #E17055)'
                      : 'linear-gradient(90deg, #6C5CE7, #00B4D8)',
                  },
                }}
              />
              <Button
                variant="contained" startIcon={<UseIcon />} fullWidth onClick={handleUseSession}
                disabled={!isActive} id="btn-use-session"
                sx={{
                  background: isActive ? 'linear-gradient(135deg, #27AE60 0%, #2ECC71 100%)' : undefined,
                  color: isActive ? '#fff' : undefined,
                  '&:hover': { background: isActive ? 'linear-gradient(135deg, #2ECC71 0%, #58D68D 100%)' : undefined },
                }}
              >
                {isActive ? 'Sử dụng 1 buổi' : expired ? 'Gói đã hết hạn' : 'Đã hết buổi'}
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Visual Session Grid */}
        <Grid size={{ xs: 12 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Chi tiết buổi học</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {Array.from({ length: sub.totalSessions }).map((_, i) => {
                  const used = i < sub.usedSessions;
                  return (
                    <Box key={i} sx={{
                      width: 40, height: 40, borderRadius: 1.5,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.75rem', fontWeight: 600, transition: 'all 0.2s',
                      ...(used ? {
                        background: 'linear-gradient(135deg, #6C5CE7, #00B4D8)', color: '#fff',
                        boxShadow: '0 2px 8px rgba(108,92,231,0.2)',
                      } : {
                        backgroundColor: 'rgba(107,114,128,0.06)', color: 'text.secondary',
                        border: '1px solid rgba(107,114,128,0.12)',
                      }),
                    }}>
                      {i + 1}
                    </Box>
                  );
                })}
              </Box>
              <Box sx={{ display: 'flex', gap: 3, mt: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 12, height: 12, borderRadius: 0.5, background: 'linear-gradient(135deg, #6C5CE7, #00B4D8)' }} />
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>Đã sử dụng</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 12, height: 12, borderRadius: 0.5, backgroundColor: 'rgba(107,114,128,0.06)', border: '1px solid rgba(107,114,128,0.12)' }} />
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>Còn lại</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <AppSnackbar state={snack} onClose={closeSnack} />
    </Box>
  );
}
