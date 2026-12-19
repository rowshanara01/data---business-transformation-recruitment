import { useEffect, useState } from 'react';
import { AboutValuesSection } from './components/AboutValuesSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ConsultationSection } from './components/ConsultationSection';
import { Footer } from './components/Footer';
import { EmmbrPage, Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LearningHubSection } from './components/LearningHubSection';
import { AudienceMode, PracticesSection } from './components/PracticesSection';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LearningPage } from './pages/LearningPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';
import { SkillsPage } from './pages/SkillsPage';

const VALID_PAGES: EmmbrPage[] = [
  'home',
  'about',
  'services',
  'skills',
  'projects',
  'playbooks',
  'contact',
];

function getPageFromHash(): EmmbrPage {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'seeking') return 'skills';
  if (hash === 'peak') return 'projects';
  if (hash === 'contractor-hub') return 'services';
  if (hash === 'learning') return 'playbooks';
  return VALID_PAGES.includes(hash as EmmbrPage) ? (hash as EmmbrPage) : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<EmmbrPage>(() => getPageFromHash());
  const [audienceMode, setAudienceMode] = useState<AudienceMode>('employers');

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToPage = (page: EmmbrPage) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    if (page === 'services') {
      setAudienceMode('clients');
    } else if (page === 'skills' || page === 'projects') {
      setAudienceMode('employers');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#282828]">
      <Header activePage={activePage} onNavigatePage={navigateToPage} />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSection
              onHireMe={() => {
                setAudienceMode('employers');
                navigateToPage('contact');
              }}
              onExploreSkills={() => navigateToPage('skills')}
            />
            <PracticesSection
              audienceMode={audienceMode}
              onChangeAudience={setAudienceMode}
              onSelectDomain={() => navigateToPage('projects')}
              onBookConsultation={() => navigateToPage('contact')}
            />
            <CaseStudiesSection
              onScheduleInterview={() => {
                setAudienceMode('employers');
                navigateToPage('contact');
              }}
            />
            <AboutValuesSection
              onContactClick={() => {
                setAudienceMode('employers');
                navigateToPage('contact');
              }}
            />
            <LearningHubSection />
            <ConsultationSection
              inquiryMode={audienceMode}
              onChangeInquiryMode={setAudienceMode}
            />
          </>
        )}

        {activePage === 'about' && <AboutPage onNavigatePage={navigateToPage} />}

        {activePage === 'services' && <ServicesPage onNavigatePage={navigateToPage} />}

        {activePage === 'skills' && <SkillsPage onNavigatePage={navigateToPage} />}

        {activePage === 'projects' && <ProjectsPage onNavigatePage={navigateToPage} />}

        {activePage === 'playbooks' && <LearningPage />}

        {activePage === 'contact' && (
          <ContactPage
            inquiryMode={audienceMode}
            onChangeInquiryMode={setAudienceMode}
          />
        )}
      </main>

      <Footer onNavigatePage={navigateToPage} />
    </div>
  );
}
