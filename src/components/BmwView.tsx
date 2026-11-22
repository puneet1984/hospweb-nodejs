import { ShieldCheck, FileText, Mail, Phone } from 'lucide-react';
import { BMW_CATEGORIES, HOSPITAL_INFO } from '../data/hospitalData';

export function BmwView() {
  return (
    <div className="bg-[#FAFBFD]">
      {/* Intro */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-medium text-[#0F5C5C]">
            Statutory Compliance · Bio-Medical Waste Management
          </p>
          <h1 className="font-display text-[clamp(2.1rem,3.6vw,3.25rem)] font-semibold leading-[1.1] tracking-tight text-slate-900 max-w-3xl text-balance">
            Safe segregation and responsible disposal of bio-medical waste.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl">
            Maheshwari Nursing Home follows the Bio-Medical Waste Management Rules (CPCB &amp;
            MPPCB) with strict point-of-generation segregation, staff safety protocols, and
            authorized Common Bio-Medical Waste Treatment Facility (CBWTF) collection.
          </p>
        </div>
      </section>

      {/* 4-Color Segregation Protocol Cards (Color + Explicit Text Label) */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BMW_CATEGORIES.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-4 h-4 rounded-sm shrink-0 border border-black/10 ${item.swatchClass}`}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-slate-500">{item.code}</span>
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
                  {item.binLabel}
                </h2>

                <div className="space-y-3 text-sm leading-relaxed text-slate-600 pt-2 border-t border-slate-100">
                  <div>
                    <p className="text-xs font-semibold text-slate-800 mb-1">Waste Included</p>
                    <p>{item.wasteTypes}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 mb-1">
                      Collection &amp; Treatment
                    </p>
                    <p>{item.disposalProtocol}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Compliance Standards & Documentation Access */}
          <div className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F5C5C]">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                <span>Environmental Safety &amp; Statutory Records</span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-slate-900">
                Monthly BMW records and authorization documentation
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                All bio-medical waste is weighed, logged daily, and handed over exclusively to
                government-authorized CBWTF operators. Annual BMW reports and compliance
                documentation are maintained at the hospital administration desk for regulatory
                verification.
              </p>
            </div>

            <div className="lg:col-span-4 space-y-3 lg:border-l lg:border-slate-200 lg:pl-8">
              <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#0F5C5C]" aria-hidden="true" />
                <span>Administration Desk</span>
              </p>
              <a
                href={HOSPITAL_INFO.emailHref}
                className="flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-[#0F5C5C]"
              >
                <Mail className="w-4 h-4 text-[#0F5C5C]" aria-hidden="true" />
                <span>{HOSPITAL_INFO.email}</span>
              </a>
              <a
                href={HOSPITAL_INFO.phonePrimaryHref}
                className="flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-[#0F5C5C] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0F5C5C]" aria-hidden="true" />
                <span>{HOSPITAL_INFO.phonePrimary}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
