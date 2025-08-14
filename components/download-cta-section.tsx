"use client"

import Image from "next/image"
import { Download, Play, Smartphone } from "lucide-react"
import { useLanguage } from "@/context/language-context"

const downloadCTATranslations = {
  dari: {
    heading: "همین حالا شروع کنید!",
    subheading: "افغان کار را داونلود کنید و موتر دلخواه خود را پیدا نمایید و یا موتر خود را به فروش بگزارید",
    googlePlayDownload: "داونلود از گوگل پلی",
    appStoreDownload: "داونلود از اپ استور",
    free: "رایگان",
    easyInstall: "نصب آسان",
    carDescription: "خرید و فروش موتر در افغانستان",
  },
  pashto: {
    heading: "همدا اوس پیل کړئ!",
    subheading: "افغان کار ډاونلوډ کړئ او خپل مطلوب موټر ومومئ یا خپل موټر وپلورئ",
    googlePlayDownload: "له",
    appStoreDownload: "له",
    free: "وړیا",
    easyInstall: "اسانه نصب",
    carDescription: "په افغانستان کې د موټرو پېر او پلور",
  },
  english: {
    heading: "Start Now!",
    subheading: "Download Afghan Car and find your desired car or sell your car",
    googlePlayDownload: "Download on",
    appStoreDownload: "Download on",
    free: "Free",
    easyInstall: "Easy Install",
    carDescription: "Buy and sell cars in Afghanistan",
  },
}

export default function DownloadCTASection() {
  const { currentLang } = useLanguage()
  const t = downloadCTATranslations[currentLang]

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-[#bf4251] to-[#be4150] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border-2 border-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center justify-center min-h-[500px]">
          <div className="grid lg:grid-cols-2 gap-16 items-center w-full max-w-6xl">
            {/* Left - Mobile Mockup */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Phone Frame */}
                <div className="w-72 h-[520px] bg-white/10 backdrop-blur-sm rounded-[2.5rem] p-3 shadow-2xl">
                  <div className="w-full h-full bg-white rounded-[2rem] flex items-center justify-center overflow-hidden">
                    <div className="text-center space-y-6 px-4">
                      <Image
                        src="/images/afghancar-logo.jpg"
                        alt="Afghan Car Logo"
                        width={120}
                        height={120}
                        className="rounded-3xl mx-auto shadow-lg"
                      />
                      <div className="space-y-3">
                        <h3 className="text-2xl font-bold text-[#bf4251]">Afghan Car</h3>
                        <p
                          className="text-gray-600 text-sm leading-relaxed"
                          dir={currentLang === "english" ? "ltr" : "rtl"}
                        >
                          {t.carDescription}
                        </p>
                      </div>
                      <div className="flex justify-center gap-2">
                        <div className="w-2 h-2 bg-[#bf4251] rounded-full"></div>
                        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-white/20 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-white/15 rounded-full animate-pulse delay-1000"></div>
                <div className="absolute top-1/3 -left-4 w-6 h-6 bg-white/25 rounded-full animate-pulse delay-500"></div>
              </div>
            </div>

            {/* Right - Download Content */}
            <div className="flex justify-center lg:justify-start">
              <div className="text-center lg:text-right text-white space-y-8 max-w-lg">
                <div className="space-y-6">
                  <h2
                    className="text-3xl lg:text-4xl font-bold leading-tight"
                    dir={currentLang === "english" ? "ltr" : "rtl"}
                  >
                    {t.heading}
                  </h2>
                  <p className="text-xl opacity-90 leading-relaxed" dir={currentLang === "english" ? "ltr" : "rtl"}>
                    {t.subheading}
                  </p>
                </div>

                {/* Download Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-end">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.app.afghan_car"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-white text-[#bf4251] px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    <Play className="w-7 h-7" />
                    <div className="text-left">
                      <div className="text-sm opacity-80">{t.googlePlayDownload}</div>
                      <div className="text-lg font-bold">Google Play</div>
                    </div>
                  </a>

                  <a
                    href="https://apps.apple.com/pk/app/afghan-car/id6744920300"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-[#010101] text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    <Download className="w-7 h-7" />
                    <div className="text-left">
                      <div className="text-sm opacity-90">{t.appStoreDownload}</div>
                      <div className="text-lg font-bold">App Store</div>
                    </div>
                  </a>
                </div>

                {/* Additional Info */}
                <div className="flex items-center justify-center lg:justify-end gap-6 text-white/80 text-sm">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4" />
                    <span dir={currentLang === "english" ? "ltr" : "rtl"}>{t.free}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    <span dir={currentLang === "english" ? "ltr" : "rtl"}>{t.easyInstall}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
