import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import FeaturesSection from "@/components/features-section"
import ScreenshotsSection from "@/components/screenshots-section"
import HowItWorksSection from "@/components/how-it-works-section"
import DownloadCTASection from "@/components/download-cta-section"
import Footer from "@/components/footer"
import LanguageToggle from "@/components/language-toggle"
import FAQSection from "@/components/faq-section" // Import the new section

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <LanguageToggle />
      <HeroSection />
      <FeaturesSection />
      <ScreenshotsSection />
      <HowItWorksSection />
      <FAQSection /> {/* Add the new section here */}
      <DownloadCTASection />
      <Footer />
    </div>
  )
}
