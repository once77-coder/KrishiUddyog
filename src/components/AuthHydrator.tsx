'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';

/** Rehydrate persisted auth before dashboard routes render. */
export function AuthHydrator() {
  useEffect(() => {
    void useAuthStore.persist.rehydrate();
  }, []);

  return null;
}
