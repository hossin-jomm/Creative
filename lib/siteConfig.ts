// بيانات التواصل في مكان واحد. أي رابط فارغ لا يظهر في الموقع.
// لإضافة حساب: ضع الرابط الكامل، مثل 'https://facebook.com/creativeplus.sy'

// wa.me يقبل الأرقام فقط مع رمز الدولة ومن دون الصفر المحلي: 963964667678 وليس +963 0964667678
export function normalizeWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (digits.startsWith('9630')) return '963' + digits.slice(4)
  if (digits.startsWith('09')) return '963' + digits.slice(1)
  return digits
}

// رقم الوكالة: 0964667678. هذا الملف هو المصدر الوحيد للرقم في الموقع،
// عمداً لا نقرأه من متغيرات Vercel حتى لا تعيد قيمة قديمة هناك الرقمَ القديم.
export const PHONE_LOCAL = '0964667678'
export const WHATSAPP_NUMBER = normalizeWhatsAppNumber(PHONE_LOCAL)

export const siteConfig = {
  phoneDisplay: '+963 964 667 678',
  phoneLink: `tel:+${WHATSAPP_NUMBER}`,
  // ضع بريد الوكالة هنا عندما يجهز، وسيظهر تلقائياً
  email: '',
  city: 'حلب، سوريا',
  social: {
    facebook: '',
    instagram: '',
    tiktok: '',
    youtube: '',
    linkedin: '',
  },
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const socialLinks = [
  { name: 'Facebook', icon: 'fab fa-facebook-f', url: siteConfig.social.facebook, color: 'hover:text-blue-600' },
  { name: 'Instagram', icon: 'fab fa-instagram', url: siteConfig.social.instagram, color: 'hover:text-pink-600' },
  { name: 'TikTok', icon: 'fab fa-tiktok', url: siteConfig.social.tiktok, color: 'hover:text-black' },
  { name: 'YouTube', icon: 'fab fa-youtube', url: siteConfig.social.youtube, color: 'hover:text-red-600' },
  { name: 'LinkedIn', icon: 'fab fa-linkedin-in', url: siteConfig.social.linkedin, color: 'hover:text-blue-700' },
].filter(link => link.url)
