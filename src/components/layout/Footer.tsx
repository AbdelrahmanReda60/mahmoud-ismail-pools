'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n';
import { siteConfig } from '@/config/site';
import { getWhatsAppUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Waves, MessageCircle, Phone, MapPin, CheckCircle2, ShieldCheck } from 'lucide-react';

export function Footer({ onOpenQuoteModal }: { onOpenQuoteModal: () => void }) {
  const { locale, t } = useTranslation();

  const primaryWhatsAppUrl = getWhatsAppUrl(
    siteConfig.whatsapp.primary.raw,
    locale,
    'general'
  );
  const secondaryWhatsAppUrl = getWhatsAppUrl(
    siteConfig.whatsapp.secondary.raw,
    locale,
    'consultation'
  );

  return (
    <footer className="bg-obsidian-950 text-slate-300 border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-slate-800/80">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-600 flex items-center justify-center text-white shadow-md shadow-cyan-600/30">
                <Waves className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                {siteConfig.name[locale]}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {siteConfig.roleTitle[locale]}
            </p>
            <div className="flex items-center gap-2 text-xs text-cyan-400 font-medium pt-1">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>{locale === 'ar' ? 'خبرة تنفيذية معتمدة +١٥ عاماً' : '15+ Years Verified On-Site Mastery'}</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#services" className="hover:text-cyan-400 transition-colors">
                  {t('nav.services')}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-cyan-400 transition-colors">
                  {t('nav.projects')}
                </a>
              </li>
              <li>
                <a href="#before-after" className="hover:text-cyan-400 transition-colors">
                  {t('nav.beforeAfter')}
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-cyan-400 transition-colors">
                  {t('nav.experience')}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-cyan-400 transition-colors">
                  {t('nav.about')}
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-cyan-400 transition-colors">
                  {t('nav.process')}
                </a>
              </li>
            </ul>
          </div>

          {/* Services Scope */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {t('footer.servicesList')}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>{locale === 'ar' ? 'تنفيذ شبكات حمامات السباحة' : 'Swimming Pool Plumbing'}</li>
              <li>{locale === 'ar' ? 'النافورات والشلالات المائية' : 'Fountains & Cascades'}</li>
              <li>{locale === 'ar' ? 'غرف الطلمبات وفلاتر الرمل' : 'Pump Rooms & Sand Filters'}</li>
              <li>{locale === 'ar' ? 'معالجة المياه وصيانة المسابح' : 'Pool Maintenance & Renovation'}</li>
              <li>{locale === 'ar' ? 'تنسيق المواقع والمقاولات' : 'Landscape Contracting'}</li>
              <li>{locale === 'ar' ? 'توريد المعدات ومحابس الضغط' : 'Turnkey Equipment Supply'}</li>
            </ul>
          </div>

          {/* Contact & Live WhatsApp Numbers */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {t('footer.contactInfo')}
            </h4>
            <div className="space-y-3">
              <a
                href={primaryWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-900 transition-all group"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">{siteConfig.whatsapp.primary.label[locale]}</div>
                  <div className="text-sm font-bold text-white font-mono">{siteConfig.whatsapp.primary.formatted}</div>
                </div>
              </a>

              <a
                href={secondaryWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900 transition-all group"
              >
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">{siteConfig.whatsapp.secondary.label[locale]}</div>
                  <div className="text-sm font-bold text-white font-mono">{siteConfig.whatsapp.secondary.formatted}</div>
                </div>
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
              <MapPin className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
              <span>{siteConfig.contact.market[locale]}</span>
            </div>
          </div>
        </div>

        {/* Bottom Rights & Attribution Note */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{t('footer.rights')}</p>
          <p className="text-slate-400 text-center sm:text-end">
            {t('footer.privacyAttribution')}
          </p>
        </div>
      </div>
    </footer>
  );
}
