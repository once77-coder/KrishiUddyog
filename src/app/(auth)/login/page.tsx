'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Sprout,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { loginSchema, LoginFormData } from '@/lib/validators';
import { normalizeIndianPhone } from '@/lib/phone';
import { Button } from '@/components/ui/Button';
import { useToastStore } from '@/components/ui/Toast';

const REMEMBER_PHONE_KEY = 'agriconnect-remember-phone';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

export default function LoginPage() {
  const { login, loading, error } = useAuth();
  const addToast = useToastStore((s) => s.addToast);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema) as any,
    defaultValues: { phone: '', password: '' },
  });

  useEffect(() => {
    const savedPhone = localStorage.getItem(REMEMBER_PHONE_KEY);
    if (savedPhone) {
      setValue('phone', savedPhone, { shouldValidate: false });
      setRememberMe(true);
    }
  }, [setValue]);

  const onSubmit = async (data: LoginFormData) => {
    const phone = normalizeIndianPhone(data.phone);

    if (rememberMe) {
      localStorage.setItem(REMEMBER_PHONE_KEY, phone);
    } else {
      localStorage.removeItem(REMEMBER_PHONE_KEY);
    }

    await login({ ...data, phone });
  };

  const fillDemoCredentials = () => {
    setValue('phone', '9876543210', { shouldValidate: true });
    setValue('password', 'password123', { shouldValidate: true });
  };

  const handleForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    addToast(
      'Password reset is not available yet. Contact support or create a new account.',
      'info'
    );
  };

  const handleGoogleLogin = () => {
    addToast('Google sign-in will be available soon.', 'info');
  };

  const fieldClass = (hasError: boolean) =>
    [
      'w-full rounded-xl border bg-white py-2.5 text-sm text-gray-900',
      'placeholder:text-gray-400 transition-all duration-200',
      'focus:outline-none focus:ring-2 focus:ring-green-600/15 focus:border-green-600',
      hasError
        ? 'border-red-300 focus:border-red-500 focus:ring-red-500/15'
        : 'border-gray-200 hover:border-gray-300',
    ].join(' ');

  return (
    <div className="auth-login-card rounded-2xl border border-gray-200/90 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.06)] sm:p-7">
      {/* Logo & heading */}
      <div className="auth-login-header mb-5 text-center sm:mb-6">
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-green-700 shadow-[0_2px_8px_rgba(21,128,61,0.25)]">
          <Sprout className="h-5 w-5 text-white" strokeWidth={2.5} />
        </div>
        <h1 className="text-xl font-semibold tracking-tight text-gray-900 sm:text-[1.375rem]">
          Welcome back
        </h1>
        <p className="mt-1.5 text-sm leading-snug text-gray-500">
          Sign in with your mobile number to access your dashboard.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="auth-login-alert mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm leading-snug text-red-700"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="auth-login-form space-y-3.5 sm:space-y-4">
        <div>
          <label htmlFor="login-phone" className="mb-1.5 block text-sm font-medium text-gray-700">
            Mobile number
          </label>
          <div className="relative">
            <Phone
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <input
              id="login-phone"
              {...register('phone')}
              type="tel"
              placeholder="10-digit mobile number"
              className={`${fieldClass(!!errors.phone)} pl-10 pr-4`}
              maxLength={14}
              inputMode="numeric"
              autoComplete="tel"
            />
          </div>
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-gray-700">
            Password
          </label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <input
              id="login-password"
              {...register('password')}
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              className={`${fieldClass(!!errors.password)} pl-10 pr-11`}
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 pt-0.5">
          <label className="flex cursor-pointer select-none items-center gap-2">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-green-700 focus:ring-green-600/30"
            />
            <span className="text-sm text-gray-600">Remember me</span>
          </label>
          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-sm font-medium text-green-700 transition-colors hover:text-green-800"
          >
            Forgot password?
          </button>
        </div>

        <Button
          id="login-submit"
          type="submit"
          variant="primary"
          size="md"
          fullWidth
          loading={loading}
          className="!rounded-xl !py-2.5 !font-semibold !shadow-[0_2px_8px_rgba(21,128,61,0.2)] hover:!shadow-[0_4px_14px_rgba(21,128,61,0.25)]"
        >
          {!loading && (
            <>
              Sign in
              <ArrowRight className="h-4 w-4" />
            </>
          )}
          {loading && 'Signing in…'}
        </Button>
      </form>

      <div className="auth-login-divider my-4 flex items-center gap-3 sm:my-5">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-xs font-medium text-gray-400">or</span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      <button
        type="button"
        onClick={handleGoogleLogin}
        className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-gray-200 bg-white py-2.5 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:border-gray-300 hover:bg-gray-50 hover:shadow"
      >
        <GoogleIcon />
        Continue with Google
      </button>

      <p className="auth-login-footer mt-4 text-center text-sm text-gray-600 sm:mt-5">
        Don&apos;t have an account?{' '}
        <Link
          href="/register"
          className="font-semibold text-green-700 transition-colors hover:text-green-800"
        >
          Create account
        </Link>
      </p>

      {/* Demo credentials — collapsed by default on short screens */}
      <div className="auth-login-demo mt-4 border-t border-gray-100 pt-4 sm:mt-5">
        <button
          type="button"
          onClick={() => setShowDemo((v) => !v)}
          className="w-full text-center text-xs font-medium text-gray-400 transition-colors hover:text-gray-600"
        >
          {showDemo ? 'Hide demo account' : 'Try demo account'}
        </button>
        {showDemo && (
          <div className="mt-3 rounded-xl border border-dashed border-gray-200 bg-gray-50/80 px-3.5 py-3">
            <p className="text-xs text-gray-500">
              Phone <span className="font-medium text-gray-700">9876543210</span>
              {' · '}
              Password <span className="font-medium text-gray-700">password123</span>
            </p>
            <button
              type="button"
              onClick={fillDemoCredentials}
              className="mt-2.5 w-full rounded-lg border border-green-200 bg-white py-2 text-xs font-semibold text-green-700 transition-colors hover:bg-green-50"
            >
              Fill demo credentials
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
