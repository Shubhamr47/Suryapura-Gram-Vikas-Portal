import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import Navbar from './components/layout/Navbar'
import HeroSection from './components/sections/HeroSection'
import StatsSection from './components/sections/StatsSection'
import MissionSection from './components/sections/MissionSection'
import PillarsSection from './components/sections/PillarsSection'
import SchemesSection from './components/sections/SchemesSection'
import FarmerSection from './components/sections/FarmerSection'
import EducationSection from './components/sections/EducationSection'
import WomenEmpowermentSection from './components/sections/WomenEmpowermentSection'
import SkillDevelopmentSection from './components/sections/SkillDevelopmentSection'
import InfrastructureTimeline from './components/sections/InfrastructureTimeline'
import SuccessStories from './components/sections/SuccessStories'
import TestimonialsSection from './components/sections/TestimonialsSection'
import GallerySection from './components/sections/GallerySection'
import EventsSection from './components/sections/EventsSection'
import FAQSection from './components/sections/FAQSection'
import VolunteerSection from './components/sections/VolunteerSection'
import ContactSection from './components/sections/ContactSection'
import FooterSection from './components/sections/FooterSection'

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-slate-800">
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <MissionSection />
        <PillarsSection />
        <SchemesSection />
        <FarmerSection />
        <EducationSection />
        <WomenEmpowermentSection />
        <SkillDevelopmentSection />
        <InfrastructureTimeline />
        <SuccessStories />
        <TestimonialsSection />
        <GallerySection />
        <EventsSection />
        <FAQSection />
        <VolunteerSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  )
}

export default App
