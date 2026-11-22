import { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { FACILITIES, HOSPITAL_INFO, type Facility } from '../data/hospitalData';
import { SafeImage } from './SafeImage';

interface ServicesViewProps {
  onOpenAppointment: (defaultDepartment?: string) => void;
}

type CategoryFilter = 'All' | Facility['category'];

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'All', label: 'All Facilities (10)' },
  { id: 'Clinical & Surgical', label: 'Clinical & Surgical' },
  { id: 'Diagnostics & Therapy', label: 'Diagnostics & Therapy' },
  { id: '24/7 Support', label: '24/7 Support' },
];

export function ServicesView({ onOpenAppointment }: ServicesViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const filteredFacilities =
    selectedCategory === 'All'
      ? FACILITIES
      : FACILITIES.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-[#FAFBFD]">
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-medium text-[#0F5C5C]">
                  Services &amp; Infrastructure · Maheshwari Nursing Home
                </p>
                <h1 className="font-display text-[clamp(2.1rem,3.6vw,3.25rem)] font-semibold leading-[1.1] tracking-tight text-slate-900 text-balance">
                  Complete outpatient, surgical, diagnostic, and 24/7 support facilities.
                </h1>
                <p className="text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl">
                  Every essential diagnostic, surgical, physiotherapy, and emergency service
                  coordinated seamlessly under one roof so patients receive timely care without
                  unnecessary referrals.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenAppointment()}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F5C5C] hover:bg-[#0A4343] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={HOSPITAL_INFO.phonePrimaryHref}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#0F5C5C]" aria-hidden="true" />
                  <span>Emergency: {HOSPITAL_INFO.phonePrimary}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-64 sm:h-80 lg:h-full rounded-2xl overflow-hidden border border-slate-200 bg-[#F1F5F8]">
                <SafeImage
                  src={HOSPITAL_INFO.facilityDiagnosticsImage}
                  alt="Modern diagnostic radiology and clinical facility"
                  fallbackTitle="Diagnostics & Clinical Care"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Directory of all 10 Facilities */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Segmented Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              Facility Directory
            </h2>
            <div
              role="tablist"
              aria-label="Filter facilities by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start sm:self-auto"
            >
              {FILTER_TABS.map((tab) => {
                const active = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredFacilities.map((facility) => (
              <article
                key={facility.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                    <span className="font-semibold text-[#0F5C5C] tabular-nums">
                      {facility.number} · {facility.category}
                    </span>
                    <span className="tabular-nums text-right">{facility.hours}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
                    {facility.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                    {facility.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500">
                  {facility.highlights.map((hl, idx) => (
                    <span key={hl} className="inline-flex items-center gap-4">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{hl}</span>
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
