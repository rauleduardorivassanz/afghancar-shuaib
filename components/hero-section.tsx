"use client"

import Image from "next/image"
import { Download, Play } from "lucide-react"
import { useLanguage } from "@/context/language-context"

const translations = {
  dari: {
    heading: "افغان کار اولین و بزرگترین بازار آنلاین برای خرید و فروش موتر",
    subheading: "اپلیکیشن افغان کار را همین حالا داونلود کنید – آسان و رایگان",
    googlePlay: "داونلود از گوگل پلی",
    appStore: "داونلود از اپ استور",
  },
  pashto: {
    heading: "افغان کار د موټرو د پېر او پلور لپاره لومړنی او تر ټولو لوی آنلاین بازار",
    subheading: "د افغان کار اپلیکیشن همدا اوس ډاونلوډ کړئ – اسانه او وړیا",
    googlePlay: "له ګوګل پلی څخه ډاونلوډ کړئ",
    appStore: "له اپ سټور څخه ډاونلوډ کړئ",
  },
  english: {
    heading: "Afghan Car: The First & Largest Online Marketplace for Buying & Selling Cars",
    subheading: "Download the Afghan Car App Now – Easy & Free",
    googlePlay: "Download on Google Play",
    appStore: "Download on App Store",
  },
}

export default function HeroSection() {
  const { currentLang } = useLanguage()
  const t = translations[currentLang]

  return (
    <section className="relative bg-gradient-to-br from-white to-gray-50 pt-32 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Phone Mockup */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <div className="w-80 h-[600px] bg-gradient-to-br from-[#bf4251] to-[#be4150] rounded-[3rem] p-2 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
                  <Image
                    src="/images/app-screenshot.jpg"
                    alt="Afghan Car App Screenshot showing car listings"
                    width={300}
                    height={600}
                    className="w-full h-full object-cover object-top"
                    priority
                  />
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#bf4251] rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-8 -left-8 w-16 h-16 bg-[#be4150] rounded-full opacity-10 animate-pulse delay-1000"></div>

              {/* Additional floating elements for visual appeal */}
              <div className="absolute top-1/4 -left-6 w-8 h-8 bg-[#bf4251] rounded-full opacity-15 animate-pulse delay-500"></div>
              <div className="absolute bottom-1/4 -right-6 w-6 h-6 bg-[#be4150] rounded-full opacity-25 animate-pulse delay-700"></div>
            </div>
          </div>

          {/* Right Content - Text and Buttons */}
          <div className="text-center lg:text-right space-y-8">
            {/* Headlines */}
            <div className="space-y-4">
              <h1
                className="text-4xl lg:text-5xl font-bold text-[#010101] leading-tight"
                dir={currentLang === "english" ? "ltr" : "rtl"}
              >
                {t.heading}
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed" dir={currentLang === "english" ? "ltr" : "rtl"}>
                {t.subheading}
              </p>
            </div>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-end">
              <a
                href="https://play.google.com/store/apps/details?id=com.app.afghan_car"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#bf4251] text-white px-6 py-4 rounded-xl font-semibold hover:bg-[#be4150] transition-colors shadow-lg hover:shadow-xl"
              >
                <Play className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-sm opacity-90">{t.googlePlay}</div>
                  <div className="text-lg font-bold">Google Play</div>
                </div>
              </a>

              <a
                href="https://apps.apple.com/pk/app/afghan-car/id6744920300"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#010101] text-white px-6 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl"
              >
                <Download className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-sm opacity-90">{t.appStore}</div>
                  <div className="text-lg font-bold">App Store</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
