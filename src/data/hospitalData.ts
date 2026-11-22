import heroHospitalImg from '../assets/images/hero_hospital_care_1795348431448.jpg';
import specialtyOrthoImg from '../assets/images/specialty_orthopaedics_1795348433008.jpg';
import specialtyGynaeImg from '../assets/images/specialty_gynaecology_1795348432450.jpg';
import facilityDiagnosticsImg from '../assets/images/facility_diagnostics_1795348432450.jpg';

export type PageRoute = 'home' | 'about' | 'services' | 'team' | 'bmw';

export interface Doctor {
  id: string;
  name: string;
  role: string;
  department: 'Orthopaedics & Trauma' | 'Obstetrics, Gynaecology & Infertility';
  qualifications: string[];
  focusAreas: string[];
  photo: string;
  photoBg: 'light' | 'dark' | 'natural';
  photoPosition?: string;
  isMemorial?: boolean;
  memorialNote?: string;
}

export interface Facility {
  id: string;
  number: string;
  title: string;
  category: 'Clinical & Surgical' | 'Diagnostics & Therapy' | '24/7 Support';
  hours: string;
  summary: string;
  highlights: string[];
}

export interface ClinicalProgram {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  leadDoctor: string;
  scheduleNote: string;
  department: string;
  image: string;
  bannerRef?: string;
}

export interface ClinicBanner {
  id: string;
  title: string;
  category: string;
  src: string;
  description: string;
}

export interface BmwCategory {
  id: string;
  code: string;
  binLabel: string;
  swatchClass: string;
  borderClass: string;
  textClass: string;
  wasteTypes: string;
  disposalProtocol: string;
}

export const HOSPITAL_INFO = {
  name: 'Maheshwari Nursing Home',
  tagline: 'Mobility Ensured',
  foundedYear: 1993,
  address: '163 Bhagat Singh Marg, Opp Nagar Nigam, Dewas, MP 455001',
  shortAddress: '163 Bhagat Singh Marg, Dewas, MP',
  mapsUrl: 'https://maps.app.goo.gl/oDY1fSxCcEKFxtLP6',
  phonePrimary: '+91 73543 46361',
  phonePrimaryHref: 'tel:+917354346361',
  phoneSecondary: '+91 78284 85666',
  phoneSecondaryHref: 'tel:+917828485666',
  whatsappNumber: '917828485666',
  whatsappHref: 'https://wa.me/917828485666',
  email: 'contact@ortholife.in',
  emailHref: 'mailto:contact@ortholife.in',
  facebookUrl: 'https://www.facebook.com/maheshwarinursinghome',
  twitterUrl: 'https://twitter.com/mnhdewas',
  logo: '/images/mnh_logo_nobg.png',
  heroImage: heroHospitalImg,
  specialtyOrthoImage: specialtyOrthoImg,
  specialtyGynaeImage: specialtyGynaeImg,
  facilityDiagnosticsImage: facilityDiagnosticsImg,
  opdSchedule: {
    weekdays: 'Mon – Sat · 11:00 AM – 2:00 PM & 6:00 PM – 8:00 PM',
    sunday: 'Sun (Orthopaedics) · 11:00 AM – 1:00 PM · Prior Appointment',
    emergency: '24/7 Emergency, ECG & Ambulance',
  },
} as const;

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-pramod',
    name: 'Dr. Pramod Maheshwari',
    role: 'Co-Founder & Senior Consultant Orthopaedic and Trauma Surgeon',
    department: 'Orthopaedics & Trauma',
    qualifications: [
      'MBBS, D. Orthopaedics',
      'MIP (Australia)',
      'Consultant Orthopaedic & Trauma Surgeon',
    ],
    focusAreas: [
      'Complex Fracture & Trauma Surgery',
      'Joint & Spine Disorders',
      'Arthritis & Degenerative Bone Care',
    ],
    photo: '/images/pramod.jpg',
    photoBg: 'light',
    photoPosition: 'object-top',
  },
  {
    id: 'dr-puneet',
    name: 'Dr. Puneet Maheshwari',
    role: 'Consultant Orthopaedic, Sports Medicine & Rheumatology Specialist',
    department: 'Orthopaedics & Trauma',
    qualifications: [
      'MBBS, MS Orthopedics',
      'ISAKOS Sports Medicine Fellow',
      'Diploma in Rheumatology (EULAR)',
    ],
    focusAreas: [
      'Knee & Hip Joint Replacement',
      'Arthroscopic Knee & Shoulder Surgery',
      'Sports Injuries & Rheumatologic Care',
    ],
    photo: '/images/puneet_nobg.png',
    photoBg: 'light',
    photoPosition: 'object-top',
  },
  {
    id: 'dr-prachi',
    name: 'Dr. Prachi Maheshwari',
    role: 'Consultant Gynaecologist, Infertility & Laparoscopic Surgeon',
    department: 'Obstetrics, Gynaecology & Infertility',
    qualifications: [
      'MBBS, MS Gynaecology',
      'Infertility Consultant & IVF Fellowship',
      'Minimally Invasive Laparoscopic Surgery Fellowship',
    ],
    focusAreas: [
      'Male & Female Infertility Evaluation & IVF',
      'High-Risk Obstetrics & Maternity Care',
      'Cervical Cancer Screening & Laparoscopy',
    ],
    photo: '/images/prachi_BG.jpeg',
    photoBg: 'dark',
    photoPosition: 'object-top',
  },
  {
    id: 'dr-vaijayanti',
    name: 'Late Dr. Vaijayanti Maheshwari',
    role: 'Co-Founder · Consultant Obstetrics and Gynaecology',
    department: 'Obstetrics, Gynaecology & Infertility',
    qualifications: [
      'MBBS, PGDMCH, LLB',
      'Co-Founder (1993)',
      'Consultant Obstetrics & Gynaecology',
    ],
    focusAreas: [
      'Maternal & Women’s Healthcare Pioneer in Dewas',
      'Compassionate Family-Centered Practice',
      'Honored via Bi-Annual Memorial Health Checkup Camps',
    ],
    photo: '/images/vaijayanti.jpg',
    photoBg: 'natural',
    photoPosition: 'object-top',
    isMemorial: true,
    memorialNote:
      'In loving memory of our co-founder, whose warmth and dedication shaped generations of families in Dewas. Free memorial health checkup camps are held in her honor every 21st May and 25th December.',
  },
];

