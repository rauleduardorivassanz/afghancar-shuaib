"use client"

import { UserPlus, Camera, Settings, CheckCircle } from "lucide-react"
import { useLanguage } from "@/context/language-context"

const howItWorksTranslations = {
  dari: {
    title: "چگونه کار می کند؟",
    subtitle: "در چهار قدم ساده موتر خود را به فروش بگزارید",
    steps: [
      {
        icon: UserPlus,
        title: "حساب کاربری بسازید",
        description: "ثبت نام سریع و آسان در اپلیکیشن",
      },
      {
        icon: Camera,
        title: "عکس موتر آپلود کنید",
        description: "عکس های با کیفیت از موتر خود بگیرید",
      },
      {
        icon: Settings,
        title: "مشخصات موتر را انتخاب کنید",
        description: "جزئیات و مشخصات موتر را وارد کنید",
      },
      {
        icon: CheckCircle,
        title: "فهرست را پست کنید",
        description: "موتر خود را برای فروش آماده کنید",
      },
    ],
    doneSold: "تمام! فروخته شد!",
  },
  pashto: {
    title: "څنګه کار کوي؟",
    subtitle: "په څلورو ساده ګامونو کې خپل موټر وپلورئ",
    steps: [
      {
        icon: UserPlus,
        title: "حساب جوړ کړئ",
        description: "په اپلیکیشن کې چټک او اسانه نوم لیکنه",
      },
      {
        icon: Camera,
        title: "د موټر عکسونه اپلوډ کړئ",
        description: "د خپل موټر لوړ کیفیت عکسونه واخلئ",
      },
      {
        icon: Settings,
        title: "د موټر مشخصات وټاکئ",
        description: "د موټر جزئیات او مشخصات دننه کړئ",
      },
      {
        icon: CheckCircle,
        title: "لیست پوسټ کړئ",
        description: "خپل موټر د پلور لپاره چمتو کړئ",
      },
    ],
    doneSold: "بشپړ شو! وپلورل شو!",
  },
  english: {
    title: "How It Works?",
    subtitle: "Sell your car in four simple steps",
    steps: [
      {
        icon: UserPlus,
        title: "Create Account",
        description: "Quick and easy registration in the app",
      },
      {
        icon: Camera,
        title: "Upload Car Pictures",
        description: "Take high-quality photos of your car",
      },
      {
        icon: Settings,
        title: "Select Car Specifications",
        description: "Enter car details and specifications",
      },
      {
        icon: CheckCircle,
        title: "Post the Listing",
        description: "Prepare your car for sale",
      },
    ],
    doneSold: "Done! Sold!",
  },
}

export default function HowItWorksSection() {
  const { currentLang } = useLanguage()
  const t = howItWorksTranslations[currentLang]

  return (
    <section className="py-20 px-4 bg-gray-50">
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

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" dir={currentLang === "english" ? "ltr" : "rtl"}>
          {t.steps.map((step, index) => (
            <div key={index} className="text-center relative">
              <div className="w-20 h-20 bg-[#bf4251] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <step.icon className="w-10 h-10 text-white" />
              </div>
              <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-[#bf4251] rounded-full flex items-center justify-center text-white font-bold text-sm">
                {index + 1}
              </div>
              <h3 className="text-lg font-bold text-[#010101] mb-2" dir={currentLang === "english" ? "ltr" : "rtl"}>
                {step.title}
              </h3>
              <p className="text-gray-600" dir={currentLang === "english" ? "ltr" : "rtl"}>
                {step.description}
              </p>
              {index < t.steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 -left-4 w-8 h-0.5 bg-[#bf4251] opacity-30"></div>
              )}
            </div>
          ))}
        </div>

        {/* Done! Sold! Section */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-[#bf4251] to-[#be4150] text-white px-8 py-4 rounded-2xl shadow-lg">
            <CheckCircle className="w-8 h-8" />
            <div>
              <div className="text-2xl font-bold" dir={currentLang === "english" ? "ltr" : "rtl"}>
                {t.doneSold}
              </div>
              <div className="text-lg font-semibold">Done! Sold!</div> {/* Keep English for consistency */}
            </div>
            <CheckCircle className="w-8 h-8" />
          </div>
        </div>
      </div>
    </section>
  )
}
