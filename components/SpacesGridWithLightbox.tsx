'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Room } from '@/lib/content';
import { assetPath } from '@/lib/paths';

interface Props {
  rooms: Room[];
}

export default function SpacesGridWithLightbox({ rooms }: Props) {
  const [openIdx, setOpenIdx] = useState<number>(-1);

  const close = useCallback(() => {
    setOpenIdx(-1);
    document.body.style.overflow = '';
  }, []);

  const nav = useCallback(
    (dir: 1 | -1) => {
      setOpenIdx((prev) => (prev < 0 ? prev : (prev + dir + rooms.length) % rooms.length));
    },
    [rooms.length],
  );

  useEffect(() => {
    if (openIdx >= 0) document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [openIdx]);

  useEffect(() => {
    if (openIdx < 0) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') nav(-1);
      if (e.key === 'ArrowRight') nav(1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIdx, close, nav]);

  // Touch swipe
  useEffect(() => {
    if (openIdx < 0) return;
    let startX = 0;
    const onStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
    };
    const onEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) nav(dx < 0 ? 1 : -1);
    };
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend', onEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend', onEnd);
    };
  }, [openIdx, nav]);

  const openRoom = openIdx >= 0 ? rooms[openIdx] : null;

  return (
    <>
      <div className="spaces-grid">
        {rooms.map((room, i) => (
          <div key={room.id} className="space-cell" onClick={() => setOpenIdx(i)}>
            <div
              className="room-img"
              style={{ backgroundImage: `url('${assetPath('/images/' + room.img)}')` }}
            />
            <div className="space-overlay">
              <p className="name">{room.title}</p>
              <p className="sub">{room.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {openRoom && (
        <div className="lightbox">
          <div className="lightbox-backdrop" onClick={close} />
          <div className="lb-arrow lb-prev" onClick={() => nav(-1)}>
            ←
          </div>
          <div className="lb-arrow lb-next" onClick={() => nav(1)}>
            →
          </div>
          <div className="lb-content">
            <div
              className="lb-image"
              style={{ backgroundImage: `url('${assetPath('/images/' + openRoom.img)}')` }}
            />
            <div className="lb-info">
              <div>
                <p className="lb-title">{openRoom.title}</p>
                <p className="lb-sub">{openRoom.sub}</p>
              </div>
              <button className="lb-collect">
                Collect <span className="dot" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
