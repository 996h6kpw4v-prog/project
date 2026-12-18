import { ShieldCheck } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-accent bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-10 text-center">
        <ShieldCheck className="size-8 text-accent" aria-hidden="true" />
        <p className="text-pretty text-base leading-relaxed md:text-lg">
          تصميم الطالبة: [الهنوف السويد] بمساعدة الذكاء الاصطناعي، وإشراف المعلمة: هدى العتيبي.
        </p>
      </div>
    </footer>
  )
}
