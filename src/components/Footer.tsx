import { MapPin, Phone, Mail, MessageCircle, ExternalLink } from 'lucide-react';
import { HOSPITAL_INFO, type PageRoute } from '../data/hospitalData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenAppointment: () => void;
}

export function Footer({ onNavigate, onOpenAppointment }: FooterProps) {
  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Address */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={HOSPITAL_INFO.logo}
                alt="Maheshwari Nursing Home Logo"
                referrerPolicy="no-referrer"
                className="w-9 h-9 object-contain bg-white/95 rounded-lg p-1"
              />
              <div>
                <p className="font-display text-lg font-semibold text-white tracking-tight">
                  {HOSPITAL_INFO.name}
                </p>
                <p className="text-xs text-slate-400">
                  {HOSPITAL_INFO.tagline} · Serving Dewas Since {HOSPITAL_INFO.foundedYear}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              A family-run multi-specialty nursing home dedicated to compassionate orthopaedic,
              maternity, gynaecology, infertility, and 24/7 emergency care in Dewas.
            </p>
            <a
              href={HOSPITAL_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2.5 text-sm text-slate-200 hover:text-white transition-colors group"
            >
              <MapPin className="w-4 h-4 mt-0.5 text-[#5EEAD4] shrink-0" aria-hidden="true" />
              <span className="underline decoration-slate-600 underline-offset-4 group-hover:decoration-white">
                {HOSPITAL_INFO.address}
              </span>
            </a>
          </div>

          {/* Column 2: Site Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-semibold text-white tracking-wide">Hospital</h2>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About Us' },
                  { id: 'services', label: 'Services & Facilities' },
                  { id: 'team', label: 'Medical Team' },
                  { id: 'bmw', label: 'BMW Compliance' },
                ] as { id: PageRoute; label: string }[]
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: OPD Schedule */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-sm font-semibold text-white tracking-wide">OPD & Emergency</h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-slate-400 text-xs">Monday – Saturday</dt>
                <dd className="text-slate-100 tabular-nums mt-0.5">
                  11:00 AM – 2:00 PM &amp; 6:00 PM – 8:00 PM
                </dd>
              </div>
              <div>
                <dt className="text-slate-400 text-xs">Sunday Orthopaedics OPD</dt>
                <dd className="text-slate-100 tabular-nums mt-0.5">
                  11:00 AM – 1:00 PM (Prior Appointment)
                </dd>
              </div>
              <div>
                <dt className="text-slate-400 text-xs">Emergency &amp; Ambulance</dt>
                <dd className="text-slate-100 mt-0.5">Open 24 Hours, 7 Days</dd>
              </div>
            </dl>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-sm font-semibold text-white tracking-wide">Patient Desk</h2>
            <div className="space-y-2.5 text-sm">
              <a
                href={HOSPITAL_INFO.phonePrimaryHref}
                className="flex items-center gap-2.5 text-slate-200 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                <span>{HOSPITAL_INFO.phonePrimary}</span>
              </a>
              <a
                href={HOSPITAL_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-200 hover:text-white transition-colors tabular-nums"
              >
                <MessageCircle className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                <span>WhatsApp: {HOSPITAL_INFO.phoneSecondary}</span>
              </a>
              <a
                href={HOSPITAL_INFO.emailHref}
                className="flex items-center gap-2.5 text-slate-200 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#5EEAD4] shrink-0" aria-hidden="true" />
                <span>{HOSPITAL_INFO.email}</span>
              </a>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenAppointment}
                className="px-4 py-2 text-xs font-semibold text-slate-950 bg-white hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              >
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>

        {/* Quiet bottom legal & social bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {HOSPITAL_INFO.name}, Dewas. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={HOSPITAL_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>Facebook</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={HOSPITAL_INFO.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>Twitter / X</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={HOSPITAL_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>Directions</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
