'use client';

import React, { useState } from 'react';
import { beforeAfterData } from '@/data/beforeAfter';
import { useTranslation } from '@/lib/i18n';
import { siteConfig } from '@/config/site';
import { getWhatsAppUrl } from '@/lib/utils';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { BeforeAfterSlider } from '@/components/interactive/BeforeAfterSlider';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CheckCircle2, MessageCircle, Sparkles, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BeforeAfterSection({ onOpenQuoteModal }: { onOpenQuoteModal: () => void }) {
  const { locale, t } = useTranslation();
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  const activeProject = beforeAfterData[activeProjectIndex];

  const whatsappRenovationUrl = getWhatsAppUrl(
    siteConfig.whatsapp.primary.raw,
    locale,
    'maintenance',
    locale === 'ar'
      ? `مرحباً أستاذ محمود، شاهدت نموذج التجديد قبل وبعد (${activeProject.title.ar}) وأود الاستفسار عن صيانة وتجديد حمام السباحة لدي.`
      : `Hello Eng. Mahmoud, I reviewed your Before & After case study (${activeProject.title.en}) and would like to inquire about pool renovation/maintenance.`
  );

  return (
    <section id="before-after" className="py-20 lg:py-28 bg-slate-950 text-slate-100 border-t border-slate-800/80 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 start-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          tag={t('beforeAfter.tag')}
          title={t('beforeAfter.title')}
          subtitle={t('beforeAfter.subtitle')}
        />

        {/* Case Study Selector Tabs */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 gap-2.5 mb-10 no-scrollbar">
          {beforeAfterData.map((project, idx) => (
            <button
              key={project.id}
              onClick={() => setActiveProjectIndex(idx)}
              className={cn(
                'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap border flex-shrink-0',
                activeProjectIndex === idx
                  ? 'bg-cyan-600 border-cyan-500 text-white shadow-lg shadow-cyan-600/30'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              )}
            >
              {locale === 'ar' ? `دراسة حالة ${idx + 1}` : `Case Study ${idx + 1}`}
            </button>
          ))}
        </div>

        {/* Transformation Showcase Container */}
        <div className="card-hover grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-slate-900/60 p-5 sm:p-8 lg:p-10 rounded-3xl border border-slate-800 shadow-2xl">
          {/* Interactive Slider Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            <BeforeAfterSlider
              beforeImage={activeProject.beforeImages[0]}
              afterImage={activeProject.afterImages[0]}
              beforeAlt={`${activeProject.title[locale]} - Before`}
              afterAlt={`${activeProject.title[locale]} - After`}
              aspectRatio="aspect-[4/3] sm:aspect-[16/11]"
            />
            <p className="text-center text-xs text-slate-400">
              {locale === 'ar'
                ? '💡 اسحب المؤشر في المنتصف أفقياً أو استخدم لوحة المفاتيح للمقارنة'
                : '💡 Drag the center handle horizontally or use arrow keys to compare'}
            </p>
          </div>

          {/* Details & Scope Column (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="cyan" className="text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  {activeProject.category[locale]}
                </Badge>
                {activeProject.location && (
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {activeProject.location[locale]}
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-bold text-white tracking-tight leading-snug">
                {activeProject.title[locale]}
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                {activeProject.description[locale]}
              </p>
            </div>

            {/* Executed Improvements Highlights */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                {t('beforeAfter.scopeTitle')}
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {activeProject.highlights[locale].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="leading-normal">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct CTA */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={whatsappRenovationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="whatsapp" size="md" className="w-full gap-2 shadow-lg">
                  <MessageCircle className="w-4 h-4" />
                  <span>{locale === 'ar' ? 'طلب معاينة وتجديد مسبحك' : 'Request Pool Renovation Quote'}</span>
                </Button>
              </a>

              <Button
                variant="outline"
                size="md"
                onClick={onOpenQuoteModal}
                className="border-slate-700 text-slate-300 hover:border-cyan-500 hover:text-white"
              >
                {t('nav.consultation')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