export const FACILITIES: Facility[] = [
  {
    id: 'opd',
    number: '01',
    title: 'OPD (Allopathy)',
    category: 'Clinical & Surgical',
    hours: 'Mon–Sat · 11:00 AM–2:00 PM & 6:00 PM–8:00 PM',
    summary:
      'Walk-in consultations seen on a first-come, first-served basis, with immediate priority for emergencies and senior citizens. Includes coordinated lab investigations, accessible waiting lounges, and dedicated support for critically ill patients.',
    highlights: ['Priority for Seniors & Emergencies', 'Sunday Ortho OPD (11 AM–1 PM)'],
  },
  {
    id: 'operation-theatre',
    number: '02',
    title: 'Minor & Major Operation Theatre',
    category: 'Clinical & Surgical',
    hours: 'Scheduled & Emergency Surgeries',
    summary:
      'Modern, sterile surgical suites equipped for orthopaedic trauma, joint replacement, arthroscopy, infertility procedures, obstetrics, gynaecology, laparoscopic surgery, and general surgery.',
    highlights: ['Orthopaedics & Joint Replacement', 'Laparoscopic & Maternity Surgeries'],
  },
  {
    id: 'inpatient-ward',
    number: '03',
    title: 'Inpatient Ward',
    category: 'Clinical & Surgical',
    hours: '24/7 Nursing Supervision',
    summary:
      'Comfortable, clean inpatient wards for post-operative recovery, clinical observation, and round-the-clock management of medical and surgical cases.',
    highlights: ['Round-the-Clock Nursing Care', 'Family-Centered Recovery'],
  },
  {
    id: 'physiotherapy',
    number: '04',
    title: 'Physiotherapy & Rehabilitation',
    category: 'Diagnostics & Therapy',
    hours: 'OPD Hours & Post-Op Sessions',
    summary:
      'Comprehensive musculoskeletal rehabilitation featuring Microwave Diathermy (MWD), Shortwave Diathermy (SWD), Therapeutic Ultrasound (U/S), TENS, and cervical/lumbar traction units.',
    highlights: ['MWD, SWD, U/S & TENS Modalities', 'Post-Fracture & Joint Rehab'],
  },
  {
    id: 'laboratory',
    number: '05',
    title: 'NABL-Accredited Laboratory',
    category: 'Diagnostics & Therapy',
    hours: 'Daily · Prompt Reporting',
    summary:
      'NABL-accredited diagnostic pathology services staffed by trained phlebotomists for accurate specialized testing and gentle, painless blood sample collection.',
    highlights: ['NABL-Accredited Standards', 'Painless Blood Withdrawal'],
  },
  {
    id: 'radiology',
    number: '06',
    title: 'Digital Radiology / X-Ray',
    category: 'Diagnostics & Therapy',
    hours: 'OPD Hours & Emergency On-Call',
    summary:
      'High-clarity digital X-ray imaging supporting rapid fracture diagnosis, joint assessment, and chest/orthopaedic evaluations during OPD and emergency hours.',
    highlights: ['High-Resolution Digital X-Ray', 'Rapid Orthopaedic Triage'],
  },
  {
    id: 'ecg',
    number: '07',
    title: '24/7 ECG Services',
    category: 'Diagnostics & Therapy',
    hours: '24 Hours · 7 Days',
    summary:
      'Continuous electrocardiography performed by trained clinical staff for immediate cardiac evaluation, pre-operative clearance, and emergency assessment.',
    highlights: ['Available Round the Clock', 'Trained Clinical Technicians'],
  },
  {
    id: 'pharmacy',
    number: '08',
    title: 'In-House Pharmacy',
    category: '24/7 Support',
    hours: 'Open During OPD Hours',
    summary:
      'Authentic, quality-assured branded medicines stocked conveniently on-site so patients can begin prescribed treatments without delay.',
    highlights: ['Authentic Branded Medicines', 'Direct Prescription Fulfillment'],
  },
  {
    id: 'ambulance',
    number: '09',
    title: '24/7 Ambulance Services',
    category: '24/7 Support',
    hours: '24 Hours · Local & Tertiary Transfer',
    summary:
      'Reliable round-the-clock patient transport equipped for both local Dewas pickups and safe inter-city transfers to tertiary care centers.',
    highlights: ['24/7 Dispatch Readiness', 'Local & Tertiary Transfers'],
  },
  {
    id: 'additional-support',
    number: '10',
    title: 'Cashless Insurance & Infrastructure',
    category: '24/7 Support',
    hours: 'Continuous Facility Support',
    summary:
      'Cashless hospitalization tie-ups with major health insurance providers, backed by 24-hour generator and inverter power continuity along with internet and documentation support.',
    highlights: ['Cashless Insurance Support', '24-Hour Generator & Inverter Backup'],
  },
];

