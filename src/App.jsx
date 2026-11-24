import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Background from './components/layout/Background';
import CursorGlow from './components/layout/CursorGlow';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import Preloader from './components/layout/Preloader';
import ScrollProgress from './components/layout/ScrollProgress';
import Hero from './components/sections/Hero';
import { REDUCED_MOTION } from './hooks/useReducedMotion';

// Everything below the hero is split out of the initial bundle, in page order.
const SECTION_LOADERS = [
  () => import('./components/sections/About'),
  () => import('./components/sections/Skills'),
  () => import('./components/sections/Experience'),
  () => import('./components/sections/Projects'),
  () => import('./components/sections/GithubActivity'),
  () => import('./components/sections/Education'),
  () => import('./components/sections/Contact'),
];
const SECTIONS = SECTION_LOADERS.map((load) => lazy(load));

const INTRO_KEY = 'intro-seen';
const whenIdle = window.requestIdleCallback ?? ((callback) => setTimeout(callback, 60));
const cancelIdle = window.cancelIdleCallback ?? clearTimeout;

// The intro plays once per browser session and never with reduced motion.
function shouldPlayIntro() {
  if (window.matchMedia(REDUCED_MOTION).matches) return false;
  try {
    return !sessionStorage.getItem(INTRO_KEY);
  } catch {
    return true;
  }
}

// Lazy sections do not exist when the browser first resolves a #hash URL, so
// this re-applies the hash once they have mounted.
function ScrollToHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
  return null;
}

// Mounts the sections one per idle period (while the intro plays) so their
// first render is spread over short tasks instead of one long, blocking one.
function DeferredSections() {
  const [mounted, setMounted] = useState(0);

  useEffect(() => {
    // Fetch every chunk up front; only the rendering is staggered.
    SECTION_LOADERS.forEach((load) => load());
  }, []);

  useEffect(() => {
    if (mounted >= SECTIONS.length) return undefined;
    const handle = whenIdle(() => setMounted((count) => count + 1), { timeout: 500 });
    return () => cancelIdle(handle);
  }, [mounted]);

  return SECTIONS.slice(0, mounted).map((Section, index) => (
    <Suspense key={index} fallback={null}>
      <Section />
      {index === SECTIONS.length - 1 && <ScrollToHash />}
    </Suspense>
  ));
}

export default function App() {
  const [introPlaying, setIntroPlaying] = useState(shouldPlayIntro);

  const finishIntro = useCallback(() => {
    setIntroPlaying(false);
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      // Storage unavailable: the intro simply plays again on the next load.
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only rounded-full bg-surface px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110]"
      >
        Skip to content
      </a>

      <AnimatePresence>{introPlaying && <Preloader onDone={finishIntro} />}</AnimatePresence>

      <Background />
      <CursorGlow />
      <ScrollProgress />
      <Navbar />

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero ready={!introPlaying} />
        <DeferredSections />
      </main>

      <Footer />
    </MotionConfig>
  );
}
