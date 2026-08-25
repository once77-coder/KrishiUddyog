'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguageStore } from '@/store/languageStore';
import { LANGUAGES } from '@/lib/constants';
import {
  Sprout,
  TrendingUp,
  Microscope,
  MessageCircle,
  ShoppingCart,
  Truck,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  CheckCircle2,
  Volume2,
  PhoneCall,
  Globe,
  ChevronRight
} from 'lucide-react';

// ── Translation Dictionary ──────────────────────────────────
const COPY = {
  en: {
    brandName: 'AgriConnect India',
    tagline: 'Digital Agriculture Portal',
    navServices: 'Services',
    navFeatures: 'Key Features',
    navHowItWorks: 'How It Works',
    navAbout: 'About Us',
    signIn: 'Sign In',
    register: 'Create Account',
    heroBadge: '🌾 Trusted by Farmers Across India',
    heroTitle: 'Smart Agricultural Services Built for Indian Farmers',
    heroSub: 'Access real-time APMC Mandi prices, AI crop advisory, instant plant disease diagnosis, and direct market access — all in your local language.',
    heroCta: 'Get Started Free',
    heroSecondary: 'Explore Services',
    
    heroBadgeMandi: '7,200+ APMC Mandis',
    heroBadgeAI: 'Gemini Vision AI Scanner',
    heroBadgeVoice: 'KrishiMitra Voice Support',
    
    // Stats
    stat1: '7,200+',
    stat1Label: 'APMC Mandis Tracked',
    stat1Sub: 'Daily price updates across all states',
    stat2: '7+',
    stat2Label: 'Indian Languages',
    stat2Sub: 'Hindi, English, Marathi & more',
    stat3: '98%',
    stat3Label: 'Disease Scan Accuracy',
    stat3Sub: 'Instant organic & chemical remedies',
    stat4: '0%',
    stat4Label: 'Middleman Commission',
    stat4Sub: 'Direct farmer-to-buyer trade',

    // Services Section
    servicesTag: 'Agricultural Toolkit',
    servicesTitle: 'Practical Digital Tools for Everyday Farming',
    servicesSub: 'Designed specifically to help farmers reduce input costs, protect crops from disease, and get maximum market prices.',
    
    mandiTitle: 'Live Mandi Prices & Trends',
    mandiTag: 'Market Intelligence',
    mandiDesc: 'Compare daily commodity prices across APMC mandis in UP, Punjab, Haryana, MP, Maharashtra and more. Make informed selling decisions.',
    
    diseaseTitle: 'Vision AI Plant Disease Scanner',
    diseaseTag: 'Crop Protection',
    diseaseDesc: 'Upload a leaf photo to get instant diagnosis, symptom breakdown, and actionable organic or chemical treatment guides.',
    
    cropTitle: 'Soil & Climate Crop Advisory',
    cropTag: 'Yield Optimization',
    cropDesc: 'Receive field-specific crop recommendations tailored to your soil type (NPK), local rainfall, temperature, and season.',
    
    assistantTitle: 'KrishiMitra 24/7 Voice Assistant',
    assistantTag: 'Multilingual Agronomist',
    assistantDesc: 'Speak or type farming questions in your native dialect. Get instant guidance on pest control, weather risks, and government schemes.',
    
    marketTitle: 'Direct Farmer Marketplace',
    marketTag: 'Zero Middleman Trade',
    marketDesc: 'List your harvested produce directly to verified traders and buyers across India without paying commission fees.',
    
    logisticsTitle: 'Transport & Freight Routes',
    logisticsTag: 'Logistics Network',
    logisticsDesc: 'Find reliable transport services near your village or pool freight space with neighbouring farmers to save logistics cost.',
    
    openService: 'Access Tool',

    // How it works
    howTag: 'Simple 3-Step Process',
    howTitle: 'How AgriConnect Helps You Grow',
    howSub: 'Get started in under 2 minutes with just your mobile phone number.',
    step1Title: '1. Register with Mobile Number',
    step1Desc: 'Create a free account in 30 seconds. Choose your preferred regional language for all tools.',
    step2Title: '2. Check Prices & Get Advice',
    step2Desc: 'View live Mandi rates near you, scan leaf photos for disease checks, or ask KrishiMitra voice AI.',
    step3Title: '3. Trade Directly & Save Costs',
    step3Desc: 'Connect with verified buyers directly and transport your produce with zero middleman deductions.',

    // Multilingual Voice AI Feature Spotlight
    voiceTag: 'Built for Rural Accessibility',
    voiceTitle: 'Farming Support in Your Own Language & Voice',
    voiceText: 'AgriConnect is designed for every farmer regardless of tech experience. KrishiMitra understands voice queries in regional languages and speaks answers out loud.',
    voicePoint1: 'Voice-to-speech queries in Hindi, Marathi, Punjabi, Bengali & more',
    voicePoint2: 'Instant spoken recommendations for crop diseases & pest treatment',
    voicePoint3: 'Simple, large-touch interface optimized for mobile networks',

    // CTA Section
    ctaTitle: 'Ready to Get Better Prices for Your Harvest?',
    ctaSub: 'Create a free account today using your mobile number and start making data-driven farming decisions.',
    ctaBtn: 'Register Free Account Now',

    // Footer
    footerDesc: 'AgriConnect India is a digital agriculture platform bridging the gap between traditional Indian farming and modern AI technology.',
    quickLinks: 'Quick Links',
    contactSupport: 'Customer Support',
    supportText: 'Assistance available in regional languages via phone and WhatsApp.',
    rights: 'All rights reserved.',
  },
  hi: {
    brandName: 'AgriConnect India',
    tagline: 'डिजिटल कृषि पोर्टल',
    navServices: 'सेवाएं',
    navFeatures: 'विशेषताएं',
    navHowItWorks: 'कैसे काम करता है',
    navAbout: 'हमारे बारे में',
    signIn: 'लॉगिन करें',
    register: 'मुफ्त खाता बनाएं',
    heroBadge: '🌾 पूरे भारत में 100,000+ किसानों का भरोसा',
    heroTitle: 'भारतीय किसानों के लिए आधुनिक कृषि सेवाएं',
    heroSub: 'लाइव एपीएमसी मंडी भाव, एआई फसल सलाह, पत्ती रोग जांच और खरीदारों से सीधी बिक्री — अपनी भाषा में सरल समाधान।',
    heroCta: 'मुफ्त पंजीकरण करें',
    heroSecondary: 'सेवाएं देखें',
    
    heroBadgeMandi: '7,200+ एपीएमसी मंडियां',
    heroBadgeAI: 'जेमिनी विजन एआई रोग जांच',
    heroBadgeVoice: 'कृषि मित्र आवाज सहायता',
    
    // Stats
    stat1: '7,200+',
    stat1Label: 'एपीएमसी मंडी कवर्ड',
    stat1Sub: 'सभी राज्यों से दैनिक भाव अपडेट',
    stat2: '7+',
    stat2Label: 'क्षेत्रीय भाषाएं',
    stat2Sub: 'हिंदी, अंग्रेजी, मराठी व अन्य',
    stat3: '98%',
    stat3Label: 'रोग जांच सटीकता',
    stat3Sub: 'तुरंत जैविक उपचार सुझाव',
    stat4: '0%',
    stat4Label: 'बिचौलिया कमीशन',
    stat4Sub: 'सीधी किसान-खरीदार बिक्री',

    // Services Section
    servicesTag: 'कृषि उपकरण',
    servicesTitle: 'आपकी रोज़मर्रा की खेती के लिए उपयोगी डिजिटल साधन',
    servicesSub: 'लागत घटाने, फसलों की सुरक्षा करने और उपज का सही मूल्य दिलाने के लिए विशेष रूप से तैयार।',
    
    mandiTitle: 'लाइव मंडी भाव व दरें',
    mandiTag: 'बाज़ार जानकारी',
    mandiDesc: 'यूपी, पंजाब, हरियाणा, एमपी, महाराष्ट्र की एपीएमसी मंडियों से रोज़ की दरें देखें और सही समय पर फसल बेचें।',
    
    diseaseTitle: 'विजन एआई फसल रोग स्कैनर',
    diseaseTag: 'फसल सुरक्षा',
    diseaseDesc: 'बीमार पत्ते की फोटो अपलोड करें और तुरंत बीमारी का नाम, लक्षण व आसान जैविक उपचार जानें।',
    
    cropTitle: 'मिट्टी व मौसम आधारित फसल सलाह',
    cropTag: 'उपज वृद्धि',
    cropDesc: 'अपनी जमीन की मिट्टी (NPK), बारिश, तापमान और मौसम के अनुसार सर्वाधिक मुनाफा देने वाली फसलों के सुझाव।',
    
    assistantTitle: 'कृषि मित्र 24/7 वॉइस असिस्टेंट',
    assistantTag: 'बहुभाषी एआई कृषि विशेषज्ञ',
    assistantDesc: 'अपनी भाषा में बोलकर या लिखकर सवाल पूछें। कीट नियंत्रण, मौसम जोखिम व सरकारी योजनाओं की जानकारी पाएं।',
    
    marketTitle: 'सीधा किसान-खरीदार बाज़ार',
    marketTag: 'बिना कमीशन बिक्री',
    marketDesc: 'अपनी फसल बिना किसी बिचौलिए या कमीशन के सीधे सत्यापित व्यापारियों और खरीदारों को बेचें।',
    
    logisticsTitle: 'परिवहन व भाड़ा मार्ग',
    logisticsTag: 'लॉजिस्टिक्स नेटवर्क',
    logisticsDesc: 'अपने गांव के पास उपलब्ध वाहन खोजें या साथी किसानों के साथ गाड़ी साझा करके भाड़ा बचाएं।',
    
    openService: 'उपयोग करें',

    // How it works
    howTag: 'सरल 3-चरण प्रक्रिया',
    howTitle: 'AgriConnect आपके लिए कैसे काम करता है',
    howSub: 'अपने मोबाइल नंबर से 2 मिनट में शुरुआत करें।',
    step1Title: '1. मोबाइल नंबर से जुड़ें',
    step1Desc: '30 सेकंड में खाता बनाएं और अपनी पसंदीदा भाषा चुनें।',
    step2Title: '2. भाव देखें व सलाह पाएं',
    step2Desc: 'आस-पास के मंडी भाव देखें, पत्तियों की बीमारी जांचें या कृषि मित्र से सवाल पूछें।',
    step3Title: '3. सीधी बिक्री व लाभ बढ़ाएं',
    step3Desc: 'बिना बिचौलिए के सीधे खरीदारों से जुड़ें और अपनी उपज का पूरा मूल्य पाएं।',

    // Multilingual Voice AI Feature Spotlight
    voiceTag: 'ग्रामीण किसानों के लिए आसान',
    voiceTitle: 'आपकी अपनी भाषा और आवाज में कृषि सलाह',
    voiceText: 'AgriConnect हर किसान के लिए आसान बनाया गया है। कृषि मित्र हिंदी, मराठी, पंजाबी, बंगाली, तेलुगु व अंग्रेजी में आपके सवालों को सुनता है और बोलकर जवाब देता है।',
    voicePoint1: 'हिंदी व क्षेत्रीय भाषाओं में वॉइस-टू-स्पीच सवाल-जवाब',
    voicePoint2: 'कीट नियंत्रण व रोग उपचार के तुरंत मौखिक उत्तर',
    voicePoint3: 'मोबाइल नेटवर्क के लिए अनुकूलित बड़ा व स्पष्ट बटन इंटरफ़ेस',

    // CTA Section
    ctaTitle: 'क्या आप अपनी फसल का सही मूल्य पाने के लिए तैयार हैं?',
    ctaSub: 'आज ही अपने मोबाइल नंबर से मुफ्त खाता बनाएं और समझदारी से खेती के फैसले लें।',
    ctaBtn: 'अभी मुफ्त खाता बनाएं',

    // Footer
    footerDesc: 'AgriConnect India भारतीय पारंपरिक खेती और आधुनिक डेटा तकनीक को जोड़ने वाला एक प्रमुख डिजिटल कृषि पोर्टल है।',
    quickLinks: 'त्वरित लिंक',
    contactSupport: 'ग्राहक सहायता',
    supportText: 'फोन और व्हाट्सएप द्वारा आपकी क्षेत्रीय भाषा में सहायता उपलब्ध।',
    rights: 'सर्वाधिकार सुरक्षित।',
  },
} as const;

