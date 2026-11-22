import { ArrowRight, Phone } from 'lucide-react';
import { DOCTORS, HOSPITAL_INFO } from '../data/hospitalData';
import { SafeImage } from './SafeImage';

interface TeamViewProps {
  onOpenAppointment: (defaultDepartment?: string, defaultDoctor?: string) => void;
}

export function TeamView({ onOpenAppointment }: TeamViewProps) {
  const activeDoctors = DOCTORS.filter((d) => !d.isMemorial);
  const memorialFounder = DOCTORS.find((d) => d.isMemorial);

  return (
    <div className="bg-[#FAFBFD]">
      {/* Page Intro */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-medium text-[#0F5C5C]">Medical Specialists · Dewas</p>
          <h1 className="font-display text-[clamp(2.1rem,3.6vw,3.25rem)] font-semibold leading-[1.1] tracking-tight text-slate-900 max-w-3xl text-balance">
            Dedicated specialists united by a family tradition of care.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl">
            International fellowships and decades of hands-on surgical experience in orthopaedics,
            sports medicine, rheumatology, obstetrics, gynaecology, and infertility treatment.
          </p>
        </div>
      </section>

      {/* Active Consultants */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {activeDoctors.map((doctor) => (
            <article
              key={doctor.id}
              className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch"
            >
              <div
                className={`md:col-span-4 lg:col-span-3 min-h-[300px] ${
                  doctor.photoBg === 'dark' ? 'bg-slate-950' : 'bg-[#F3F5F8]'
                }`}
              >
                <SafeImage
                  src={doctor.photo}
                  alt={doctor.name}
                  fallbackTitle={doctor.name}
                  className={`w-full h-full object-cover ${doctor.photoPosition ?? 'object-top'}`}
                />
              </div>

              <div className="md:col-span-8 lg:col-span-9 p-6 sm:p-9 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#0F5C5C]">{doctor.department}</p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900">
                      {doctor.name}
                    </h2>
                    <p className="text-sm font-medium text-slate-600">{doctor.role}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                    <div className="space-y-2">
                      <h3 className="text-xs font-semibold text-slate-500">
                        Qualifications &amp; Fellowships
                      </h3>
                      <ul className="space-y-1.5 text-sm text-slate-800">
                        {doctor.qualifications.map((q) => (
                          <li key={q}>{q}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xs font-semibold text-slate-500">Clinical Focus</h3>
                      <ul className="space-y-1.5 text-sm text-slate-600">
                        {doctor.focusAreas.map((area) => (
                          <li key={area}>{area}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenAppointment(doctor.department, doctor.name)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F5C5C] hover:bg-[#0A4343] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={HOSPITAL_INFO.phonePrimaryHref}
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#0F5C5C]" aria-hidden="true" />
                    <span>{HOSPITAL_INFO.phonePrimary}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}

          {/* Respectful Memorial Section for Late Dr. Vaijayanti Maheshwari */}
          {memorialFounder && (
            <article className="mt-12 bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-4 lg:col-span-3 min-h-[280px] bg-stone-100">
                <SafeImage
                  src={memorialFounder.photo}
                  alt={memorialFounder.name}
                  fallbackTitle={memorialFounder.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="md:col-span-8 lg:col-span-9 p-6 sm:p-9 flex flex-col justify-center space-y-4">
                <p className="text-xs font-semibold text-[#0F5C5C]">
                  In Loving Memory · Co-Founder (1993)
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900">
                  {memorialFounder.name}
                </h2>
                <p className="text-sm font-medium text-slate-700">
                  {memorialFounder.qualifications.join(' · ')}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                  {memorialFounder.memorialNote}
                </p>
              </div>
            </article>
          )}
        </div>
      </section>
    </div>
  );
}
