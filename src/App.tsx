import { useState } from 'react';
import { type PageRoute } from './data/hospitalData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { ServicesView } from './components/ServicesView';
import { TeamView } from './components/TeamView';
import { BmwView } from './components/BmwView';
import { AppointmentModal } from './components/AppointmentModal';
import { BannerLightbox } from './components/BannerLightbox';

export function App() {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [appointmentModal, setAppointmentModal] = useState<{
    isOpen: boolean;
    department?: string;
    doctor?: string;
  }>({ isOpen: false });
  const [bannerGallery, setBannerGallery] = useState<{
    isOpen: boolean;
    index: number;
  }>({ isOpen: false, index: 0 });

  const openAppointment = (defaultDepartment?: string, defaultDoctor?: string) => {
    setAppointmentModal({
      isOpen: true,
      department: defaultDepartment,
      doctor: defaultDoctor,
    });
  };

  const openBanners = (initialIndex = 0) => {
    setBannerGallery({ isOpen: true, index: initialIndex });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD] text-slate-900">
      <Header
        activePage={activePage}
        onNavigate={setActivePage}
        onOpenAppointment={openAppointment}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomeView
            onNavigate={setActivePage}
            onOpenAppointment={openAppointment}
            onOpenBanners={openBanners}
          />
        )}
        {activePage === 'about' && (
          <AboutView onNavigate={setActivePage} onOpenAppointment={() => openAppointment()} />
        )}
        {activePage === 'services' && <ServicesView onOpenAppointment={openAppointment} />}
        {activePage === 'team' && <TeamView onOpenAppointment={openAppointment} />}
        {activePage === 'bmw' && <BmwView />}
      </main>

      <Footer onNavigate={setActivePage} onOpenAppointment={() => openAppointment()} />

      <AppointmentModal
        isOpen={appointmentModal.isOpen}
        defaultDepartment={appointmentModal.department}
        defaultDoctor={appointmentModal.doctor}
        onClose={() => setAppointmentModal((prev) => ({ ...prev, isOpen: false }))}
      />

      <BannerLightbox
        isOpen={bannerGallery.isOpen}
        activeIndex={bannerGallery.index}
        onChangeIndex={(index) => setBannerGallery((prev) => ({ ...prev, index }))}
        onClose={() => setBannerGallery((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}

export default App;
