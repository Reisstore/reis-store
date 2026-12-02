'use client';
import { useState } from 'react';
export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  if (!images.length) return <div className="aspect-square rounded-2xl bg-panel" />;
  return (
    <div>
      <div className="aspect-square overflow-hidden rounded-2xl bg-panel">
        <img src={images[i]} alt={name} className="h-full w-full object-cover" />
      </div>
      {images.length > 1 && (
        <div className="scrollbar-none mt-3 flex gap-2 overflow-x-auto">
          {images.map((src, k) => (
            <button key={src} onClick={() => setI(k)} className={`h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 ${k === i ? 'border-gold' : 'border-transparent'}`}>
              <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
