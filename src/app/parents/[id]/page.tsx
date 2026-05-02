'use client';
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box, Typography, Card, CardContent, Chip, Button,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Skeleton,
} from '@mui/material';
import {
  ArrowBack as BackIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  School as SchoolIcon,
} from '@mui/icons-material';
import { getParent } from '@/services/api';

interface Parent {
  id: string;
  name: string;
  phone: string;
  email: string;
  createdAt: string;
  students: { id: string; name: string; dob: string; gender: string; currentGrade: string }[];
}

export default function ParentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [parent, setParent] = useState<Parent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      getParent(params.id as string)
        .then(setParent)
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [params.id]);

  if (loading) {
    return (
      <Box>
        <Skeleton variant="rounded" height={200} sx={{ borderRadius: 3, mb: 3 }} />
        <Skeleton variant="rounded" height={300} sx={{ borderRadius: 3 }} />
      </Box>
    );
  }

  if (!parent) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" sx={{ color: 'text.secondary' }}>Không tìm thấy phụ huynh</Typography>
        <Button onClick={() => router.push('/parents')} sx={{ mt: 2 }}>Quay lại</Button>
      </Box>
    );
  }

  return (
    <Box>
      <Button startIcon={<BackIcon />} onClick={() => router.push('/parents')}
        sx={{ mb: 3, color: 'text.secondary' }}>
        Quay lại danh sách
      </Button>

      {/* Parent Info Card */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Box
              sx={{
                width: 56, height: 56, borderRadius: 2,
                background: 'linear-gradient(135deg, #6C5CE7 0%, #A29BFE 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', fontWeight: 700, color: '#fff',
              }}
            >
              {parent.name.charAt(0)}
            </Box>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>{parent.name}</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                ID: {parent.id}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Chip icon={<PhoneIcon />} label={parent.phone} variant="outlined" />
            <Chip icon={<EmailIcon />} label={parent.email} variant="outlined" />
            <Chip
              icon={<SchoolIcon />}
              label={`${parent.students?.length || 0} học sinh`}
              sx={{ backgroundColor: 'rgba(0,180,216,0.08)', color: '#0096C7' }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Children Table */}
      <Card>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ p: 3, pb: 0 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>Danh sách con</Typography>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Họ tên</TableCell>
                  <TableCell>Ngày sinh</TableCell>
                  <TableCell>Giới tính</TableCell>
                  <TableCell>Lớp</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {parent.students?.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Chưa có học sinh nào
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  parent.students?.map((s) => (
                    <TableRow key={s.id} hover sx={{ cursor: 'pointer' }}
                      onClick={() => router.push(`/students/${s.id}`)}>
                      <TableCell><Typography variant="body2" sx={{ fontWeight: 600 }}>{s.name}</Typography></TableCell>
                      <TableCell>{s.dob}</TableCell>
                      <TableCell>{s.gender}</TableCell>
                      <TableCell><Chip label={s.currentGrade} size="small" /></TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
}
