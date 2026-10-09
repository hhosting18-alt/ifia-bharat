// import WorldMap from '../about/components/world-map'
import Hero from './components/Hero'
import InnovatorsSection from './components/InnovatorsSection'
import InvestorsSection from './components/InvestorsSection'
import MentorsSection from './components/MentorsSection'
import AcademicInstitutionsSection from './components/AcademicInstitutionsSection'
import OpportunitiesSection from './components/OpportunitiesSection'

export default function GetInvolvedPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-background/80">
      <Hero />
      <InnovatorsSection />
      <InvestorsSection />
      <MentorsSection />
      <AcademicInstitutionsSection />
      {/* <WorldMap /> */}
      <OpportunitiesSection />
    </main>
  )
}

