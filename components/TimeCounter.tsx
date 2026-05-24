'use client';

import { useState, useEffect, useRef } from 'react';

export default function TimeCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const arrivalRef = useRef<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [text, setText] = useState('');

  useEffect(() => {
    arrivalRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setVisible(true);
        });
      },
      { threshold: 0.1 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    function tick() {
      const elapsedMs = Date.now() - (arrivalRef.current ?? Date.now());
      const mins = Math.floor(elapsedMs / 60000);
      const secs = Math.floor(elapsedMs / 1000) % 60;
      if (mins < 1) setText(`You've been here for ${secs} second${secs !== 1 ? 's' : ''}`);
      else setText(`You've been here for ${mins} minute${mins !== 1 ? 's' : ''}`);
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [visible]);

  return (
    <div ref={ref} className={`time-counter${visible ? ' visible' : ''}`}>
      {text}
    </div>
  );
}
