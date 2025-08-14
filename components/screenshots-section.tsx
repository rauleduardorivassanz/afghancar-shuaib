"use client"

import Image from "next/image"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useLanguage } from "@/context/language-context"

const screenshots = [
  {
    id: 7,
    src: "/images/app-screenshot-1.jpg",
    alt: "Location Filter - Car listings with city selection dropdown",
  },
  {
    id: 8,
    src: "/images/app-screenshot-2.jpg",
    alt: "Date Filter - Car listings with time-based filtering",
  },
  {
    id: 10,
    src: "/images/app-screenshot-3.jpg",
    alt: "Search with Keyboard - Persian keyboard and search functionality",
  },
  {
    id: 1,
    src: "/images/app-screenshot-4.jpg",
    alt: "Post Car Listing - Car posting form with image upload",
  },
  {
    id: 2,
    src: "/images/app-screenshot-5.jpg",
    alt: "Car Specifications - Detailed posting form with car details",
  },
  {
    id: 4,
    src: "/images/app-screenshot-6.jpg",
    alt: "Car Detail Page - Toyota 4Runner with contact seller option",
  },
  {
    id: 3,
    src: "/images/app-screenshot-7.jpg",
    alt: "Home Screen - Main car listings with navigation tabs",
  },
  {
    id: 6,
    src: "/images/app-screenshot-8.jpg",
    alt: "Price Filter - Car listings with price range selection",
  },
  {
    id: 5,
    src: "/images/app-screenshot-9.jpg",
    alt: "Chat Interface - Messaging with voice and text capabilities",
  },
  {
    id: 9,
    src: "/images/app-screenshot-10.jpg",
    alt: "Favorites Page - Saved cars with heart icons",
  },
]

const screenshotTranslations = {
  dari: {
    title: "تصاویر اپلیکیشن",
    subtitle: "نگاهی به رابط کاربری ساده و زیبای افغان کار",
  },
  pashto: {
    title: "د اپلیکیشن انځورونه",
    subtitle: "د افغان کار ساده او ښکلي کاروونکي انٹرفیس ته یوه کتنه",
  },
  english: {
    title: "App Screenshots",
    subtitle: "A look at Afghan Car's simple and beautiful user interface",
  },
}

export default function ScreenshotsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { currentLang } = useLanguage()
  const t = screenshotTranslations[currentLang]

  // Auto-rotate screenshots every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % screenshots.length)
    }, 4000) // 4 seconds

    return () => clearInterval(interval)
  }, [])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % screenshots.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="text-3xl lg:text-4xl font-bold text-[#010101] mb-4"
            dir={currentLang === "english" ? "ltr" : "rtl"}
          >
            {t.title}
          </h2>
          <p className="text-xl text-gray-600" dir={currentLang === "english" ? "ltr" : "rtl"}>
            {t.subtitle}
          </p>
        </div>

        <div className="relative">
          {/* Main Screenshot Display */}
          <div className="flex justify-center items-center mb-8">
            <button
              onClick={prevSlide}
              className="absolute left-4 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-[#bf4251]" />
            </button>

            <div className="relative overflow-hidden rounded-3xl">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {screenshots.map((screenshot, index) => (
                  <div key={screenshot.id} className="flex-shrink-0 w-full flex justify-center">
                    <div className="w-80 h-[600px] bg-gradient-to-br from-[#bf4251] to-[#be4150] rounded-3xl p-2 shadow-2xl">
                      <div className="w-full h-full bg-white rounded-[1.4rem] overflow-hidden">
                        <Image
                          src={screenshot.src || "/placeholder.svg"}
                          alt={screenshot.alt}
                          width={320}
                          height={600}
                          className="w-full h-full object-cover object-top"
                          priority={index === 0}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={nextSlide}
              className="absolute right-4 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-[#bf4251]" />
            </button>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2">
            {screenshots.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? "bg-[#bf4251]" : "bg-gray-300"
                }`}
              />
            ))}
          </div>

          {/* Screenshot Counter */}
          <div className="text-center mt-4">
            <span className="text-sm text-gray-500">
              {currentIndex + 1} / {screenshots.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
