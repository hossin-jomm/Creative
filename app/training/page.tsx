import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import Footer from '@/components/Footer'
import { whatsappLink } from '@/lib/siteConfig'

// صفحة التدريب منفصلة عن القمع الرئيسي حتى لا تشتّت صاحب المشروع الذي يبحث عن زبائن.
// النصوص من قسم الخدمات المعتمد والمنشور 8 (marketing/launch-kit).
export const metadata: Metadata = {
  title: 'ورشة إعلانات فيسبوك في حلب | Creative Plus',
  description: 'ورشة تطبيقية من 4 جلسات تتعلم فيها إدارة إعلاناتك بنفسك، من الصفر حتى أول مبيعة.',
}

const topics = ['مدير الإعلانات', 'الجمهور والاستهداف', 'إعلان يجلب رسائل', 'قراءة الأرقام']

export default function TrainingPage() {
  return (
    <>
      <main>
        <section className="bg-gradient-to-br from-secondary-900 via-primary-900 to-accent-900 text-white pt-32 pb-16 md:pt-40 md:pb-24 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-white/80 mb-3">قريباً في حلب</p>
            <h1 className="text-3xl md:text-5xl font-display font-extrabold leading-tight mb-6">
              ورشة إعلانات فيسبوك، من الصفر حتى أول مبيعة
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              4 جلسات تطبيقية على حسابك أنت، لا كلام نظري.
            </p>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-display font-bold text-gray-900 mb-8 text-center">ماذا تتعلم؟</h2>
            <ul className="grid sm:grid-cols-2 gap-4 mb-12">
              {topics.map(t => (
                <li key={t} className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-2xl p-5 text-lg font-bold text-gray-900">
                  <span className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center flex-none">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="text-center">
              <p className="text-gray-700 mb-5">المقاعد محدودة. أرسل &quot;ورشة&quot; على واتساب لنحجز لك مكاناً.</p>
              <a
                href={whatsappLink('ورشة')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-base md:text-lg px-8 py-4 rounded-xl shadow-lg"
              >
                <i className="fab fa-whatsapp text-xl" aria-hidden="true"></i>
                <span>احجز مكانك في الورشة</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
