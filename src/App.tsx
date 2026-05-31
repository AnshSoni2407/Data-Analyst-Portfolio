import { useState, useEffect, useCallback, useRef } from 'react';
import './index.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects, { projects } from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectInsights from './components/ProjectInsights';
import { HeaderProvider } from './components/HeaderProvider';

import type { MediaStore } from './types';

type View = 'home' | 'projects' | 'insights';

const INITIAL_MEDIA: MediaStore = { 
  0: [{ type: 'video', src: '/media/ev_project.mp4', poster: '/media/ev_thumbnail.png' }], 
  1: [
    { type: 'image', src: '/media/hospital_analytics_thumb.png' },
    { 
      type: 'image', 
      src: '/media/hospital_demographics.png', 
      title: 'Core Project Analytics', 
      description: 'Primary visualization showing a balanced 1:1 gender ratio across 200 patients. The analytical scope covers 140 admissions between Jan-May 2025.' 
    }
  ], 
  2: [], 3: [] 
};

function readRoute(): { view: View; insightsPid: number | null } {
  const hash = window.location.hash;

  if (hash === '#all-projects') {
    return { view: 'projects', insightsPid: null };
  }

  const insightsMatch = hash.match(/^#insights-(\d+)$/);
  if (insightsMatch) {
    const pid = Number(insightsMatch[1]);
    if (projects.some(project => project.id === pid)) {
      return { view: 'insights', insightsPid: pid };
    }
  }

  return { view: 'home', insightsPid: null };
}

function routeHash(view: View, insightsPid: number | null) {
  if (view === 'projects') return '#all-projects';
  if (view === 'insights' && insightsPid !== null) return `#insights-${insightsPid}`;
  return '#home';
}

export default function App() {
  const initialRoute = readRoute();
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [mediaStore] = useState<MediaStore>(INITIAL_MEDIA);
  const [activeSection, setActiveSection] = useState('hero');
  const [view, setView] = useState<View>(initialRoute.view);
  const [scrollBeforeInsights, setScrollBeforeInsights] = useState(0);

  // Insights state
  const [insightsPid, setInsightsPid] = useState<number | null>(initialRoute.insightsPid);

  const navigateRoute = useCallback((
    nextView: View,
    nextInsightsPid: number | null = null,
    options: { replace?: boolean; scrollTop?: boolean } = {},
  ) => {
    const normalizedPid = nextView === 'insights' ? nextInsightsPid : null;
    const hash = routeHash(nextView, normalizedPid);
    const state = { view: nextView, insightsPid: normalizedPid };
    const nextUrl = `${window.location.pathname}${window.location.search}${hash}`;

    if (options.replace) {
      window.history.replaceState(state, '', nextUrl);
    } else {
      window.history.pushState(state, '', nextUrl);
    }

    setView(nextView);
    setInsightsPid(normalizedPid);

    if (options.scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const route = readRoute();
    window.history.replaceState(route, '', routeHash(route.view, route.insightsPid));

    const handlePopState = () => {
      const nextRoute = readRoute();
      setView(nextRoute.view);
      setInsightsPid(nextRoute.insightsPid);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  
  const handleOpenInsights = (pid: number) => {
    setScrollBeforeInsights(window.scrollY);
    navigateRoute('insights', pid, { scrollTop: true });
  };
  
  const handleCloseInsights = () => {
    const fallbackView = scrollBeforeInsights > window.innerHeight ? 'projects' : 'home';
    navigateRoute(fallbackView, null, { replace: true });
    setTimeout(() => {
      window.scrollTo({ top: scrollBeforeInsights, behavior: 'instant' });
    }, 50);
  };

  // Scroll spy
  useEffect(() => {
    if (view === 'insights') return; // Disable scroll spy on insights page
    const sections = document.querySelectorAll<HTMLElement>('section[id]');
    const onScroll = () => {
      const scrollY = window.scrollY + 100;
      sections.forEach(s => {
        if (s.offsetTop <= scrollY && s.offsetTop + s.offsetHeight > scrollY) {
          setActiveSection(s.id);
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [view]);

  // Scroll-reveal observer
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [view]);

  const handleViewAll = () => {
    navigateRoute('projects', null, { scrollTop: true });
  };

  const handleSwipeLeft = useCallback(() => {
    if (view === 'home') {
      navigateRoute('projects', null, { scrollTop: true });
      return;
    }

    if (view === 'projects') {
      const firstProject = projects[0];
      if (firstProject) {
        navigateRoute('insights', firstProject.id, { scrollTop: true });
      }
      return;
    }

    if (view === 'insights' && insightsPid !== null) {
      const currentIndex = projects.findIndex(project => project.id === insightsPid);
      const nextProject = projects[currentIndex + 1];
      if (nextProject) {
        navigateRoute('insights', nextProject.id, { scrollTop: true });
      }
    }
  }, [insightsPid, navigateRoute, view]);

  const handleSwipeRight = useCallback(() => {
    if (view === 'insights' && insightsPid !== null) {
      const currentIndex = projects.findIndex(project => project.id === insightsPid);
      const previousProject = projects[currentIndex - 1];
      if (previousProject) {
        navigateRoute('insights', previousProject.id, { scrollTop: true });
      } else {
        navigateRoute('projects', null, { scrollTop: true });
      }
      return;
    }

    if (view === 'projects') {
      navigateRoute('home', null, { scrollTop: true });
    }
  }, [insightsPid, navigateRoute, view]);

  useEffect(() => {
    const isInteractiveTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          'a, button, input, select, textarea, video, [role="button"], [data-swipe-ignore]',
        ),
      );
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (isInteractiveTarget(event.target)) {
        touchStartRef.current = null;
        return;
      }

      const touch = event.touches[0];
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleTouchEnd = (event: TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || event.changedTouches.length === 0) return;

      const touch = event.changedTouches[0];
      const deltaX = touch.clientX - start.x;
      const deltaY = touch.clientY - start.y;

      if (Math.abs(deltaX) < 80 || Math.abs(deltaY) > 70) return;

      if (deltaX < 0) {
        handleSwipeLeft();
      } else {
        handleSwipeRight();
      }
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleSwipeLeft, handleSwipeRight]);

  const handleNavigate = (sectionId: string) => {
    if (view !== 'home') {
      navigateRoute('home', null, { replace: sectionId === 'hero' });
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else if (sectionId === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <HeaderProvider>
      <Navbar 
        activeSection={activeSection} 
        view={view}
        onNavigate={handleNavigate}
      />

      <main className="animate-fade-in transition-all duration-700">
        {view === 'home' && (
          <>
            <Hero />
            <About />
            <Projects
              onOpenInsights={handleOpenInsights}
              limit={3}
              onViewAll={handleViewAll}
            />
            <Experience />
            <Certifications />
            <Contact />
          </>
        )}
        
        {view === 'projects' && (
          <div className="pt-20 min-h-screen animate-slide-up">
            <div className="max-w-[1200px] mx-auto px-12 pt-12">
              <button 
                onClick={() => handleNavigate('hero')}
                className="group flex items-center gap-2 text-text-muted font-mono text-s hover:text-accent transition-colors mb-4"
              >
                <span className="group-hover:-translate-x-1 transition-transform text-xl">←</span> Back to Home
              </button>
            </div>
            <Projects
              onOpenInsights={handleOpenInsights}
            />
          </div>
        )}

        {view === 'insights' && insightsPid !== null && (
          <div className="pt-20 min-h-screen animate-slide-up pb-24">
            <div className="max-w-[1850px] mx-auto px-6 md:px-12 pt-12">
              <button 
                onClick={handleCloseInsights}
                className="group flex items-center gap-2 text-text-muted font-mono text-s hover:text-accent transition-colors mb-8"
              >
                <span className="group-hover:-translate-x-1 transition-transform text-xl ">←</span> Back
              </button>
              
              <ProjectInsights 
                project={projects.find(p => p.id === insightsPid)!} 
                media={mediaStore[insightsPid] ?? []}
                onClose={handleCloseInsights} 
              />
            </div>
          </div>
        )}
      </main>

      {view !== 'insights' && <Footer />}

    </HeaderProvider>
  );
}
