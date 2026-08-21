'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/lib/i18n';
import { siteConfig } from '@/config/site';
import { getWhatsAppUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { MessageCircle, FileText, ArrowRight, Shield, Award, MapPin, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Hero({ onOpenQuoteModal }: { onOpenQuoteModal: () => void }) {
  const { locale, t, isRTL } = useTranslation();

  const primaryWhatsAppUrl = getWhatsAppUrl(
    siteConfig.whatsapp.primary.raw,
    locale,
    'consultation'
  );

  return (
    <section className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-obsidian-950">
      {/* Real Project Hero Image Background with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero_main.webp"
          alt="Mahmoud Ismail Swimming Pool Project Execution"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105 animate-pulse-subtle"
        />
        {/* Layered Gradient Darkness for Maximum Text Readability and Luxury Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/80 to-obsidian-950/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian-950/90 via-obsidian-950/60 to-transparent" />
      </div>

      {/* Decorative Blueprint / Water Ambient Subtle Glow */}
      <div className="absolute top-1/4 start-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 end-1/4 w-80 h-80 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="max-w-3xl space-y-6 sm:space-y-8">
          {/* 15+ Years Trust Badge */}
          <div className="inline-flex items-center gap-2">
            <Badge variant="gold" className="px-3.5 py-1.5 text-xs sm:text-sm font-semibold shadow-lg">
              <Award className="w-4 h-4 text-amber-400" />
              <span>{t('hero.badge')}</span>
            </Badge>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.18] sm:leading-[1.15]">
            <span className="block text-slate-100">{t('hero.title')}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-200 to-white text-2xl sm:text-4xl lg:text-5xl mt-2 font-bold">
              {siteConfig.name[locale]}
            </span>
          </h1>

          {/* Subtitle & Value Proposition */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed font-normal max-w-2xl">
            {t('hero.subtitle')}
          </p>

          {/* Primary Call to Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <a
              href={primaryWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial"
            >
              <Button variant="whatsapp" size="lg" className="w-full sm:w-auto shadow-xl gap-2.5">
                <MessageCircle className="w-5 h-5" />
                <span>{t('hero.ctaWhatsApp')}</span>
              </Button>
            </a>

            <Button
              variant="secondary"
              size="lg"
              onClick={onOpenQuoteModal}
              className="w-full sm:w-auto gap-2 text-white border-slate-700 bg-slate-900/80 backdrop-blur-md hover:bg-slate-800"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>{t('hero.ctaQuote')}</span>
            </Button>

            <a href="#projects" className="flex-1 sm:flex-initial">
              <Button
                variant="ghost"
                size="lg"
                className="w-full sm:w-auto text-slate-300 hover:text-white hover:bg-white/10 gap-1.5"
              >
                <span>{t('hero.ctaProjects')}</span>
                <ArrowRight className={cn('w-4 h-4', isRTL && 'rotate-180')} />
              </Button>
            </a>
          </div>

          {/* Fast Trust Metrics Strip */}
          <div className="pt-8 sm:pt-10 border-t border-slate-800/80 grid grid-cols-3 gap-3 sm:gap-6 text-slate-300">
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono">
                +١٥
              </div>
              <div className="text-xs sm:text-sm text-slate-400 leading-tight">
                {t('hero.statsExperience')}
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xl sm:text-2xl font-bold text-white flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-cyan-400" />
                <span>{locale === 'ar' ? 'توريد وتنفيذ' : 'Turnkey'}</span>
              </div>
              <div className="text-xs sm:text-sm text-slate-400 leading-tight">
                {t('hero.statsExecution')}
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xl sm:text-2xl font-bold text-white flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>{locale === 'ar' ? 'مصر' : 'Egypt'}</span>
              </div>
              <div className="text-xs sm:text-sm text-slate-400 leading-tight">
                {t('hero.statsEgypt')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
