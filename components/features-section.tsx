"use client"

import { Search, MessageCircle, Heart, UserPlus } from "lucide-react"
import { useLanguage } from "@/context/language-context"

const featureTranslations = {
  dari: {
    title: "ویژگی های کلیدی",
    subtitle: "همه چیزیکه برای خرید و فروش موتر نیاز دارید",
    features: [
      {
        icon: UserPlus,
        title: "ایجاد حساب و پست ساده",
        description: "به راحتی حساب بسازید و موتر خود را پست کنید",
      },
      {
        icon: Search,
        title: "جستجو بر اساس شهر، قیمت یا فهرست جدید",
        description: "موتر مورد نظر خود را با فیلترهای مختلف پیدا کنید",
      },
      {
        icon: MessageCircle,
        title: "ارتباط مستقیم با فروشندگان و خریداران",
        description: "شما میتوانید با متن، صدا و تصویر ارتباط برقرار کنید",
      },
      {
        icon: Heart,
        title: "موتر های دلخواه خود را در لیست جداگانه ذخیره نمایید",
        description: "اعلان‌ها و فهرست مورد علاقه خود را مدیریت کنید",
      },
    ],
  },
  pashto: {
    title: "کلیدي ځانګړتیاوې",
    subtitle: "هر هغه څه چې د موټرو پېر او پلور لپاره ورته اړتیا لرئ",
    features: [
      {
        icon: UserPlus,
        title: "د حساب جوړول او پوسټ کول اسانه دي",
        description: "په اسانۍ سره حساب جوړ کړئ او خپل موټر پوسټ کړئ",
      },
      {
        icon: Search,
        title: "د ښار، قیمت یا نوي لیستونو له مخې لټون",
        description: "خپل مطلوب موټر د مختلفو فلټرونو سره ومومئ",
      },
      {
        icon: MessageCircle,
        title: "له پلورونکو او پیرودونکو سره مستقیم اړیکه",
        description: "د متن، غږ او انځور له لارې اړیکه ونیسئ",
      },
      {
        icon: Heart,
        title: "خپل غوره موټرونه په جلا لیست کې خوندي کړئ",
        description: "خپل اعلانونه او غوره لیستونه اداره کړئ",
      },
    ],
  },
  english: {
    title: "Key Features",
    subtitle: "Everything you need to buy and sell cars",
    features: [
      {
        icon: UserPlus,
        title: "Simple account creation & posting",
        description: "Easily create an account and post your car",
      },
      {
        icon: Search,
        title: "Search by city, price, or new listings",
        description: "Find your desired car with various filters",
      },
      {
        icon: MessageCircle,
        title: "Chat with sellers/buyers directly",
        description: "Communicate with text, voice, and images",
      },
      {
        icon: Heart,
        title: "Favorite your best cars",
        description: "Manage your ads and favorite listings",
      },
    ],
  },
}

export default function FeaturesSection() {
  const { currentLang } = useLanguage()
  const t = featureTranslations[currentLang]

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
          {t.features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow text-center"
            >
              <div className="w-16 h-16 bg-[#bf4251] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#010101] mb-3" dir={currentLang === "english" ? "ltr" : "rtl"}>
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed" dir={currentLang === "english" ? "ltr" : "rtl"}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
