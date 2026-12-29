import type { Metadata } from "next";
import { ServicePageView } from "@/components/ServicePageView";

export const metadata: Metadata = {
  title: "General Healthcare",
  description:
    "General healthcare consultations in Nana Varachha, Surat for fever, viral illness, cough & cold, diabetes & BP consultation, joint pain, acidity, headache & migraine, and health check-ups.",
};

export default function GeneralHealthcarePage() {
  return (
    <ServicePageView
      category="general"
      eyebrow={{ en: "General Healthcare", "gu": "સામાન્ય આરોગ્ય સેવાઓ" }}
      title={{
        en: "Everyday General Healthcare Consultation",
        gu: "રોજિંદી સામાન્ય આરોગ્ય તકલીફો માટે પરામર્શ",
      }}
      subtitle={{
        en: "Thoughtful outpatient consultation for seasonal illnesses, routine monitoring, digestive discomfort, joint pain, and preventive check-ups at VARNI CLINIC, Nana Varachha.",
        gu: "નાના વરાછા સ્થિત વર્ણી ક્લિનિક ખાતે મોસમી બીમારીઓ, નિયમિત આરોગ્ય તપાસ, પાચન તકલીફો અને સાંધાના દુખાવા માટે વિગતવાર પરામર્શ.",
      }}
      disclaimer={{
        en: "Listed services are consultation offerings only, without guaranteed cure claims. Continue prescribed critical medications unless advised otherwise by your physician.",
        gu: "અહીં દર્શાવેલી સેવાઓ માત્ર પરામર્શ માટે છે, કોઈ નિશ્ચિત મટવાના દાવા વગર. ચાલુ જરૂરી દવાઓ ડૉક્ટરની સલાહ વગર બંધ કરવી નહીં.",
      }}
      highlights={[
        {
          en: "Clear review of symptoms, fever duration, vital signs, and ongoing medications.",
          gu: "લક્ષણો, તાવનો સમયગાળો, પ્રાથમિક તપાસ અને ચાલુ દવાઓની સ્પષ્ટ સમીક્ષા.",
        },
        {
          en: "Supportive guidance for lifestyle, hydration, sleep, and dietary habits.",
          gu: "જીવનશૈલી, પ્રવાહી, ઊંઘ અને આહાર અંગે વ્યવહારુ માર્ગદર્શન.",
        },
        {
          en: "Timely recommendation for blood tests or specialist review when needed.",
          gu: "જરૂર પડ્યે બ્લડ ટેસ્ટ અથવા નિષ્ણાત ડૉક્ટરની તપાસ માટે સમયસર સલાહ.",
        },
        {
          en: "Immediate hospital referral advice for emergency warning signs.",
          gu: "ઈમરજન્સી લક્ષણો જણાય તો તરત જ હોસ્પિટલમાં સારવાર લેવાની સલાહ.",
        },
      ]}
      showWeightComingSoon
    />
  );
}
