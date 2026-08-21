'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Project } from '@/types';
import { useTranslation } from '@/lib/i18n';
import { siteConfig } from '@/config/site';
import { getWhatsAppUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { X, ChevronLeft, ChevronRight, MessageCircle, MapPin, Wrench } from 'lucide-react';

interface ProjectLightboxProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  const { locale, t, isRTL } = useTranslation();
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!project) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        if (isRTL) {
          prevImage();
        } else {
          nextImage();
        }
      } else if (e.key === 'ArrowLeft') {
        if (isRTL) {
          nextImage();
        } else {
          prevImage();
        }
      }
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, isRTL, onClose]);

  if (!project) return null;

  const currentGallery = project.gallery.length > 0 ? project.gallery : [project.coverImage];

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % currentGallery.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + currentGallery.length) % currentGallery.length);
  };

  const whatsappInquiryUrl = getWhatsAppUrl(
    siteConfig.whatsapp.primary.raw,
    locale,
    'general',
    locale === 'ar'
      ? `مرحباً أستاذ محمود، أود الاستفسار بخصوص مشروع: "${project.title.ar}".`
      : `Hello Eng. Mahmoud, I would like to inquire about project: "${project.title.en}".`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/90 backdrop-blur-md animate-fade-in">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Content Window */}
      <div className="relative z-10 w-full max-w-5xl bg-slate-900 border border-slate-700/80 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[95vh]">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-2">
            <Badge variant="cyan" className="uppercase text-[11px]">
              {project.category}
            </Badge>
            <h3 className="text-base sm:text-lg font-bold text-white truncate max-w-[240px] sm:max-w-md">
              {project.title[locale]}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label={t('projects.closeLightbox')}
            className="w-8 h-8 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main Display Area */}
        <div className="relative flex-1 bg-black flex items-center justify-center min-h-[300px] sm:min-h-[450px] overflow-hidden">
          <div className="relative w-full h-full min-h-[300px] sm:min-h-[450px]">
            <Image
              src={currentGallery[activeImageIndex]}
              alt={`${project.title[locale]} - ${activeImageIndex + 1}`}
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-contain"
              priority
            />
          </div>

          {/* Navigation Arrows (if multiple images) */}
          {currentGallery.length > 1 && (
            <>
              <button
                onClick={prevImage}
                aria-label="Previous image"
                className="absolute start-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md flex items-center justify-center transition-all border border-white/10"
              >
                {isRTL ? <ChevronRight className="w-6 h-6" /> : <ChevronLeft className="w-6 h-6" />}
              </button>
              <button
                onClick={nextImage}
                aria-label="Next image"
                className="absolute end-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md flex items-center justify-center transition-all border border-white/10"
              >
                {isRTL ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
              </button>
            </>
          )}

          {/* Image Counter Indicator */}
          {currentGallery.length > 1 && (
            <div className="absolute bottom-3 end-3 px-3 py-1 rounded-full bg-black/70 text-white text-xs backdrop-blur-md font-mono border border-white/10">
              {activeImageIndex + 1} / {currentGallery.length}
            </div>
          )}
        </div>

        {/* Thumbnails Bar (if multiple images) */}
        {currentGallery.length > 1 && (
          <div className="flex items-center gap-2 p-2 sm:px-6 bg-slate-950 border-t border-slate-800 overflow-x-auto">
            {currentGallery.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                  activeImageIndex === idx ? 'border-cyan-500 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <Image src={img} alt="Thumbnail" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Project Metadata & Direct Action Bar */}
        <div className="p-4 sm:p-6 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
              {project.location && (
                <span className="flex items-center gap-1 text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  {project.location[locale]}
                </span>
              )}
              <span className="flex items-center gap-1 text-slate-300">
                <Wrench className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-semibold text-slate-400">{t('projects.roleLabel')}</span>{' '}
                {project.role[locale]}
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {project.description[locale]}
            </p>
          </div>

          <div className="flex-shrink-0">
            <a href={whatsappInquiryUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="whatsapp" size="md" className="w-full sm:w-auto">
                <MessageCircle className="w-4 h-4" />
                <span>{locale === 'ar' ? 'استفسر عن هذا المشروع' : 'Inquire via WhatsApp'}</span>
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
