'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { useTranslation } from '@/lib/i18n';
import { ChevronsLeftRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
  aspectRatio?: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt = 'Before Renovation',
  afterAlt = 'After Renovation',
  aspectRatio = 'aspect-[4/3] sm:aspect-[16/10]',
  className,
}: BeforeAfterSliderProps) {
  const { t, isRTL } = useTranslation();
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      let percentage = (x / rect.width) * 100;
      if (percentage < 0) percentage = 0;
      if (percentage > 100) percentage = 100;

      // In RTL, flip or keep logical position
      setSliderPosition(percentage);
    },
    []
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging) return;
      handleMove(e.touches[0].clientX);
    },
    [isDragging, handleMove]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    },
    [isDragging, handleMove]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      setSliderPosition((prev) => Math.min(100, prev + 5));
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="slider"
      aria-valuenow={Math.round(sliderPosition)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Before and After transformation image comparison slider"
      className={cn(
        'relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-700/60 dark:border-slate-800 select-none cursor-ew-resize group focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-2xl bg-slate-950',
        aspectRatio,
        className
      )}
    >
      {/* After Image (Full Background) */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={afterImage}
          alt={afterAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 1200px"
          className="object-cover object-center"
          priority
        />
        {/* After Badge */}
        <div className="absolute top-4 start-4 z-10 px-3 py-1.5 rounded-lg bg-emerald-950/80 text-emerald-300 backdrop-blur-md text-xs font-bold border border-emerald-500/40 flex items-center gap-1.5 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          {t('beforeAfter.after')}
        </div>
      </div>

      {/* Before Image (Clipped Overlay) */}
      <div
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{
          clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
        }}
      >
        <Image
          src={beforeImage}
          alt={beforeAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 1200px"
          className="object-cover object-center"
        />
        {/* Before Badge */}
        <div className="absolute top-4 start-4 z-10 px-3 py-1.5 rounded-lg bg-amber-950/80 text-amber-300 backdrop-blur-md text-xs font-bold border border-amber-500/40 flex items-center gap-1.5 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          {t('beforeAfter.before')}
        </div>
      </div>

      {/* Vertical Divider Line & Draggable Handle */}
      <div
        className="absolute top-0 bottom-0 z-20 pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute inset-y-0 -start-0.5 w-1 bg-white/90 shadow-[0_0_15px_rgba(14,165,233,0.8)]" />
        <div className="absolute top-1/2 -start-5 -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-slate-900 border-2 border-cyan-500 shadow-xl flex items-center justify-center text-cyan-600 dark:text-cyan-400 transition-transform group-hover:scale-110 pointer-events-auto">
          <ChevronsLeftRight className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
