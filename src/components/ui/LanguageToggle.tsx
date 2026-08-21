'use client';

import React from 'react';
import { useTranslation } from '@/lib/i18n';
import { Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useTranslation();

  const toggleLanguage = () => {
    setLocale(locale === 'ar' ? 'en' : 'ar');
  };

  return (
    <button
      onClick={toggleLanguage}
      aria-label={locale === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
      className={cn(
        'h-9 px-3 flex items-center gap-1.5 rounded-xl font-semibold text-xs transition-all duration-200',
        'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300/40 dark:border-slate-700/50',
        'active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500',
        className
      )}
    >
      <Globe className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
      <span>{locale === 'ar' ? 'EN' : 'عربي'}</span>
    </button>
  );
}
