'use client';
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box, Typography, Card, CardContent, Chip, Button, Grid, Skeleton,
} from '@mui/material';
import {
  ArrowBack as BackIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  Grade as GradeIcon,
} from '@mui/icons-material';
import { getStudent } from '@/services/api';

interface Student {
  id: string;
  name: string;
  dob: string;
  gender: string;
  currentGrade: string;
  parent: { id: string; name: string; phone: string; email: string };
  subscriptions: { id: string; packageName: string; totalSessions: number; usedSessions: number; endDate: string }[];
}

export default function StudentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      getStudent(params.id as string)
        .then(setStudent)
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [params.id]);

  if (loading) return <Skeleton variant="rounded" height={400} sx={{ borderRadius: 3 }} />;

  if (!student) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" sx={{ color: 'text.secondary' }}>Không tìm thấy học sinh</Typography>
        <Button onClick={() => router.push('/students')} sx={{ mt: 2 }}>Quay lại</Button>
      </Box>
    );
  }

  return (
    <Box>
      <Button startIcon={<BackIcon />} onClick={() => router.push('/students')}
        sx={{ mb: 3, color: 'text.secondary' }}>
        Quay lại danh sách
      </Button>

      <Grid container spacing={3}>
        {/* Student Info */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Box
                  sx={{
                    width: 56, height: 56, borderRadius: 2,
                    background: student.gender === 'Nam'
                      ? 'linear-gradient(135deg, #0984E3, #00B4D8)'
                      : 'linear-gradient(135deg, #E84393, #FD79A8)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.5rem', fontWeight: 700, color: '#fff',
                  }}
                >
                  {student.name.charAt(0)}
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>{student.name}</Typography>
                  <Chip label={student.gender} size="small"
                    sx={{
                      mt: 0.5,
                      backgroundColor: student.gender === 'Nam' ? 'rgba(9,132,227,0.08)' : 'rgba(232,67,147,0.08)',
                      color: student.gender === 'Nam' ? '#0984E3' : '#E84393',
                    }} />
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>Ngày sinh: {student.dob}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <GradeIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>Lớp: {student.currentGrade}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Parent Info */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="subtitle2" sx={{ color: 'text.secondary', mb: 2, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Phụ huynh
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <PersonIcon sx={{ color: 'primary.main' }} />
                <Typography variant="body1" sx={{ fontWeight: 600 }}>{student.parent?.name || '—'}</Typography>
              </Box>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>📞 {student.parent?.phone}</Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>✉️ {student.parent?.email}</Typography>
              {student.parent && (
                <Button size="small" onClick={() => router.push(`/parents/${student.parent.id}`)}
                  sx={{ mt: 2, textTransform: 'none' }}>
                  Xem chi tiết →
                </Button>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Subscriptions */}
        <Grid size={{ xs: 12 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Gói học</Typography>
              {!student.subscriptions?.length ? (
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>Chưa có gói học nào</Typography>
              ) : (
                <Grid container spacing={2}>
                  {student.subscriptions.map((sub) => {
                    const remaining = sub.totalSessions - sub.usedSessions;
                    const expired = new Date(sub.endDate) < new Date();
                    return (
                      <Grid size={{ xs: 12, sm: 6, md: 4 }} key={sub.id}>
                        <Box
                          sx={{
                            p: 2, borderRadius: 2,
                            border: '1px solid rgba(108,92,231,0.1)',
                            backgroundColor: 'rgba(108,92,231,0.02)',
                          }}
                        >
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{sub.packageName}</Typography>
                          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                            <Chip
                              label={`${sub.usedSessions}/${sub.totalSessions} buổi`}
                              size="small"
                              sx={{
                                backgroundColor: remaining > 0 ? 'rgba(39,174,96,0.08)' : 'rgba(231,76,60,0.08)',
                                color: remaining > 0 ? '#27AE60' : '#E74C3C',
                              }}
                            />
                            {expired && <Chip label="Hết hạn" size="small" color="error" variant="outlined" />}
                          </Box>
                          <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1, display: 'block' }}>
                            Hạn: {sub.endDate}
                          </Typography>
                        </Box>
                      </Grid>
                    );
                  })}
                </Grid>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
