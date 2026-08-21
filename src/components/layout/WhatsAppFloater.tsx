'use client';

import React, { useState } from 'react';
import { useTranslation } from '@/lib/i18n';
import { siteConfig } from '@/config/site';
import { getWhatsAppUrl } from '@/lib/utils';
import { MessageCircle, X, ChevronUp, Phone, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

export function WhatsAppFloater() {
  const { locale, t, isRTL } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const primaryUrl = getWhatsAppUrl(siteConfig.whatsapp.primary.raw, locale, 'general');
  const secondaryUrl = getWhatsAppUrl(siteConfig.whatsapp.secondary.raw, locale, 'consultation');

  return (
    <div
      className={cn(
        'fixed bottom-6 z-40 flex flex-col items-end',
        isRTL ? 'start-6' : 'end-6'
      )}
    >
      {/* Selector Popup Card */}
      {isOpen && (
        <div className="mb-3 w-72 sm:w-80 rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl p-4 animate-fade-in text-slate-200">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-white">
                {t('whatsappFloater.title')}
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="py-2 text-[11px] text-emerald-400 flex items-center gap-1.5 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {t('whatsappFloater.online')}
          </div>

          <div className="space-y-2 mt-1">
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 transition-all text-xs group"
            >
              <div>
                <div className="font-bold text-white group-hover:text-emerald-400 transition-colors">
                  01112334504
                </div>
                <div className="text-[10px] text-slate-400">
                  {siteConfig.whatsapp.primary.label[locale]}
                </div>
              </div>
              <Send className="w-3.5 h-3.5 text-emerald-400" />
            </a>

            <a
              href={secondaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 transition-all text-xs group"
            >
              <div>
                <div className="font-bold text-white group-hover:text-cyan-400 transition-colors">
                  01116544788
                </div>
                <div className="text-[10px] text-slate-400">
                  {siteConfig.whatsapp.secondary.label[locale]}
                </div>
              </div>
              <Send className="w-3.5 h-3.5 text-cyan-400" />
            </a>
          </div>
        </div>
      )}

      {/* Trigger Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Contact via WhatsApp"
        className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-600/30 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-emerald-500/40 relative group"
      >
        <span className="absolute -top-1 -end-1 w-4 h-4 rounded-full bg-cyan-400 border-2 border-slate-900 animate-ping" />
        <span className="absolute -top-1 -end-1 w-4 h-4 rounded-full bg-cyan-400 border-2 border-slate-900" />
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-7 h-7" />
        )}
      </button>
    </div>
  );
}
