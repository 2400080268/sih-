

'use server';

import { cookies } from 'next/headers';
import { v4 as uuidv4 } from 'uuid';
import { readDb, writeDb, type Session } from './db';
import { redirect } from 'next/navigation';

const SESSION_COOKIE_NAME = 'campus-compass-session';

export async function createSession(userId: number): Promise<void> {
  const sessionId = uuidv4();
  const expires = new Date(Date.now() + 60 * 60 * 24 * 7 * 1000); // 1 week from now

  const newSession: Session = { sessionId, userId, expires: expires.toISOString() };

  try {
    const db = await readDb();
    // Remove any existing sessions for this user to prevent multiple active sessions
    db.sessions = db.sessions.filter(s => s.userId !== userId);
    db.sessions.push(newSession);
    await writeDb(db);

    cookies().set(SESSION_COOKIE_NAME, sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      expires: expires,
      path: '/',
    });

    console.log(`Session created: ${sessionId} for user ${userId}`);
  } catch (error) {
    console.error('Failed to create session:', error);
    // Because this can be called from a Server Component, we can't just throw.
    // We might need a more robust error handling strategy, like redirecting to an error page.
  }
}

export async function getSession(): Promise<{ userId: number; sessionId: string } | null> {
  const sessionId = cookies().get(SESSION_COOKIE_NAME)?.value;
  if (!sessionId) {
    return null;
  }
  
  const db = await readDb();
  
  const session = db.sessions.find(s => s.sessionId === sessionId);

  if (session && new Date(session.expires) > new Date()) {
    return { userId: session.userId, sessionId: session.sessionId };
  }
  
  // If session is expired or not found, clear the cookie and return null.
  if (session) {
    console.log(`Session ${sessionId} for user ${session.userId} has expired.`);
    const updatedDb = await readDb();
    updatedDb.sessions = updatedDb.sessions.filter(s => s.sessionId !== sessionId);
    await writeDb(updatedDb);
  } else {
    console.log(`Session ID ${sessionId} not found in store.`);
  }

  // Clear the invalid cookie.
  // Note: This part might not execute if getSession is called from a component that
  // has already started rendering. For robustness, validation should happen in middleware
  // or a dedicated route handler if strict redirection is needed.
  try {
    cookies().delete(SESSION_COOKIE_NAME);
  } catch (e) {
    // This will error in Server Components that are not Server Actions.
    // We can ignore it, as the user will be treated as logged out anyway.
  }


  return null;
}

export async function clearSession(): Promise<void> {
  const sessionId = cookies().get(SESSION_COOKIE_NAME)?.value;
  if (sessionId) {
    try {
      const db = await readDb();
      db.sessions = db.sessions.filter(s => s.sessionId !== sessionId);
      await writeDb(db);
    } catch (error) {
      console.error('Failed to clear session from DB:', error);
    } finally {
        cookies().delete(SESSION_COOKIE_NAME);
        console.log(`Session cleared: ${sessionId}`);
    }
  }
}
