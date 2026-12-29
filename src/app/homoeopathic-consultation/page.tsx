import type { Metadata } from "next";
import { ServicePageView } from "@/components/ServicePageView";

export const metadata: Metadata = {
  title: "Homoeopathic Consultation",
  description:
    "Individualized homoeopathic case-taking and consultation with Dr. Ravi Kalapara (B.H.M.S., C.C.H., N.C.H., Reg. G-36273) at VARNI CLINIC, Nana Varachha, Surat.",
};

export default function HomoeopathicConsultationPage() {
  return (
    <ServicePageView
      category="homoeopathy"
      eyebrow={{ en: "Homoeopathic Care", gu: "હોમિયોપેથિક સારવાર" }}
      title={{
        en: "Individualized Homoeopathic Consultation",
        gu: "વ્યક્તિગત હોમિયોપેથિક પરામર્શ અને કેસ-ટેકિંગ",
      }}
      subtitle={{
        en: "Structured case-taking led by Dr. Ravi Kalapara (B.H.M.S., C.C.H., N.C.H. • Reg. G-36273), reviewing medical history, lifestyle patterns, and ongoing reports.",
        gu: "ડૉ. રવિ કલાપરા (B.H.M.S., C.C.H., N.C.H. • રજી. G-36273) દ્વારા તબીબી ઇતિહાસ, જીવનશૈલી અને રિપોર્ટ્સના આધારે વિગતવાર કેસ-ટેકિંગ.",
      }}
      disclaimer={{
        en: "Homoeopathic consultation is provided ethically without guaranteed cure claims and never asks patients to abruptly stop vital conventional medications.",
        gu: "હોમિયોપેથિક પરામર્શ કોઈ ગેરંટીવાળા દાવા વગર નૈતિક રીતે આપવામાં આવે છે અને ચાલુ જરૂરી દવાઓ અચાનક બંધ કરવાની સલાહ ક્યારેય આપવામાં આવતી નથી.",
      }}
      highlights={[
        {
          en: "Detailed first consultation capturing symptom patterns, sleep, appetite, and stress.",
          gu: "પ્રથમ મુલાકાતમાં લક્ષણો, ઊંઘ, ભૂખ અને તણાવની વિગતવાર નોંધ.",
        },
        {
          en: "Review of existing diagnostic lab reports and ongoing prescriptions.",
          gu: "હાલના લેબ રિપોર્ટ્સ અને ચાલુ દવાઓની સુરક્ષિત સમીક્ષા.",
        },
        {
          en: "Transparent discussion about supportive care and follow-up intervals.",
          gu: "સહાયક સંભાળ અને ફોલો-અપ સમયગાળા અંગે પારદર્શક ચર્ચા.",
        },
        {
          en: "Available both in-person at Nana Varachha and online via phone/video.",
          gu: "નાના વરાછા ક્લિનિક પર રૂબરૂ અને ઓનલાઈન ફોન/વિડિયો બંને માધ્યમથી ઉપલબ્ધ.",
        },
      ]}
      showWeightComingSoon
    />
  );
}
