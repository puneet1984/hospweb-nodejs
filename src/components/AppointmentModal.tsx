import { useState, useEffect } from 'react';
import { X, CheckCircle2, Phone, MessageCircle } from 'lucide-react';
import { DOCTORS, HOSPITAL_INFO } from '../data/hospitalData';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDepartment?: string;
  defaultDoctor?: string;
}

const ACTIVE_DOCTORS = DOCTORS.filter((d) => !d.isMemorial);

export function AppointmentModal({
  isOpen,
  onClose,
  defaultDepartment,
  defaultDoctor,
}: AppointmentModalProps) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(defaultDepartment || 'Orthopaedics & Trauma');
  const [doctor, setDoctor] = useState(defaultDoctor || 'Any Available Specialist');
  const [slot, setSlot] = useState('Mon–Sat Morning (11:00 AM – 2:00 PM)');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDepartment(defaultDepartment || 'Orthopaedics & Trauma');
      setDoctor(defaultDoctor || 'Any Available Specialist');
      setError('');
      setSubmitted(false);
    }
  }, [isOpen, defaultDepartment, defaultDoctor]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!patientName.trim() || patientName.trim().length < 2) {
      setError('Please enter the patient’s full name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Maheshwari Nursing Home,\nAppointment Request:\nName: ${patientName}\nPhone: ${phone}\nDepartment: ${department}\nDoctor: ${doctor}\nPreferred Slot: ${slot}${notes.trim() ? `\nNotes: ${notes.trim()}` : ''}`,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2
              id="appointment-modal-title"
              className="font-display text-xl font-semibold text-slate-900"
            >
              Book an Appointment
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Maheshwari Nursing Home · Dewas
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close appointment dialog"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-4 text-center space-y-5">
              <div className="w-12 h-12 rounded-full bg-[#ECF4F4] text-[#0F5C5C] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-semibold text-slate-900">
                  Request Ready for Confirmation
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thank you, <span className="font-semibold text-slate-900">{patientName}</span>.
                  Send your request directly to our reception on WhatsApp for the fastest slot
                  confirmation, or call us directly.
                </p>
              </div>

              <div className="bg-[#FAFBFD] rounded-xl border border-slate-200 p-4 text-left text-xs space-y-1.5 text-slate-600">
                <p>
                  <span className="font-semibold text-slate-800">Department:</span> {department}
                </p>
                <p>
                  <span className="font-semibold text-slate-800">Specialist:</span> {doctor}
                </p>
                <p className="tabular-nums">
                  <span className="font-semibold text-slate-800">Preferred Slot:</span> {slot}
                </p>
                <p className="tabular-nums">
                  <span className="font-semibold text-slate-800">Mobile:</span> {phone}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={`${HOSPITAL_INFO.whatsappHref}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#0F5C5C] hover:bg-[#0A4343] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Confirm on WhatsApp</span>
                </a>
                <a
                  href={HOSPITAL_INFO.phonePrimaryHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#0F5C5C]" aria-hidden="true" />
                  <span>Call Desk</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Patient Full Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5C5C]/30 focus:border-[#0F5C5C]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F5C5C]/30 focus:border-[#0F5C5C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="modal-dept"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Department
                  </label>
                  <select
                    id="modal-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F5C5C]/30 focus:border-[#0F5C5C]"
                  >
                    <option value="Orthopaedics & Trauma">Orthopaedics &amp; Trauma</option>
                    <option value="Obstetrics, Gynaecology & Infertility">
                      Obstetrics, Gynaecology &amp; Infertility
                    </option>
                    <option value="Sports Medicine & Rheumatology">
                      Sports Medicine &amp; Rheumatology
                    </option>
                    <option value="Physiotherapy & Diagnostics">
                      Physiotherapy &amp; Diagnostics
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="modal-doctor"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Preferred Doctor
                  </label>
                  <select
                    id="modal-doctor"
                    value={doctor}
                    onChange={(e) => setDoctor(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F5C5C]/30 focus:border-[#0F5C5C]"
                  >
                    <option value="Any Available Specialist">Any Available Specialist</option>
                    {ACTIVE_DOCTORS.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-slot"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Preferred OPD Slot
                </label>
                <select
                  id="modal-slot"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F5C5C]/30 focus:border-[#0F5C5C]"
                >
                  <option value="Mon–Sat Morning (11:00 AM – 2:00 PM)">
                    Mon–Sat Morning (11:00 AM – 2:00 PM)
                  </option>
                  <option value="Mon–Sat Evening (6:00 PM – 8:00 PM)">
                    Mon–Sat Evening (6:00 PM – 8:00 PM)
                  </option>
                  <option value="Sunday Orthopaedics OPD (11:00 AM – 1:00 PM)">
                    Sunday Orthopaedics OPD (11:00 AM – 1:00 PM)
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="modal-notes"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Brief Concern (Optional)
                </label>
                <textarea
                  id="modal-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Knee pain follow-up, antenatal checkup, X-ray review..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F5C5C]/30 focus:border-[#0F5C5C]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-700">
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <a
                  href={HOSPITAL_INFO.phonePrimaryHref}
                  className="text-xs font-medium text-slate-600 hover:text-[#0F5C5C] tabular-nums"
                >
                  Urgent? Call {HOSPITAL_INFO.phonePrimary}
                </a>
                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#0F5C5C] hover:bg-[#0A4343] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Continue to Confirm
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
