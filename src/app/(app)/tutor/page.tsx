
'use client';
import { useEffect } from 'react';

export default function RedirectToNotebookLM() {
  useEffect(() => {
    window.location.href = 'https://notebooklm.google.com/';
  }, []);

  return (
    <div className="flex h-screen items-center justify-center">
      <p>Redirecting to AI Tutor...</p>
    </div>
  );
}
