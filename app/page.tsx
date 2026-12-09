import Hero from '@/components/Hero'
import Mistakes from '@/components/Mistakes'
import FreeAnalysis from '@/components/FreeAnalysis'
import FAQ from '@/components/FAQ'
import Pricing from '@/components/Pricing'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

// الصفحة قمع واحد ينتهي بطلب التحليل المجاني عبر واتساب:
// الوعد ← المشكلة ← الحل ← (الدليل: ينتظر صورة واسم صاحب الوكالة) ← الأسئلة ← الأسعار ← الدعوة الأخيرة
export default function Home() {
  return (
    <>
      <Hero />
      <Mistakes />
      <FreeAnalysis />
      <FAQ />
      <Pricing />
      <FinalCTA />
      <Footer />
    </>
  )
}
