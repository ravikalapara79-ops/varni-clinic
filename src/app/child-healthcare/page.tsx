import type { Metadata } from "next";
import { ServicePageView } from "@/components/ServicePageView";

export const metadata: Metadata = {
  title: "Child Healthcare",
  description:
    "Supportive pediatric consultation in Nana Varachha, Surat for seasonal illness, recurring colds, appetite, digestion, and childhood skin concerns.",
};

export default function ChildHealthcarePage() {
  return (
    <ServicePageView
      category="child"
      eyebrow={{ en: "Child Healthcare", gu: "બાળ આરોગ્ય સંભાળ" }}
      title={{
        en: "Gentle, Supportive Child Healthcare",
        gu: "બાળકો માટે સંવેદનશીલ અને સહાયક આરોગ્ય પરામર્શ",
      }}
      subtitle={{
        en: "Calm outpatient consultations helping parents manage seasonal illnesses, recurring colds, digestion concerns, and gentle skin care for children.",
        gu: "માતા-પિતાને બાળકોની મોસમી બીમારીઓ, વારંવાર થતી શરદી, પાચન અને ત્વચાની સંભાળમાં સ્પષ્ટ માર્ગદર્શન આપતી સેવા.",
      }}
      disclaimer={{
        en: "For high persistent fever, breathing difficulty, seizures, or infants under 3 months with fever, seek immediate hospital emergency care.",
        gu: "વધુ તાવ, શ્વાસ લેવામાં તકલીફ, ખેંચ અથવા 3 મહિનાથી નાના બાળકને તાવ આવે તો તરત જ હોસ્પિટલના ઈમરજન્સી વિભાગમાં જાઓ.",
      }}
      highlights={[
        {
          en: "Unhurried communication in Gujarati and English so parents can ask every question.",
          gu: "માતા-પિતા નિશ્ચિંતપણે દરેક પ્રશ્ન પૂછી શકે તે માટે ગુજરાતી અને અંગ્રેજીમાં સરળ વાતચીત.",
        },
        {
          en: "Clear red-flag checklist explaining when immediate hospital pediatric care is required.",
          gu: "કયા લક્ષણોમાં તરત હોસ્પિટલ જવું જોઈએ તેની સ્પષ્ટ ચેતવણી અને સમજ.",
        },
        {
          en: "Practical hydration, nutrition, and sleep-habit guidance for growing children.",
          gu: "વધતા બાળકો માટે યોગ્ય પાણી, પોષણ અને ઊંઘની આદતો અંગે વ્યવહારુ સલાહ.",
        },
        {
          en: "Scheduled follow-up reviews for recurrent seasonal sensitivity.",
          gu: "વારંવાર થતી મોસમી શરદી કે એલર્જી માટે નિયમિત ફોલો-અપ.",
        },
      ]}
    />
  );
}
