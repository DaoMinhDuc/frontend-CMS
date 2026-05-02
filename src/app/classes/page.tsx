'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box, TextField, MenuItem, Chip, Card, CardContent, Grid,
  Typography, Skeleton, ToggleButtonGroup, ToggleButton,
} from '@mui/material';
import {
  Add as AddIcon,
  Schedule as ScheduleIcon,
  Person as TeacherIcon,
  Group as GroupIcon,
  ViewModule as CardViewIcon,
  CalendarMonth as WeekViewIcon,
} from '@mui/icons-material';
import { Controller } from 'react-hook-form';
import { PageHeader, AppSnackbar, FormDialog, AppButton, WeeklySchedule } from '@/components/shared';
import { useClasses, DAYS_OF_WEEK, DAY_COLORS, ClassItem } from '@/hooks';

function ClassCard({ cls, onClick }: { cls: ClassItem; onClick: () => void }) {
  const dayColor = DAY_COLORS[cls.dayOfWeek] || '#6C5CE7';
  const fillPercent = Math.min(((cls.currentStudents || 0) / cls.maxStudents) * 100, 100);
  const isNearFull = (cls.currentStudents || 0) / cls.maxStudents > 0.8;

  return (
    <Card sx={{ cursor: 'pointer', height: '100%' }} onClick={onClick}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{cls.name}</Typography>
            <Chip label={cls.subject} size="small"
              sx={{ mt: 0.5, backgroundColor: `${dayColor}12`, color: dayColor, fontWeight: 600 }} />
          </Box>
          <Chip label={cls.dayOfWeek} size="small"
            sx={{ backgroundColor: `${dayColor}12`, color: dayColor, fontWeight: 700, border: `1px solid ${dayColor}30` }} />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {[
            { icon: <ScheduleIcon sx={{ fontSize: 16, color: 'text.secondary' }} />, text: cls.timeSlot },
            { icon: <TeacherIcon sx={{ fontSize: 16, color: 'text.secondary' }} />, text: cls.teacherName },
            { icon: <GroupIcon sx={{ fontSize: 16, color: 'text.secondary' }} />, text: `${cls.currentStudents || 0}/${cls.maxStudents} học sinh` },
          ].map((item, i) => (
            <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {item.icon}
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>{item.text}</Typography>
            </Box>
          ))}
        </Box>

        <Box sx={{ mt: 2, height: 4, borderRadius: 2, backgroundColor: 'rgba(107,114,128,0.1)', overflow: 'hidden' }}>
          <Box sx={{
            height: '100%', borderRadius: 2, width: `${fillPercent}%`,
            background: isNearFull
              ? 'linear-gradient(90deg, #E74C3C, #E17055)'
              : `linear-gradient(90deg, #6C5CE7, #00B4D8)`,
            transition: 'width 0.5s ease',
          }} />
        </Box>
      </CardContent>
    </Card>
  );
}

