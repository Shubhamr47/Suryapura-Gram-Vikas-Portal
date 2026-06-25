import {
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Landmark,
  Leaf,
  MapPin,
  Network,
  ShieldCheck,
  Sprout,
  Users,
  Wifi,
} from 'lucide-react'

export const images = {
  // TODO: Replace with Indian village/rural images before final submission.
  village:
    'https://images.unsplash.com/photo-1647184223407-ef8273a6822c?auto=format&fit=crop&w=2200&q=85',
  leader:
    'https://images.unsplash.com/photo-1528693404014-b13ebe6e723e?auto=format&fit=crop&w=900&q=85',
  farmers:
    'https://images.unsplash.com/photo-1633410195091-bd66114cef5f?auto=format&fit=crop&w=1400&q=85',
  students:
    'https://images.unsplash.com/photo-1569173675610-42c361a86e37?auto=format&fit=crop&w=1400&q=85',
  women:
    'https://images.unsplash.com/photo-1641749572766-08a4c9dadebd?auto=format&fit=crop&w=1400&q=85',
  road:
    'https://images.unsplash.com/photo-1647184223407-ef8273a6822c?auto=format&fit=crop&w=1400&q=85',
  training:
    'https://images.unsplash.com/photo-1637589308599-3478cc55510d?auto=format&fit=crop&w=1400&q=85',
  health:
    'https://images.unsplash.com/photo-1641749572766-08a4c9dadebd?auto=format&fit=crop&w=1200&q=85',
  office:
    'https://images.unsplash.com/photo-1528693404014-b13ebe6e723e?auto=format&fit=crop&w=1400&q=85',
}

export const stats = [
  { label: 'परिवार जुड़े', value: 1200, suffix: '+', icon: Users },
  { label: 'विकास परियोजनाएँ', value: 25, suffix: '+', icon: Building2 },
  { label: 'डिजिटल साक्षरता', value: 85, suffix: '%', icon: Wifi },
  { label: 'पारदर्शिता', value: 100, suffix: '%', icon: BadgeCheck },
]

export const pillars = [
  {
    title: 'शिक्षा',
    text: 'स्मार्ट क्लास, लाइब्रेरी, छात्रवृत्ति जानकारी और बच्चों के लिए सही मार्गदर्शन।',
    icon: GraduationCap,
  },
  {
    title: 'किसान सहायता',
    text: 'मिट्टी जांच, सिंचाई सलाह, फसल जानकारी और मंडी तक बेहतर पहुंच।',
    icon: Sprout,
  },
  {
    title: 'सड़क एवं आधारभूत संरचना',
    text: 'सड़क, लाइट, पानी और गांव के कामों की साफ जानकारी हर परिवार तक।',
    icon: MapPin,
  },
  {
    title: 'पंचायत सेवाएँ',
    text: 'आवेदन, सुनवाई, प्रमाण पत्र और शिकायतों में समय पर मदद।',
    icon: Landmark,
  },
  {
    title: 'डिजिटल पहचान',
    text: 'आधार, प्रमाण पत्र, परिवार विवरण और online forms भरने में सहायता।',
    icon: Network,
  },
  {
    title: 'स्वास्थ्य सेवाएँ',
    text: 'स्वास्थ्य शिविर, जांच, मातृ देखभाल और जरूरत पर सही अस्पताल की जानकारी।',
    icon: HeartPulse,
  },
  {
    title: 'महिला सशक्तिकरण',
    text: 'स्वयं सहायता समूह, बचत, बैंकिंग, उद्यमिता और बाजार से जुड़ाव।',
    icon: HandHeart,
  },
  {
    title: 'कौशल विकास',
    text: 'युवाओं के लिए digital skills, रोजगार तैयारी और छोटे व्यवसाय की ट्रेनिंग।',
    icon: BriefcaseBusiness,
  },
]