type LocaleKey = keyof typeof COPY;

export default function HomePage() {
  const { locale, setLanguage } = useLanguageStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const lang = (locale in COPY ? locale : 'en') as LocaleKey;
  const t = COPY[lang];
  const currentLang = LANGUAGES.find((l) => l.code === locale) || LANGUAGES[0];

  const services = [
    {
      icon: TrendingUp,
      title: t.mandiTitle,
      tag: t.mandiTag,
      desc: t.mandiDesc,
      href: '/dashboard/mandi-prices',
      badgeBg: 'bg-amber-100/80 text-amber-900 border-amber-200/90',
      iconBox: 'bg-amber-100 text-amber-800 border border-amber-200/80',
    },
    {
      icon: Microscope,
      title: t.diseaseTitle,
      tag: t.diseaseTag,
      desc: t.diseaseDesc,
      href: '/dashboard/disease-detection',
      badgeBg: 'bg-emerald-100/80 text-emerald-900 border-emerald-200/90',
      iconBox: 'bg-emerald-100 text-emerald-800 border border-emerald-200/80',
    },
    {
      icon: Sprout,
      title: t.cropTitle,
      tag: t.cropTag,
      desc: t.cropDesc,
      href: '/dashboard/crop-recommendation',
      badgeBg: 'bg-green-100/80 text-green-900 border-green-200/90',
      iconBox: 'bg-green-100 text-green-800 border border-green-200/80',
    },
    {
      icon: MessageCircle,
      title: t.assistantTitle,
      tag: t.assistantTag,
      desc: t.assistantDesc,
      href: '/dashboard/assistant',
      badgeBg: 'bg-teal-100/80 text-teal-900 border-teal-200/90',
      iconBox: 'bg-teal-100 text-teal-800 border border-teal-200/80',
    },
    {
      icon: ShoppingCart,
      title: t.marketTitle,
      tag: t.marketTag,
      desc: t.marketDesc,
      href: '/dashboard/marketplace',
      badgeBg: 'bg-orange-100/80 text-orange-900 border-orange-200/90',
      iconBox: 'bg-orange-100 text-orange-800 border border-orange-200/80',
    },
    {
      icon: Truck,
      title: t.logisticsTitle,
      tag: t.logisticsTag,
      desc: t.logisticsDesc,
      href: '/dashboard/logistics',
      badgeBg: 'bg-sky-100/80 text-sky-900 border-sky-200/90',
      iconBox: 'bg-sky-100 text-sky-800 border border-sky-200/80',
    },
  ];

  return (
    <div className="min-h-screen bg-[#fafaf9] font-sans text-stone-900 antialiased">
      {/* ── 1. HEADER / NAVBAR ───────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Logo Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-800 text-white shadow-sm transition-transform group-hover:scale-105">
              <Sprout className="h-5 w-5" strokeWidth={2.2} />
            </div>
            <div>
              <span className="block text-base font-bold leading-tight tracking-tight text-stone-900">
                {t.brandName}
              </span>
              <span className="block text-[11px] font-medium text-emerald-800">
                {t.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-6 md:flex">
            <a
              href="#services"
              className="text-sm font-medium text-stone-700 transition-colors hover:text-emerald-800"
            >
              {t.navServices}
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-medium text-stone-700 transition-colors hover:text-emerald-800"
            >
              {t.navHowItWorks}
            </a>
            <a
              href="#voice-ai"
              className="text-sm font-medium text-stone-700 transition-colors hover:text-emerald-800"
            >
              {t.navFeatures}
            </a>
            <a
              href="#about"
              className="text-sm font-medium text-stone-700 transition-colors hover:text-emerald-800"
            >
              {t.navAbout}
            </a>
          </nav>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-3">
            
            {/* Language Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 rounded-lg border border-stone-300 bg-stone-50/80 px-3 py-1.5 text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-100"
              >
                <Globe className="h-3.5 w-3.5 text-stone-600" />
                <span>{currentLang.name}</span>
                <ChevronDown className="h-3.5 w-3.5 text-stone-400" />
              </button>
              
              {langOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
                  <div className="absolute right-0 z-50 mt-1.5 w-40 rounded-xl border border-stone-200 bg-white py-1.5 shadow-lg">
                    {LANGUAGES.slice(0, 5).map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => { setLanguage(l.code); setLangOpen(false); }}
                        className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs ${
                          locale === l.code
                            ? 'font-bold text-emerald-800 bg-emerald-50'
                            : 'text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        <span>{l.name}</span>
                        <span className="text-[10px] text-stone-400">{l.englishName}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Login & Register */}
            <Link
              href="/login"
              className="hidden text-xs font-semibold text-stone-700 hover:text-emerald-800 sm:block px-2 py-1.5"
            >
              {t.signIn}
            </Link>
            
            <Link
              href="/register"
              className="rounded-lg bg-emerald-800 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-emerald-900 active:scale-95"
            >
              {t.register}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="rounded-lg p-1.5 text-stone-700 md:hidden hover:bg-stone-100"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <div className="border-t border-stone-200 bg-white px-4 py-4 md:hidden shadow-lg">
            <div className="space-y-2">
              <a
                href="#services"
                className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-800 hover:bg-emerald-50 hover:text-emerald-800"
                onClick={() => setMenuOpen(false)}
              >
                {t.navServices}
              </a>
              <a
                href="#how-it-works"
                className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-800 hover:bg-emerald-50 hover:text-emerald-800"
                onClick={() => setMenuOpen(false)}
              >
                {t.navHowItWorks}
              </a>
              <a
                href="#voice-ai"
                className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-800 hover:bg-emerald-50 hover:text-emerald-800"
                onClick={() => setMenuOpen(false)}
              >
                {t.navFeatures}
              </a>
              <a
                href="#about"
                className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-800 hover:bg-emerald-50 hover:text-emerald-800"
                onClick={() => setMenuOpen(false)}
              >
                {t.navAbout}
              </a>
              <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                <Link
                  href="/login"
                  className="block py-2 text-sm font-semibold text-emerald-800"
                  onClick={() => setMenuOpen(false)}
                >
                  {t.signIn}
                </Link>
                <Link
                  href="/register"
                  className="rounded-lg bg-emerald-800 px-4 py-2 text-xs font-semibold text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  {t.register}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ── 2. HERO SECTION ───────────────────────────────────── */}
      <section className="relative border-b border-stone-200/70 bg-[#fafaf9] pt-8 pb-16 lg:pt-14 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            
            {/* Left Column Text Content */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/80 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-900 shadow-2xs">
                <span>{t.heroBadge}</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 leading-[1.2]">
                {t.heroTitle}
              </h1>

              {/* Sub-headline */}
              <p className="text-base sm:text-lg leading-relaxed text-stone-600 max-w-2xl">
                {t.heroSub}
              </p>

              {/* Call to Action Buttons */}
              <div className="pt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-emerald-900 active:scale-95"
                >
                  <span>{t.heroCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-800 shadow-2xs transition-all hover:bg-stone-50 hover:border-stone-400"
                >
                  <span>{t.heroSecondary}</span>
                </a>
              </div>

              {/* Feature Pill Highlights */}
              <div className="pt-4 border-t border-stone-200/80 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-semibold text-stone-700">{t.heroBadgeMandi}</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
                    <Microscope className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-semibold text-stone-700">{t.heroBadgeAI}</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
                    <Volume2 className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-semibold text-stone-700">{t.heroBadgeVoice}</span>
                </div>
              </div>

            </div>

            {/* Right Column Authentic Image Frame */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl border border-stone-300/80 bg-white p-3 shadow-lg">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone-200">
                  <Image
                    src="/images/farmer_1.png"
                    alt="Indian farmer in agricultural field"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                  {/* Subtle Gradient Gradient Overlay for legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent" />
                  
                  {/* Photo Caption Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="flex items-center justify-between rounded-lg bg-stone-900/80 backdrop-blur-md px-3.5 py-2 border border-white/10 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="font-semibold text-stone-100">Live APMC Mandi Rates</span>
                      </div>
                      <span className="font-mono text-emerald-300 font-bold">Wheat ₹2,450/qtl ▲</span>
                    </div>
                  </div>
                </div>

                {/* Grounded Info Card below image */}
                <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs p-2 bg-stone-50 rounded-lg border border-stone-200">
                  <div className="p-1.5">
                    <div className="text-stone-500 font-medium">Regional Dialects</div>
                    <div className="font-bold text-stone-900 mt-0.5">Hindi &amp; 6 Languages</div>
                  </div>
                  <div className="p-1.5 border-l border-stone-200">
                    <div className="text-stone-500 font-medium">Access</div>
                    <div className="font-bold text-emerald-800 mt-0.5">Mobile Friendly 24/7</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. TRUST & STATS BAND ─────────────────────────────── */}
      <section className="border-b border-stone-200/80 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            
            <div className="p-4 rounded-xl border border-stone-200/60 bg-stone-50/50">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-800 font-mono">{t.stat1}</div>
              <div className="text-xs font-bold text-stone-900 mt-1">{t.stat1Label}</div>
              <div className="text-[11px] text-stone-500 mt-0.5">{t.stat1Sub}</div>
            </div>

            <div className="p-4 rounded-xl border border-stone-200/60 bg-stone-50/50">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-800 font-mono">{t.stat2}</div>
              <div className="text-xs font-bold text-stone-900 mt-1">{t.stat2Label}</div>
              <div className="text-[11px] text-stone-500 mt-0.5">{t.stat2Sub}</div>
            </div>

            <div className="p-4 rounded-xl border border-stone-200/60 bg-stone-50/50">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-800 font-mono">{t.stat3}</div>
              <div className="text-xs font-bold text-stone-900 mt-1">{t.stat3Label}</div>
              <div className="text-[11px] text-stone-500 mt-0.5">{t.stat3Sub}</div>
            </div>

            <div className="p-4 rounded-xl border border-stone-200/60 bg-stone-50/50">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-800 font-mono">{t.stat4}</div>
              <div className="text-xs font-bold text-stone-900 mt-1">{t.stat4Label}</div>
              <div className="text-[11px] text-stone-500 mt-0.5">{t.stat4Sub}</div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 4. AGRICULTURE SERVICES GRID ───────────────────────── */}
      <section id="services" className="scroll-mt-20 py-16 lg:py-24 bg-[#fafaf9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="mb-12 max-w-2xl">
            <span className="inline-block rounded-md bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-900">
              {t.servicesTag}
            </span>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              {t.servicesTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
              {t.servicesSub}
            </p>
          </div>

          {/* Practical Diverse Services Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group relative flex flex-col justify-between rounded-xl border border-stone-200/90 bg-white p-6 shadow-2xs transition-all hover:border-emerald-600/40 hover:shadow-md"
                >
                  <div>
                    {/* Top Icon & Tag */}
                    <div className="flex items-center justify-between mb-4">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${item.iconBox}`}>
                        <Icon className="h-5 w-5" strokeWidth={2} />
                      </div>
                      <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${item.badgeBg}`}>
                        {item.tag}
                      </span>
                    </div>

                    {/* Card Content */}
                    <h3 className="text-base font-bold text-stone-900 group-hover:text-emerald-800 transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Action Link */}
                  <div className="mt-6 pt-4 border-t border-stone-100">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition-colors"
                    >
                      <span>{t.openService}</span>
                      <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── 5. HOW IT WORKS SECTION ───────────────────────────── */}
      <section id="how-it-works" className="scroll-mt-20 border-t border-stone-200/80 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block rounded-md bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-900">
              {t.howTag}
            </span>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              {t.howTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600">
              {t.howSub}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 relative">
            
            {/* Step 1 */}
            <div className="relative rounded-2xl border border-stone-200 bg-stone-50/50 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-800 text-white font-bold text-sm mb-4">
                1
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">{t.step1Title}</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{t.step1Desc}</p>
            </div>

            {/* Step 2 */}
            <div className="relative rounded-2xl border border-stone-200 bg-stone-50/50 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-800 text-white font-bold text-sm mb-4">
                2
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">{t.step2Title}</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{t.step2Desc}</p>
            </div>

            {/* Step 3 */}
            <div className="relative rounded-2xl border border-stone-200 bg-stone-50/50 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-800 text-white font-bold text-sm mb-4">
                3
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">{t.step3Title}</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{t.step3Desc}</p>
            </div>

          </div>
        </div>
      </section>

      {/* ── 6. MULTILINGUAL VOICE AI SPOTLIGHT ──────────────────── */}
      <section id="voice-ai" className="scroll-mt-20 border-t border-stone-200/80 bg-[#f5f5f4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            
            {/* Visual Side (Avatar + Voice Queries) */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-2xl border border-stone-300/80 bg-white p-6 shadow-md space-y-4">
                <div className="flex items-center gap-4 border-b border-stone-200/80 pb-4">
                  <div className="relative h-14 w-14 rounded-full overflow-hidden border-2 border-emerald-700 bg-emerald-50">
                    <Image
                      src="/krishimitra_ai_1779607382000.png"
                      alt="KrishiMitra Voice AI Assistant"
                      fill
                      sizes="56px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-stone-900">KrishiMitra AI (कृषि मित्र)</h4>
                    <p className="text-xs text-emerald-800 font-semibold flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
                      Voice Assistant Active • 24/7
                    </p>
                  </div>
                </div>

                {/* Simulated Conversation bubbles */}
                <div className="space-y-3 text-xs">
                  <div className="rounded-xl bg-stone-100 p-3 border border-stone-200 text-stone-800">
                    <span className="font-bold text-stone-900 block mb-0.5">🌾 Farmer (आवाज़ सवाल):</span>
                    &quot;गेहूं में पीला रतुआ रोग के लिए क्या छिड़काव करें?&quot;
                  </div>

                  <div className="rounded-xl bg-emerald-50 p-3 border border-emerald-200 text-emerald-950">
                    <span className="font-bold text-emerald-900 block mb-0.5">🤖 KrishiMitra (उत्तर):</span>
                    &quot;गेहूं में पीला रतुआ के लिए प्रोपीकोनाज़ोल (Propiconazole 25% EC) 200 एमएल प्रति एकड़ 200 लीटर पानी में मिलाकर स्प्रे करें।&quot;
                  </div>
                </div>
              </div>
            </div>

            {/* Text Side */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <span className="inline-block rounded-md bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-900">
                {t.voiceTag}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 leading-snug">
                {t.voiceTitle}
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                {t.voiceText}
              </p>

              <div className="space-y-3 pt-2">
                {[t.voicePoint1, t.voicePoint2, t.voicePoint3].map((pt) => (
                  <div key={pt} className="flex items-start gap-3 text-xs sm:text-sm font-medium text-stone-800">
                    <CheckCircle2 className="h-5 w-5 text-emerald-800 flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 7. ABOUT & MISSION SECTION ────────────────────────── */}
      <section id="about" className="scroll-mt-20 border-t border-stone-200/80 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block rounded-md bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-900">
                {t.navAbout}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                Built to Support Indian Agriculture &amp; Rural Growth
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                Agriculture is the backbone of India. AgriConnect India was built to remove information barriers for rural farmers by bringing Mandi market data, weather alerts, disease diagnostics, and direct buyer access directly to mobile screens.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl border border-stone-200 p-4 bg-stone-50/50">
                  <div className="font-bold text-sm text-stone-900 mb-1">🌾 Practical Impact</div>
                  <div className="text-xs text-stone-600">Helping farmers make informed decisions on planting, disease treatment, and harvest sales.</div>
                </div>

                <div className="rounded-xl border border-stone-200 p-4 bg-stone-50/50">
                  <div className="font-bold text-sm text-stone-900 mb-1">🔒 Zero Exploitation</div>
                  <div className="text-xs text-stone-600">Direct connection to verified buyers eliminates middleman price cuts.</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-stone-300 shadow-md">
                <Image
                  src="/images/farmer_2.png"
                  alt="Indian farmer examining crop"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 8. CALL TO ACTION (CTA) BANNER ────────────────────── */}
      <section className="border-t border-stone-200/80 bg-[#fafaf9] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-emerald-900 p-8 sm:p-12 lg:p-16 text-center text-white shadow-xl relative overflow-hidden">
            <div className="max-w-2xl mx-auto space-y-6 relative z-10">
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                {t.ctaTitle}
              </h2>
              <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
                {t.ctaSub}
              </p>
              
              <div className="pt-4">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 font-extrabold px-8 py-4 text-sm shadow-md transition-all active:scale-95"
                >
                  <span>{t.ctaBtn}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. FOOTER ─────────────────────────────────────────── */}
      <footer className="border-t border-stone-300/80 bg-stone-900 text-stone-300 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 pb-10 border-b border-stone-800 text-xs">
            
            {/* Brand Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-white font-bold text-base">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700">
                  <Sprout className="h-4 w-4 text-white" />
                </div>
                <span>{t.brandName}</span>
              </div>
              <p className="text-stone-400 leading-relaxed">
                {t.footerDesc}
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-2">
              <div className="font-bold text-white text-sm mb-3">{t.quickLinks}</div>
              <div><a href="#services" className="hover:text-emerald-400 transition-colors">{t.navServices}</a></div>
              <div><a href="#how-it-works" className="hover:text-emerald-400 transition-colors">{t.navHowItWorks}</a></div>
              <div><a href="#voice-ai" className="hover:text-emerald-400 transition-colors">{t.navFeatures}</a></div>
              <div><a href="#about" className="hover:text-emerald-400 transition-colors">{t.navAbout}</a></div>
            </div>

            {/* Services */}
            <div className="space-y-2">
              <div className="font-bold text-white text-sm mb-3">Portal Services</div>
              <div><Link href="/dashboard/mandi-prices" className="hover:text-emerald-400 transition-colors">Mandi Prices</Link></div>
              <div><Link href="/dashboard/disease-detection" className="hover:text-emerald-400 transition-colors">Disease Scanner</Link></div>
              <div><Link href="/dashboard/crop-recommendation" className="hover:text-emerald-400 transition-colors">Crop Advisory</Link></div>
              <div><Link href="/dashboard/assistant" className="hover:text-emerald-400 transition-colors">KrishiMitra Voice AI</Link></div>
            </div>

            {/* Support Info */}
            <div className="space-y-3">
              <div className="font-bold text-white text-sm mb-3">{t.contactSupport}</div>
              <p className="text-stone-400 leading-relaxed">
                {t.supportText}
              </p>
              <div className="inline-flex items-center gap-2 rounded-lg bg-stone-800 px-3 py-2 text-stone-200 border border-stone-700">
                <PhoneCall className="h-4 w-4 text-emerald-400" />
                <span className="font-bold font-mono text-xs">1800-120-FARM</span>
              </div>
            </div>

          </div>

          {/* Bottom Copyright */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
            <div>
              © {new Date().getFullYear()} AgriConnect India. {t.rights}
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login" className="hover:text-stone-300 transition-colors">{t.signIn}</Link>
              <Link href="/register" className="hover:text-stone-300 transition-colors">{t.register}</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
