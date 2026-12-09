import { Send, Search, ClipboardCheck } from 'lucide-react'
import FreeAnalysisButton from './FreeAnalysisButton'

// القسم 3 من القمع: الحل. النصوص من المنشور 9 المعتمد (عرض الإطلاق).
const steps = [
  { icon: Send, title: 'أرسل رابط صفحتك', detail: 'على واتساب مع كلمة "تحليل"' },
  { icon: Search, title: 'نراجع صفحتك وإعلاناتك', detail: 'مجاناً ومن دون أي التزام' },
  { icon: ClipboardCheck, title: 'خلال 48 ساعة', detail: 'تصلك 3 ملاحظات عملية' },
]

const notes = ['ما الذي يهدر ميزانيتك', 'من يجب أن تستهدف', 'ماذا تغيّر في إعلانك القادم']

export default function FreeAnalysis() {
  return (
    <section id="free-analysis" className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-gray-900">
            تحليل <span className="gradient-text">مجاني</span> لصفحتك
          </h2>
          <p className="text-lg text-gray-600">إعلاناتك لا تجلب نتائج؟ ابدأ من هنا.</p>
        </div>

        <ol className="grid md:grid-cols-3 gap-6 mb-10">
          {steps.map((s, i) => (
            <li key={s.title} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-secondary-50 text-secondary-700 flex items-center justify-center">
                <s.icon className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="text-sm text-gray-500 mb-1">الخطوة {i + 1}</div>
              <div className="font-bold text-xl text-gray-900 mb-1">{s.title}</div>
              <div className="text-gray-600">{s.detail}</div>
            </li>
          ))}
        </ol>

        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 text-center">
          <p className="font-bold text-lg text-gray-900 mb-4">الملاحظات الثلاث:</p>
          <ul className="flex flex-col md:flex-row justify-center gap-3 md:gap-6 mb-8">
            {notes.map(n => (
              <li key={n} className="flex items-center justify-center gap-2 text-gray-700">
                <i className="fas fa-check text-green-600" aria-hidden="true"></i>
                <span>{n}</span>
              </li>
            ))}
          </ul>
          <FreeAnalysisButton />
        </div>
      </div>
    </section>
  )
}