export const schemes = [
  {
    title: 'डिजिटल पंचायत सेवा केंद्र',
    text: 'आधार update, प्रमाण पत्र, आवेदन और सरकारी portals में गांव वालों को एक जगह मदद।',
  },
  {
    title: 'किसान फसल सलाह केंद्र',
    text: 'मिट्टी जांच, फसल सलाह, सिंचाई planning और मंडी भाव की सरल जानकारी।',
  },
  {
    title: 'बेटी शिक्षा अभियान',
    text: 'बालिकाओं के लिए smart class, scholarship help, library और career guidance।',
  },
  {
    title: 'हर घर दस्तावेज़ पहचान शिविर',
    text: 'हर परिवार के जरूरी documents पूरे कराने और सुरक्षित रखने में सहयोग।',
  },
  {
    title: 'महिला उद्यम स्वयं सहायता समूह',
    text: 'बचत, बैंक linkage, packaging, pricing और digital payment की practical training।',
  },
  {
    title: 'स्वच्छ पानी और सोलर लाइट योजना',
    text: 'गांव की गलियों, सार्वजनिक जगहों और पानी points को बेहतर बनाने का काम।',
  },
]

export const focusCards = [
  { label: 'किसान सलाह', icon: Leaf },
  { label: 'स्कूल सुधार', icon: BookOpen },
  { label: 'जन भागीदारी', icon: Users },
  { label: 'मासिक शिविर', icon: CalendarDays },
]

export const programHighlights = {
  women: [
    '32 स्वयं सहायता समूह बचत खातों और बैंकिंग से जुड़े',
    'स्थानीय उत्पाद, packaging और डिजिटल भुगतान की ट्रेनिंग',
    'हर महीने स्वास्थ्य, कानूनी और finance support बैठक',
  ],
  skills: [
    'Computer basics, resume help और interview की तैयारी',
    'मोबाइल repair, सिलाई, food processing और solar maintenance training',
    'स्थानीय रोजगार और training partners से placement support',
  ],
  farmer: [
    'मिट्टी स्वास्थ्य कार्ड और फसल के हिसाब से खाद की सलाह',
    'छोटे किसानों के लिए पानी बचत और सिंचाई planning',
    'हर हफ्ते मंडी भाव और मिलकर बिक्री करने में support',
  ],
  education: [
    'कक्षा 6 से 12 तक smart class और library समय',
    'छात्रवृत्ति और career guidance के लिए mentor circle',
    'हर महीने अभिभावक-शिक्षक गांव बैठक',
  ],
}

export const timeline = [
  {
    year: '2023',
    title: 'जन शिकायत सहायता डेस्क',
    text: 'आवेदन, दस्तावेज़ और सेवा requests की साफ tracking शुरू हुई।',
  },
  {
    year: '2024',
    title: 'मुख्य सड़क सुधार',
    text: 'स्कूल, पंचायत भवन और बाजार जाने वाला रास्ता ज्यादा सुरक्षित बना।',
  },
  {
    year: '2025',
    title: 'डिजिटल साक्षरता केंद्र',
    text: 'महिलाओं, बुजुर्गों और युवाओं के लिए online services की weekly class शुरू हुई।',
  },
  {
    year: '2026',
    title: 'सोलर गांव अभियान',
    text: 'सार्वजनिक जगहों और मुख्य गलियों में ऊर्जा बचाने वाली lights लगाई गईं।',
  },
]

export const stories = [
  {
    title: 'सीमा देवी ने बचत समूह को गांव के छोटे व्यवसाय में बदला',
    text: 'ट्रेनिंग, बैंक linkage और online order की मदद से 18 महिलाओं को नियमित कमाई का रास्ता मिला।',
    image: images.women,
    metric: '18 सदस्य',
  },
  {
    title: 'रामेश्वर प्रसाद की फसल में मिट्टी जांच से नई उम्मीद आई',
    text: 'सही खाद, पानी planning और समय पर सलाह से गेहूं की पैदावार बढ़ी और खर्च कम हुआ।',
    image: images.farmers,
    metric: '22% पैदावार बढ़ी',
  },
  {
    title: 'सुनीता कुमारी ने smart class से पढ़ाई में भरोसा पाया',
    text: 'लाइब्रेरी, career guidance और अभिभावक बैठकों से बच्चों की school attendance फिर मजबूत हुई।',
    image: images.students,
    metric: '94% उपस्थिति',
  },
]

