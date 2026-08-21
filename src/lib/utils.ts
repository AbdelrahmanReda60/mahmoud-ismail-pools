import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Normalizes Egyptian mobile number to international WhatsApp format
 * e.g. "01112334504" -> "201112334504"
 */
export function normalizeWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return '20' + digits.substring(1);
  }
  if (digits.startsWith('20')) {
    return digits;
  }
  return '20' + digits;
}

export type WhatsAppIntent =
  | 'general'
  | 'consultation'
  | 'quote'
  | 'pools'
  | 'fountains'
  | 'maintenance'
  | 'mechanical'
  | 'contracting';

const intentMessages: Record<WhatsAppIntent, { ar: string; en: string }> = {
  general: {
    ar: 'مرحباً أستاذ محمود إسماعيل، أود الاستفسار عن خدمات تنفيذ وإشراف حمامات السباحة والنافورات.',
    en: 'Hello Eng. Mahmoud Ismail, I would like to inquire about swimming pool and fountain execution services.',
  },
  consultation: {
    ar: 'مرحباً أستاذ محمود، أود طلب استشارة فنية ومعاينة لمشروع حمام سباحة / نافورة.',
    en: 'Hello Eng. Mahmoud, I would like to request a technical consultation and site assessment for a pool/fountain project.',
  },
  quote: {
    ar: 'مرحباً أستاذ محمود، أود طلب عرض سعر ومقايسة لتنفيذ / صيانة حمام سباحة.',
    en: 'Hello Eng. Mahmoud, I would like to request a formal quotation and scope estimate for pool execution/maintenance.',
  },
  pools: {
    ar: 'مرحباً أستاذ محمود، لدي استفسار بخصوص تنفيذ / توريد شبكات ومعدات حمام سباحة.',
    en: 'Hello Eng. Mahmoud, I have an inquiry regarding swimming pool mechanical execution and equipment supply.',
  },
  fountains: {
    ar: 'مرحباً أستاذ محمود، أود الاستفسار عن تنفيذ وتوريد شبكات نافورة مائية.',
    en: 'Hello Eng. Mahmoud, I would like to inquire about water fountain execution, pumps, and water circulation systems.',
  },
  maintenance: {
    ar: 'مرحباً أستاذ محمود، أحتاج خدمة صيانة ومعالجة مياه / تجديد لحمام سباحة قائم.',
    en: 'Hello Eng. Mahmoud, I need maintenance, water treatment, or renovation for an existing swimming pool.',
  },
  mechanical: {
    ar: 'مرحباً أستاذ محمود، أود الاستفسار عن تنفيذ غرف الطلمبات والشبكات الكهروميكانيكية.',
    en: 'Hello Eng. Mahmoud, I would like to inquire about pump room installations and electromechanical systems.',
  },
  contracting: {
    ar: 'مرحباً أستاذ محمود، نود مناقشة تعاون وإشراف تنفيذي في مقاولة مشروع.',
    en: 'Hello Eng. Mahmoud, we would like to discuss site supervision and project contracting cooperation.',
  },
};

export function getWhatsAppUrl(
  phone: string,
  locale: 'ar' | 'en' = 'ar',
  intent: WhatsAppIntent = 'general',
  customText?: string
): string {
  const normalized = normalizeWhatsAppNumber(phone);
  const text = customText || intentMessages[intent][locale];
  return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
}
