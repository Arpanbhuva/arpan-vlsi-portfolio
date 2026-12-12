import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { cmsService } from '../lib/cmsService';
import { useAuth } from '../context/AuthContext';
import CircuitBackground from '../components/visuals/CircuitBackground';
import WaveformDivider from '../components/visuals/WaveformDivider';
import Navbar from '../components/public/Navbar';
import HeroSection from '../components/public/HeroSection';
import AboutSection from '../components/public/AboutSection';
import ProjectsSection from '../components/public/ProjectsSection';
import ExperienceSection from '../components/public/ExperienceSection';
import ContactSection from '../components/public/ContactSection';
import Footer from '../components/public/Footer';

export default function PublicPortfolio() {
  const [searchParams] = useSearchParams();
  const { isAdmin } = useAuth();
  const isPreview = searchParams.get('preview') === '1' && isAdmin;

  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState(null);
  const [projects, setProjects] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [activeResume, setActiveResume] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function loadPortfolio() {
      setLoading(true);
      try {
        const mode = isPreview ? 'draft' : 'published';
        const [siteRes, projRes, expRes, resumeRes] = await Promise.all([
          cmsService.getSiteSettings(mode),
          cmsService.getProjects({ includeDrafts: isPreview }),
          cmsService.getExperiences({ includeDrafts: isPreview }),
          cmsService.getActiveResume(),
        ]);

        if (!mounted) return;
        setSettings(siteRes.payload);
        setProjects(projRes);
        setExperiences(expRes);
        setActiveResume(resumeRes);

        const appearance = siteRes.payload?.appearance;
        if (appearance?.accent_primary) {
          document.documentElement.style.setProperty('--accent-primary', appearance.accent_primary);
        }
        if (appearance?.accent_secondary) {
          document.documentElement.style.setProperty(
            '--accent-secondary',
            appearance.accent_secondary
          );
        }
      } catch (err) {
        console.error('Failed to load portfolio data:', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadPortfolio();
    return () => {
      mounted = false;
    };
  }, [isPreview]);

  if (loading || !settings) {
    return (
      <div className="min-h-screen bg-[#04070D] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            Initializing Silicon Portfolio...
          </span>
        </div>
      </div>
    );
  }

  const appearance = settings.appearance || {};
  const sectionOrder = appearance.section_order || [
    'hero',
    'about',
    'projects',
    'experience',
    'contact',
  ];
  const enabledSections = appearance.enabled_sections || {};

  const renderSection = (key, idx) => {
    if (enabledSections[key] === false) return null;

    switch (key) {
      case 'hero':
        return (
          <React.Fragment key={key}>
            <HeroSection
              homepage={settings.homepage}
              contact={settings.contact}
              activeResume={activeResume}
            />
            <WaveformDivider label="SIGNAL // CLK_BUS_SYNC" />
          </React.Fragment>
        );
      case 'about':
        return <AboutSection key={key} about={settings.about} />;
      case 'projects':
        return (
          <React.Fragment key={key}>
            <ProjectsSection projects={projects} />
            <WaveformDivider label="RTL // DATAPATH_VERIFY" />
          </React.Fragment>
        );
      case 'experience':
        return <ExperienceSection key={key} experiences={experiences} />;
      case 'contact':
        return (
          <ContactSection
            key={`${key}-${idx}`}
            contact={settings.contact}
            activeResume={activeResume}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#04070D] text-slate-100 relative">
      <CircuitBackground />
      <div className="relative z-10">
        <Navbar
          appearance={appearance}
          sectionOrder={sectionOrder}
          enabledSections={enabledSections}
          isPreview={isPreview}
        />
        <main>{sectionOrder.map((key, idx) => renderSection(key, idx))}</main>
        <Footer homepage={settings.homepage} appearance={appearance} />
      </div>
    </div>
  );
}
