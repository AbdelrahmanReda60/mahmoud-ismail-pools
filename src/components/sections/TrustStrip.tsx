'use client';

import React from 'react';
import { useTranslation } from '@/lib/i18n';
import { Award, Compass, Wrench, RefreshCw } from 'lucide-react';

export function TrustStrip() {
  const { t } = useTranslation();

  const items = [
    {
      icon: Award,
      title: t('trust.badge1'),
      desc: t('trust.desc1'),
      color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    },
    {
      icon: Compass,
      title: t('trust.badge2'),
      desc: t('trust.desc2'),
      color: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20',
    },
    {
      icon: Wrench,
      title: t('trust.badge3'),
      desc: t('trust.desc3'),
      color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    },
    {
      icon: RefreshCw,
      title: t('trust.badge4'),
      desc: t('trust.desc4'),
      color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    },
  ];

  return (
    <section className="py-12 bg-slate-900 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-all space-y-3 group"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center border ${item.color} group-hover:scale-105 transition-transform`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
