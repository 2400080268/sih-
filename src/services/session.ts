
'use server';

import { User } from './users';
import { cookies } from 'next/headers';
import { v4 as uuidv4 } from 'uuid';

// In a real app, this session store should be a database or a Redis cache.
// For this example, we use a global in-memory object.
if (typeof (global as any).sessionStore === 'undefined') {
  (global as any).sessionStore = new Map<string, number>();
}
const sessionStore: Map<string, number> = (global as any).sessionStore;

const SESSION_COOKIE_NAME = 'campus-compass-session';

export async function createSession(userId: number) {
  const sessionId = uuidv4();
  sessionStore.set(sessionId, userId);
  cookies().set(SESSION_COOKIE_NAME, sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: '/',
  });
  console.log(`Session created: ${sessionId} for user ${userId}`);
}

export async function getSession() {
  const sessionId = cookies().get(SESSION_COOKIE_NAME)?.value;
  if (!sessionId) {
    return null;
  }
  
  if (!sessionStore.has(sessionId)) {
    console.log(`Invalid session ID from cookie: ${sessionId}`);
    // Clear the invalid cookie
    cookies().delete(SESSION_COOKIE_NAME);
    return null;
  }
  
  const userId = sessionStore.get(sessionId);
  if (!userId) {
     console.log(`Session ID exists, but no user ID found: ${sessionId}`);
    return null;
  }
  
  console.log(`Session found: ${sessionId} for user ${userId}`);
  return { userId, sessionId };
}

export async function clearSession() {
  const sessionId = cookies().get(SESSION_COOKIE_NAME)?.value;
  if (sessionId) {
    sessionStore.delete(sessionId);
    cookies().delete(SESSION_COOKIE_NAME);
    console.log(`Session cleared: ${sessionId}`);
  }
}
