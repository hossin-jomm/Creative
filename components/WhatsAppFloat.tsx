'use client'

import { motion, useReducedMotion } from 'framer-motion'
import ErrorBoundary from './ErrorBoundary'
import { freeAnalysisLink } from './FreeAnalysisButton'

// زر واتساب عائم بسيط. حذفنا نافذة المحادثة الوهمية ("يكتب..."، "متاح الآن")
// وشارة الإشعار، لأنها توحي بشيء غير حقيقي.
const WhatsAppFloatContent = () => {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.a
      href={freeAnalysisLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا عبر واتساب"
      title="تواصل معنا عبر واتساب"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#128C7E] hover:bg-[#075E54] rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-2xl transition-colors"
      initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 1 }}
      whileHover={prefersReducedMotion ? {} : { scale: 1.08 }}
    >
      <i className="fab fa-whatsapp text-3xl" aria-hidden="true"></i>
    </motion.a>
  )
}

const WhatsAppFloat = () => (
  <ErrorBoundary>
    <WhatsAppFloatContent />
  </ErrorBoundary>
)

export default WhatsAppFloat
