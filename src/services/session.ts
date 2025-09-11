
'use server';

import { cookies } from 'next/headers';
import { v4 as uuidv4 } from 'uuid';
import { readDb, writeDb, type Session } from './db';

const SESSION_COOKIE_NAME = 'campus-compass-session';

export async function createSession(userId: number): Promise<void> {
  const sessionId = uuidv4();
  const expires = new Date(Date.now() + 60 * 60 * 24 * 7 * 1000); // 1 week from now

  const newSession: Session = { sessionId, userId, expires };

  try {
    const db = await readDb();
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
  }
}

export async function getSession(): Promise<{ userId: number; sessionId: string } | null> {
  const sessionId = cookies().get(SESSION_COOKIE_NAME)?.value;
  if (!sessionId) {
    return null;
  }
  
  const db = await readDb();
  
  // Find the session and check if it's expired
  const session = db.sessions.find(s => s.sessionId === sessionId);

  if (session && new Date(session.expires) > new Date()) {
    console.log(`Session found: ${sessionId} for user ${session.userId}`);
    return { userId: session.userId, sessionId: session.sessionId };
  }
  
  // If session is not found or is expired, clean it up
  if (session) {
    db.sessions = db.sessions.filter(s => s.sessionId !== sessionId);
    await writeDb(db);
  }
  
  console.log(`Invalid or expired session ID: ${sessionId}. Clearing cookie.`);
  cookies().delete(SESSION_COOKIE_NAME);
  return null;
}

export async function clearSession(): Promise<void> {
  const sessionId = cookies().get(SESSION_COOKIE_NAME)?.value;
  if (sessionId) {
    try {
      const db = await readDb();
      db.sessions = db.sessions.filter(s => s.sessionId !== sessionId);
      await writeDb(db);

      cookies().delete(SESSION_COOKIE_NAME);
      console.log(`Session cleared: ${sessionId}`);
    } catch (error) {
      console.error('Failed to clear session:', error);
    }
  }
}
