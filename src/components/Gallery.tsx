'use client';
import { useRef, useState } from 'react';
import { ChevronU, ChevronD } from './icons';
export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  const thumbs = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  if (!images.length) return <div className="aspect-[3/4] bg-panel" />;
  const scrollThumbs = (d: number) => thumbs.current?.scrollBy({ top: d * 220, behavior: 'smooth' });
  const onStrip = () => { const el = strip.current; if (el) setI(Math.round(el.scrollLeft / el.clientWidth)); };
  return (
    <div className="flex gap-4 md:gap-10">
      {images.length > 1 && (
        <div className="hidden w-[110px] shrink-0 flex-col items-center md:flex">
          <button onClick={() => scrollThumbs(-1)} className="py-1" aria-label="Fotos anteriores"><ChevronU size={26} /></button>
          <div ref={thumbs} className="scrollbar-none flex max-h-[600px] flex-col gap-3 overflow-y-auto">
            {images.map((src, k) => (
              <button key={src} onClick={() => setI(k)} className={`w-[100px] shrink-0 border ${k === i ? 'border-black' : 'border-transparent'}`} aria-label={`Foto ${k + 1}`}>
                <img src={src} alt="" className="aspect-[3/4] w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
          <button onClick={() => scrollThumbs(1)} className="py-1" aria-label="Próximas fotos"><ChevronD size={26} /></button>
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="hidden bg-panel md:block"><img src={images[i]} alt={name} className="aspect-[3/4] w-full object-cover" /></div>
        <div ref={strip} onScroll={onStrip} className="scrollbar-none -mx-4 flex snap-x snap-mandatory overflow-x-auto md:hidden">
          {images.map((src, k) => <img key={src} src={src} alt={k === 0 ? name : ''} className="aspect-[3/4] w-full shrink-0 snap-center object-cover" loading={k === 0 ? 'eager' : 'lazy'} />)}
        </div>
        {images.length > 1 && (
          <div className="mt-3 flex justify-center gap-2 md:hidden">
            {images.map((_, k) => <span key={k} className={`h-[7px] rounded-full ${k === i ? 'w-5 bg-black' : 'w-[7px] border border-black'}`} />)}
          </div>
        )}
      </div>
    </div>
  );
}
