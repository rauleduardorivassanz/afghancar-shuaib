"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { useLanguage } from "@/context/language-context" // Import useLanguage

const languages = [
  { code: "dari", name: "دری", flag: "🇦🇫" },
  { code: "pashto", name: "پښتو", flag: "🇦🇫" },
  { code: "english", name: "English", flag: "🇺🇸" },
]

export default function LanguageToggle() {
  const { currentLang, setCurrentLang } = useLanguage() // Use context
  const [isOpen, setIsOpen] = useState(false)

  const currentLanguage = languages.find((lang) => lang.code === currentLang)

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 bg-white shadow-lg rounded-lg px-4 py-2 border border-gray-200 hover:shadow-xl transition-shadow"
        >
          <span className="text-lg">{currentLanguage?.flag}</span>
          <span className="font-medium text-gray-700">{currentLanguage?.name}</span>
          <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>

        {isOpen && (
          <div className="absolute top-full right-0 mt-2 bg-white shadow-xl rounded-lg border border-gray-200 min-w-[140px]">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  setCurrentLang(lang.code as "dari" | "pashto" | "english") // Cast to Language type
                  setIsOpen(false)
                }}
                className={`w-full flex items-center gap-2 px-4 py-2 text-left hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg ${
                  currentLang === lang.code ? "bg-[#bf4251] text-white" : "text-gray-700"
                }`}
              >
                <span className="text-lg">{lang.flag}</span>
                <span className="font-medium">{lang.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
