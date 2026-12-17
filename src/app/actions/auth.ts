'use server';

/**
 * Admin Authentication Server Actions
 * Provides lightweight PIN-based route protection for Kuya Mel's workshop console.
 */

import { cookies } from 'next/headers';

const ADMIN_SESSION_COOKIE = 'mel_admin_session';
const DEFAULT_PASSCODE = 'mel-2026';

/**
 * Verifies the entered workshop PIN and sets an httpOnly session cookie.
 */
export async function verifyAdminPasscode(enteredPin: string): Promise<{
  isSuccess: boolean;
  errorMessage?: string;
}> {
  const configuredPasscode = process.env.ADMIN_PASSCODE || DEFAULT_PASSCODE;

  if (!enteredPin || enteredPin.trim() !== configuredPasscode) {
    return {
      isSuccess: false,
      errorMessage: 'Invalid workshop PIN. Please check and try again.',
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, 'authenticated', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });

  return { isSuccess: true };
}

/**
 * Checks if the current browser session holds a valid admin authentication cookie.
 */
export async function checkAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ADMIN_SESSION_COOKIE);
  return sessionCookie?.value === 'authenticated';
}

/**
 * Logs out the administrator by clearing the session cookie.
 */
export async function logoutAdmin(): Promise<{ isSuccess: boolean }> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
  return { isSuccess: true };
}
