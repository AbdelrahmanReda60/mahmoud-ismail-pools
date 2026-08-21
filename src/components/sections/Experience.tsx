'use client';

import React from 'react';
import { experienceData } from '@/data/experience';
import { useTranslation } from '@/lib/i18n';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { Building2, MapPin, Wrench, ShieldAlert } from 'lucide-react';

export function Experience() {
  const { locale, t } = useTranslation();

  return (
    <section id="experience" className="py-20 lg:py-28 bg-slate-900 text-slate-100 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag={t('experience.tag')}
          title={t('experience.title')}
          subtitle={t('experience.subtitle')}
        />

        {/* Professional Transparency Notice */}
        <div className="mb-10 p-4 sm:p-5 rounded-2xl bg-amber-950/30 border border-amber-500/30 text-amber-200/90 text-xs sm:text-sm flex items-start gap-3 shadow-inner">
          <ShieldAlert className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed font-medium">
            {t('experience.disclaimer')}
          </p>
        </div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {experienceData.map((item) => (
            <div
              key={item.id}
              className="card-hover p-6 sm:p-7 rounded-3xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-5 shadow-xl group"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <Badge variant="gold" className="text-[11px] font-bold">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    <span>{item.location[locale]}</span>
                  </Badge>
                </div>

                <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-cyan-400 transition-colors">
                  {item.name[locale]}
                </h3>

                {/* Role Attribution */}
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1">
                  <div className="font-semibold text-amber-400 flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>{t('experience.roleLabel')}</span>
                  </div>
                  <div className="text-slate-200 font-medium leading-relaxed">
                    {item.role[locale]}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.scope[locale]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
