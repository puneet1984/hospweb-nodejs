import { useState, useEffect, useCallback } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  MessageCircle,
  MapPin,
  Images,
  CheckCircle2,
} from 'lucide-react';
import {
  HOSPITAL_INFO,
  CLINICAL_PROGRAMS,
  DOCTORS,
  type PageRoute,
} from '../data/hospitalData';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  onNavigate: (page: PageRoute) => void;
  onOpenAppointment: (defaultDepartment?: string, defaultDoctor?: string) => void;
  onOpenBanners: (initialIndex?: number) => void;
}

export function HomeView({
  onNavigate,
  onOpenAppointment,
  onOpenBanners,
}: HomeViewProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Inline quick callback form state
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackDepartment, setCallbackDepartment] = useState('Orthopaedics & Trauma');
  const [callbackError, setCallbackError] = useState('');
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);

  const totalSlides = CLINICAL_PROGRAMS.length;

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const currentProgram = CLINICAL_PROGRAMS[activeSlide];

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = callbackPhone.replace(/\D/g, '');
    if (!callbackName.trim() || callbackName.trim().length < 2) {
      setCallbackError('Please enter the patient’s full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setCallbackError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setCallbackError('');
    setCallbackSubmitted(true);
  };

  return (
    <div>
      {/* HERO SECTION — Balanced 2-column editorial split */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div className="space-y-6">
                <p className="text-sm font-medium text-[#0F5C5C] tracking-tight">
                  Established 1993 · Dewas, Madhya Pradesh · {HOSPITAL_INFO.tagline}
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4vw,3.6rem)] font-semibold leading-[1.08] tracking-tight text-slate-900 text-balance">
                  Trusted orthopaedic and women’s healthcare for three generations.
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
                  A family-run multi-specialty hospital combining modern joint replacement, trauma
                  surgery, sports medicine, maternity, and infertility care at affordable costs in
                  the heart of Dewas.
                </p>
              </div>

              <div className="pt-8 space-y-6">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenAppointment()}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0F5C5C] hover:bg-[#0A4343] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F5C5C]"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={HOSPITAL_INFO.phonePrimaryHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors duration-150 whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#0F5C5C]" aria-hidden="true" />
                    <span>{HOSPITAL_INFO.phonePrimary}</span>
                  </a>
                </div>

                {/* Quiet inline credibility markers (zero pills) */}
                <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-500">
                  <span className="font-medium text-slate-700 tabular-nums">30+ Years in Dewas</span>
                  <span aria-hidden="true">·</span>
                  <span>NABL-Accredited Lab</span>
                  <span aria-hidden="true">·</span>
                  <span>Cashless Insurance Supported</span>
                  <span aria-hidden="true">·</span>
                  <span>24/7 Emergency &amp; ECG</span>
                </div>
              </div>
            </div>

            {/* Right Editorial Visual Column */}
            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[360px] rounded-2xl overflow-hidden border border-slate-200/80 bg-[#F1F5F8]">
                <SafeImage
                  src={HOSPITAL_INFO.heroImage}
                  alt="Sunlit reception and patient consultation lounge at Maheshwari Nursing Home"
                  fallbackTitle="Maheshwari Nursing Home"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-6 sm:p-7">
                  <p className="text-xs font-medium text-slate-200">
                    163 Bhagat Singh Marg · Opp. Nagar Nigam, Dewas
                  </p>
                  <p className="font-display text-lg sm:text-xl text-white mt-1">
                    Walk-in OPD with priority care for emergencies &amp; senior citizens.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FULL-WIDTH 4-COLUMN ESSENTIAL SCHEDULE & ACCESS STRIP */}
          <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">Weekday OPD (Mon – Sat)</p>
              <p className="text-sm font-semibold text-slate-900 tabular-nums">
                11:00 AM – 2:00 PM &amp; 6:00 PM – 8:00 PM
              </p>
              <p className="text-xs text-slate-500">Walk-ins welcome · Senior citizen priority</p>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">Sunday Orthopaedics OPD</p>
              <p className="text-sm font-semibold text-slate-900 tabular-nums">
                11:00 AM – 1:00 PM
              </p>
              <p className="text-xs text-slate-500">By prior appointment only</p>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">Emergency, ECG &amp; Ambulance</p>
              <p className="text-sm font-semibold text-slate-900 tabular-nums">
                Open 24 Hours · 7 Days
              </p>
              <p className="text-xs text-slate-500">Local &amp; tertiary transfer ambulance</p>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">Direct WhatsApp &amp; Directions</p>
              <div className="flex items-center gap-4 pt-0.5 text-sm font-semibold">
                <a
                  href={HOSPITAL_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0F5C5C] hover:text-[#0A4343] underline decoration-[#0F5C5C]/40 underline-offset-4"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Desk</span>
                </a>
                <a
                  href={HOSPITAL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-950 underline decoration-slate-300 underline-offset-4"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Map</span>
                </a>
              </div>
              <p className="text-xs text-slate-500 tabular-nums">
                Helpline: {HOSPITAL_INFO.phoneSecondary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE CLINICAL SPECIALTIES — Asymmetric Editorial Bento Grid */}
      <section className="py-16 sm:py-24 bg-[#FAFBFD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-[#0F5C5C]">Core Departments</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                Specialized surgical precision paired with everyday family care.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F5C5C] hover:text-[#0A4343] whitespace-nowrap cursor-pointer group self-start md:self-auto"
            >
              <span>Explore all 10 hospital facilities</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Marquee Card 1 — Orthopaedics (col-span-7) */}
            <article className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col">
              <div className="aspect-[16/9] bg-[#F1F5F8] overflow-hidden">
                <SafeImage
                  src={HOSPITAL_INFO.specialtyOrthoImage}
                  alt="Orthopaedic physiotherapy and mobility rehabilitation suite"
                  fallbackTitle="Orthopaedics & Rehabilitation"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-slate-500">
                    01 · Orthopaedics, Trauma &amp; Sports Medicine
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-slate-900">
                    Joint Replacement, Arthroscopy &amp; Trauma Care
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                    Comprehensive treatment for fractures, knee and hip joint replacements, sports
                    ligament injuries, spine pain, and rheumatologic arthritis—supported by
                    dedicated physiotherapy (MWD, SWD, ultrasound, TENS, and traction).
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    Led by Dr. Pramod &amp; Dr. Puneet Maheshwari
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenAppointment('Orthopaedics & Trauma')}
                    className="text-sm font-semibold text-[#0F5C5C] hover:text-[#0A4343] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Book Ortho Visit</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            {/* Right Stack — Gynaecology & Diagnostics (col-span-5) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <article className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex-1 flex flex-col">
                <div className="aspect-[16/10] bg-[#F1F5F8] overflow-hidden">
                  <SafeImage
                    src={HOSPITAL_INFO.specialtyGynaeImage}
                    alt="Women's health, maternity, and infertility consultation suite"
                    fallbackTitle="Obstetrics, Gynaecology & Infertility"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <p className="text-xs font-medium text-slate-500">
                      02 · Obstetrics, Gynaecology &amp; Fertility
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
                      Maternity, IVF &amp; Laparoscopic Gynaecology
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      Antenatal care, safe deliveries, male and female infertility evaluation,
                      minimally invasive laparoscopic surgery, cervical cancer screening, and
                      pregnancy wellness guidance.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">Led by Dr. Prachi Maheshwari</span>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenAppointment(
                          'Obstetrics, Gynaecology & Infertility',
                          'Dr. Prachi Maheshwari',
                        )
                      }
                      className="text-sm font-semibold text-[#0F5C5C] hover:text-[#0A4343] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Consult</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>

              <article className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-500">
                    03 · Diagnostics, Pharmacy &amp; 24/7 Emergency
                  </p>
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    NABL Lab, Digital X-Ray &amp; Round-the-Clock Support
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    On-site digital radiology, painless NABL-accredited lab testing, 24/7 ECG,
                    in-house pharmacy, ambulance transfers, and cashless insurance support under one
                    roof.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('services');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-sm font-semibold text-[#0F5C5C] hover:text-[#0A4343] inline-flex items-center gap-1.5 self-start cursor-pointer"
                >
                  <span>View complete facility directory</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CLINICAL PROGRAMS & HOSPITAL NOTICES CAROUSEL */}
      <section
        className="py-16 sm:py-24 bg-white border-y border-slate-200/80"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-sm font-medium text-[#0F5C5C]">Hospital Programs &amp; Announcements</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                Focused clinical initiatives for every stage of life.
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBanners(0)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-700 bg-[#F1F5F8] hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Images className="w-4 h-4 text-[#0F5C5C]" aria-hidden="true" />
                <span>View Clinic Notice Posters (7)</span>
              </button>
            </div>
          </div>

          {/* Interactive Program Spotlight Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-slate-200 overflow-hidden bg-[#FAFBFD]">
            <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] bg-slate-100">
              <SafeImage
                src={currentProgram.image}
                alt={currentProgram.title}
                fallbackTitle={currentProgram.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                  <span className="font-medium text-[#0F5C5C]">{currentProgram.kicker}</span>
                  <span className="tabular-nums">
                    0{activeSlide + 1} / 0{totalSlides}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 leading-snug text-balance">
                  {currentProgram.title}
                </h3>

                <p className="text-xs sm:text-sm font-medium text-slate-500">
                  {currentProgram.subtitle}
                </p>

                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  {currentProgram.description}
                </p>

                <div className="pt-3 space-y-1 text-xs sm:text-sm text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-800">Specialist: </span>
                    {currentProgram.leadDoctor}
                  </p>
                  <p className="tabular-nums">
                    <span className="font-semibold text-slate-800">Schedule: </span>
                    {currentProgram.scheduleNote}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onOpenAppointment(currentProgram.department)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F5C5C] hover:bg-[#0A4343] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Schedule for this Program</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous clinical program"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next clinical program"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Segmented Program Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Clinical Programs"
            className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {CLINICAL_PROGRAMS.map((program, index) => {
              const isSelected = index === activeSlide;
              return (
                <button
                  key={program.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveSlide(index)}
                  className={`text-left px-4 py-3.5 rounded-xl border transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#ECF4F4] border-[#0F5C5C]/40 text-slate-900'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  <span className="block text-xs font-medium text-[#0F5C5C] tabular-nums">
                    0{index + 1} · {program.kicker}
                  </span>
                  <span className="block text-sm font-semibold mt-0.5 truncate">
                    {program.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* DOCTORS PREVIEW — Real portraits with respectful tribute */}
      <section className="py-16 sm:py-24 bg-[#FAFBFD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-[#0F5C5C]">Our Medical Team</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                Experienced specialists rooted in Dewas.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('team');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F5C5C] hover:text-[#0A4343] whitespace-nowrap cursor-pointer self-start md:self-auto"
            >
              <span>View full doctor credentials</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DOCTORS.map((doc) => (
              <article
                key={doc.id}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col"
              >
                <div
                  className={`aspect-[4/4.3] overflow-hidden ${
                    doc.photoBg === 'dark'
                      ? 'bg-slate-950'
                      : doc.photoBg === 'light'
                        ? 'bg-[#F3F5F8]'
                        : 'bg-stone-100'
                  }`}
                >
                  <SafeImage
                    src={doc.photo}
                    alt={doc.name}
                    fallbackTitle={doc.name}
                    className={`w-full h-full object-cover ${doc.photoPosition ?? 'object-top'}`}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[#0F5C5C]">
                      {doc.isMemorial ? 'Co-Founder · In Loving Memory' : doc.department}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      {doc.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {doc.qualifications.join(' · ')}
                    </p>
                  </div>

                  {!doc.isMemorial ? (
                    <button
                      type="button"
                      onClick={() => onOpenAppointment(doc.department, doc.name)}
                      className="pt-3 border-t border-slate-100 text-xs font-semibold text-slate-800 hover:text-[#0F5C5C] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Book with {doc.name.split(' ')[0]} {doc.name.split(' ')[1]}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <p className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                      Founding Legacy · Est. 1993
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ANNUAL MEMORIAL HEALTH CHECKUP CAMP BAND */}
      <section className="py-14 sm:py-16 bg-[#0F5C5C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs sm:text-sm font-medium text-[#99F6E4]">
                In Sweet Memory of Late Dr. Vaijayanti Maheshwari · Annual Community Service
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white text-balance">
                Health Checkup Camp — Every 21st May &amp; 25th December
              </h2>
              <p className="text-sm sm:text-base text-slate-100/90 leading-relaxed max-w-3xl">
                Covering pregnancy and gynaecological care, infertility guidance, adolescent girls
                counselling, joint pain, back pain, rheumatology disorders, and fractures &amp;
                trauma with our full specialist team.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => onOpenBanners(1)}
                className="px-5 py-3 text-sm font-semibold text-[#0F5C5C] bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                View Camp Poster
              </button>
              <a
                href={HOSPITAL_INFO.phonePrimaryHref}
                className="px-5 py-3 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap tabular-nums"
              >
                Call Desk
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* VISIT & QUICK APPOINTMENT REQUEST SECTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-medium text-[#0F5C5C]">Visit or Reach Us</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                  Conveniently located opposite Nagar Nigam, Dewas.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Walk in during regular OPD hours or request a callback from our reception desk for
                  planned consultations, Sunday Orthopaedics OPD, or diagnostic appointments.
                </p>
              </div>

              <div className="space-y-4 pt-2 text-sm">
                <div className="pb-4 border-b border-slate-200">
                  <p className="text-xs font-medium text-slate-500">Address</p>
                  <p className="font-medium text-slate-900 mt-1">{HOSPITAL_INFO.address}</p>
                  <a
                    href={HOSPITAL_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5C5C] hover:text-[#0A4343] mt-2 underline underline-offset-4"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">Reception &amp; Appointments</p>
                    <a
                      href={HOSPITAL_INFO.phonePrimaryHref}
                      className="block font-semibold text-slate-900 hover:text-[#0F5C5C] mt-1 tabular-nums"
                    >
                      {HOSPITAL_INFO.phonePrimary}
                    </a>
                    <a
                      href={HOSPITAL_INFO.phoneSecondaryHref}
                      className="block font-semibold text-slate-900 hover:text-[#0F5C5C] mt-0.5 tabular-nums"
                    >
                      {HOSPITAL_INFO.phoneSecondary}
                    </a>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Email &amp; WhatsApp</p>
                    <a
                      href={HOSPITAL_INFO.emailHref}
                      className="block font-semibold text-slate-900 hover:text-[#0F5C5C] mt-1"
                    >
                      {HOSPITAL_INFO.email}
                    </a>
                    <a
                      href={HOSPITAL_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block font-semibold text-[#0F5C5C] hover:text-[#0A4343] mt-0.5"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Clean Callback Request Form */}
            <div className="lg:col-span-7 bg-[#FAFBFD] rounded-2xl border border-slate-200 p-6 sm:p-9">
              {callbackSubmitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#ECF4F4] text-[#0F5C5C] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-slate-900">
                    Callback Request Received
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-slate-900">{callbackName}</span>.
                    Our patient desk will reach out on{' '}
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {callbackPhone}
                    </span>{' '}
                    regarding {callbackDepartment}. For urgent needs, please call{' '}
                    <span className="tabular-nums">{HOSPITAL_INFO.phonePrimary}</span> directly.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={`${HOSPITAL_INFO.whatsappHref}?text=${encodeURIComponent(
                        `Hello Maheshwari Nursing Home, I am ${callbackName} (${callbackPhone}) requesting an appointment in ${callbackDepartment}.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F5C5C] hover:bg-[#0A4343] rounded-lg transition-colors"
                    >
                      Send via WhatsApp Now
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setCallbackSubmitted(false);
                        setCallbackName('');
                        setCallbackPhone('');
                      }}
                      className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCallbackSubmit} noValidate className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-semibold text-slate-900">
                      Request an OPD Callback
                    </h3>
                    <p className="text-sm text-slate-600">
                      Leave your details and our reception will confirm your preferred slot.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="quick-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Patient Name
                      </label>
                      <input
                        id="quick-name"
                        type="text"
                        required
                        value={callbackName}
                        onChange={(e) => setCallbackName(e.target.value)}
                        placeholder="e.g., Rajesh Sharma"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5C5C]/30 focus:border-[#0F5C5C]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="quick-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Mobile Number
                      </label>
                      <input
                        id="quick-phone"
                        type="tel"
                        required
                        value={callbackPhone}
                        onChange={(e) => setCallbackPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F5C5C]/30 focus:border-[#0F5C5C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quick-dept"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Department
                    </label>
                    <select
                      id="quick-dept"
                      value={callbackDepartment}
                      onChange={(e) => setCallbackDepartment(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F5C5C]/30 focus:border-[#0F5C5C]"
                    >
                      <option value="Orthopaedics & Trauma">
                        Orthopaedics, Trauma &amp; Joint Replacement
                      </option>
                      <option value="Sports Medicine & Rheumatology">
                        Sports Medicine &amp; Rheumatology
                      </option>
                      <option value="Obstetrics, Gynaecology & Infertility">
                        Obstetrics, Gynaecology &amp; Infertility / IVF
                      </option>
                      <option value="Sunday Orthopaedics OPD">
                        Sunday Orthopaedics OPD (11 AM – 1 PM)
                      </option>
                      <option value="Physiotherapy & Diagnostics">
                        Physiotherapy, Digital X-Ray &amp; NABL Lab
                      </option>
                    </select>
                  </div>

                  {callbackError && (
                    <p role="alert" className="text-xs font-medium text-rose-700">
                      {callbackError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-500">
                      Walk-in patients are also seen Mon–Sat without prior booking.
                    </p>
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-semibold text-white bg-[#0F5C5C] hover:bg-[#0A4343] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Request Callback
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
