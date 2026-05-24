'use client';

import { useState, useEffect } from 'react';

export default function LoadingScreen() {
  const [phase, setPhase] = useState<'in' | 'out' | 'gone'>('in');

  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase('out'), 2800);
    const removeTimer = setTimeout(() => setPhase('gone'), 3600);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div className={`loading-screen${phase === 'out' ? ' fade-out' : ''}`}>
      <p className="loading-text">Welcome to The Clearing. Breathe.</p>
    </div>
  );
}
