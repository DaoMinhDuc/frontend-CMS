'use client';
import { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { getStudents, getParents, createStudent } from '@/services/api';
import { useSnackbar } from './useSnackbar';

export interface Student {
  id: string;
  name: string;
  dob: string;
  gender: string;
  currentGrade: string;
  parent?: { id: string; name: string };
}

export interface ParentOption {
  id: string;
  name: string;
}

export interface CreateStudentForm {
  name: string;
  dob: string;
  gender: string;
  currentGrade: string;
  parentId: string;
}

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [parentOptions, setParentOptions] = useState<ParentOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { snack, showSnack, showError, closeSnack } = useSnackbar();

  const form = useForm<CreateStudentForm>({
    defaultValues: { name: '', dob: '', gender: '', currentGrade: '', parentId: '' },
  });

  const fetchData = useCallback(() => {
    setLoading(true);
    Promise.all([getStudents(), getParents()])
      .then(([s, p]) => { setStudents(s); setParentOptions(p); })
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
      await createStudent(data);
      showSnack('Tạo học sinh thành công!');
      closeDialog();
      fetchData();
    } catch (err) {
      showError(err);
    }
  });

  return {
    students,
    parentOptions,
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
