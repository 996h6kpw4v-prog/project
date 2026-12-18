const threats = [
  {
    name: 'التصيد الاحتيالي',
    english: 'Phishing',
    description:
      'رسائل أو مواقع مزيّفة تنتحل صفة جهات موثوقة (كالبنوك أو المنصات) لخداعك وسرقة كلمات المرور أو بيانات البطاقات.',
    example: 'رسالة تقول: "حسابك سيُغلق، اضغط هنا لتحديث بياناتك".',
    prevention: 'تحقّق من المُرسِل وعنوان الموقع، ولا تُدخل بياناتك عبر روابط الرسائل.',
  },
  {
    name: 'البرمجيات الخبيثة',
    english: 'Malware',
    description:
      'برامج ضارة مثل الفيروسات وبرامج التجسس وبرامج الفدية، تتسلل إلى جهازك لتسرق بياناتك أو تتلفها أو تتحكم بالجهاز.',
    example: 'تحميل لعبة أو تطبيق من موقع غير رسمي يحتوي على فيروس.',
    prevention: 'حمّل التطبيقات من المتاجر الرسمية فقط، وحدّث نظامك وبرنامج الحماية باستمرار.',
  },
]

export function ThreatsSection() {
  return (
    <section id="threats" className="scroll-mt-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:py-24">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="text-balance text-3xl font-bold text-primary md:text-4xl">أشهر التهديدات الإلكترونية</h2>
          <span className="h-1 w-16 rounded-full bg-accent" aria-hidden="true" />
          <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            اعرف عدوّك لتحمي نفسك: هذه أكثر الهجمات انتشاراً وكيف تتجنّبها.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border bg-card shadow-sm">
          <table className="w-full min-w-[720px] border-collapse text-right">
            <caption className="sr-only">جدول يوضح أشهر التهديدات الإلكترونية ووصفها وطرق الوقاية منها</caption>
            <thead className="bg-primary text-primary-foreground">
              <tr>
                <th scope="col" className="px-6 py-4 font-bold">التهديد</th>
                <th scope="col" className="px-6 py-4 font-bold">الوصف</th>
                <th scope="col" className="px-6 py-4 font-bold">مثال</th>
                <th scope="col" className="px-6 py-4 font-bold">طريقة الوقاية</th>
              </tr>
            </thead>
            <tbody>
              {threats.map((threat) => (
                <tr key={threat.name} className="border-t align-top transition-colors even:bg-background hover:bg-accent/10">
                  <th scope="row" className="px-6 py-5 font-bold text-primary">
                    <span className="block text-lg">{threat.name}</span>
                    <span className="mt-1 inline-block rounded-md bg-accent/15 px-2 py-0.5 text-xs font-semibold" dir="ltr">
                      {threat.english}
                    </span>
                  </th>
                  <td className="px-6 py-5 leading-relaxed">{threat.description}</td>
                  <td className="px-6 py-5 leading-relaxed text-muted-foreground">{threat.example}</td>
                  <td className="px-6 py-5 leading-relaxed">{threat.prevention}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
