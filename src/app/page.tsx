"use client";

import React, { useState, useEffect, useRef } from "react";

// Testimonials data from code.html
const testimonials = [
  {
    text: '"The accuracy of the Kundali reading was astounding. Pandit Ji\'s advice on my career transition was exactly what I needed to hear. His calm demeanor and depth of knowledge are truly rare."',
    author: "राहुल शर्मा (Rahul Sharma)",
    role: "Software Executive, Bangalore",
  },
  {
    text: '"We were struggling with our marriage for years. The compatibility analysis and small remedies suggested by Pt. Kondpal brought peace back to our household. We are eternally grateful."',
    author: "अंजलि और विक्रम (Anjali & Vikram)",
    role: "Entrepreneurs, Mumbai",
  },
  {
    text: '"Authentic Karmakand services are hard to find in the city. Pandit Ji performed the Maha Mrityunjaya Jaap for my father\'s health, and the spiritual energy was palpable."',
    author: "श्रीमती वर्मा (Mrs. Verma)",
    role: "Homemaker, Delhi",
  },
  {
    text: '"Pandit Ji\'s guidance on my business ventures was transformative. His deep understanding of planetary influences helped me make the right decisions at the right time."',
    author: "Sunil Mehta",
    role: "Business Owner, Ahmedabad",
  },
  {
    text: '"The Puja performed by Pandit Ji was a soul-stirring experience. We felt a profound sense of peace and positivity in our home afterward."',
    author: "Priyanka Chopra",
    role: "Teacher, Lucknow",
  },
  {
    text: '"I was worried about my daughter\'s education, but Pandit Ji\'s remedies and horoscope analysis gave us a clear path forward. Highly recommended."',
    author: "Rajesh Kumar",
    role: "Engineer, Pune",
  },
];

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mandalaOffset, setMandalaOffset] = useState({ x: 0, y: 0 });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  // Parallax effect on the background mandala
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) * 0.01;
      const y = (e.clientY - window.innerHeight / 2) * 0.01;
      setMandalaOffset({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Update testimonial track offset on index change or resize
  useEffect(() => {
    const updateSliderPosition = () => {
      if (trackRef.current) {
        const cards = trackRef.current.children;
        if (cards.length > 0) {
          const cardWidth = (cards[0] as HTMLElement).offsetWidth + 24; // Width + 24px gutter
          const maxScroll =
            trackRef.current.scrollWidth -
            trackRef.current.parentElement!.offsetWidth;
          const offset = currentTestimonial * cardWidth;
          trackRef.current.style.transform = `translateX(-${Math.min(
            offset,
            maxScroll
          )}px)`;
        }
      }
    };

    updateSliderPosition();
    window.addEventListener("resize", updateSliderPosition);
    return () => {
      window.removeEventListener("resize", updateSliderPosition);
    };
  }, [currentTestimonial]);

  const moveTestimonial = (direction: number) => {
    setCurrentTestimonial((prev) => {
      const next = prev + direction;
      if (next < 0) return 0;
      if (next > testimonials.length - 1) return testimonials.length - 1;
      return next;
    });
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-section-padding bg-secondary text-on-secondary shadow-md border-b-2 border-tertiary-container h-16">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-tertiary-fixed" style={{ fontSize: "28px" }}>
            temple_hindu
          </span>
          <h1 className="font-headline-md text-headline-md font-bold text-on-secondary tracking-tight">
            Pt. T.D. Kandpal
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8">
          <a
            className="text-tertiary-fixed font-bold font-label-md text-label-md hover:opacity-100 transition-opacity"
            href="#hero"
          >
            मुख्य पृष्ठ (Home)
          </a>
          <a
            className="text-on-secondary opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-all font-label-md text-label-md"
            href="#about"
          >
            पंडित जी (About)
          </a>
          <a
            className="text-on-secondary opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-all font-label-md text-label-md"
            href="#services"
          >
            सेवाएं (Services)
          </a>
          <a
            className="text-on-secondary opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-all font-label-md text-label-md"
            href="#location"
          >
            स्थान (Location)
          </a>
        </nav>

        {/* Hamburger Menu Icon */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden flex items-center justify-center p-2 text-on-secondary hover:bg-secondary-container rounded-lg focus:outline-none"
          aria-label="Toggle Navigation Menu"
          id="hamburger-btn"
        >
          <span className="material-symbols-outlined" style={{ fontSize: "28px" }}>
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </header>

      {/* Mobile Drawer Navigation Menu */}
      <div
        className={`fixed top-16 left-0 w-full bg-secondary border-b-2 border-tertiary-container text-on-secondary z-40 transition-all duration-300 transform md:hidden ${
          mobileMenuOpen
            ? "translate-y-0 opacity-100 visible"
            : "-translate-y-full opacity-0 invisible"
        }`}
      >
        <nav className="flex flex-col p-6 gap-4 font-label-md text-label-md">
          <a
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 border-b border-white/10 text-tertiary-fixed font-bold"
            href="#hero"
          >
            मुख्य पृष्ठ (Home)
          </a>
          <a
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 border-b border-white/10 hover:text-tertiary-fixed transition-colors"
            href="#about"
          >
            पंडित जी (About)
          </a>
          <a
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 border-b border-white/10 hover:text-tertiary-fixed transition-colors"
            href="#services"
          >
            सेवाएं (Services)
          </a>
          <a
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-tertiary-fixed transition-colors"
            href="#location"
          >
            स्थान (Location)
          </a>
        </nav>
      </div>

      <main className="pt-16 pb-20 md:pb-0" id="hero">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-margin-mobile">
          {/* Decorative Mandala */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
            <svg
              className="mandala-bg w-[120%] h-auto max-w-[1000px] transition-transform duration-100 ease-out"
              viewBox="0 0 100 100"
              style={{
                transform: `translate(${mandalaOffset.x}px, ${mandalaOffset.y}px) rotate(0deg)`,
              }}
            >
              <circle
                cx="50"
                cy="50"
                fill="none"
                r="45"
                stroke="#bc0000"
                strokeDasharray="1 2"
                strokeWidth="0.5"
              ></circle>
              <circle cx="50" cy="50" fill="none" r="35" stroke="#bc0000" strokeWidth="0.2"></circle>
              <path
                d="M50 5 L55 45 L95 50 L55 55 L50 95 L45 55 L5 50 L45 45 Z"
                fill="none"
                stroke="#bc0000"
                strokeWidth="0.3"
              ></path>
              <path
                d="M50 15 L53 47 L85 50 L53 53 L50 85 L47 53 L15 50 L47 47 Z"
                fill="none"
                stroke="#735c00"
                strokeWidth="0.3"
              ></path>
            </svg>
          </div>

          <div className="relative z-10 text-center max-w-4xl pt-8 pb-8">
            <div className="mb-base flex justify-center">
              <img
                alt="Navagraha - Pt. T.D. Kondpal"
                className="w-64 h-64 md:w-80 md:h-80 drop-shadow-xl object-cover rounded-full border-2 border-tertiary-container transition-transform hover:scale-105 duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuGEBKlR8PG2ze6YJ0bvrpk3g3d-MOSHUrKGcdsbVNw5t76FmIv4O_D7aI53YO3WbngEY40LlEL8qit6TPsHE0n0h_6GfboXUcv39RBqITsNbxO1dJdUpvbp-HBQlT4cRArgK9v7W0dRHB87K5KKKzx8zbyvkqzKreThtbCt0kMs66Z3uOpaWfC2pQo6uHHOHxi2XorO7kSG_iMPmDyQH3tCA2dHE_4I5Ny01ka5u3nHxYdBzb3fQYItxHuJdxnKa18McL602bPcs"
              />
            </div>
            <h2 className="font-display-lg text-display-lg text-secondary mb-base leading-tight">
              स्टार ज्योतिष परामर्श केंद्र
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-12 max-w-2xl mx-auto">
              Illuminate your life's path with accurate astrological insights and traditional remedies
              from Pt. T.D. Kandpal
            </p>
            <div className="flex flex-col sm:flex-row gap-gutter justify-center items-center">
              <a
                href="#services"
                className="saffron-gradient gold-border px-10 py-4 rounded-lg font-label-md text-label-md text-on-surface shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest font-bold inline-flex items-center justify-center gap-2 w-full sm:w-auto"
                id="hero-explore-btn"
              >
                <span className="material-symbols-outlined">explore</span>
                सेवाएं देखें / Explore Services
              </a>
              <a
                href="https://wa.me/918449207272"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-secondary text-secondary px-10 py-4 rounded-lg font-label-md text-label-md hover:bg-secondary hover:text-white hover:scale-105 active:scale-95 transition-all inline-flex items-center justify-center gap-2 w-full sm:w-auto font-bold"
                id="hero-whatsapp-btn"
              >
                <span className="material-symbols-outlined">chat</span>
                व्हाट्सएप / WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-section-padding bg-surface-container-low paper-texture relative" id="about">
          <div className="max-w-container-max mx-auto px-margin-mobile flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-tertiary opacity-20"></div>
              <img
                alt="Pt. T.D. Kondpal Profile"
                className="w-full h-[500px] object-cover shadow-2xl relative z-10 gold-border"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDomzflgKgnBfO8j23lR6qFMCzJIjSH15-NiNTlt7BbbbAfyoT7qPEfwN7P8n7oIq0EoNpZIvkt2u--Ym0lZGP0f1R9dDkSkI2NKoFwVE1YGBwFI2EWs_M5YNakilGVnSmWwd1Glrm5OR4G8UuE9z8lE6L8RZXv9pRW95jFH1PF9DE2RVdvcHf-MjMLY28oCYXbBplkTMNacWM8I4qqm58cRNVX0q4KjqpLEgJDugS7YRcZquw0vFx2XiER95gfgOCFVw"
                style={{ objectPosition: "center 80%" }}
              />
              <div className="absolute -bottom-6 -right-6 bg-secondary p-8 z-20 text-on-secondary hidden md:block border border-tertiary-container">
                <span className="block font-display-lg text-headline-lg">25+</span>
                <span className="font-label-md text-label-md uppercase tracking-tighter">
                  अनुभव के वर्ष (Years of Experience)
                </span>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <span className="text-tertiary font-label-md text-label-md uppercase tracking-[0.2em] mb-4 block font-bold">
                हमारी वंशावली (Our Lineage)
              </span>
              <h3 className="font-headline-lg text-headline-lg text-on-surface mb-6 border-b-4 border-secondary inline-block pb-2">
                पंडित जी के बारे में (About Pandit Ji)
              </h3>
              <div className="space-y-4 text-on-surface-variant leading-relaxed">
                <p className="font-body-lg text-body-lg">
                  With over 20 years of dedicated practice in Vedic astrology, Pandit Ji has guided
                  thousands of souls through life's most important decisions — from career and marriage
                  to health and spiritual growth. Rooted in the ancient wisdom of the Navagrahas and
                  Jyotish Shastra, his readings are precise, compassionate, and deeply transformative.
                  <br />
                  <span className="inline-flex items-center gap-2 mt-4 font-bold text-secondary">
                    <span className="material-symbols-outlined">call</span> +91 84492 07272
                  </span>
                </p>
                <p className="text-body-md">
                  With a deep specialization in Parashara Jyotish and Karmakand, he has guided
                  thousands of individuals toward clarity in career, relationships, and spiritual
                  growth. Every consultation is treated as a sacred dialogue between the stars and the
                  soul.
                </p>
              </div>
              <div className="mt-12 grid grid-cols-2 gap-gutter">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary" style={{ fontSize: "28px" }}>
                    verified
                  </span>
                  <div>
                    <h4 className="font-bold">प्रामाणिक (Authentic)</h4>
                    <p className="text-sm opacity-70">Traditional Vedic Roots</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary" style={{ fontSize: "28px" }}>
                    auto_awesome
                  </span>
                  <div>
                    <h4 className="font-bold">सटीक (Accurate)</h4>
                    <p className="text-sm opacity-70">Precise Calculations</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dedicated Merged Services Section */}
        <section className="py-section-padding bg-surface" id="services">
          <div className="max-w-container-max mx-auto px-margin-mobile">
            <div className="text-center mb-16">
              <h3 className="font-headline-lg text-headline-lg text-secondary mb-4">
                वैदिक ज्योतिष सेवाएं (Vedic Astrology Services)
              </h3>
              <p className="max-w-2xl mx-auto text-on-surface-variant">
                Comprehensive solutions for every aspect of your life's journey through the lenses of
                ancient Indian astrology.
              </p>
            </div>

            {/* Merged Bento Grid of 9 Services */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {/* Featured Card: Deep Kundali Analysis (Spans 3 cols on desktop) */}
              <div className="md:col-span-3 group relative overflow-hidden bg-on-surface p-8 gold-border flex flex-col justify-end min-h-[380px] rounded-lg border-t-4 border-secondary hover:-translate-y-1 transition-transform duration-300">
                <img
                  alt="Kundali Analysis"
                  className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida/AP1WRLsJRIObQ0qsEFhHNZ3JoFVCnCISKG82uQ6Yy7EM1DJyl0lLqkEQhYepmkwIxmur0HiWr7-c7H1tSKAQ7HXqY_AUIFZQSqx0hAKgWoWKrpJQg4HI2_8YUVabECQJQn43frPxPR7hPCRrNRuRTZE6-qLCCTH2aV4sivzndlHaSZPtGJd7v6n7fLWQ6d3m9JozKFxHNWfNelkbSJxbfZq_z9jByEG1tvqEzzSfx0R6dwHGAGv91GDWEMxZqQ"
                />
                <div className="relative z-10 text-on-secondary">
                  <span className="bg-primary px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest mb-4 inline-block">
                    सर्वाधिक लोकप्रिय (Most Requested)
                  </span>
                  <h4 className="font-headline-lg text-headline-lg mb-2">
                    गहन कुंडली विश्लेषण (Deep Kundali Analysis)
                  </h4>
                  <p className="max-w-xl opacity-95 mb-6 text-body-md">
                    Complete life path reading including Dosha checks, Mahadasha cycles, and planetary
                    positions for the next decade.
                  </p>
                  <a
                    href="tel:+918449207272"
                    className="saffron-gradient text-on-surface font-bold font-label-md text-label-md py-3 px-8 rounded-lg gold-border uppercase tracking-wider active:scale-95 transition-transform inline-flex items-center gap-2"
                  >
                    विस्तार से जानें (Explore Service)
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </a>
                </div>
              </div>

              {/* Service 1: Jyotish Parmarsh */}
              <div className="bg-surface-container-low p-8 gold-border rounded-lg relative overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-t-4 border-secondary flex flex-col justify-between">
                <div>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwpp9PNLRoURMIttKBrHMxyKYgRX2MG0V_w53kM4naDMhJi-eqb3wCr1uUD4ZHYQ_BecB5klJYPTmO1LV5H4LqK7ZumUr1sPIOf0YGA-SBQ_S_MIqdEK1C7PJt1R2LMUzltOmsJWYykBQcv5cNf1OEe2Gdm0jDZ1bkHAZHyNGedG_BSQeS4jhNfAhuKNCD-kIHsUITMWeIumRkrPh8Ql-FJB7wAB2Y4Pqr-8dTLtRkBIzfDuKStagRsuzPdrPfygfO_qVR-oUjYmQ"
                      alt="Astrology Consultation"
                      className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <div className="mb-4 text-tertiary">
                    <span className="material-symbols-outlined text-4xl">auto_awesome</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-2 text-xl font-bold">
                    ज्योतिष परामर्श (Jyotish Parmarsh)
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                    ग्रहों की स्थिति का गहराई से विश्लेषण करके करियर, स्वास्थ्य और जीवन पथ पर स्पष्टता प्राप्त करें।
                    <span className="block mt-2 text-xs opacity-70 italic font-normal">
                      In-depth astrological consultation analyzing planetary positions for life clarity.
                    </span>
                  </p>
                </div>
                <a
                  href="tel:+918449207272"
                  className="saffron-gradient text-on-surface font-bold font-label-md text-label-md py-2 px-6 rounded-lg gold-border uppercase tracking-wider active:scale-95 transition-transform text-center w-full"
                >
                  अभी कॉल करें (CALL NOW)
                </a>
              </div>

              {/* Service 2: Kundali Milan */}
              <div className="bg-surface-container-low p-8 gold-border rounded-lg relative overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-t-4 border-secondary flex flex-col justify-between">
                <div>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEEzJcKAKHbapK8LhwKSEqOroU-SAc4tTAz6lqd4YC6T0tS8XD6sSCBZnl-CoYSXbtNshpvq87L9aby13uIiGES_dZdW3yyvQ6x8WASCC1To11F20KCLmRLgOgN-NPw_pCrpvcNr_PbHAHBppd60U-nhGmrthVGd3qGIFyvMlyNv_cFTG0fnrmNXKs8sgXMHdZ9HPAXJc9aw2CzJJUuHAawFqxBNymQO4dYwbuBfNPRcZ8Jr5kF_HT7SwZbHHYYaglxVd0lKZWydk"
                      alt="Horoscope Matching"
                      className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <div className="mb-4 text-tertiary">
                    <span className="material-symbols-outlined text-4xl">favorite</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-2 text-xl font-bold">
                    कुंडली मिलान (Kundali Milan)
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                    सुखी दाम्पत्य जीवन सुनिश्चित करने के लिए विवाह हेतु सटीक गुण एवं दोष मिलान।
                    <span className="block mt-2 text-xs opacity-70 italic font-normal">
                      Meticulous horoscope matching for matrimonial compatibility and harmony.
                    </span>
                  </p>
                </div>
                <a
                  href="tel:+918449207272"
                  className="saffron-gradient text-on-surface font-bold font-label-md text-label-md py-2 px-6 rounded-lg gold-border uppercase tracking-wider active:scale-95 transition-transform text-center w-full"
                >
                  अभी कॉल करें (CALL NOW)
                </a>
              </div>

              {/* Service 3: Karmakand */}
              <div className="bg-surface-container-low p-8 gold-border rounded-lg relative overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-t-4 border-secondary flex flex-col justify-between">
                <div>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvPsAIM-5xMNGnREwW3vGSx-Wk7SLORrv7oVgSkehF8pfZBp-Y2Tb87VumzWpGh3uNfHzvoHygKGDNwYq5rF57yvnFuIRDiEn6sH6J-xUBbhDCG7RCS-EG17qvnMhWCpQRvBaibzxXJ_cOdN5xxoubAqaC546uZayPZ5ugYHpu2RgKEwoLEw4rJb_fNqLatEth6jY1cY1JA9JgD_-jQKhFrZnDQLuWSP1LkjUntlJxxkS4Wq45dnoquEBySGszfFPDL5_-99K_hj8"
                      alt="Vedic Rituals"
                      className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <div className="mb-4 text-tertiary">
                    <span className="material-symbols-outlined text-4xl">menu_book</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-2 text-xl font-bold">
                    कर्मकांड (Karmakand)
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                    शास्त्रों के अनुसार दैनिक एवं विशेष वैदिक अनुष्ठानों का प्रामाणिक संपादन।
                    <span className="block mt-2 text-xs opacity-70 italic font-normal">
                      Authentic performance of daily and special Vedic rituals according to scriptures.
                    </span>
                  </p>
                </div>
                <a
                  href="tel:+918449207272"
                  className="saffron-gradient text-on-surface font-bold font-label-md text-label-md py-2 px-6 rounded-lg gold-border uppercase tracking-wider active:scale-95 transition-transform text-center w-full"
                >
                  अभी कॉल करें (CALL NOW)
                </a>
              </div>

              {/* Service 4: Yagya & Jap (Spans 2 columns on desktop) */}
              <div className="md:col-span-2 bg-surface-container p-8 gold-border rounded-lg flex flex-col md:flex-row gap-gutter items-center border-t-4 border-secondary hover:-translate-y-1 transition-transform duration-300">
                <div className="w-full md:w-1/3 h-48 rounded-lg overflow-hidden">
                  <img
                    alt="Vedic Yagya Ritual"
                    className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjxmHZULl_q69jKODec5mRgY4wdAZSK-OZJLreSDF7b6-m4x-Jb6op1IX9s66Mgyqa9MAtTfqEQO8jwolgoQI2baH5SkfEX-ALqpzvxMXj4cgMQY0uXnXVY9V_ooMyxqS6An7GQYUGAG2jAHjSgnxamb6YsTeSSa8oo_egSlmVefZNZDI8TzGRLB7GU5yX5g-xsPTQEFfERB3ULuuhvuvvaehMfky0t43R4Dg_6nzAIwePnBL6lr-zqEuuFggMrz_TrdOtT5_fn1s"
                  />
                </div>
                <div className="w-full md:w-2/3 flex flex-col justify-between h-full py-2">
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-tertiary">
                      <span className="material-symbols-outlined">local_fire_department</span>
                      <h3 className="font-headline-md text-headline-md text-primary font-bold">
                        यज्ञ एवं जप (Yagya &amp; Jap)
                      </h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                      ग्रह शांति और पर्यावरण शुद्धि के लिए पवित्र अग्नि अनुष्ठान और मंत्र जाप। ये अनुष्ठान
                      बाधाओं को दूर करने और शांति लाने के लिए दैवीय ऊर्जा का आह्वान करते हैं।
                      <span className="block mt-2 text-xs opacity-70 italic font-normal">
                        Sacred fire ceremonies and mantra chanting for planetary appeasement and
                        spiritual peace.
                      </span>
                    </p>
                  </div>
                  <a
                    href="tel:+918449207272"
                    className="saffron-gradient text-on-surface font-bold font-label-md text-label-md py-2 px-6 rounded-lg gold-border uppercase tracking-wider active:scale-95 transition-transform text-center inline-block"
                  >
                    अभी कॉल करें (CALL NOW)
                  </a>
                </div>
              </div>

              {/* Service 5: Sarvarisht Nivaran */}
              <div className="bg-surface-container-low p-8 gold-border rounded-lg relative overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-t-4 border-secondary flex flex-col justify-between">
                <div>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0H7CKTZSRMUG_50Q6a4o4z4rDn9JETEKx9hp77lXqOJKu_VRhKKXeiLomBYPPRD-9D0gzyCteDYA_EWsTE-p6LHTBrm28-7Vg_rN5nWPyAxKhWcqcGHNZPT5e_YUCJvWlyUjy3COlAWamIafpMhWpAZR8bbaZ4ux9YQUrtUG-lKY82YPJt40AkPF3XT4XityjC7vzL8g3cnrOfXa-RBKM0gXMqJWQbqnGEeCrQCAlWjy9UFboUotrNgaoZmufzWMeeAzAqBH_fo8"
                      alt="Protection Rituals"
                      className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <div className="mb-4 text-tertiary">
                    <span className="material-symbols-outlined text-4xl">shield</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-2 text-xl font-bold">
                    सर्वारिष्ट निवारण (Sarvarisht Nivaran)
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                    सभी प्रकार के अनिष्ट ग्रहों के प्रभावों को कम करने के लिए विशेष सुरक्षात्मक अनुष्ठान और पाठ।
                    <span className="block mt-2 text-xs opacity-70 italic font-normal">
                      Specialized protection rituals to mitigate negative planetary influences.
                    </span>
                  </p>
                </div>
                <a
                  href="tel:+918449207272"
                  className="saffron-gradient text-on-surface font-bold font-label-md text-label-md py-2 px-6 rounded-lg gold-border uppercase tracking-wider active:scale-95 transition-transform text-center w-full"
                >
                  अभी कॉल करें (CALL NOW)
                </a>
              </div>

              {/* Service 6: Wedding Service */}
              <div className="bg-surface-container-low p-8 gold-border rounded-lg relative overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-t-4 border-secondary flex flex-col justify-between">
                <div>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXBp8HMd5XurCZ6pIPx-FcKaAzy0tJj6v5lS4cZbiXqnK4OdOy8lQUXSye8MmsVcUybgPNRsxLWyYBhTJ0Lh3QQfr29W3pgpunLOdKiOP7xdbRnf-A3NhXKJ1-HAIK-xdHfvbG3MnFJHu9PWepSNNKAVoOZyIIlrYc2C_uG0uyhK4dlyNzHgxjXs3UhEhg2TinpjGL70Ihl4HqJlBZp3ZufSeFuLpdoA-AIvIXwB00Aaa7RkOV6eSJab7V_SsUHwbjkwA3Kr3wJgw"
                      alt="Wedding Service"
                      className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <div className="mb-4 text-tertiary">
                    <span className="material-symbols-outlined text-4xl">celebration</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-2 text-xl font-bold">
                    विवाह संस्कार (Wedding Service)
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                    वैदिक मंत्रों और पारंपरिक रीति-रिवाजों के साथ पवित्र विवाह संस्कार का संपादन।
                    <span className="block mt-2 text-xs opacity-70 italic font-normal">
                      Conducting the Vivaha Sanskar with strict adherence to Vedic mantras and customs.
                    </span>
                  </p>
                </div>
                <a
                  href="tel:+918449207272"
                  className="saffron-gradient text-on-surface font-bold font-label-md text-label-md py-2 px-6 rounded-lg gold-border uppercase tracking-wider active:scale-95 transition-transform text-center w-full"
                >
                  अभी कॉल करें (CALL NOW)
                </a>
              </div>

              {/* Service 7: Mundan */}
              <div className="bg-surface-container-low p-8 gold-border rounded-lg relative overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-t-4 border-secondary flex flex-col justify-between">
                <div>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAa65qi0NCLBRB64YGQtUIEGVQmjuJMZ4wYh9byeh-ZL_-NAppD7ltVQnIcReqNj-GExpXoMTstQN9X4HcqRWXzTb9vQ7F5y57efTrJpEdwM60bv1iInrsl1EdK42xsoX7Glxbsj_g1Kzn-eTKGfz09AShUnRCLauBE09vQT_UsENFt_0WKBZAS6jpzOBDaEzubTlmp26svNrI4IyFLI0pPz20YfT3wUWt9IC-MnZ-e1ymdvIGQHiaBi61_e3OfwD9IB8gWL_kcx8g"
                      alt="Mundan Ceremony"
                      className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <div className="mb-4 text-tertiary">
                    <span className="material-symbols-outlined text-4xl">face</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-2 text-xl font-bold">
                    मुंडन संस्कार (Mundan)
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                    बच्चे की शुद्धि और बौद्धिक विकास सुनिश्चित करने के लिए वैदिक प्रार्थनाओं के साथ प्रथम मुंडन संस्कार।
                    <span className="block mt-2 text-xs opacity-70 italic font-normal">
                      First tonsure ritual performed with prayers for the child's purity and growth.
                    </span>
                  </p>
                </div>
                <a
                  href="tel:+918449207272"
                  className="saffron-gradient text-on-surface font-bold font-label-md text-label-md py-2 px-6 rounded-lg gold-border uppercase tracking-wider active:scale-95 transition-transform text-center w-full"
                >
                  अभी कॉल करें (CALL NOW)
                </a>
              </div>

              {/* Service 8: Janeu (Upanayana) */}
              <div className="bg-surface-container-low p-8 gold-border rounded-lg relative overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-t-4 border-secondary flex flex-col justify-between">
                <div>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlSaaLZhvX-akDqa6fI3rI5qVGJrVHzGO0w9r2wOCaO8uT9emRs7UzJ3scUkWMQEiB5Q_PrcXIQS1ETWYeQSuaHNm0uCLZVBHmcOcwQTQT7sz90fnoHWwG_do5c1PILj41bRjtm1dGWFmz--TGsvkdpAcoCjjTx63gK54IkKzMjbtJ15_Bgus1TQFBfqocPyF-PdWrdxrrvq5rN9n00WkvUh8K2bNYzbV-Q_54e7qEzrusYNK4qhNAKGLKunB_TApYJaIQt8N9ti4"
                      alt="Janeu Sanskar"
                      className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <div className="mb-4 text-tertiary">
                    <span className="material-symbols-outlined text-4xl">architecture</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-2 text-xl font-bold">
                    जनेऊ संस्कार (Janeu Sanskar)
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
                    आध्यात्मिक शिक्षा की शुरुआत और वैदिक अध्ययन में औपचारिक प्रवेश का प्रतीक यज्ञोपवीत संस्कार।
                    <span className="block mt-2 text-xs opacity-70 italic font-normal">
                      Sacred thread ceremony signifying the start of formal spiritual education.
                    </span>
                  </p>
                </div>
                <a
                  href="tel:+918449207272"
                  className="saffron-gradient text-on-surface font-bold font-label-md text-label-md py-2 px-6 rounded-lg gold-border uppercase tracking-wider active:scale-95 transition-transform text-center w-full"
                >
                  अभी कॉल करें (CALL NOW)
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-section-padding bg-surface-container-lowest overflow-hidden">
          <div className="max-w-container-max mx-auto px-margin-mobile">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h3 className="font-headline-lg text-headline-lg text-on-surface mb-2">
                  हमारे संतुष्ट ग्राहक (Client Experiences)
                </h3>
                <p className="text-on-surface-variant">Stories from those who found their direction.</p>
              </div>
              <div className="flex gap-4">
                <button
                  aria-label="Previous Testimonial"
                  className="w-12 h-12 rounded-full border border-outline flex items-center justify-center hover:bg-secondary hover:text-white transition-all cursor-pointer"
                  onClick={() => moveTestimonial(-1)}
                >
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button
                  aria-label="Next Testimonial"
                  className="w-12 h-12 rounded-full border border-outline flex items-center justify-center hover:bg-secondary hover:text-white transition-all cursor-pointer"
                  onClick={() => moveTestimonial(1)}
                >
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
            <div className="relative overflow-hidden w-full">
              <div
                ref={trackRef}
                className="testimonial-track gap-gutter transition-transform duration-500 ease-in-out"
                style={{ display: "flex" }}
              >
                {testimonials.map((t, index) => (
                  <div
                    key={index}
                    className="min-w-full md:min-w-[calc(50%-12px)] bg-white p-10 gold-border shadow-sm italic flex flex-col justify-between flex-shrink-0"
                  >
                    <p className="font-body-lg text-body-lg mb-8 text-on-surface leading-relaxed">
                      {t.text}
                    </p>
                    <div className="flex items-center gap-4 not-italic">
                      <div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center border border-tertiary-container text-secondary font-bold text-lg select-none">
                        {t.author.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-on-surface">{t.author}</p>
                        <p className="text-xs opacity-60">{t.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section className="py-section-padding bg-surface-container-low paper-texture" id="location">
          <div className="max-w-container-max mx-auto px-margin-mobile text-center">
            <div className="mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-on-secondary shadow-lg">
                <span className="material-symbols-outlined text-headline-md" style={{ fontSize: "32px" }}>
                  location_on
                </span>
              </div>
            </div>
            <h3 className="font-headline-lg text-headline-lg text-secondary mb-4">
              &nbsp;Our Location
            </h3>
            <div className="max-w-2xl mx-auto">
              <p className="font-body-lg text-body-lg text-on-surface leading-relaxed font-bold">
                गोरखपुर चौक बनियावाला, प्रेम नगर, देहरादून
                <br />
                <span className="text-on-surface-variant font-normal block mt-1">
                  (Gorakhpur Chowk Baniawala, Prem Nagar, Dehradun)
                </span>
                <span className="inline-flex items-center gap-2 mt-4 text-secondary">
                  <span className="material-symbols-outlined">call</span> +91 84492 07272
                </span>
              </p>
              <div className="mt-8">
                <a
                  href="https://maps.google.com/?q=Gorakhpur+Chowk+Baniawala,+Prem+Nagar,+Dehradun"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-secondary font-bold hover:gap-4 transition-all"
                  id="maps-link"
                >
                  गूगल मैप्स पर देखें (View on Google Maps)
                  <span className="material-symbols-outlined">open_in_new</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-base px-margin-mobile md:px-section-padding flex flex-col md:flex-row justify-between items-center bg-secondary text-on-secondary border-t-2 border-tertiary-container mb-16 md:mb-0">
        <div className="font-headline-md text-headline-md text-on-secondary mb-4 md:mb-0 font-bold">
          Pt. T.D. Kandpal
        </div>
        <div className="flex flex-col items-center md:items-end">
          <p className="font-body-md text-body-md opacity-70 mb-2">
            © 2026 Pt. T.D. Kandpal - Vedic Astrology Services
          </p>
          <div className="flex gap-4">
            <a
              className="text-on-secondary opacity-70 hover:opacity-100 hover:text-tertiary-fixed font-label-md text-label-md transition-all"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="text-on-secondary opacity-70 hover:opacity-100 hover:text-tertiary-fixed font-label-md text-label-md transition-all"
              href="#"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </footer>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 flex justify-around items-center h-16 bg-surface-container-highest border-t-2 border-tertiary shadow-lg">
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-secondary active:scale-90 transition-transform w-1/2 h-full"
          href="tel:+918449207272"
          id="mobile-call-nav"
        >
          <span className="material-symbols-outlined">call</span>
          <span className="font-label-md text-[10px] uppercase font-bold mt-1">
            कॉल करें (Call)
          </span>
        </a>
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-secondary active:scale-90 transition-transform w-1/2 h-full"
          href="https://wa.me/918449207272"
          target="_blank"
          rel="noopener noreferrer"
          id="mobile-whatsapp-nav"
        >
          <span className="material-symbols-outlined">chat</span>
          <span className="font-label-md text-[10px] uppercase font-bold mt-1">
            व्हाट्सएप (WhatsApp)
          </span>
        </a>
      </nav>
    </>
  );
}
