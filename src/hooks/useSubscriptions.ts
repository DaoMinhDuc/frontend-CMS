'use client';
import { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { getSubscriptions, getStudents, createSubscription } from '@/services/api';
import { useSnackbar } from './useSnackbar';

export interface Sub {
  id: string;
  packageName: string;
  startDate: string;
  endDate: string;
  totalSessions: number;
  usedSessions: number;
  student?: { id: string; name: string };
}

export interface StudentOption {
  id: string;
  name: string;
}

export interface CreateSubscriptionForm {
  studentId: string;
  packageName: string;
  startDate: string;
  endDate: string;
  totalSessions: number;
}

export function useSubscriptions() {
  const [subs, setSubs] = useState<Sub[]>([]);
  const [studentOptions, setStudentOptions] = useState<StudentOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { snack, showSnack, showError, closeSnack } = useSnackbar();

  const form = useForm<CreateSubscriptionForm>({
    defaultValues: { studentId: '', packageName: '', startDate: '', endDate: '', totalSessions: 10 },
  });

  const fetchData = useCallback(() => {
    setLoading(true);
    Promise.all([getSubscriptions(), getStudents()])
      .then(([s, st]) => { setSubs(s); setStudentOptions(st); })
      .catch(() => showSnack('Không thể tải dữ liệu', 'error'))
      .finally(() => setLoading(false));
  }, [showSnack]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const openDialog = useCallback(() => setDialogOpen(true), []);
  const closeDialog = useCallback(() => {
    setDialogOpen(false);
    form.reset();
  }, [form]);

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      await createSubscription(data);
      showSnack('Tạo gói học thành công!');
      closeDialog();
      fetchData();
    } catch (err) {
      showError(err);
    }
  });

  return {
    subs,
    studentOptions,
    loading,
    dialogOpen,
    openDialog,
    closeDialog,
    form,
    handleSubmit,
    snack,
    closeSnack,
  };
}