export default function ClassesPage() {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<'cards' | 'week'>('cards');
  const {
    classes, loading, filterDay, setFilterDay, dialogOpen, openDialog, closeDialog,
    form, handleSubmit, snack, closeSnack,
  } = useClasses();

  return (
    <Box>
      <PageHeader
        title="Lớp học"
        subtitle="Quản lý lớp học và lịch dạy"
        action={
          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={(_, v) => v && setViewMode(v)}
              size="small"
              sx={{
                '& .MuiToggleButton-root': {
                  border: '1px solid rgba(108,92,231,0.15)',
                  color: 'text.secondary',
                  '&.Mui-selected': {
                    backgroundColor: 'rgba(108,92,231,0.08)',
                    color: '#6C5CE7',
                    borderColor: 'rgba(108,92,231,0.3)',
                  },
                },
              }}
            >
              <ToggleButton value="cards" title="Dạng thẻ"><CardViewIcon fontSize="small" /></ToggleButton>
              <ToggleButton value="week" title="Lịch tuần"><WeekViewIcon fontSize="small" /></ToggleButton>
            </ToggleButtonGroup>
            <AppButton variant="contained" startIcon={<AddIcon />} onClick={openDialog} id="btn-add-class">
              Tạo lớp mới
            </AppButton>
          </Box>
        }
      />

      {/* Weekly Schedule View */}
      {viewMode === 'week' ? (
        loading ? (
          <Skeleton variant="rounded" height={400} sx={{ borderRadius: 3 }} />
        ) : (
          <WeeklySchedule classes={classes} />
        )
      ) : (
        <>
          {/* Day filter chips */}
          <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
            <Chip label="Tất cả" onClick={() => setFilterDay('')}
              sx={{
                fontWeight: 600,
                ...(filterDay === '' && {
                  background: 'linear-gradient(135deg, #6C5CE7, #00B4D8)',
                  color: '#fff',
                }),
              }} />
            {DAYS_OF_WEEK.map((day) => (
              <Chip key={day} label={day} onClick={() => setFilterDay(day)}
                sx={{
                  fontWeight: 600,
                  ...(filterDay === day && {
                    backgroundColor: `${DAY_COLORS[day]}15`,
                    color: DAY_COLORS[day],
                    border: `1px solid ${DAY_COLORS[day]}30`,
                  }),
                }} />
            ))}
          </Box>

          {/* Card Grid */}
          <Grid container spacing={3}>
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={i}>
                  <Skeleton variant="rounded" height={220} sx={{ borderRadius: 3 }} />
                </Grid>
              ))
            ) : classes.length === 0 ? (
              <Grid size={{ xs: 12 }}>
                <Card>
                  <CardContent sx={{ py: 6, textAlign: 'center' }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Không có lớp nào{filterDay ? ` vào ${filterDay}` : ''}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ) : (
              classes.map((cls) => (
                <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={cls.id}>
                  <ClassCard cls={cls} onClick={() => router.push(`/classes/${cls.id}`)} />
                </Grid>
              ))
            )}
          </Grid>
        </>
      )}

      {/* Create Form Dialog */}
      <FormDialog open={dialogOpen} onClose={closeDialog} onSubmit={handleSubmit}
        title="Tạo lớp mới" submitId="btn-submit-class">
        <Controller name="name" control={form.control} rules={{ required: 'Vui lòng nhập tên lớp' }}
          render={({ field, fieldState }) => (
            <TextField {...field} label="Tên lớp" fullWidth error={!!fieldState.error}
              helperText={fieldState.error?.message} id="input-class-name" />
          )} />
        <Controller name="subject" control={form.control} rules={{ required: 'Vui lòng nhập môn học' }}
          render={({ field, fieldState }) => (
            <TextField {...field} label="Môn học" fullWidth error={!!fieldState.error}
              helperText={fieldState.error?.message} id="input-class-subject" />
          )} />
        <Controller name="dayOfWeek" control={form.control} rules={{ required: 'Vui lòng chọn ngày' }}
          render={({ field, fieldState }) => (
            <TextField {...field} select label="Ngày học" fullWidth error={!!fieldState.error}
              helperText={fieldState.error?.message} id="input-class-day">
              {DAYS_OF_WEEK.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
            </TextField>
          )} />
        <Controller name="timeSlot" control={form.control} rules={{ required: 'Vui lòng nhập khung giờ' }}
          render={({ field, fieldState }) => (
            <TextField {...field} label="Khung giờ (VD: 08:00-09:30)" fullWidth placeholder="08:00-09:30"
              error={!!fieldState.error} helperText={fieldState.error?.message} id="input-class-timeslot" />
          )} />
        <Controller name="teacherName" control={form.control} rules={{ required: 'Vui lòng nhập tên GV' }}
          render={({ field, fieldState }) => (
            <TextField {...field} label="Giáo viên" fullWidth error={!!fieldState.error}
              helperText={fieldState.error?.message} id="input-class-teacher" />
          )} />
        <Controller name="maxStudents" control={form.control}
          render={({ field }) => (
            <TextField {...field} label="Sĩ số tối đa" type="number" fullWidth
              onChange={(e) => field.onChange(parseInt(e.target.value) || 1)} id="input-class-max" />
          )} />
      </FormDialog>

      <AppSnackbar state={snack} onClose={closeSnack} />
    </Box>
  );
}
