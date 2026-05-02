'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import {
  Box, Card, CardContent, Typography, Chip,
} from '@mui/material';
import {
  Schedule as ScheduleIcon,
  Person as TeacherIcon,
} from '@mui/icons-material';

interface ClassItem {
  id: string;
  name: string;
  subject: string;
  dayOfWeek: string;
  timeSlot: string;
  teacherName: string;
  maxStudents: number;
  currentStudents?: number;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const DAY_COLORS: Record<string, string> = {
  Monday: '#6C5CE7', Tuesday: '#0984E3', Wednesday: '#00B4D8',
  Thursday: '#27AE60', Friday: '#F39C12', Saturday: '#E17055', Sunday: '#E74C3C',
};

interface WeeklyScheduleProps {
  classes: ClassItem[];
}

export default function WeeklySchedule({ classes }: WeeklyScheduleProps) {
  const router = useRouter();

  // Group classes by day
  const byDay: Record<string, ClassItem[]> = {};
  for (const day of DAYS) {
    byDay[day] = classes
      .filter((c) => c.dayOfWeek === day)
      .sort((a, b) => {
        const aStart = a.timeSlot.split('-')[0];
        const bStart = b.timeSlot.split('-')[0];
        return aStart.localeCompare(bStart);
      });
  }

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(4, 1fr)',
          lg: 'repeat(7, 1fr)',
        },
        gap: 1.5,
      }}
    >
      {DAYS.map((day) => {
        const dayColor = DAY_COLORS[day] || '#6C5CE7';
        const dayClasses = byDay[day];

        return (
          <Box key={day} sx={{ minWidth: 0 }}>
            {/* Day Header */}
            <Box
              sx={{
                textAlign: 'center',
                py: 1.5,
                px: 1,
                borderRadius: 2,
                mb: 1,
                background: `${dayColor}12`,
                border: `1px solid ${dayColor}25`,
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 700, color: dayColor, fontSize: '0.8rem' }}
              >
                {day}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {dayClasses.length} lớp
              </Typography>
            </Box>

            {/* Class slots */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {dayClasses.length === 0 ? (
                <Box
                  sx={{
                    textAlign: 'center',
                    py: 3,
                    borderRadius: 2,
                    border: '1px dashed rgba(107,114,128,0.15)',
                    backgroundColor: 'rgba(107,114,128,0.02)',
                  }}
                >
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
                    Trống
                  </Typography>
                </Box>
              ) : (
                dayClasses.map((cls) => (
                  <Card
                    key={cls.id}
                    sx={{
                      cursor: 'pointer',
                      borderLeft: `3px solid ${dayColor}`,
                      transition: 'all 0.2s',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: `0 4px 12px ${dayColor}20`,
                      },
                    }}
                    onClick={() => router.push(`/classes/${cls.id}`)}
                  >
                    <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 700,
                          fontSize: '0.8rem',
                          mb: 0.5,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          color: 'text.primary',
                        }}
                      >
                        {cls.name}
                      </Typography>

                      <Chip
                        label={cls.subject}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.65rem',
                          mb: 1,
                          backgroundColor: `${dayColor}10`,
                          color: dayColor,
                          fontWeight: 600,
                        }}
                      />

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                        <ScheduleIcon sx={{ fontSize: 12, color: 'text.secondary' }} />
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 600 }}>
                          {cls.timeSlot}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <TeacherIcon sx={{ fontSize: 12, color: 'text.secondary' }} />
                        <Typography
                          variant="caption"
                          sx={{
                            color: 'text.secondary',
                            fontSize: '0.7rem',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {cls.teacherName}
                        </Typography>
                      </Box>

                      {/* Mini capacity indicator */}
                      <Box sx={{ mt: 1 }}>
                        <Box
                          sx={{
                            height: 3,
                            borderRadius: 2,
                            backgroundColor: 'rgba(107,114,128,0.1)',
                            overflow: 'hidden',
                          }}
                        >
                          <Box
                            sx={{
                              height: '100%',
                              borderRadius: 2,
                              width: `${Math.min(((cls.currentStudents || 0) / cls.maxStudents) * 100, 100)}%`,
                              background: dayColor,
                              opacity: 0.6,
                            }}
                          />
                        </Box>
                        <Typography
                          variant="caption"
                          sx={{ color: 'text.secondary', fontSize: '0.6rem', mt: 0.25, display: 'block' }}
                        >
                          {cls.currentStudents || 0}/{cls.maxStudents}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                ))
              )}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
