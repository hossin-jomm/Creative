import { whatsappLink } from '@/lib/siteConfig'

// الهدف الوحيد للصفحة: طلب التحليل المجاني عبر واتساب.
// كلمة "تحليل" في الرسالة تطابق الرد السريع /تحليل في واتساب بزنس.
export const FREE_ANALYSIS_MESSAGE = 'السلام عليكم، أريد تحليلاً مجانياً لصفحتي.\nرابط صفحتي: \nنوع مشروعي: '

export function freeAnalysisLink(extra = ''): string {
  return whatsappLink(FREE_ANALYSIS_MESSAGE + (extra ? `\n${extra}` : ''))
}

type Props = {
  label?: string
  extra?: string
  className?: string
}

export default function FreeAnalysisButton({ label = 'اطلب تحليلاً مجانياً لصفحتك', extra, className = '' }: Props) {
  return (
    <a
      href={freeAnalysisLink(extra)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-primary text-base md:text-lg px-8 py-4 rounded-xl shadow-lg ${className}`}
    >
      <i className="fab fa-whatsapp text-xl" aria-hidden="true"></i>
      <span>{label}</span>
    </a>
  )
}
