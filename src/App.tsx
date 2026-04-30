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
import Lightbox from './components/Lightbox';
import ManageModal from './components/ManageModal';
import ProjectInsights from './components/ProjectInsights';
import OwnerAuth from './components/OwnerAuth';
import { clearOwnerSession, isOwnerSession } from './components/ownerSession';
import { HeaderProvider } from './components/HeaderContext';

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

function readFiles(files: FileList): Promise<Array<{ type: 'image' | 'video'; src: string }>> {
  return Promise.all(
    Array.from(files)
      .filter(f => f.type.startsWith('image/') || f.type.startsWith('video/'))
      .map(
        file =>
          new Promise<{ type: 'image' | 'video'; src: string }>(resolve => {
            const reader = new FileReader();
            reader.onload = e => {
              resolve({
                type: file.type.startsWith('video/') ? 'video' : 'image',
                src: e.target!.result as string,
              });
            };
            reader.readAsDataURL(file);
          })
      )
  );
}

export default function App() {
  const initialRoute = readRoute();
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [mediaStore, setMediaStore] = useState<MediaStore>(INITIAL_MEDIA);
  const [activeSection, setActiveSection] = useState('hero');
  const [view, setView] = useState<View>(initialRoute.view);
  const [scrollBeforeInsights, setScrollBeforeInsights] = useState(0);

  // Owner auth
  const [isOwner, setIsOwner] = useState(() => isOwnerSession());
  const [authOpen, setAuthOpen] = useState(false);

  // Lightbox state
  const [lbOpen, setLbOpen] = useState(false);
  const [lbPid, setLbPid] = useState<number | null>(null);
  const [lbIdx, setLbIdx] = useState(0);

  // Manage modal state
  const [manageOpen, setManageOpen] = useState(false);
  const [managePid, setManagePid] = useState<number | null>(null);
  const [manageName, setManageName] = useState('');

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

  // Lightbox handlers
  const openLightbox = useCallback((pid: number, startIdx = 0) => {
    if ((mediaStore[pid] ?? []).length === 0) {
      return;
    }
    setLbPid(pid);
    setLbIdx(startIdx);
    setLbOpen(true);
  }, [mediaStore]);

  const closeLightbox = useCallback(() => setLbOpen(false), []);

  const navLightbox = useCallback((dir: number) => {
    if (lbPid === null) return;
    const len = (mediaStore[lbPid] ?? []).length;
    setLbIdx(prev => (prev + dir + len) % len);
  }, [lbPid, mediaStore]);

  // Manage modal handlers
  const openManage = (pid: number, name: string) => {
    setManagePid(pid);
    setManageName(name);
    setManageOpen(true);
  };
  const closeManage = () => setManageOpen(false);

  const handleAuthSuccess = () => {
    setIsOwner(true);
    setAuthOpen(false);
  };

  const handleAuthClose = () => {
    setAuthOpen(false);
  };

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
      if (lbOpen || manageOpen || authOpen || isInteractiveTarget(event.target)) {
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
  }, [authOpen, handleSwipeLeft, handleSwipeRight, lbOpen, manageOpen]);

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

  const handleAddFiles = async (pid: number, files: FileList) => {
    const newItems = await readFiles(files);
    setMediaStore(prev => ({
      ...prev,
      [pid]: [...(prev[pid] ?? []), ...newItems],
    }));
  };

  const handleDeleteFile = (pid: number, idx: number) => {
    setMediaStore(prev => {
      const updated = [...(prev[pid] ?? [])];
      updated.splice(idx, 1);
      return { ...prev, [pid]: updated };
    });
  };

  const handleClickThumb = (pid: number, idx: number) => {
    setLbPid(pid);
    setLbIdx(idx);
    setLbOpen(true);
  };

  return (
    <HeaderProvider>
      <Navbar 
        activeSection={activeSection} 
        isOwner={isOwner} 
        onOwnerLogout={() => { setIsOwner(false); clearOwnerSession(); }} 
        onOwnerLogin={() => setAuthOpen(true)}
        view={view}
        onNavigate={handleNavigate}
      />

      <main className="animate-fade-in transition-all duration-700">
        {view === 'home' && (
          <>
            <Hero />
            <About />
            <Projects
              mediaStore={mediaStore}
              isOwner={isOwner}
              onOpenLightbox={openLightbox}
              onOpenManage={openManage}
              onOpenInsights={handleOpenInsights}
              limit={2}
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
              mediaStore={mediaStore}
              isOwner={isOwner}
              onOpenLightbox={openLightbox}
              onOpenManage={openManage}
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

      <Lightbox
        isOpen={lbOpen}
        pid={lbPid}
        idx={lbIdx}
        mediaStore={mediaStore}
        onClose={closeLightbox}
        onNav={navLightbox}
      />

      <ManageModal
        isOpen={manageOpen}
        pid={managePid}
        projectName={manageName}
        mediaStore={mediaStore}
        onClose={closeManage}
        onAddFiles={handleAddFiles}
        onDeleteFile={handleDeleteFile}
        onClickThumb={handleClickThumb}
      />

      {authOpen && (
        <OwnerAuth
          onSuccess={handleAuthSuccess}
          onClose={handleAuthClose}
        />
      )}
    </HeaderProvider>
  );
}
