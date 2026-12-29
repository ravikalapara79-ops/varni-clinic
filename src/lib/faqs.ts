import type { FaqItem } from "@/types/clinic";

export const CLINIC_FAQS: FaqItem[] = [
  {
    id: "faq-request-vs-confirmed",
    category: "appointments",
    question: {
      en: "Is my appointment automatically confirmed when I submit the online form?",
      gu: "ઓનલાઈન ફોર્મ ભર્યા પછી મારી એપોઇન્ટમેન્ટ તરત કન્ફર્મ થઈ જાય છે?",
    },
    answer: {
      en: "No. Submitting the form sends an Appointment Request only. Your appointment is confirmed only after our clinic reviews slot availability and sends confirmation via phone or WhatsApp.",
      gu: "ના. ફોર્મ સબમિટ કરવાથી માત્ર 'એપોઇન્ટમેન્ટ વિનંતી' (Appointment Request) મોકલાય છે. ક્લિનિક દ્વારા સમયની ઉપલબ્ધતા તપાસીને ફોન કે વોટ્સએપ દ્વારા પુષ્ટિ કરવામાં આવે પછી જ એપોઇન્ટમેન્ટ કન્ફર્મ ગણાશે.",
    },
  },
  {
    id: "faq-fees",
    category: "appointments",
    question: {
      en: "What are the consultation fees at VARNI CLINIC?",
      gu: "વર્ણી ક્લિનિકમાં કન્સલ્ટેશન ફી કેટલી છે?",
    },
    answer: {
      en: "Standard fees are ₹50 for Clinic Consultation, ₹100 for Online Consultation, ₹300 for Home Visit (within 6 km), and ₹500 for Emergency Visit. Additional charges apply for home visits beyond 6 km. Fees can be updated from the clinic admin panel.",
      gu: "સામાન્ય ફી ક્લિનિક કન્સલ્ટેશન ₹50, ઓનલાઈન કન્સલ્ટેશન ₹100, હોમ વિઝિટ ₹300 (6 કિ.મી.ની અંદર) અને ઈમરજન્સી વિઝિટ ₹500 છે. 6 કિ.મી.થી વધુ અંતર માટે વધારાનો ચાર્જ લાગુ પડશે.",
    },
  },
  {
    id: "faq-emergency",
    category: "general",
    question: {
      en: "Can I use this website for medical emergencies?",
      gu: "શું હું તબીબી ઈમરજન્સી માટે આ વેબસાઇટનો ઉપયોગ કરી શકું?",
    },
    answer: {
      en: "No. This website is NOT a substitute for hospital emergency services. For life-threatening symptoms such as chest pain, severe breathing difficulty, heavy bleeding, seizures, or unconsciousness, call 108 or go to the nearest hospital emergency department immediately.",
      gu: "ના. આ વેબસાઇટ હોસ્પિટલની ઈમરજન્સી સેવાનો વિકલ્પ નથી. છાતીમાં દુખાવો, શ્વાસની ગંભીર તકલીફ, વધુ રક્તસ્રાવ, ખેંચ અથવા બેભાન અવસ્થામાં તરત જ 108 પર કૉલ કરો અથવા નજીકની હોસ્પિટલમાં જાઓ.",
    },
  },
  {
    id: "faq-languages",
    category: "general",
    question: {
      en: "Are consultations available in both Gujarati and English?",
      gu: "શું ગુજરાતી અને અંગ્રેજી બંને ભાષામાં કન્સલ્ટેશન ઉપલબ્ધ છે?",
    },
    answer: {
      en: "Yes. Dr. Ravi Kalapara conducts consultations comfortably in both Gujarati and English. You can also switch this website between Gujarati and English anytime using the language button in the header.",
      gu: "હા. ડૉ. રવિ કલાપરા ગુજરાતી અને અંગ્રેજી બંને ભાષામાં સરળતાથી પરામર્શ કરે છે. તમે હેડરમાંથી ગમે ત્યારે વેબસાઇટની ભાષા પણ બદલી શકો છો.",
    },
  },
  {
    id: "faq-home-visit",
    category: "visits",
    question: {
      en: "How does Doctor-at-Home (Home Visit) work beyond 6 km?",
      gu: "6 કિ.મી.થી વધુ દૂરના વિસ્તારો માટે હોમ વિઝિટ કેવી રીતે થાય છે?",
    },
    answer: {
      en: "Home visits within 6 km of Shyamdham Chowk, Nana Varachha are charged ₹300 (standard scheduled visit). For locations beyond 6 km, please submit your area in the booking form; additional distance charges will be confirmed before the visit.",
      gu: "શ્યામધામ ચોક, નાના વરાછાથી 6 કિ.મી.ની અંદર નિર્ધારિત હોમ વિઝિટનો ચાર્જ ₹300 છે. 6 કિ.મી.થી વધુ અંતર માટે બુકિંગ ફોર્મમાં તમારો વિસ્તાર લખો; વિઝિટ પહેલા વધારાનો ચાર્જ જણાવીને પુષ્ટિ લેવામાં આવશે.",
    },
  },
  {
    id: "faq-homoeopathy-cure",
    category: "homoeopathy",
    question: {
      en: "Does the clinic guarantee cures for skin, hair, or chronic conditions?",
      gu: "શું ક્લિનિક ત્વચા, વાળ કે લાંબા ગાળાની બીમારીઓના સંપૂર્ણ મટવાની ગેરંટી આપે છે?",
    },
    answer: {
      en: "No. Ethical medical practice never promises guaranteed cures. Every person responds differently based on health history, lifestyle, genetics, and medical stage. Our focus is honest assessment, individualized supportive care, and timely guidance.",
      gu: "ના. નૈતિક તબીબી સેવા ક્યારેય સંપૂર્ણ મટવાની ગેરંટી આપતી નથી. દરેક દર્દીનો પ્રતિસાદ તેની તબિયત, જીવનશૈલી અને તકલીફની સ્થિતિ મુજબ અલગ હોય છે. અમારું ધ્યાન પ્રામાણિક તપાસ અને વ્યક્તિગત સહાયક માર્ગદર્શન પર રહે છે.",
    },
  },
  {
    id: "faq-weight-management",
    category: "general",
    question: {
      en: "Is the Weight Management program currently open?",
      gu: "શું વેઇટ મેનેજમેન્ટ પ્રોગ્રામ હાલમાં શરૂ છે?",
    },
    answer: {
      en: "Not yet. Our structured Weight Management section is currently marked Coming Soon. You may mention your interest in the appointment form note if you would like to be informed when it launches.",
      gu: "હજુ નહીં. અમારો વેઇટ મેનેજમેન્ટ વિભાગ હાલમાં 'ટૂંક સમયમાં આવી રહ્યું છે' (Coming Soon) તરીકે દર્શાવેલ છે. શરૂ થાય ત્યારે જાણકારી મેળવવા માટે તમે બુકિંગ ફોર્મની નોંધમાં જણાવી શકો છો.",
    },
  },
];
