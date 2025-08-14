"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useLanguage } from "@/context/language-context"

const faqTranslations = {
  dari: {
    sectionTitle: "سوالات متداول",
    faqs: [
      {
        question: "چگونه می‌توانم موتر خود را برای فروش ثبت کنم؟",
        answer:
          "شما می‌توانید به آسانی با داونلود کردن اپلیکیشن افغان کار، جزئیات و عکس‌های موتر خود را ثبت کرده و برای فروش در لیست قرار دهید.",
      },
      {
        question: "آیا استفاده از اپلیکیشن افغان کار رایگان است؟",
        answer: "بلی، استفاده برای فروشندگان و خریداران کاملاً رایگان است.",
      },
      {
        question: "آیا می‌توانم مستقیماً با فروشنده تماس بگیرم؟",
        answer: "بلی، پس از داونلود اپلیکیشن، می‌توانید از طریق اپلیکیشن به فروشنده پیام بدهید یا تماس بگیرید.",
      },
      {
        question: "در کدام ولایات خدمات شما فعال است؟",
        answer: "اپلیکیشن افغان کار در تمام ۳۴ ولایت افغانستان به صورت کامل پشتیبانی می‌شود.",
      },
      {
        question: "اگر مشکلی داشتم، چگونه می‌توانم کمک بگیرم؟",
        answer:
          "تیم اپ افغان موتر به صورت ۲۴ ساعته و هفت روز هفته آماده پاسخ‌گویی به سوالات و مشکلات شما از طریق اپلیکیشن می‌باشد.",
      },
    ],
  },
  pashto: {
    sectionTitle: "پوښتل شوي پوښتنې",
    faqs: [
      {
        question: "څنګه کولی شم خپل موټر د پلور لپاره ثبت کړم؟",
        answer:
          "تاسو کولی شئ په اسانۍ سره د افغان کار اپلیکیشن ډاونلوډ کړئ، د خپل موټر جزئیات او عکسونه ثبت کړئ او د پلور لپاره یې لیست کړئ.",
      },
      {
        question: "ایا د افغان کار اپلیکیشن کارول وړیا دي؟",
        answer: "هو، د پلورونکو او پیرودونکو لپاره یې کارول په بشپړه توګه وړیا دي.",
      },
      {
        question: "ایا زه کولی شم په مستقیم ډول له پلورونکي سره اړیکه ونیسم؟",
        answer:
          "هو، د اپلیکیشن ډاونلوډ کولو وروسته، تاسو کولی شئ د اپلیکیشن له لارې پلورونکي ته پیغام واستوئ یا ورسره اړیکه ونیسئ.",
      },
      {
        question: "ستاسو خدمات په کومو ولایتونو کې فعال دي؟",
        answer: "د افغان کار اپلیکیشن د افغانستان په ټولو ۳۴ ولایتونو کې په بشپړه توګه ملاتړ کیږي.",
      },
      {
        question: "که کومه ستونزه ولرم، څنګه مرسته ترلاسه کولی شم؟",
        answer:
          "د افغان موټر اپلیکیشن ټیم د ۲۴ ساعتونو او اوو ورځو په اوږدو کې د اپلیکیشن له لارې ستاسو پوښتنو او ستونزو ته د ځواب ویلو لپاره چمتو دی.",
      },
    ],
  },
  english: {
    sectionTitle: "Frequently Asked Questions",
    faqs: [
      {
        question: "How can I list my car for sale?",
        answer:
          "You can easily download the Afghan Car app, register your car's details and photos, and list it for sale.",
      },
      {
        question: "Is the Afghan Car app free to use?",
        answer: "Yes, it is completely free for both sellers and buyers.",
      },
      {
        question: "Can I contact the seller directly?",
        answer: "Yes, after downloading the app, you can message or call the seller directly through the application.",
      },
      {
        question: "In which provinces are your services active?",
        answer: "The Afghan Car app is fully supported in all 34 provinces of Afghanistan.",
      },
      {
        question: "If I have a problem, how can I get help?",
        answer:
          "The Afghan Car app team is available 24/7 to answer your questions and problems through the application.",
      },
    ],
  },
}

export default function FAQSection() {
  const { currentLang } = useLanguage()
  const t = faqTranslations[currentLang]

  // Helper to get text direction
  const getTextDirection = (lang: string) => (lang === "english" ? "ltr" : "rtl")

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#010101] mb-4" dir={getTextDirection(currentLang)}>
            {t.sectionTitle}
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {t.faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-white rounded-xl shadow-md mb-4 border-none"
            >
              <AccordionTrigger
                className="px-6 py-4 text-lg font-semibold text-[#010101] hover:no-underline"
                dir={getTextDirection(currentLang)}
              >
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4 text-gray-700 leading-relaxed" dir={getTextDirection(currentLang)}>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
