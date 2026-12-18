import Image from 'next/image'
import { Check } from 'lucide-react'

const importance = [
  'يحمي معلوماتك الشخصية وصورك ومحادثاتك من السرقة.',
  'يمنع الاحتيال المالي والوصول غير المصرّح به إلى حساباتك.',
  'يحافظ على سمعتك وخصوصيتك في العالم الرقمي.',
]

export function IntroSection() {
  return (
    <section id="intro" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full bg-accent/15 px-4 py-1 text-sm font-semibold text-primary">
            مقدمة
          </span>
          <h1 className="text-balance text-4xl font-bold leading-tight text-primary md:text-5xl">
            الأمن السيبراني وحماية البيانات الشخصية
          </h1>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            الأمن السيبراني هو مجموعة من الممارسات والأدوات التي تهدف إلى حماية الأجهزة
            والشبكات والبيانات من الهجمات الإلكترونية والوصول غير المصرّح به. وكما نُغلق أبواب
            بيوتنا، علينا أن نُغلق الأبواب الرقمية أمام المتسللين.
          </p>

          <div className="flex flex-col gap-3">
            <h2 className="text-xl font-bold text-primary">لماذا هو مهم؟</h2>
            <ul className="flex flex-col gap-3">
              {importance.map((item) => (
                <li key={item} className="flex items-start gap-3 leading-relaxed">
                  <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#tips"
            className="w-fit rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            تعرّف على نصائح الحماية
          </a>
        </div>

        <div className="relative overflow-hidden rounded-2xl border-b-4 border-accent bg-card shadow-sm">
          <Image
            src="/images/cyber-shield.png"
            alt="رسم توضيحي لدرع حماية وقفل يحميان حاسوباً وهاتفاً وبيانات سحابية"
            width={1024}
            height={1024}
            priority
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  )
}
