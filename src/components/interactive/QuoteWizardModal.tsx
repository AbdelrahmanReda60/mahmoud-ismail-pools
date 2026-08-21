'use client';

import React, { useState } from 'react';
import { useTranslation } from '@/lib/i18n';
import { siteConfig } from '@/config/site';
import { normalizeWhatsAppNumber } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { X, MessageCircle, Send, CheckCircle2 } from 'lucide-react';

interface QuoteWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export function QuoteWizardModal({
  isOpen,
  onClose,
  initialService = 'pools',
}: QuoteWizardModalProps) {
  const { locale, t, isRTL } = useTranslation();
  const [service, setService] = useState(initialService);
  const [scope, setScope] = useState('villa');
  const [location, setLocation] = useState('cairo');
  const [notes, setNotes] = useState('');
  const [selectedNumber, setSelectedNumber] = useState<'primary' | 'secondary'>('primary');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const serviceLabels: Record<string, { ar: string; en: string }> = {
      pools: { ar: 'تنفيذ وتوريد حمام سباحة جديد', en: 'New Swimming Pool Construction & Supply' },
      maintenance: { ar: 'صيانة ومعالجة مياه / تجديد حمام سباحة', en: 'Pool Maintenance & Water Treatment / Renovation' },
      fountains: { ar: 'تنفيذ شبكات نافورة وشلالات مائية', en: 'Fountain & Water Feature Execution' },
      mechanical: { ar: 'تجهيز غرفة طلمبات وشبكات ميكانيكية', en: 'Pump Room & Mechanical Manifold Setup' },
      contracting: { ar: 'إشراف تنفيذي ومقاولة موقع', en: 'Site Supervision & Contracting' },
    };

    const locationLabels: Record<string, { ar: string; en: string }> = {
      cairo: { ar: 'القاهرة الكبرى / الجيزة', en: 'Greater Cairo / Giza' },
      northCoast: { ar: 'الساحل الشمالي / العلمين', en: 'North Coast / Alamein' },
      gouna: { ar: 'الجونة / الغردقة / البحر الأحمر', en: 'El Gouna / Hurghada / Red Sea' },
      delta: { ar: 'محافظات الدلتا', en: 'Delta Governorates' },
      other: { ar: 'محافظة أخرى بمصر', en: 'Other Egypt Location' },
    };

    const scopeLabels: Record<string, { ar: string; en: string }> = {
      villa: { ar: 'فيلا خاصة', en: 'Private Villa' },
      palace: { ar: 'قصر / منشأة كبرى', en: 'Palace / Large Estate' },
      compound: { ar: 'كمبوند / مشروع سكني', en: 'Residential Compound' },
      commercial: { ar: 'مشروع تجاري / سياحي', en: 'Commercial / Hospitality' },
    };

    const targetPhone =
      selectedNumber === 'primary'
        ? siteConfig.whatsapp.primary.raw
        : siteConfig.whatsapp.secondary.raw;

    const message =
      locale === 'ar'
        ? `*طلب استشارة ومقايسة من الموقع الإلكتروني*\n` +
          `-------------------------------\n` +
          `• *نوع الخدمة:* ${serviceLabels[service]?.ar || service}\n` +
          `• *طبيعة المشروع:* ${scopeLabels[scope]?.ar || scope}\n` +
          `• *الموقع:* ${locationLabels[location]?.ar || location}\n` +
          (notes.trim() ? `• *ملاحظات إضافية:* ${notes.trim()}\n` : '') +
          `-------------------------------\n` +
          `أرجو التواصل لتحديد موعد المعاينة وتقديم المقايسة الفنية.`
        : `*Technical Consultation & Quote Request*\n` +
          `-------------------------------\n` +
          `• *Service:* ${serviceLabels[service]?.en || service}\n` +
          `• *Project Type:* ${scopeLabels[scope]?.en || scope}\n` +
          `• *Location:* ${locationLabels[location]?.en || location}\n` +
          (notes.trim() ? `• *Notes:* ${notes.trim()}\n` : '') +
          `-------------------------------\n` +
          `Please contact me to schedule a site assessment and quote.`;

    const url = `https://wa.me/${normalizeWhatsAppNumber(targetPhone)}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-2xl overflow-y-auto max-h-[90vh]">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-cyan-400" />
              {t('quoteModal.title')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {t('quoteModal.subtitle')}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-sm text-slate-200">
          {/* Service Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              {t('quoteModal.serviceType')}
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors"
            >
              <option value="pools">{locale === 'ar' ? 'حمامات سباحة (تنفيذ وتوريد)' : 'Swimming Pools (Execution & Supply)'}</option>
              <option value="maintenance">{locale === 'ar' ? 'صيانة ومعالجة مياه وتجديد' : 'Maintenance & Water Treatment'}</option>
              <option value="fountains">{locale === 'ar' ? 'نافورات وشلالات مائية' : 'Water Fountains & Cascades'}</option>
              <option value="mechanical">{locale === 'ar' ? 'غرف طلمبات وشبكات ميكانيكية' : 'Pump Rooms & Mechanical Systems'}</option>
              <option value="contracting">{locale === 'ar' ? 'إشراف تنفيذي وتنسيق مواقع' : 'Landscape & Site Supervision'}</option>
            </select>
          </div>

          {/* Scope Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              {t('quoteModal.projectScope')}
            </label>
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors"
            >
              <option value="villa">{locale === 'ar' ? 'فيلا خاصة' : 'Private Villa'}</option>
              <option value="palace">{locale === 'ar' ? 'قصر / منشأة كبرى' : 'Palace / Estate'}</option>
              <option value="compound">{locale === 'ar' ? 'كمبوند سكني' : 'Residential Compound'}</option>
              <option value="commercial">{locale === 'ar' ? 'منشأة تجارية / فندقية' : 'Commercial / Hotel Facility'}</option>
            </select>
          </div>

          {/* Location Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              {t('quoteModal.location')}
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors"
            >
              <option value="cairo">{locale === 'ar' ? 'القاهرة الكبرى / التجمع / الشيخ زايد' : 'Greater Cairo / New Cairo / Zayed'}</option>
              <option value="northCoast">{locale === 'ar' ? 'الساحل الشمالي / العلمين' : 'North Coast / Alamein'}</option>
              <option value="gouna">{locale === 'ar' ? 'الجونة / الغردقة / البحر الأحمر' : 'El Gouna / Hurghada / Red Sea'}</option>
              <option value="delta">{locale === 'ar' ? 'المنصورة / الدلتا' : 'Mansoura / Delta'}</option>
              <option value="other">{locale === 'ar' ? 'محافظة أخرى' : 'Other Governorate'}</option>
            </select>
          </div>

          {/* Notes Input */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              {t('quoteModal.notes')}
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder={locale === 'ar' ? 'أبعاد المسبح، حالة المياه، أو أي مواصفات خاصة...' : 'Pool dimensions, water condition, or specific details...'}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
            />
          </div>

          {/* WhatsApp Number Selection */}
          <div className="pt-1">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              {t('quoteModal.selectNumber')}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label
                className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedNumber === 'primary'
                    ? 'bg-cyan-950/40 border-cyan-500 text-cyan-300'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <input
                  type="radio"
                  name="whatsappNumber"
                  value="primary"
                  checked={selectedNumber === 'primary'}
                  onChange={() => setSelectedNumber('primary')}
                  className="sr-only"
                />
                <CheckCircle2 className={`w-4 h-4 ${selectedNumber === 'primary' ? 'text-cyan-400' : 'text-slate-600'}`} />
                <div className="text-xs">
                  <div className="font-bold text-slate-200">01112334504</div>
                  <div className="text-[10px] text-slate-400">{locale === 'ar' ? 'الرقم الرئيسي' : 'Primary Line'}</div>
                </div>
              </label>

              <label
                className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedNumber === 'secondary'
                    ? 'bg-cyan-950/40 border-cyan-500 text-cyan-300'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <input
                  type="radio"
                  name="whatsappNumber"
                  value="secondary"
                  checked={selectedNumber === 'secondary'}
                  onChange={() => setSelectedNumber('secondary')}
                  className="sr-only"
                />
                <CheckCircle2 className={`w-4 h-4 ${selectedNumber === 'secondary' ? 'text-cyan-400' : 'text-slate-600'}`} />
                <div className="text-xs">
                  <div className="font-bold text-slate-200">01116544788</div>
                  <div className="text-[10px] text-slate-400">{locale === 'ar' ? 'الرقم الفني' : 'Technical Line'}</div>
                </div>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-3">
            <Button type="submit" variant="whatsapp" size="lg" className="w-full shadow-lg">
              <Send className="w-4 h-4" />
              <span>{t('quoteModal.submit')}</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
