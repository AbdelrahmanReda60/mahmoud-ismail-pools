'use client';

import React from 'react';
import { processSteps } from '@/data/process';
import { useTranslation } from '@/lib/i18n';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CheckCircle2, ChevronDown } from 'lucide-react';

export function Process() {
  const { locale, t } = useTranslation();

  return (
    <section id="process" className="py-20 lg:py-28 bg-slate-900 text-slate-100 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag={t('process.tag')}
          title={t('process.title')}
          subtitle={t('process.subtitle')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {processSteps.map((step) => (
            <div
              key={step.step}
              className="card-hover p-6 sm:p-7 rounded-3xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-4 shadow-xl relative group"
            >
              {/* Step Number Top Badge */}
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-cyan-600/10 border border-cyan-500/30 text-cyan-400 font-mono font-extrabold text-xl flex items-center justify-center shadow-inner group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                  0{step.step}
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {locale === 'ar' ? `المرحلة ${step.step}` : `Stage 0${step.step}`}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {step.title[locale]}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {step.description[locale]}
                </p>
              </div>

              {/* Sub-steps Details */}
              <div className="pt-3 border-t border-slate-800/80 space-y-1.5 text-xs text-slate-400">
                {step.details[locale].map((d, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
