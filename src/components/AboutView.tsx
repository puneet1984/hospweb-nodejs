import { ArrowRight } from 'lucide-react';
import { ABOUT_CHAPTERS, HOSPITAL_INFO, type PageRoute } from '../data/hospitalData';
import { SafeImage } from './SafeImage';

interface AboutViewProps {
  onNavigate: (page: PageRoute) => void;
  onOpenAppointment: () => void;
}

export function AboutView({ onNavigate, onOpenAppointment }: AboutViewProps) {
  return (
    <div className="bg-[#FAFBFD]">
      {/* Page Intro */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-medium text-[#0F5C5C]">
                  About Maheshwari Nursing Home · Founded 1993
                </p>
                <h1 className="font-display text-[clamp(2.1rem,3.6vw,3.25rem)] font-semibold leading-[1.1] tracking-tight text-slate-900 text-balance">
                  Over three decades of compassionate, accessible healthcare in Dewas.
                </h1>
                <p className="text-base sm:text-lg leading-relaxed text-slate-600">
                  Your health is our priority, your comfort is our concern, and your trust is our
                  most valued asset.
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200 grid grid-cols-3 gap-6">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                    1993
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Year Founded</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                    4th
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Hospital in Dewas City</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                    30+ Yrs
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Community Service</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-72 sm:h-96 lg:h-full rounded-2xl overflow-hidden border border-slate-200 bg-[#F1F5F8]">
                <SafeImage
                  src={HOSPITAL_INFO.heroImage}
                  alt="Maheshwari Nursing Home welcoming reception interior"
                  fallbackTitle="Maheshwari Nursing Home"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Story Chapters — Preserving every authentic paragraph from about.php */}
      <section className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-slate-200">
            {ABOUT_CHAPTERS.map((chapter) => (
              <article
                key={chapter.number}
                className="py-10 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
              >
                <div className="md:col-span-4 space-y-1">
                  <p className="text-xs font-semibold text-[#0F5C5C] tabular-nums">
                    {chapter.number}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 leading-snug">
                    {chapter.title}
                  </h2>
                </div>
                <div className="md:col-span-8">
                  <p className="text-base leading-[1.75] text-slate-600">{chapter.body}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Closing Commitment Banner */}
          <div className="mt-16 bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-display text-2xl font-semibold text-slate-900">
                Meet the doctors carrying this legacy forward.
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Two generations of orthopaedic, trauma, gynaecology, and infertility specialists
                serving Dewas under one roof.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onNavigate('team');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F5C5C] hover:bg-[#0A4343] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Meet Our Doctors</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenAppointment}
                className="px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
