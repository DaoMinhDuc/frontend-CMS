'use client';
import { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { getClasses, createClass } from '@/services/api';
import { useSnackbar } from './useSnackbar';

export interface ClassItem {
  id: string;
  name: string;
  subject: string;
  dayOfWeek: string;
  timeSlot: string;
  teacherName: string;
  maxStudents: number;
  currentStudents?: number;
}

export interface CreateClassForm {
  name: string;
  subject: string;
  dayOfWeek: string;
  timeSlot: string;
  teacherName: string;
  maxStudents: number;
}

export const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const DAY_COLORS: Record<string, string> = {
  Monday: '#6C5CE7', Tuesday: '#0984E3', Wednesday: '#00B4D8',
  Thursday: '#27AE60', Friday: '#F39C12', Saturday: '#E17055', Sunday: '#E74C3C',
};

export function useClasses() {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterDay, setFilterDay] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const { snack, showSnack, showError, closeSnack } = useSnackbar();

  const form = useForm<CreateClassForm>({
    defaultValues: { name: '', subject: '', dayOfWeek: '', timeSlot: '', teacherName: '', maxStudents: 30 },
  });

  const fetchData = useCallback((day?: string) => {
    setLoading(true);
    getClasses(day || undefined)
      .then(setClasses)
      .catch(() => showSnack('Không thể tải dữ liệu', 'error'))
      .finally(() => setLoading(false));
  }, [showSnack]);

  useEffect(() => { fetchData(filterDay); }, [filterDay, fetchData]);

  const openDialog = useCallback(() => setDialogOpen(true), []);
  const closeDialog = useCallback(() => {
    setDialogOpen(false);
    form.reset();
  }, [form]);

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      await createClass(data);
      showSnack('Tạo lớp thành công!');
      closeDialog();
      fetchData(filterDay);
    } catch (err) {
      showError(err);
    }
  });

  return {
    classes,
    loading,
    filterDay,
    setFilterDay,
    dialogOpen,
    openDialog,
    closeDialog,
    form,
    handleSubmit,
    snack,
    closeSnack,
  };
}
