import FreeAnalysisButton from './FreeAnalysisButton'
import { siteConfig } from '@/lib/siteConfig'

// القسم 7 من القمع: الدعوة الأخيرة. النص من المنشور 9 المعتمد، وساعات العمل من قسم التواصل السابق.
export default function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-br from-secondary-900 via-primary-900 to-accent-900">
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center text-white">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">إعلاناتك لا تجلب نتائج؟</h2>
        <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-10">
          أرسل لنا رابط صفحتك على واتساب مع كلمة &quot;تحليل&quot;، وخلال 48 ساعة نرسل لك 3 ملاحظات عملية مجاناً.
        </p>
        <FreeAnalysisButton label="أرسل رابط صفحتك" />
        <div className="mt-10 text-white/75 text-sm md:text-base space-y-1">
          <p>
            واتساب: <span dir="ltr">{siteConfig.phoneDisplay}</span> · {siteConfig.city}
          </p>
          <p>نرد خلال ساعات العمل: الأحد إلى الخميس 9 ص - 6 م، والجمعة 10 ص - 4 م</p>
        </div>
      </div>
    </section>
  )
}
