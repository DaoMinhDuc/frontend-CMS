'use client';
import { useState, useEffect, useCallback } from 'react';
import {
  getClass,
  getStudents,
  registerStudent,
  cancelRegistration,
} from '@/services/api';
import { useSnackbar } from './useSnackbar';

export interface ClassRegistration {
  id: string;
  registeredAt: string;
  student: { id: string; name: string; currentGrade: string };
}

export interface ClassDetail {
  id: string;
  name: string;
  subject: string;
  dayOfWeek: string;
  timeSlot: string;
  teacherName: string;
  maxStudents: number;
  registrations: ClassRegistration[];
}

export interface StudentOption {
  id: string;
  name: string;
}

export function useClassDetail(classId: string) {
  const [cls, setCls] = useState<ClassDetail | null>(null);
  const [students, setStudents] = useState<StudentOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState('');
  const { snack, showSnack, showError, closeSnack } = useSnackbar();

  const fetchData = useCallback(() => {
    setLoading(true);
    Promise.all([getClass(classId), getStudents()])
      .then(([c, s]) => { setCls(c); setStudents(s); })
      .catch(() => showSnack('Không thể tải dữ liệu', 'error'))
      .finally(() => setLoading(false));
  }, [classId, showSnack]);

  useEffect(() => {
    if (classId) fetchData();
  }, [classId, fetchData]);

  const openDialog = useCallback(() => setDialogOpen(true), []);
  const closeDialog = useCallback(() => {
    setDialogOpen(false);
    setSelectedStudent('');
  }, []);

  const handleRegister = useCallback(async () => {
    try {
      await registerStudent(classId, selectedStudent);
      showSnack('Đăng ký thành công!');
      closeDialog();
      fetchData();
    } catch (err) {
      showError(err);
    }
  }, [classId, selectedStudent, showSnack, showError, closeDialog, fetchData]);

  const handleCancel = useCallback(async (regId: string) => {
    try {
      const result = await cancelRegistration(regId);
      showSnack(result.message);
      fetchData();
    } catch (err) {
      showError(err, 'Hủy thất bại');
    }
  }, [showSnack, showError, fetchData]);

  const registeredCount = cls?.registrations?.length || 0;
  const isFull = cls ? registeredCount >= cls.maxStudents : false;

  return {
    cls,
    students,
    loading,
    dialogOpen,
    openDialog,
    closeDialog,
    selectedStudent,
    setSelectedStudent,
    handleRegister,
    handleCancel,
    registeredCount,
    isFull,
    snack,
    closeSnack,
  };
}
