// القسم 5 من القمع: الأسئلة والاعتراضات.
// الأجوبة اعتمدها صاحب المشروع في 2026-12-09.
const faqs = [
  {
    q: 'لماذا لا أكتفي بزر "ترويج"؟',
    a: 'زر "ترويج" سهل، لكنه غالباً يجلب إعجابات فقط. مدير الإعلانات يمنحك هدف الرسائل، واستهدافاً دقيقاً، وأرقاماً واضحة لكل دولار.',
  },
  {
    q: 'كم ميزانية الإعلان التي أحتاجها؟',
    a: 'تحددها أنت، ونقترح عليك رقماً يناسب مشروعك بعد التحليل. ميزانية الإعلان منفصلة عن سعر الباقة، وتدفعها للمنصة مباشرة لا لنا.',
  },
  {
    q: 'هل أنا ملزم بعقد طويل؟',
    a: 'لا. تستطيع الإلغاء بإشعار 15 يوماً فقط.',
  },
  {
    q: 'كيف أعرف أين ذهب مالي؟',
    a: 'كل أسبوع يصلك تقرير يوضح ما صُرف على الإعلان، وكم رسالة أو طلباً جلب، وتكلفة كل واحد.',
  },
  {
    q: 'ماذا يحدث بعد التحليل المجاني؟',
    a: 'تصلك 3 ملاحظات عملية تستطيع تطبيقها بنفسك. وإن أردت أن ندير حملتك، نقترح عليك الباقة المناسبة. لا التزام عليك.',
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="section-padding bg-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-10 text-center text-gray-900">أسئلة شائعة</h2>
        <div className="space-y-3">
          {faqs.map(f => (
            <details key={f.q} className="group bg-gray-50 border border-gray-100 rounded-2xl p-5 open:bg-white open:shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-lg text-gray-900">
                <span>{f.q}</span>
                <i className="fas fa-chevron-down text-gray-400 transition-transform group-open:rotate-180" aria-hidden="true"></i>
              </summary>
              <p className="mt-3 text-gray-700 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
