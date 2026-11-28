'use client';

import Link from 'next/link';
import { handleSignOut } from '@/app/lib/auth-actions';

interface HeaderProps {
  isLoggedIn: boolean;
  userName?: string | null;
}

export default function Header({ isLoggedIn, userName }: HeaderProps) {
  const currentDate =
    typeof window !== 'undefined'
      ? new Date().toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : '';

  return (
    <header className="bg-blue-900 text-white p-6 shadow-md">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <Link href="/" className="text-3xl font-bold hover:text-blue-200">
            Paris Ward
          </Link>
          <p suppressHydrationWarning className="text-blue-200 mt-1 min-h-[24px]">
            {currentDate}
          </p>
        </div>

        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link href="/" className="hover:text-blue-200">
            Home
          </Link>
          <Link href="/meetings" className="hover:text-blue-200">
            Meetings
          </Link>

          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              {userName && (
                <span className="text-blue-200 hidden md:inline">
                  {userName}
                </span>
              )}
              <form action={handleSignOut}>
                <button
                  type="submit"
                  className="rounded-md bg-white/15 px-3 py-1.5 text-white hover:bg-white/25 transition"
                >
                  Sign Out
                </button>
              </form>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-md bg-white px-3 py-1.5 text-blue-900 font-semibold hover:bg-blue-100 transition"
            >
              Bishopric Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}