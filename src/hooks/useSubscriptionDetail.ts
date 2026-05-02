'use client';
import { useState, useEffect, useCallback } from 'react';
import { getSubscription, useSubscriptionSession } from '@/services/api';
import { useSnackbar } from './useSnackbar';

export interface SubDetail {
  id: string;
  packageName: string;
  startDate: string;
  endDate: string;
  totalSessions: number;
  usedSessions: number;
  student?: { id: string; name: string; currentGrade: string };
}

export function useSubscriptionDetail(subId: string) {
  const [sub, setSub] = useState<SubDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const { snack, showSnack, showError, closeSnack } = useSnackbar();

  const fetchData = useCallback(() => {
    setLoading(true);
    getSubscription(subId)
      .then(setSub)
      .catch(() => showSnack('Không thể tải dữ liệu', 'error'))
      .finally(() => setLoading(false));
  }, [subId, showSnack]);

  useEffect(() => {
    if (subId) fetchData();
  }, [subId, fetchData]);

  const handleUseSession = useCallback(async () => {
    try {
      const result = await useSubscriptionSession(subId);
      setSub(result);
      showSnack('Đã sử dụng 1 buổi!');
    } catch (err) {
      showError(err);
    }
  }, [subId, showSnack, showError]);

  const remaining = sub ? sub.totalSessions - sub.usedSessions : 0;
  const progress = sub ? (sub.usedSessions / sub.totalSessions) * 100 : 0;
  const expired = sub ? new Date(sub.endDate) < new Date() : false;
  const isActive = sub ? !expired && remaining > 0 : false;

  return {
    sub,
    loading,
    remaining,
    progress,
    expired,
    isActive,
    handleUseSession,
    snack,
    closeSnack,
  };
}