export const CLINICAL_PROGRAMS: ClinicalProgram[] = [
  {
    id: 'orthopaedics-roof',
    kicker: 'Orthopaedics & Mobility',
    title: 'All Orthopaedic Surgeries Under One Roof',
    subtitle: 'Joint Replacement · Arthroscopy · Trauma & Rheumatology',
    description:
      'From complex fracture fixation and spine care to knee and hip replacement, arthroscopic sports injury reconstruction, and EULAR-trained rheumatology management—delivered by two generations of orthopaedic specialists.',
    leadDoctor: 'Dr. Pramod Maheshwari & Dr. Puneet Maheshwari',
    scheduleNote: 'Mon–Sat OPD & Sunday Orthopaedic OPD (11 AM–1 PM)',
    department: 'Orthopaedics & Trauma',
    image: specialtyOrthoImg,
    bannerRef: '/banners/5ortho.png',
  },
  {
    id: 'infertility-ivf',
    kicker: 'Women’s Health & Fertility',
    title: 'Compassionate Infertility Care for Women & Men',
    subtitle: 'IVF Consultation · Laparoscopic Fertility Surgery · Antenatal Care',
    description:
      'Personalized, confidential fertility evaluation and evidence-based treatment plans for couples, combining IVF fellowship expertise with minimally invasive laparoscopic diagnostics and supportive maternal care.',
    leadDoctor: 'Dr. Prachi Maheshwari',
    scheduleNote: 'Mon–Sat · 11:00 AM–2:00 PM & 6:00 PM–8:00 PM',
    department: 'Obstetrics, Gynaecology & Infertility',
    image: specialtyGynaeImg,
    bannerRef: '/banners/4infertility.png',
  },
  {
    id: 'cervical-screening',
    kicker: 'Preventive Gynaecology',
    title: 'Cervical Cancer Screening & HPV Vaccination',
    subtitle: 'Early Detection · Preventive Counselling · Women’s Wellness',
    description:
      'Cervical cancer is preventable and highly curable when detected early. Consult our gynaecology specialist for routine screening, Pap smears, HPV vaccination guidance, and adolescent wellness.',
    leadDoctor: 'Dr. Prachi Maheshwari',
    scheduleNote: 'Available During Regular OPD Hours',
    department: 'Obstetrics, Gynaecology & Infertility',
    image: facilityDiagnosticsImg,
    bannerRef: '/banners/2cervical%20cancer.png',
  },
  {
    id: 'sunday-ortho-opd',
    kicker: 'Weekend Convenience',
    title: 'Sunday Orthopaedics OPD — Care Without Missing Work',
    subtitle: 'Dedicated Sunday Consultations · 11:00 AM to 1:00 PM',
    description:
      'Designed for working professionals and families who need specialist evaluation for joint pain, arthritis, back pain, or sports injuries without disrupting weekday commitments. Available by prior appointment.',
    leadDoctor: 'Orthopaedics Department',
    scheduleNote: 'Every Sunday · 11:00 AM – 1:00 PM (Prior Appointment Only)',
    department: 'Orthopaedics & Trauma',
    image: heroHospitalImg,
    bannerRef: '/banners/7sunday%20opd.png',
  },
];

