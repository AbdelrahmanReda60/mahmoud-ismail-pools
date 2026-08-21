'use client';

import React from 'react';
import { useTranslation } from '@/lib/i18n';
import { siteConfig } from '@/config/site';
import { getWhatsAppUrl } from '@/lib/utils';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { MessageCircle, FileText, Phone, MapPin, Clock, ShieldCheck, Sparkles } from 'lucide-react';

export function ContactCTA({ onOpenQuoteModal }: { onOpenQuoteModal: () => void }) {
  const { locale, t } = useTranslation();

  const primaryWhatsAppUrl = getWhatsAppUrl(
    siteConfig.whatsapp.primary.raw,
    locale,
    'consultation'
  );
  const secondaryWhatsAppUrl = getWhatsAppUrl(
    siteConfig.whatsapp.secondary.raw,
    locale,
    'quote'
  );

  return (
    <section id="contact" className="py-20 lg:py-28 bg-slate-950 text-slate-100 border-t border-slate-800/80 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/3 end-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 start-1/4 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          tag={t('contact.tag')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Direct WhatsApp Channel 1 (Primary) */}
          <div className="card-hover lg:col-span-6 rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <Badge variant="emerald" className="text-xs">
                  {locale === 'ar' ? 'استجابة سريعة' : 'Fast Response'}
                </Badge>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">
                  {t('contact.card1Title')}
                </h3>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                  {t('contact.card1Desc')}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400">
                  {siteConfig.whatsapp.primary.label[locale]}
                </div>
                <div className="text-lg sm:text-xl font-bold text-emerald-400 font-mono">
                  {siteConfig.whatsapp.primary.formatted}
                </div>
              </div>
            </div>

            <a
              href={primaryWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="whatsapp" size="lg" className="w-full gap-2 shadow-lg">
                <MessageCircle className="w-5 h-5" />
                <span>{t('hero.ctaWhatsApp')}</span>
              </Button>
            </a>
          </div>

          {/* Technical Inquiries & Quotes Channel 2 */}
          <div className="card-hover lg:col-span-6 rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center justify-center">
                  <FileText className="w-6 h-6" />
                </div>
                <Badge variant="cyan" className="text-xs">
                  {locale === 'ar' ? 'معاينة ومقايسة' : 'Scope & Quote'}
                </Badge>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">
                  {t('contact.card2Title')}
                </h3>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                  {t('contact.card2Desc')}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400">
                  {siteConfig.whatsapp.secondary.label[locale]}
                </div>
                <div className="text-lg sm:text-xl font-bold text-cyan-400 font-mono">
                  {siteConfig.whatsapp.secondary.formatted}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <Button
                variant="primary"
                size="lg"
                onClick={onOpenQuoteModal}
                className="w-full sm:flex-1 gap-2 shadow-lg"
              >
                <FileText className="w-5 h-5" />
                <span>{t('nav.quote')}</span>
              </Button>

              <a
                href={secondaryWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button variant="secondary" size="lg" className="w-full gap-2 border-slate-700 bg-slate-950">
                  <Phone className="w-4 h-4 text-cyan-400" />
                  <span>{locale === 'ar' ? 'محادثة فنية' : 'Technical Line'}</span>
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Coverage Strip */}
        <div className="mt-10 p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-center text-xs sm:text-sm text-slate-400 flex items-center justify-center gap-2">
          <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
          <span>{t('contact.availableEgypt')}</span>
        </div>
      </div>
    </section>
  );
}
