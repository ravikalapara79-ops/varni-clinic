import type { ClinicStoreData } from "@/types/clinic";

const initialPhoneDisplay = process.env.NEXT_PUBLIC_CLINIC_PHONE || "+91 70461 13879";
const initialWhatsapp = process.env.NEXT_PUBLIC_CLINIC_WHATSAPP || "917046113879";

export const DEFAULT_CLINIC_STORE: ClinicStoreData = {
  settings: {
    clinicName: {
      en: "VARNI CLINIC",
      gu: "વર્ણી ક્લિનિક",
    },
    doctorName: {
      en: "Dr. Ravi Kalapara",
      gu: "ડૉ. રવિ કલાપરા",
    },
    qualification: "B.H.M.S., C.C.H., N.C.H.",
    registrationNumber: "G-36273",
    speciality: {
      en: "Skin, Child & Homoeopathic Care",
      gu: "ત્વચા, બાળરોગ અને હોમિયોપેથિક સારવાર",
    },
    address: {
      en: "Saraswati Vihar Gate No. 1, Yogeshwar Society Road, Shyamdham Chowk, Nana Varachha, Surat, Gujarat.",
      gu: "સરસ્વતી વિહાર ગેટ નં. 1, યોગેશ્વર સોસાયટી રોડ, શ્યામધામ ચોક, નાના વરાછા, સુરત, ગુજરાત.",
    },
    landmark: {
      en: "Near Shyamdham Chowk, Nana Varachha",
      gu: "શ્યામધામ ચોક પાસે, નાના વરાછા",
    },
    cityState: {
      en: "Surat, Gujarat, India",
      gu: "સુરત, ગુજરાત, ભારત",
    },
    phoneDisplay: initialPhoneDisplay,
    whatsappNumber: initialWhatsapp,
    email: "",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Saraswati+Vihar+Gate+No+1+Yogeshwar+Society+Road+Shyamdham+Chowk+Nana+Varachha+Surat+Gujarat",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Shyamdham+Chowk,+Nana+Varachha,+Surat,+Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed",
    homeVisitNote: {
      en: "Additional home visit charges apply for locations beyond 6 km from the clinic.",
      gu: "ક્લિનિકથી 6 કિ.મી.થી વધુ દૂરના વિસ્તારો માટે હોમ વિઝિટના વધારાના ચાર્જ લાગુ પડશે.",
    },
    emergencyNotice: {
      en: "This website is not a substitute for hospital emergency services. For life-threatening emergencies, chest pain, severe breathing difficulty, heavy bleeding, or loss of consciousness, call 108 or visit the nearest hospital emergency department immediately.",
      gu: "આ વેબસાઇટ હોસ્પિટલની ઈમરજન્સી સેવાઓનો વિકલ્પ નથી. જીવલેણ કટોકટી, છાતીમાં દુખાવો, શ્વાસ લેવામાં તીવ્ર તકલીફ, વધુ પડતું રક્તસ્રાવ અથવા બેભાન અવસ્થામાં તરત જ 108 પર કૉલ કરો અથવા નજીકની હોસ્પિટલના ઈમરજન્સી વિભાગમાં જાઓ.",
    },
    hoursNote: {
      en: "Timings shown are configurable by the clinic from the admin panel. Please confirm slot availability before visiting.",
      gu: "અહીં દર્શાવેલ સમય એડમિન પેનલમાંથી ક્લિનિક દ્વારા બદલી શકાય છે. મુલાકાત લેતા પહેલા કૃપા કરીને સમયની પુષ્ટિ કરી લો.",
    },
    openingHours: [
      {
        dayKey: "monday",
        day: { en: "Monday", gu: "સોમવાર" },
        isOpen: true,
        morningSlot: "09:30 AM – 01:00 PM",
        eveningSlot: "05:00 PM – 09:00 PM",
      },
      {
        dayKey: "tuesday",
        day: { en: "Tuesday", gu: "મંગળવાર" },
        isOpen: true,
        morningSlot: "09:30 AM – 01:00 PM",
        eveningSlot: "05:00 PM – 09:00 PM",
      },
      {
        dayKey: "wednesday",
        day: { en: "Wednesday", gu: "બુધવાર" },
        isOpen: true,
        morningSlot: "09:30 AM – 01:00 PM",
        eveningSlot: "05:00 PM – 09:00 PM",
      },
      {
        dayKey: "thursday",
        day: { en: "Thursday", gu: "ગુરુવાર" },
        isOpen: true,
        morningSlot: "09:30 AM – 01:00 PM",
        eveningSlot: "05:00 PM – 09:00 PM",
      },
      {
        dayKey: "friday",
        day: { en: "Friday", gu: "શુક્રવાર" },
        isOpen: true,
        morningSlot: "09:30 AM – 01:00 PM",
        eveningSlot: "05:00 PM – 09:00 PM",
      },
      {
        dayKey: "saturday",
        day: { en: "Saturday", gu: "શનિવાર" },
        isOpen: true,
        morningSlot: "09:30 AM – 01:00 PM",
        eveningSlot: "05:00 PM – 08:30 PM",
      },
      {
        dayKey: "sunday",
        day: { en: "Sunday", gu: "રવિવાર" },
        isOpen: false,
        morningSlot: "By Appointment Only",
        eveningSlot: "",
      },
    ],
    weightManagementComingSoon: true,
    announcement: {
      en: "",
      gu: "",
    },
  },
  fees: [
    {
      id: "clinic",
      label: { en: "Clinic Consultation", gu: "ક્લિનિક કન્સલ્ટેશન" },
      amount: 50,
      currency: "INR",
      duration: { en: "In-person at Nana Varachha", gu: "નાના વરાછા ક્લિનિક પર રૂબરૂ" },
      description: {
        en: "Detailed in-person medical consultation with Dr. Ravi Kalapara at VARNI CLINIC.",
        gu: "ડૉ. રવિ કલાપરા સાથે વર્ણી ક્લિનિક પર રૂબરૂ વિગતવાર તબીબી પરામર્શ.",
      },
    },
    {
      id: "online",
      label: { en: "Online Consultation", gu: "ઓનલાઈન કન્સલ્ટેશન" },
      amount: 100,
      currency: "INR",
      duration: { en: "Phone / Video / WhatsApp", gu: "ફોન / વિડિયો / વોટ્સએપ" },
      description: {
        en: "Remote consultation and follow-up guidance for suitable non-emergency concerns.",
        gu: "યોગ્ય અને સામાન્ય (બિન-ઈમરજન્સી) તકલીફો માટે ઘરેથી ઓનલાઈન પરામર્શ અને ફોલો-અપ માર્ગદર્શન.",
      },
    },
    {
      id: "home_visit",
      label: { en: "Home Visit", gu: "હોમ વિઝિટ" },
      amount: 300,
      currency: "INR",
      duration: { en: "Doctor-at-home within 6 km", gu: "6 કિ.મી.ની અંદર ઘરે મુલાકાત" },
      description: {
        en: "Scheduled doctor visit at your home for elderly, bedridden, or pediatric patients who cannot travel.",
        gu: "વડીલો, પથારીવશ દર્દીઓ અથવા જેમને ક્લિનિક આવવું મુશ્કેલ હોય તેમના માટે પૂર્વ-નિર્ધારિત હોમ વિઝિટ.",
      },
      note: {
        en: "Additional charges apply beyond 6 km.",
        gu: "6 કિ.મી.થી વધુ અંતર માટે વધારાનો ચાર્જ લાગુ પડશે.",
      },
    },
    {
      id: "emergency_visit",
      label: { en: "Emergency Visit", gu: "ઈમરજન્સી વિઝિટ" },
      amount: 500,
      currency: "INR",
      duration: { en: "Urgent non-hospital visit", gu: "તાત્કાલિક ઘરેલુ મુલાકાત (બિન-હોસ્પિટલ)" },
      description: {
        en: "Priority house call request subject to doctor availability. Not for critical hospital emergencies.",
        gu: "ડૉક્ટરની ઉપલબ્ધતા મુજબ તાત્કાલિક મુલાકાત વિનંતી. ગંભીર હોસ્પિટલ ઈમરજન્સી માટે નથી.",
      },
      note: {
        en: "Additional charges beyond 6 km. For critical emergencies call 108.",
        gu: "6 કિ.મી.થી વધુ અંતર માટે વધારાનો ચાર્જ. ગંભીર ઈમરજન્સીમાં 108 પર કૉલ કરો.",
      },
    },
  ],
  services: [
    // General Healthcare (7 exact items requested)
    {
      id: "gen-fever",
      category: "general",
      name: { en: "Fever & Viral Illness", gu: "તાવ અને વાયરલ બીમારી" },
      description: {
        en: "Clinical assessment, hydration advice, supportive care planning, and guidance on when hospital testing or escalation is required.",
        gu: "તાવ અને વાયરલ લક્ષણોની તપાસ, યોગ્ય સલાહ, સહાયક સારવાર અને ક્યારે લેબ ટેસ્ટ અથવા હોસ્પિટલ તપાસ જરૂરી છે તેનું માર્ગદર્શન.",
      },
      icon: "Thermometer",
      isVisible: true,
      sortOrder: 1,
    },
    {
      id: "gen-cough-cold",
      category: "general",
      name: { en: "Cough & Cold", gu: "શરદી અને ઉધરસ" },
      description: {
        en: "Evaluation for seasonal cough, nasal congestion, sore throat, and recurrent upper respiratory discomfort.",
        gu: "મોસમી ઉધરસ, નાક બંધ થવું, ગળામાં દુખાવો અને વારંવાર થતી શરદી માટે વ્યક્તિગત પરામર્શ.",
      },
      icon: "Wind",
      isVisible: true,
      sortOrder: 2,
    },
    {
      id: "gen-diabetes-bp",
      category: "general",
      name: { en: "Diabetes & Blood Pressure Consultation", gu: "ડાયાબિટીસ અને બ્લડ પ્રેશર પરામર્શ" },
      description: {
        en: "Routine lifestyle, monitoring, and supportive consultation alongside your physician's ongoing prescriptions and lab reviews.",
        gu: "તમારા નિયમિત રિપોર્ટ્સ અને ચાલુ દવાઓની સાથે જીવનશૈલી, મોનિટરિંગ અને સહાયક પરામર્શ.",
      },
      icon: "Activity",
      isVisible: true,
      sortOrder: 3,
    },
    {
      id: "gen-joint-pain",
      category: "general",
      name: { en: "Joint Pain", gu: "સાંધાનો દુખાવો" },
      description: {
        en: "Supportive evaluation for knee, back, shoulder, and stiffness complaints including mobility and dietary guidance.",
        gu: "ઘૂંટણ, કમર, ખભાના દુખાવા અને જકડાઈ જવાની તકલીફ માટે સહાયક પરામર્શ અને આહાર-જીવનશૈલી માર્ગદર્શન.",
      },
      icon: "Bone",
      isVisible: true,
      sortOrder: 4,
    },
    {
      id: "gen-acidity",
      category: "general",
      name: { en: "Acidity & Digestive Problems", gu: "એસિડિટી અને પાચન સમસ્યાઓ" },
      description: {
        en: "Case evaluation for gas, heartburn, bloating, constipation, and indigestion with individualized dietary habits advice.",
        gu: "ગેસ, બળતરા, પેટ ફૂલવું, કબજિયાત અને અપચા માટે વિગતવાર તપાસ અને આહાર સંબંધી માર્ગદર્શન.",
      },
      icon: "HeartPulse",
      isVisible: true,
      sortOrder: 5,
    },
    {
      id: "gen-headache",
      category: "general",
      name: { en: "Headache & Migraine", gu: "માથાનો દુખાવો અને માઈગ્રેન" },
      description: {
        en: "Trigger mapping, history review, and individualized consultation support for recurring headaches.",
        gu: "વારંવાર થતા માથાના દુખાવાના કારણો (ટ્રિગર્સ) સમજીને વ્યક્તિગત પરામર્શ અને સહાયક માર્ગદર્શન.",
      },
      icon: "Brain",
      isVisible: true,
      sortOrder: 6,
    },
    {
      id: "gen-checkup",
      category: "general",
      name: { en: "General Health Check-up", gu: "સામાન્ય આરોગ્ય તપાસ" },
      description: {
        en: "Routine vital checks, preventive wellness discussion, and laboratory screening advice tailored to age and history.",
        gu: "ઉંમર અને તબિયત મુજબ નિયમિત આરોગ્ય તપાસ, પ્રાથમિક માપદંડો અને જરૂરી લેબ ટેસ્ટ અંગે સલાહ.",
      },
      icon: "Stethoscope",
      isVisible: true,
      sortOrder: 7,
    },

    // Skin & Hair Care (9 exact items requested)
    {
      id: "skin-acne",
      category: "skin_hair",
      name: { en: "Acne & Pimples", gu: "ખીલ અને પિમ્પલ્સ" },
      description: {
        en: "Individualized skin consultation reviewing hormonal patterns, diet, skincare routine, and internal triggers.",
        gu: "ત્વચાની પ્રકૃતિ, આહાર, દિનચર્યા અને આંતરિક કારણોને ધ્યાનમાં રાખીને ખીલ માટે પરામર્શ.",
      },
      icon: "Sparkles",
      isVisible: true,
      sortOrder: 1,
    },
    {
      id: "skin-pigmentation",
      category: "skin_hair",
      name: { en: "Pigmentation", gu: "પિગમેન્ટેશન (ડાઘા/મેલાસ્મા)" },
      description: {
        en: "Assessment of uneven skin tone, sun-related darkening, and post-acne marks with gentle supportive guidance.",
        gu: "ચહેરાના કાળા ડાઘા, તડકાથી થતી અસર અને અસમાન રંગ માટે વ્યક્તિગત પરામર્શ અને સંભાળ માર્ગદર્શન.",
      },
      icon: "Sun",
      isVisible: true,
      sortOrder: 2,
    },
    {
      id: "skin-fungal",
      category: "skin_hair",
      name: { en: "Fungal Infections", gu: "ફંગલ ઇન્ફેક્શન (દાદર/ખરજવું)" },
      description: {
        en: "Consultation for itching, ring-shaped rashes, and recurrent skin infections with essential hygiene protocols.",
        gu: "ખંજવાળ, દાદર અને વારંવાર થતા ચામડીના ઇન્ફેક્શન માટે તપાસ અને સ્વચ્છતા માર્ગદર્શન.",
      },
      icon: "ShieldAlert",
      isVisible: true,
      sortOrder: 3,
    },
    {
      id: "skin-eczema",
      category: "skin_hair",
      name: { en: "Eczema", gu: "એક્ઝિમા (ખરજવું)" },
      description: {
        en: "Supportive long-term care consultation for dry, sensitive, itchy skin patches and flare-up management.",
        gu: "સૂકી, સંવેદનશીલ અને ખંજવાળવાળી ત્વચા માટે લાંબા ગાળાની સહાયક સારવાર અને કાળજી સલાહ.",
      },
      icon: "Droplets",
      isVisible: true,
      sortOrder: 4,
    },
    {
      id: "skin-psoriasis",
      category: "skin_hair",
      name: { en: "Psoriasis", gu: "સોરાયસિસ" },
      description: {
        en: "Holistic case-taking and supportive consultation focused on skin comfort, trigger awareness, and ongoing follow-up.",
        gu: "ત્વચાની આરામદાયક સ્થિતિ, ટ્રિગર્સની સમજ અને નિયમિત ફોલો-અપ માટે સહાયક પરામર્શ.",
      },
      icon: "Layers",
      isVisible: true,
      sortOrder: 5,
    },
    {
      id: "skin-urticaria",
      category: "skin_hair",
      name: { en: "Urticaria", gu: "અર્ટિકેરિયા (શીળસ)" },
      description: {
        en: "Consultation addressing recurrent hives, itching welts, and potential seasonal or food-related sensitivities.",
        gu: "વારંવાર થતી શીળસ, ચકામા અને એલર્જીના સંભવિત કારણોની સમજ સાથે પરામર્શ.",
      },
      icon: "AlertCircle",
      isVisible: true,
      sortOrder: 6,
    },
    {
      id: "skin-vitiligo",
      category: "skin_hair",
      name: { en: "Vitiligo", gu: "વિટિલિગો (સફેદ ડાઘ)" },
      description: {
        en: "Respectful, constitutional consultation and ongoing monitoring guidance without unrealistic cure promises.",
        gu: "કોઈ અવાસ્તવિક દાવા વગર સંવેદનશીલ અને નિયમિત ફોલો-અપ આધારિત વ્યક્તિગત પરામર્શ.",
      },
      icon: "Flower2",
      isVisible: true,
      sortOrder: 7,
    },
    {
      id: "hair-dandruff",
      category: "skin_hair",
      name: { en: "Dandruff", gu: "ડેન્ડ્રફ (ખોડો)" },
      description: {
        en: "Scalp evaluation for dry flaking, itching, and oily build-up along with practical scalp-care advice.",
        gu: "માથામાં ખોડો, ખંજવાળ અને શુષ્કતા માટે તપાસ તેમજ યોગ્ય સ્કેલ્પ કેર માર્ગદર્શન.",
      },
      icon: "Snowflake",
      isVisible: true,
      sortOrder: 8,
    },
    {
      id: "hair-fall",
      category: "skin_hair",
      name: { en: "Hair Fall", gu: "વાળ ખરવાની સમસ્યા" },
      description: {
        en: "Review of nutritional factors, stress, scalp health, and family history to plan supportive hair care.",
        gu: "પોષણ, તણાવ, સ્કેલ્પ હેલ્થ અને કૌટુંબિક ઇતિહાસના આધારે વાળ ખરવા માટે સહાયક પરામર્શ.",
      },
      icon: "Leaf",
      isVisible: true,
      sortOrder: 9,
    },

    // Child Healthcare
    {
      id: "child-seasonal",
      category: "child",
      name: { en: "Seasonal Illness & Fever", gu: "મોસમી બીમારી અને તાવ" },
      description: {
        en: "Gentle pediatric consultation for common cough, cold, throat discomfort, and viral fevers with clear red-flag guidance.",
        gu: "બાળકોમાં સામાન્ય શરદી, ઉધરસ અને વાયરલ તાવ માટે હળવો પરામર્શ અને ક્યારે તાત્કાલિક હોસ્પિટલ જવું તેનું માર્ગદર્શન.",
      },
      icon: "Baby",
      isVisible: true,
      sortOrder: 1,
    },
    {
      id: "child-immunity",
      category: "child",
      name: { en: "Recurring Cold & Sensitivity", gu: "વારંવાર થતી શરદી અને એલર્જી" },
      description: {
        en: "Constitutional case review for children who frequently catch seasonal colds, tonsil discomfort, or mild allergies.",
        gu: "વારંવાર શરદી, કાકડા કે મોસમી એલર્જી થતી હોય તેવા બાળકો માટે વ્યક્તિગત પરામર્શ.",
      },
      icon: "ShieldCheck",
      isVisible: true,
      sortOrder: 2,
    },
    {
      id: "child-digestion",
      category: "child",
      name: { en: "Appetite & Digestive Support", gu: "ભૂખ અને પાચન સંબંધી માર્ગદર્શન" },
      description: {
        en: "Supportive guidance for picky eating, mild stomach discomfort, gas, and bowel irregularity in growing children.",
        gu: "બાળકોમાં ઓછી ભૂખ, પેટમાં ગેસ અને પાચન સંબંધી સામાન્ય તકલીફો માટે સહાયક માર્ગદર્શન.",
      },
      icon: "Apple",
      isVisible: true,
      sortOrder: 3,
    },
    {
      id: "child-skin",
      category: "child",
      name: { en: "Childhood Skin Rashes", gu: "બાળકોની ત્વચાની તકલીફો" },
      description: {
        en: "Calm assessment for mild rashes, dry patches, diaper irritation, and sensitivity concerns.",
        gu: "બાળકોની નાજુક ત્વચા પર થતા ચકામા, શુષ્કતા અને એલર્જી માટે સુરક્ષિત પરામર્શ.",
      },
      icon: "Sparkles",
      isVisible: true,
      sortOrder: 4,
    },

    // Homoeopathic Consultation
    {
      id: "hom-constitutional",
      category: "homoeopathy",
      name: { en: "Constitutional Case-Taking", gu: "બંધારણીય (Constitutional) કેસ-ટેકિંગ" },
      description: {
        en: "In-depth discussion covering physical symptoms, sleep, appetite, lifestyle, and health history to guide individualized care.",
        gu: "શારીરિક લક્ષણો, ઊંઘ, ભૂખ, જીવનશૈલી અને આરોગ્ય ઇતિહાસના આધારે વિગતવાર વ્યક્તિગત પરામર્શ.",
      },
      icon: "ClipboardList",
      isVisible: true,
      sortOrder: 1,
    },
    {
      id: "hom-acute",
      category: "homoeopathy",
      name: { en: "Acute & Seasonal Consultation", gu: "તીવ્ર અને મોસમી તકલીફો માટે પરામર્શ" },
      description: {
        en: "Prompt supportive consultation for day-to-day discomforts with transparent medical advice.",
        gu: "રોજિંદી અને મોસમી તકલીફો માટે સ્પષ્ટ તબીબી સલાહ સાથે સહાયક હોમિયોપેથિક પરામર્શ.",
      },
      icon: "Clock",
      isVisible: true,
      sortOrder: 2,
    },
    {
      id: "hom-chronic",
      category: "homoeopathy",
      name: { en: "Chronic Condition Support", gu: "લાંબા ગાળાની તકલીફોમાં સહાયક કાળજી" },
      description: {
        en: "Structured periodic follow-ups supporting comfort alongside necessary conventional monitoring and diagnostics.",
        gu: "જરૂરી તબીબી તપાસ અને રિપોર્ટ્સની સાથે લાંબા ગાળાની તકલીફોમાં નિયમિત ફોલો-અપ અને સહાયક માર્ગદર્શન.",
      },
      icon: "RefreshCw",
      isVisible: true,
      sortOrder: 3,
    },

    // Weight Management (Coming Soon)
    {
      id: "wm-program",
      category: "weight_management",
      name: { en: "Weight Management Program", gu: "વેઇટ મેનેજમેન્ટ પ્રોગ્રામ" },
      description: {
        en: "Structured nutrition, lifestyle, and metabolic wellness guidance is currently being designed. Launching soon at VARNI CLINIC.",
        gu: "સંતુલિત આહાર, જીવનશૈલી અને વજન વ્યવસ્થાપન માટેનો નવો પ્રોગ્રામ ટૂંક સમયમાં વર્ણી ક્લિનિકમાં શરૂ થશે.",
      },
      icon: "Scale",
      isVisible: true,
      comingSoon: true,
      sortOrder: 1,
    },
  ],
  articles: [
    {
      id: "art-monsoon-skin",
      slug: "preventing-fungal-skin-infections-humid-climate",
      category: { en: "Skin Care Awareness", gu: "ત્વચા સંભાળ જાગૃતિ" },
      title: {
        en: "Preventing Fungal Skin Infections in Surat's Humid Weather",
        gu: "સુરતના ભેજવાળા વાતાવરણમાં ફંગલ ઇન્ફેક્શનથી કેવી રીતે બચવું",
      },
      excerpt: {
        en: "Practical daily hygiene steps to reduce moisture-related itching, irritation, and recurrent fungal skin concerns.",
        gu: "ભેજ અને પરસેવાને કારણે થતી ખંજવાળ, દાદર અને વારંવાર થતા ફંગલ ઇન્ફેક્શનને રોકવા માટેના રોજિંદા સરળ ઉપાયો.",
      },
      content: {
        en: [
          "Coastal humidity in Surat makes skin folds more prone to moisture retention, which encourages fungal growth. Simple everyday habits play a major role in prevention.",
          "Prefer loose, breathable cotton clothing over tight synthetic fabrics. Change out of damp clothes promptly after sweating, commuting, or bathing.",
          "After bathing, dry skin folds gently and thoroughly with a clean towel. Avoid sharing towels, combs, bedsheets, or footwear with family members.",
          "Avoid applying over-the-counter steroid combination creams without a doctor's evaluation, as they may temporarily hide redness while worsening fungal spread.",
          "General health awareness note: This article is for educational information only and does not replace an individualized medical consultation.",
        ],
        gu: [
          "સુરતના ભેજવાળા વાતાવરણમાં પરસેવો અને ભેજને કારણે ત્વચા પર ફંગલ ઇન્ફેક્શન થવાની શક્યતા વધી જાય છે. રોજિંદી સરળ આદતોથી તેમાંથી ઘણી રાહત મળી શકે છે.",
          "ચુસ્ત અને સિન્થેટિક કપડાંને બદલે હળવા, ખુલ્લા અને સુતરાઉ (કોટન) કપડાં પહેરવાનો આગ્રહ રાખો. પરસેવો થાય ત્યારે ભીના કપડાં ઝડપથી બદલી નાખો.",
          "સ્નાન કર્યા પછી શરીરની ગડીઓ અને અંગૂઠા વચ્ચેની જગ્યા સ્વચ્છ ટુવાલથી હળવા હાથે બરાબર કોરી કરો. ટુવાલ, કાંસકો કે ચંપલ બીજા સાથે વહેંચવાનું ટાળો.",
          "ડૉક્ટરની સલાહ વગર બજારમાં મળતી સ્ટેરોઇડ મિશ્રિત ક્રીમ લગાવવી નહીં, કારણ કે તેનાથી લાલાશ થોડા સમય માટે દબાઈ શકે છે પરંતુ ઇન્ફેક્શન વધી શકે છે.",
          "સામાન્ય આરોગ્ય નોંધ: આ લેખ માત્ર જાગૃતિ અને માહિતી માટે છે. તે વ્યક્તિગત તબીબી તપાસનો વિકલ્પ નથી.",
        ],
      },
      readTimeMinutes: 3,
      published: true,
      publishedAt: "2026-12-01",
      updatedAt: "2026-12-01",
    },
    {
      id: "art-child-hydration",
      slug: "home-care-basics-seasonal-fever-children",
      category: { en: "Child Health Awareness", gu: "બાળ આરોગ્ય જાગૃતિ" },
      title: {
        en: "When Your Child Has a Seasonal Fever: Home Care & Warning Signs",
        gu: "બાળકને મોસમી તાવ આવે ત્યારે ઘરેલુ સંભાળ અને ચેતવણીના ચિહ્નો",
      },
      excerpt: {
        en: "Supportive hydration tips for mild viral illness and the urgent red flags where immediate hospital evaluation is essential.",
        gu: "સામાન્ય વાયરલ તાવમાં બાળકની સંભાળ કેવી રીતે રાખવી અને કયા લક્ષણોમાં તરત જ હોસ્પિટલ તપાસ જરૂરી છે તેની સમજ.",
      },
      content: {
        en: [
          "Seasonal viral illnesses are common in school-going children. Keeping the child comfortably dressed in light layers and offering frequent fluids helps prevent dehydration.",
          "Track temperature using a digital thermometer rather than estimating by touch. Note the duration of fever, fluid intake, urination frequency, and energy levels between fever spikes.",
          "Offer age-appropriate fluids such as clean water, warm soups, diluted ORS if advised, or continued breastfeeding for infants.",
          "Seek urgent hospital emergency care immediately if the child has difficulty breathing, persistent vomiting, unusual drowsiness, seizures, stiff neck, refusal to drink fluids, or is an infant under 3 months with fever.",
          "General health awareness note: Always consult a qualified doctor promptly for evaluation and never delay emergency hospital care.",
        ],
        gu: [
          "શાળાએ જતા બાળકોમાં મોસમી વાયરલ તાવ અને શરદી સામાન્ય છે. બાળકને હળવા કપડાં પહેરાવવા અને વારંવાર પ્રવાહી આપવાથી ડિહાઇડ્રેશનથી બચાવી શકાય છે.",
          "માત્ર હાથ લગાવીને તાવનો અંદાજ લગાવવાને બદલે ડિજિટલ થર્મોમીટરથી તાપમાન માપો. તાવ કેટલા સમયથી છે, બાળક કેટલું પ્રવાહી લે છે અને પેશાબની માત્રાની નોંધ રાખો.",
          "ઉંમર મુજબ સ્વચ્છ પાણી, ગરમ સૂપ, જરૂર મુજબ ORS અથવા નાના બાળકો માટે સ્તનપાન ચાલુ રાખો.",
          "જો બાળકને શ્વાસ લેવામાં તકલીફ પડે, સતત ઉલટી થાય, ખૂબ સુસ્તી આવે, ખેંચ આવે, પ્રવાહી પીવાનો ઇનકાર કરે અથવા 3 મહિનાથી નાના બાળકને તાવ આવે તો તરત જ હોસ્પિટલના ઈમરજન્સી વિભાગમાં લઈ જાઓ.",
          "સામાન્ય આરોગ્ય નોંધ: યોગ્ય તપાસ માટે હંમેશા લાયકાત ધરાવતા ડૉક્ટરની સલાહ લો અને ઈમરજન્સી સ્થિતિમાં ક્યારેય વિલંબ ન કરો.",
        ],
      },
      readTimeMinutes: 4,
      published: true,
      publishedAt: "2026-12-10",
      updatedAt: "2026-12-10",
    },
    {
      id: "art-preparing-homoeopathic-visit",
      slug: "preparing-for-first-homoeopathic-consultation",
      category: { en: "Homoeopathic Care", gu: "હોમિયોપેથિક પરામર્શ" },
      title: {
        en: "How to Prepare for Your First Homoeopathic Consultation",
        gu: "પ્રથમ હોમિયોપેથિક કન્સલ્ટેશન માટે કેવી રીતે તૈયારી કરવી",
      },
      excerpt: {
        en: "What details, medical reports, and current prescription lists help make your case-taking session clear and thorough.",
        gu: "તમારી પ્રથમ મુલાકાત વધુ અસરકારક બને તે માટે કયા રિપોર્ટ્સ, દવાઓની યાદી અને માહિતી સાથે રાખવી જોઈએ.",
      },
      content: {
        en: [
          "Homoeopathic case-taking looks carefully at both your primary complaint and your overall daily rhythm—such as sleep quality, appetite, stress triggers, and weather sensitivities.",
          "Bring copies or clear photos of any recent blood tests, imaging reports, and a complete list of ongoing medications prescribed by other doctors. Never stop essential prescribed medications without medical supervision.",
          "Take note of when the concern began, what makes symptoms feel better or worse, and any family medical history that may be relevant.",
          "Clear communication helps set realistic expectations and determine when conventional diagnostics or specialist referrals are advisable alongside supportive care.",
        ],
        gu: [
          "હોમિયોપેથિક કેસ-ટેકિંગમાં તમારી મુખ્ય તકલીફની સાથે ઊંઘ, ભૂખ, તણાવ અને વાતાવરણની અસર જેવી રોજિંદી બાબતોને પણ ધ્યાનપૂર્વક સમજવામાં આવે છે.",
          "તમારા તાજેતરના બ્લડ રિપોર્ટ્સ, અન્ય તપાસના કાગળો અને હાલમાં ચાલુ હોય તે તમામ દવાઓની યાદી સાથે રાખો. ડૉક્ટરની સલાહ વગર ચાલુ જરૂરી દવાઓ બંધ કરવી નહીં.",
          "તકલીફ ક્યારથી શરૂ થઈ છે, કઈ બાબતથી તે વધે છે કે ઓછી થાય છે અને કૌટુંબિક આરોગ્ય ઇતિહાસ વિશે નોંધ રાખવી ઉપયોગી રહે છે.",
          "સ્પષ્ટ વાતચીતથી વાસ્તવિક અપેક્ષાઓ નક્કી કરવામાં અને જરૂર પડ્યે લેબ ટેસ્ટ અથવા નિષ્ણાતની સલાહ લેવામાં મદદ મળે છે.",
        ],
      },
      readTimeMinutes: 3,
      published: true,
      publishedAt: "2026-12-18",
      updatedAt: "2026-12-18",
    },
  ],
  // Strictly empty by default — only genuine, patient-consented testimonials added via Admin appear here.
  testimonials: [],
  // Empty by default — clean refined placeholders show until original photos/logo are uploaded via Admin.
  media: [],
  // Strictly zero fake patient appointment data preloaded.
  appointments: [],
  labEnquiries: [],
};
