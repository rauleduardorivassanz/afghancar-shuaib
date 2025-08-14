"use client"

import Image from "next/image"
import { useLanguage } from "@/context/language-context"

const translations = {
  dari: {
    title: "افغان کار",
    subtitle: "Afghan Car",
  },
  pashto: {
    title: "افغان کار",
    subtitle: "افغان کار",
  },
  english: {
    title: "Afghan Car",
    subtitle: "Afghan Car",
  },
}

export default function Header() {
  const { currentLang } = useLanguage()
  const t = translations[currentLang]

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center">
          <Image
            src="/images/afghancar-logo.jpg"
            alt="Afghan Car Logo"
            width={60}
            height={60}
            className="rounded-xl shadow-md"
          />
          <div className="ml-3" dir={currentLang === "english" ? "ltr" : "rtl"}>
            <h1 className="text-xl font-bold text-[#010101]">{t.title}</h1>
            <p className="text-sm text-gray-600">{t.subtitle}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
