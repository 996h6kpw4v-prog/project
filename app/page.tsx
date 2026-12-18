import { SiteHeader } from '@/components/site-header'
import { IntroSection } from '@/components/intro-section'
import { TipsSection } from '@/components/tips-section'
import { ThreatsSection } from '@/components/threats-section'
import { SiteFooter } from '@/components/site-footer'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <IntroSection />
        <TipsSection />
        <ThreatsSection />
      </main>
      <SiteFooter />
    </>
  )
}
