'use client';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '@/hooks/useAuth';
import { registerSchema, RegisterFormData } from '@/lib/validators';
import { normalizeIndianPhone } from '@/lib/phone';
import { INDIAN_STATES } from '@/types/crop.types';
import { LANGUAGES } from '@/lib/constants';
import { Loader2, ArrowRight } from 'lucide-react';

export default function RegisterPage() {
  const { register: registerUser, loading, error } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema) as any,
    defaultValues: { role: 'farmer', language: 'hi' },
  });

  const onSubmit = async (data: RegisterFormData) => {
    const { confirmPassword, ...registerData } = data;
    await registerUser({
      ...registerData,
      phone: normalizeIndianPhone(registerData.phone),
    });
  };

  const inputClass =
    'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20';

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
        <p className="mt-2 text-sm text-gray-500">
          Register as a farmer or buyer to access mandi prices, AI tools, and more.
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="reg-name" className="mb-1.5 block text-sm font-medium text-gray-700">
            Full name
          </label>
          <input id="reg-name" {...register('name')} type="text" placeholder="Your full name" className={inputClass} />
          {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="reg-phone" className="mb-1.5 block text-sm font-medium text-gray-700">
            Mobile number
          </label>
          <input id="reg-phone" {...register('phone')} type="tel" placeholder="10-digit mobile number" className={inputClass} maxLength={14} inputMode="numeric" autoComplete="tel" />
          {errors.phone && <p className="mt-1.5 text-xs text-red-600">{errors.phone.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="reg-role" className="mb-1.5 block text-sm font-medium text-gray-700">
              I am a
            </label>
            <select id="reg-role" {...register('role')} className={inputClass}>
              <option value="farmer">Farmer</option>
              <option value="buyer">Buyer</option>
            </select>
          </div>
          <div>
            <label htmlFor="reg-language" className="mb-1.5 block text-sm font-medium text-gray-700">
              Language
            </label>
            <select id="reg-language" {...register('language')} className={inputClass}>
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="reg-state" className="mb-1.5 block text-sm font-medium text-gray-700">
            State
          </label>
          <select id="reg-state" {...register('state')} className={inputClass}>
            <option value="">Select your state</option>
            {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="reg-password" className="mb-1.5 block text-sm font-medium text-gray-700">
            Password
          </label>
          <input id="reg-password" {...register('password')} type="password" placeholder="Minimum 6 characters" className={inputClass} />
          {errors.password && <p className="mt-1.5 text-xs text-red-600">{errors.password.message}</p>}
        </div>

        <div>
          <label htmlFor="reg-confirm-password" className="mb-1.5 block text-sm font-medium text-gray-700">
            Confirm password
          </label>
          <input id="reg-confirm-password" {...register('confirmPassword')} type="password" placeholder="Re-enter password" className={inputClass} />
          {errors.confirmPassword && <p className="mt-1.5 text-xs text-red-600">{errors.confirmPassword.message}</p>}
        </div>

        <button
          id="reg-submit"
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Creating account…
            </>
          ) : (
            <>
              Create free account
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        Already registered?{' '}
        <Link href="/login" className="font-semibold text-green-700 hover:text-green-800 hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
