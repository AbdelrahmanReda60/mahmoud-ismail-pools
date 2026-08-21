'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n';
import { siteConfig } from '@/config/site';
import { getWhatsAppUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { X, MessageCircle, Waves, Phone, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
  onOpenQuoteModal: () => void;
}

export function MobileDrawer({
  isOpen,
  onClose,
  links,
  onOpenQuoteModal,
}: MobileDrawerProps) {
  const { locale, t, isRTL } = useTranslation();

  if (!isOpen) return null;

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
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={cn(
          'fixed inset-y-0 w-4/5 max-w-sm bg-white dark:bg-obsidian-950 border-s border-slate-200 dark:border-slate-800 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto transition-transform duration-300',
          isRTL ? 'start-0' : 'end-0'
        )}
      >
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-5 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-cyan-600 flex items-center justify-center text-white">
                <Waves className="w-5 h-5" />
              </div>
              <span className="font-bold text-slate-900 dark:text-white">
                {siteConfig.name[locale]}
              </span>
            </div>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="mt-6 space-y-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="flex items-center justify-between px-3 py-2.5 text-base font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl transition-colors"
              >
                <span>{link.label}</span>
                <ChevronRight className={cn('w-4 h-4 text-slate-400', isRTL && 'rotate-180')} />
              </a>
            ))}
          </nav>
        </div>

        {/* Action CTAs */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <Button
            variant="primary"
            size="md"
            onClick={onOpenQuoteModal}
            className="w-full justify-center"
          >
            {t('nav.quote')}
          </Button>

          <div className="space-y-2">
            <a
              href={primaryWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button variant="whatsapp" size="sm" className="w-full justify-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <span>{siteConfig.whatsapp.primary.formatted}</span>
              </Button>
            </a>

            <a
              href={secondaryWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button variant="secondary" size="sm" className="w-full justify-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <span>{siteConfig.whatsapp.secondary.formatted}</span>
              </Button>
            </a>
          </div>

          <div className="text-center pt-2">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {siteConfig.roleTitle[locale]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
