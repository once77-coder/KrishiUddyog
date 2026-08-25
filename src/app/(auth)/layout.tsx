import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Sprout } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Sign In | AgriConnect India',
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen min-h-dvh flex-col overflow-x-hidden bg-[var(--bg-base)]">
      {/* Subtle background texture — decorative only, no layout impact */}
      <div className="pointer-events-none fixed inset-0 hidden lg:block" aria-hidden="true">
        <Image
          src="/dashboard_banner_1779607415092.png"
          alt=""
          fill
          priority
          className="object-cover opacity-[0.035]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-[var(--bg-base)]/95 to-[var(--bg-base)]" />
      </div>

      <header className="relative z-10 shrink-0 border-b border-gray-200/80 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4 sm:h-14 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-700 shadow-sm sm:h-9 sm:w-9">
              <Sprout className="h-4 w-4 text-white sm:h-[18px] sm:w-[18px]" strokeWidth={2.5} />
            </div>
            <span className="text-sm font-semibold tracking-tight text-gray-900 sm:text-base">
              AgriConnect India
            </span>
          </Link>
          <Link
            href="/"
            className="text-xs font-medium text-gray-500 transition-colors hover:text-green-700 sm:text-sm"
          >
            Back to home
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-4 py-3 sm:px-6 sm:py-4">
        <div className="w-full max-w-[420px]">{children}</div>
      </main>

      <footer className="relative z-10 shrink-0 pb-3 pt-1 text-center">
        <p className="text-[10px] text-gray-400 sm:text-xs">
          © {new Date().getFullYear()} AgriConnect India · Secure farmer portal
        </p>
      </footer>
    </div>
  );
}
