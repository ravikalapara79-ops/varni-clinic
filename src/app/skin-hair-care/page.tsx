import type { Metadata } from "next";
import { ServicePageView } from "@/components/ServicePageView";

export const metadata: Metadata = {
  title: "Skin & Hair Care",
  description:
    "Ethical Skin & Hair Care consultations in Nana Varachha, Surat covering acne, pigmentation, fungal infections, eczema, psoriasis, urticaria, vitiligo, dandruff, and hair fall.",
};

export default function SkinHairCarePage() {
  return (
    <ServicePageView
      category="skin_hair"
      eyebrow={{ en: "Skin & Hair Care", gu: "ત્વચા અને વાળ સંભાળ" }}
      title={{
        en: "Individualized Skin & Hair Consultation",
        gu: "ત્વચા અને વાળની સમસ્યાઓ માટે વ્યક્તિગત પરામર્શ",
      }}
      subtitle={{
        en: "Case-based evaluation addressing skin comfort, scalp health, climate triggers in Surat, and supportive follow-up care.",
        gu: "સુરતના વાતાવરણ, આહાર અને ત્વચાની પ્રકૃતિને ધ્યાનમાં રાખીને ત્વચા અને વાળ માટે સહાયક પરામર્શ અને ફોલો-અપ.",
      }}
      disclaimer={{
        en: "All skin and hair concerns are addressed as consultation services without guaranteed cure claims. Individual responses vary widely.",
        gu: "ત્વચા અને વાળની તમામ સેવાઓ કોઈ ગેરંટીવાળા મટવાના દાવા વગર પરામર્શ તરીકે આપવામાં આવે છે. દરેક દર્દીનો પ્રતિસાદ અલગ હોય છે.",
      }}
      highlights={[
        {
          en: "Careful review of triggers, climate humidity, soaps, and prior topical steroid use.",
          gu: "ટ્રિગર્સ, ભેજવાળું વાતાવરણ, સાબુ/ઉત્પાદનો અને અગાઉની ક્રીમ અંગે વિગતવાર સમીક્ષા.",
        },
        {
          en: "Practical daily skin hygiene and scalp-care routines suitable for Surat weather.",
          gu: "સુરતના હવામાનને અનુકૂળ ત્વચા અને સ્કેલ્પ સ્વચ્છતા માટે સરળ માર્ગદર્શન.",
        },
        {
          en: "Honest discussion of realistic timelines and periodic monitoring.",
          gu: "વાસ્તવિક સમયગાળો અને નિયમિત ફોલો-અપ અંગે પ્રામાણિક ચર્ચા.",
        },
        {
          en: "Nutritional and stress-factor consideration for hair fall and recurring flare-ups.",
          gu: "વાળ ખરવા અને વારંવાર થતી તકલીફોમાં પોષણ અને તણાવના પાસાની સમીક્ષા.",
        },
      ]}
    />
  );
}