export const testimonials = [
  {
    name: 'रामेश्वर प्रसाद',
    role: 'किसान',
    quote:
      'मिट्टी जांच और सलाह से हमारी फसल की पैदावार बढ़ी है। अब खेती का फैसला समझकर लेते हैं।',
  },
  {
    name: 'सुनीता कुमारी',
    role: 'स्वयं सहायता समूह सदस्य',
    quote:
      'डिजिटल भुगतान और बैंकिंग सीखने के बाद हमारे समूह का काम ज्यादा भरोसे से चल रहा है।',
  },
  {
    name: 'राजेश कुमार',
    role: 'छात्र',
    quote:
      'स्मार्ट क्लास और scholarship guidance से मुझे आगे की पढ़ाई का साफ रास्ता मिला।',
  },
]

export const gallery = [
  { title: 'ग्राम सभा समीक्षा', image: images.village },
  { title: 'किसान प्रशिक्षण', image: images.farmers },
  { title: 'स्कूल अभियान', image: images.students },
  { title: 'महिला समूह बैठक', image: images.women },
  { title: 'सड़क विकास कार्य', image: images.road },
  { title: 'स्वास्थ्य शिविर', image: images.health },
]

export const events = [
  {
    date: '05 जुलाई',
    time: '10:00 AM',
    title: 'डिजिटल दस्तावेज़ शिविर',
    place: 'पंचायत भवन',
    description: 'आधार update, आय प्रमाण पत्र, जाति प्रमाण पत्र और निवास दस्तावेज़ में सहायता।',
  },
  {
    date: '14 जुलाई',
    time: '9:30 AM',
    title: 'किसान मिट्टी जांच शिविर',
    place: 'कृषि सेवा केंद्र',
    description: 'मिट्टी sample, report समझना और खरीफ फसल के लिए पोषण सलाह।',
  },
  {
    date: '21 जुलाई',
    time: '12:00 PM',
    title: 'महिला उद्यमिता कार्यशाला',
    place: 'सामुदायिक भवन',
    description: 'बचत, packaging, pricing, digital payment और local market access की ट्रेनिंग।',
  },
  {
    date: '28 जुलाई',
    time: '11:00 AM',
    title: 'युवा कौशल पंजीकरण',
    place: 'डिजिटल सेवा केंद्र',
    description: 'Computer basics, online work, interview preparation और job guidance के लिए नामांकन।',
  },
]

export const faqs = [
  {
    question: 'इस पोर्टल का मुख्य उद्देश्य क्या है?',
    answer:
      'यह पोर्टल सूर्यपुरा के परिवारों को योजनाओं, आवेदन, विकास updates, शिविर और सहायता संपर्क से एक जगह जोड़ता है।',
  },
  {
    question: 'क्या आवेदन की स्थिति पता चल सकती है?',
    answer:
      'हाँ। आवेदन नंबर के साथ सेवा डेस्क से संपर्क करके current status, संबंधित कार्यालय और अगला step पता किया जा सकता है।',
  },
  {
    question: 'स्वयंसेवक इस मिशन से कैसे जुड़ सकते हैं?',
    answer:
      'स्वयंसेवक अपनी जानकारी, skill और समय volunteer section में दे सकते हैं। पंचायत टीम उन्हें सही काम से जोड़ेगी।',
  },
  {
    question: 'किसानों को क्या सहायता मिलेगी?',
    answer:
      'किसानों को मिट्टी जांच, फसल सलाह, सिंचाई planning, योजना जानकारी और मंडी से जुड़ने में सहायता मिलेगी।',
  },
  {
    question: 'क्या छात्रों के लिए अलग कार्यक्रम हैं?',
    answer:
      'हाँ। शिक्षा कार्यक्रम में smart classes, library, mentoring, scholarship guidance और digital literacy sessions शामिल हैं।',
  },
]

export const contactCards = [
  { label: 'प्रमाणित सेवा डेस्क', value: 'सोम-शनि, 10 AM-5 PM', icon: ShieldCheck },
  { label: 'परिवारों की मदद', value: '1,200+ परिवार', icon: Users },
  { label: 'औसत जवाब', value: '48 घंटे के अंदर', icon: BadgeCheck },
]
