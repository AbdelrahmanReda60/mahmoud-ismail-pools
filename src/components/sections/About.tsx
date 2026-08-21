'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/lib/i18n';
import { siteConfig } from '@/config/site';
import { getWhatsAppUrl } from '@/lib/utils';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CheckCircle2, Award, ShieldCheck, MessageCircle, UserCheck } from 'lucide-react';

export function About({ onOpenQuoteModal }: { onOpenQuoteModal: () => void }) {
  const { locale, t } = useTranslation();

  const primaryWhatsAppUrl = getWhatsAppUrl(
    siteConfig.whatsapp.primary.raw,
    locale,
    'consultation'
  );

  const trustPoints = [
    t('about.point1'),
    t('about.point2'),
    t('about.point3'),
    t('about.point4'),
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-slate-950 text-slate-100 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual Showcase (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl aspect-[4/5] max-w-md mx-auto">
              <Image
                src="/images/about/mahmoud_portrait.webp"
                alt="Mahmoud Ismail Site Supervision"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

              {/* Floating Verified Badge */}
              <div className="absolute bottom-6 inset-x-6 p-4 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 text-white shadow-xl space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">{siteConfig.name[locale]}</div>
                    <div className="text-[11px] text-cyan-400 font-medium">{t('hero.badge')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Narrative Content (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <Badge variant="cyan" className="text-xs font-semibold py-1 px-3">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                {t('about.tag')}
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {t('about.title')}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
            </div>

            {/* Trust Checklist */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {trustPoints.map((point, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-200 font-medium leading-snug">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={primaryWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="whatsapp" size="lg" className="w-full sm:w-auto gap-2 shadow-lg">
                  <MessageCircle className="w-5 h-5" />
                  <span>{locale === 'ar' ? 'تحدث مباشرة مع محمود إسماعيل' : 'Direct WhatsApp Chat with Mahmoud'}</span>
                </Button>
              </a>

              <Button
                variant="outline"
                size="lg"
                onClick={onOpenQuoteModal}
                className="w-full sm:w-auto border-slate-700 text-slate-200 hover:border-cyan-500 hover:text-white"
              >
                {t('nav.quote')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