export const CLINIC_BANNERS: ClinicBanner[] = [
  {
    id: 'banner-hospital',
    title: 'Hospital Overview & Facilities (Hindi)',
    category: 'General Overview',
    src: '/banners/3hospital.png',
    description: 'Over 30 years of affordable, quality healthcare in Dewas — complete facility summary and doctor directory.',
  },
  {
    id: 'banner-camp',
    title: 'Annual Memorial Health Checkup Camp',
    category: 'Community Outreach',
    src: '/banners/1camp.png',
    description: 'Held every 21st May and 25th December in loving memory of Late Dr. Vaijayanti Maheshwari.',
  },
  {
    id: 'banner-ortho',
    title: 'All Orthopaedic Surgeries Under One Roof',
    category: 'Orthopaedics',
    src: '/banners/5ortho.png',
    description: 'Comprehensive bone, joint, trauma, and spine surgical services by Dr. Pramod and Dr. Puneet Maheshwari.',
  },
  {
    id: 'banner-infertility',
    title: 'Infertility Treatment for Women and Men',
    category: 'Fertility Care',
    src: '/banners/4infertility.png',
    description: 'Specialized male and female infertility evaluation and IVF guidance by Dr. Prachi Maheshwari.',
  },
  {
    id: 'banner-cervical',
    title: 'Cervical Cancer Prevention & HPV Vaccine',
    category: 'Preventive Care',
    src: '/banners/2cervical%20cancer.png',
    description: 'Early screening and HPV vaccination awareness led by Dr. Prachi Maheshwari.',
  },
  {
    id: 'banner-yoga',
    title: 'Pregnancy Yoga & Maternal Fitness',
    category: 'Maternity Wellness',
    src: '/banners/6pregancy%20yoga.png',
    description: 'Guided prenatal fitness and wellness support for expectant mothers.',
  },
  {
    id: 'banner-sunday',
    title: 'Sunday Orthopaedics OPD Schedule',
    category: 'OPD Notice',
    src: '/banners/7sunday%20opd.png',
    description: 'Sunday Orthopaedics OPD from 11:00 AM to 1:00 PM with prior appointment.',
  },
];

