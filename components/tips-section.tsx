import { KeyRound, Link2Off, Smartphone } from 'lucide-react'

const tips = [
  {
    icon: KeyRound,
    title: 'كلمات مرور قوية',
    description:
      'استخدم كلمة مرور طويلة لا تقل عن 12 حرفاً، تجمع بين الحروف الكبيرة والصغيرة والأرقام والرموز، ولا تكرّرها في أكثر من حساب.',
    example: 'مثال: Sm@rt#Sky2026!',
  },
  {
    icon: Smartphone,
    title: 'التحقق بخطوتين',
    description:
      'فعّل التحقق بخطوتين في حساباتك؛ فحتى لو عرف أحدهم كلمة المرور، لن يتمكن من الدخول دون الرمز الذي يصل إلى جوالك.',
    example: 'فعّلها من إعدادات الأمان في كل تطبيق',
  },
  {
    icon: Link2Off,
    title: 'الحذر من الروابط المجهولة',
    description:
      'لا تضغط على الروابط أو المرفقات التي تصلك من مصادر غير معروفة، وتأكد من عنوان الموقع قبل إدخال أي بيانات شخصية.',
    example: 'تحقّق دائماً من المُرسِل قبل الضغط',
  },
]

export function TipsSection() {
  return (
    <section id="tips" className="scroll-mt-20 bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:py-24">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="text-balance text-3xl font-bold text-primary md:text-4xl">نصائح الحماية</h2>
          <span className="h-1 w-16 rounded-full bg-accent" aria-hidden="true" />
          <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            ثلاث عادات بسيطة تصنع فرقاً كبيراً في حماية بياناتك الشخصية.
          </p>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {tips.map(({ icon: Icon, title, description, example }) => (
            <li
              key={title}
              className="group flex flex-col gap-4 rounded-2xl border bg-background p-6 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lg"
            >
              <span className="flex size-14 items-center justify-center rounded-xl bg-primary text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <Icon className="size-7" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold text-primary">{title}</h3>
              <p className="flex-1 leading-relaxed text-muted-foreground">{description}</p>
              <p className="rounded-lg bg-accent/10 px-3 py-2 text-sm font-medium text-primary">
                {example}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
