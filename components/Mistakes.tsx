import FreeAnalysisButton from './FreeAnalysisButton'

// القسم 2 من القمع: المشكلة. النصوص من المنشور 4 المعتمد (marketing/launch-kit).
const mistakes = [
  { title: 'الاكتفاء بزر "ترويج"', detail: 'بدل مدير الإعلانات وأهدافه' },
  { title: 'استهداف سوريا كلها', detail: 'وزبونك في مدينتك أو حيّك فقط' },
  { title: 'اختيار هدف "التفاعل"', detail: 'وأنت تريد رسائل وطلبات' },
  { title: 'إعلان واحد فقط', detail: 'دون تجربة صورة وفيديو ونص مختلف' },
  { title: 'التأخر في الرد على الرسائل', detail: 'الزبون الذي لا يجد رداً يذهب لغيرك' },
]

export default function Mistakes() {
  return (
    <section id="mistakes" className="section-padding bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-gray-900">
            5 أخطاء <span className="text-red-600">تحرق</span> ميزانية إعلانك
          </h2>
          <p className="text-lg text-gray-600">5 أخطاء نراها كل يوم، وكل واحد منها يحرق ميزانيتك.</p>
        </div>

        <ol className="space-y-4">
          {mistakes.map((m, i) => (
            <li key={m.title} className="flex items-center gap-4 bg-gray-50 border border-gray-100 rounded-2xl p-4 md:p-5">
              <span className="flex-none w-11 h-11 rounded-xl bg-red-50 text-red-700 font-bold text-xl flex items-center justify-center">
                {i + 1}
              </span>
              <div>
                <div className="font-bold text-lg md:text-xl text-gray-900">{m.title}</div>
                <div className="text-gray-600">{m.detail}</div>
              </div>
            </li>
          ))}
        </ol>

        <div className="text-center mt-10">
          <p className="text-xl font-bold text-gray-900 mb-5">كم خطأً منها وقعت فيه؟</p>
          <FreeAnalysisButton />
        </div>
      </div>
    </section>
  )
}
