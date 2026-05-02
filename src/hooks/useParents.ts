'use client';
import { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { getParents, createParent } from '@/services/api';
import { useSnackbar } from './useSnackbar';

export interface Parent {
  id: string;
  name: string;
  phone: string;
  email: string;
  createdAt: string;
  students?: { id: string; name: string }[];
}

export interface CreateParentForm {
  name: string;
  phone: string;
  email: string;
}

export function useParents() {
  const [parents, setParents] = useState<Parent[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { snack, showSnack, showError, closeSnack } = useSnackbar();

  const form = useForm<CreateParentForm>({
    defaultValues: { name: '', phone: '', email: '' },
  });

  const fetchData = useCallback(() => {
    setLoading(true);
    getParents()
      .then(setParents)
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
      await createParent(data);
      showSnack('Tạo phụ huynh thành công!');
      closeDialog();
      fetchData();
    } catch (err) {
      showError(err);
    }
  });

  return {
    parents,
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
