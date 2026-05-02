'use client';
import React, { useEffect, useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Skeleton,
  Chip,
} from '@mui/material';
import {
  People as PeopleIcon,
  School as SchoolIcon,
  Class as ClassIcon,
  CardMembership as SubIcon,
  TrendingUp as TrendIcon,
} from '@mui/icons-material';
import { getParents, getStudents, getClasses, getSubscriptions } from '@/services/api';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  gradient: string;
  subtitle?: string;
}

function StatsCard({ title, value, icon, gradient, subtitle }: StatsCardProps) {
  return (
    <Card
      sx={{
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: gradient,
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography
              variant="caption"
              sx={{ color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}
            >
              {title}
            </Typography>
            <Typography variant="h4" sx={{ mt: 1, fontWeight: 800, color: 'text.primary' }}>
              {value}
            </Typography>
            {subtitle && (
              <Chip
                icon={<TrendIcon sx={{ fontSize: 14 }} />}
                label={subtitle}
                size="small"
                sx={{
                  mt: 1,
                  backgroundColor: 'rgba(39, 174, 96, 0.08)',
                  color: '#27AE60',
                  fontWeight: 600,
                  fontSize: '0.7rem',
                }}
              />
            )}
          </Box>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              background: gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 0.9,
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const [stats, setStats] = useState({
    parents: 0,
    students: 0,
    classes: 0,
    subscriptions: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getParents(), getStudents(), getClasses(), getSubscriptions()])
      .then(([parents, students, classes, subs]) => {
        setStats({
          parents: parents.length,
          students: students.length,
          classes: classes.length,
          subscriptions: subs.length,
        });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const cards: StatsCardProps[] = [
    {
      title: 'Phụ huynh',
      value: stats.parents,
      icon: <PeopleIcon sx={{ color: '#fff' }} />,
      gradient: 'linear-gradient(135deg, #6C5CE7 0%, #A29BFE 100%)',
      subtitle: 'Tổng số',
    },
    {
      title: 'Học sinh',
      value: stats.students,
      icon: <SchoolIcon sx={{ color: '#fff' }} />,
      gradient: 'linear-gradient(135deg, #00B4D8 0%, #48CAE4 100%)',
      subtitle: 'Đang hoạt động',
    },
    {
      title: 'Lớp học',
      value: stats.classes,
      icon: <ClassIcon sx={{ color: '#fff' }} />,
      gradient: 'linear-gradient(135deg, #E17055 0%, #FDCB6E 100%)',
      subtitle: 'Đang mở',
    },
    {
      title: 'Gói học',
      value: stats.subscriptions,
      icon: <SubIcon sx={{ color: '#fff' }} />,
      gradient: 'linear-gradient(135deg, #27AE60 0%, #2ECC71 100%)',
      subtitle: 'Đang sử dụng',
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>
          Dashboard
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>
          Tổng quan hệ thống quản lý học sinh
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {cards.map((card, index) => (
          <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={index}>
            {loading ? (
              <Skeleton variant="rounded" height={140} sx={{ borderRadius: 3 }} />
            ) : (
              <StatsCard {...card} />
            )}
          </Grid>
        ))}
      </Grid>

      {/* Quick Info Section */}
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2 }}>
                ⚡ Bắt đầu nhanh
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {[
                  { step: '1', text: 'Tạo Phụ huynh mới' },
                  { step: '2', text: 'Thêm Học sinh (liên kết phụ huynh)' },
                  { step: '3', text: 'Tạo Lớp học' },
                  { step: '4', text: 'Khởi tạo Gói học cho học sinh' },
                  { step: '5', text: 'Đăng ký học sinh vào lớp' },
                ].map((item) => (
                  <Box
                    key={item.step}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      p: 1.5,
                      borderRadius: 2,
                      backgroundColor: 'rgba(108, 92, 231, 0.03)',
                      border: '1px solid rgba(108, 92, 231, 0.08)',
                      transition: 'all 0.2s',
                      cursor: 'pointer',
                      '&:hover': {
                        backgroundColor: 'rgba(108, 92, 231, 0.06)',
                        borderColor: 'rgba(108, 92, 231, 0.15)',
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #6C5CE7, #00B4D8)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: '#fff',
                        flexShrink: 0,
                      }}
                    >
                      {item.step}
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {item.text}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2 }}>
                📋 Quy tắc đăng ký lớp
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {[
                  '✅ Lớp chưa đạt sĩ số tối đa',
                  '✅ Học sinh chưa có lớp trùng khung giờ',
                  '✅ Gói học còn hiệu lực & còn buổi',
                  '🔄 Hủy trước 24h → hoàn 1 buổi',
                  '❌ Hủy sát giờ → không hoàn buổi',
                ].map((rule, i) => (
                  <Typography key={i} variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                    {rule}
                  </Typography>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
