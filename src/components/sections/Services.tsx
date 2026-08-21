'use client';

import React from 'react';
import Image from 'next/image';
import { servicesData } from '@/data/services';
import { useTranslation } from '@/lib/i18n';
import { siteConfig } from '@/config/site';
import { getWhatsAppUrl } from '@/lib/utils';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import {
  Waves,
  Droplets,
  Cpu,
  Wrench,
  Trees,
  Truck,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function Services({ onOpenQuoteModal }: { onOpenQuoteModal: (serviceId?: string) => void }) {
  const { locale, t, isRTL } = useTranslation();

  const iconMap: Record<string, React.ElementType> = {
    waves: Waves,
    droplets: Droplets,
    cpu: Cpu,
    wrench: Wrench,
    trees: Trees,
    truck: Truck,
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag={t('services.tag')}
          title={t('services.title')}
          subtitle={t('services.subtitle')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => {
            const Icon = iconMap[service.iconName] || Waves;
            const whatsappUrl = getWhatsAppUrl(
              siteConfig.whatsapp.primary.raw,
              locale,
              'general',
              locale === 'ar'
                ? `مرحباً أستاذ محمود، أود الاستفسار عن خدمة: "${service.title.ar}".`
                : `Hello Eng. Mahmoud, I would like to inquire about service: "${service.title.en}".`
            );

            return (
              <div
                key={service.id}
                className="card-hover rounded-3xl bg-slate-900 border border-slate-800 flex flex-col overflow-hidden shadow-xl group"
              >
                {/* Service Card Image */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-950">
                  <Image
                    src={service.image}
                    alt={service.title[locale]}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="card-hover-image object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                  
                  {/* Floating Service Icon */}
                  <div className="absolute top-4 start-4 w-11 h-11 rounded-xl bg-slate-950/80 backdrop-blur-md border border-cyan-500/30 text-cyan-400 flex items-center justify-center shadow-lg">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-cyan-400 transition-colors">
                      {service.title[locale]}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {service.shortDescription[locale]}
                    </p>

                    {/* Features Checklist */}
                    <div className="pt-3 border-t border-slate-800/80 space-y-2">
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                        {t('services.featuresTitle')}
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-400">
                        {service.features[locale].slice(0, 3).map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-slate-800 flex items-center gap-2.5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button variant="whatsapp" size="sm" className="w-full gap-1.5 text-xs">
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{t('services.inquire')}</span>
                      </Button>
                    </a>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onOpenQuoteModal(service.id)}
                      className="px-2.5 text-slate-400 hover:text-white"
                      title="طلب مقايسة"
                    >
                      <ArrowRight className={cn('w-4 h-4', isRTL && 'rotate-180')} />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