export const ABOUT_CHAPTERS = [
  {
    number: '01',
    title: 'A Legacy of Compassionate Care',
    body: 'Founded in 1993 by the visionary couple Dr. Pramod Maheshwari and Late Dr. Vaijayanti Maheshwari, Maheshwari Nursing Home stands as a beacon of healthcare excellence in Dewas city. As the fourth hospital established in our community, we have grown alongside the families we serve, nurturing a reputation for compassionate, personalized care.',
  },
  {
    number: '02',
    title: 'Family-Centered Approach',
    body: 'At Maheshwari Nursing Home, we believe that healing goes beyond medical treatments. Our family-run institution prides itself on forging personal connections with every patient who walks through our doors. We understand that each individual’s journey to health is unique, and we are committed to being there every step of the way.',
  },
  {
    number: '03',
    title: 'Our Mission: Quality Care for All',
    body: 'Our mission is simple yet profound: to provide high-quality healthcare at an affordable price. We firmly believe that excellent medical care should be accessible to everyone in our community. This commitment drives us to continually innovate and improve, ensuring that we offer modern treatments while maintaining affordability.',
  },
  {
    number: '04',
    title: 'A Pillar of the Community',
    body: 'For over three decades, Maheshwari Nursing Home has been an integral part of Dewas city’s healthcare landscape. We have grown with our community, adapting to its changing needs while staying true to our core values of compassion, excellence, and accessibility.',
  },
  {
    number: '05',
    title: 'Looking to the Future',
    body: 'As we continue to serve Dewas and the surrounding areas, we remain dedicated to our founding principles. We are not just treating patients; we are building lasting relationships, fostering trust, and contributing to the overall health and well-being of our community.',
  },
];

export const BMW_CATEGORIES: BmwCategory[] = [
  {
    id: 'yellow',
    code: 'Category 01 · Yellow Bag',
    binLabel: 'Yellow — Incineration / Deep Burial',
    swatchClass: 'bg-amber-400',
    borderClass: 'border-amber-200',
    textClass: 'text-amber-900',
    wasteTypes:
      'Human anatomical waste, soiled cotton dressings, plaster casts, expired or discarded medicines, and clinical microbiology waste.',
    disposalProtocol:
      'Collected in non-chlorinated yellow plastic bags and handed over to authorized Common Bio-Medical Waste Treatment Facility (CBWTF) for incineration or plasma pyrolysis.',
  },
  {
    id: 'red',
    code: 'Category 02 · Red Bag',
    binLabel: 'Red — Contaminated Recyclables',
    swatchClass: 'bg-rose-600',
    borderClass: 'border-rose-200',
    textClass: 'text-rose-900',
    wasteTypes:
      'Contaminated recyclable plastic items including IV tubing, catheters, urine bags, syringes without needles, and vacutainers.',
    disposalProtocol:
      'Segregated in non-chlorinated red bags for autoclaving/microwaving followed by shredding and authorized recycling.',
  },
  {
    id: 'white',
    code: 'Category 03 · White Container',
    binLabel: 'White (Translucent) — Metal Sharps',
    swatchClass: 'bg-slate-200',
    borderClass: 'border-slate-300',
    textClass: 'text-slate-900',
    wasteTypes:
      'Needles, syringes with fixed needles, scalpel blades, surgical needles, and sharp metal instruments capable of causing puncture injuries.',
    disposalProtocol:
      'Stored in puncture-proof, leak-proof, tamper-proof white translucent containers for dry heat sterilization and encapsulation.',
  },
  {
    id: 'blue',
    code: 'Category 04 · Blue Container',
    binLabel: 'Blue — Glassware & Implants',
    swatchClass: 'bg-sky-600',
    borderClass: 'border-sky-200',
    textClass: 'text-sky-900',
    wasteTypes:
      'Broken or discarded glass vials, ampoules (excluding cytotoxic glass), and metallic orthopaedic body implants.',
    disposalProtocol:
      'Collected in puncture-proof cardboard boxes with blue colored markings for disinfection and authorized recycling.',
  },
];
