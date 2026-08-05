'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { LoginCredentials, RegisterData } from '@/types/auth.types';

export const useAuth = () => {
  const { user, token, isAuthenticated, setAuth, logout } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const login = async (credentials: LoginCredentials) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.post('/auth/login', credentials);
      if (!data?.data?.token) {
        throw new Error('Invalid login response from server');
      }
      setAuth(data.data);
      window.location.assign('/dashboard');
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } }; message?: string; code?: string };
      const msg =
        axiosErr?.response?.data?.message ||
        (axiosErr?.code === 'ERR_NETWORK' ? 'Cannot reach the server. Please check that the backend is running.' : null) ||
        axiosErr?.message ||
        'Login failed. Please try again.';
      const friendlyMsg = msg.toLowerCase().includes('invalid phone')
        ? 'Wrong phone number or password. Tap "Use demo account" or register a new account.'
        : msg;
      setError(friendlyMsg);
    } finally {
      setLoading(false);
    }
  };

  const register = async (formData: RegisterData) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.post('/auth/register', formData);
      if (!data?.data?.token) {
        throw new Error('Invalid registration response from server');
      }
      setAuth(data.data);
      window.location.assign('/dashboard');
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } }; message?: string; code?: string };
      const msg =
        axiosErr?.response?.data?.message ||
        (axiosErr?.code === 'ERR_NETWORK' ? 'Cannot reach the server. Please check that the backend is running.' : null) ||
        axiosErr?.message ||
        'Registration failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    // router.refresh() clears Next.js's client router cache so the middleware
    // re-evaluates and the dashboard layout unmounts immediately.
    router.refresh();
    router.push('/');
  };

  return { user, token, isAuthenticated, loading, error, login, register, logout: handleLogout };
};
