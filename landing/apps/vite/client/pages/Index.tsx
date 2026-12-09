import { SiteNav } from "../components/SiteNav"
import { HeroSection } from "../components/HeroSection"
import { PrinciplesSection } from "../components/PrinciplesSection"
import { LessonDemo } from "../components/LessonDemo"
import { TrailSection } from "../components/TrailSection"
import { ScreensGallery } from "../components/ScreensGallery"
import { ModulesSection } from "../components/ModulesSection"
import { ClosingCTA } from "../components/ClosingCTA"

export default function Index() {
  return (
    <main className="min-h-screen bg-background font-body text-foreground" data-oid="15ae4ae5b9" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <SiteNav />
      <HeroSection />
      <PrinciplesSection />
      <LessonDemo />
      <TrailSection />
      <ScreensGallery />
      <ModulesSection />
      <ClosingCTA />
    </main>
  )
}
