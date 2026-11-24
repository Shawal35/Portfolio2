import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Send } from 'lucide-react';
import { hero, links, sections } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import Button from '../ui/Button';
import { EASE } from '../ui/cn';
import Magnetic from '../ui/Magnetic';
import ProfileCard from '../ui/ProfileCard';
import SocialLinks from '../ui/SocialLinks';
import TypedText from '../ui/TypedText';

const NeuralCanvas = lazy(() => import('../ui/NeuralCanvas'));

const CV_URL = `${import.meta.env.BASE_URL}${links.cv.replace(/^\//, '')}`;

const STAGGER = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const RISE = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

// Used for the two largest text blocks when the intro overlay covers the hero:
// they are painted underneath it from the first frame and only rise into
// place, with the overlay's fade-out doing the reveal. Hiding them with
// opacity would hold back Largest Contentful Paint until the intro ends.
const RISE_PAINTED = {
  hidden: { y: 22 },
  show: { y: 0, transition: RISE.show.transition },
};

// `ready` flips to true when the preloader finishes, starting the entrance.
export default function Hero({ ready }) {
  const reduced = useReducedMotion();
  const [coveredByIntro] = useState(!ready);
  const state = ready ? 'show' : 'hidden';
  const largeText = coveredByIntro ? RISE_PAINTED : RISE;

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-28"
    >
      {ready && !reduced && (
        <Suspense fallback={null}>
          <NeuralCanvas />
        </Suspense>
      )}

      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <motion.div variants={STAGGER} initial="hidden" animate={state} className="lg:col-span-7">
          <motion.p variants={RISE} className="font-mono text-sm text-accent sm:text-base">
            {hero.greeting}
          </motion.p>
          <motion.h1 variants={largeText} className="mt-3 text-hero font-bold">
            <span className="text-gradient pb-1 motion-safe:animate-gradient-pan">{hero.name}</span>
          </motion.h1>
          <motion.p
            variants={RISE}
            className="mt-5 font-display text-xl font-medium text-ink sm:text-2xl"
          >
            {hero.roleLine}
          </motion.p>
          <motion.p
            variants={RISE}
            className="mt-3 flex min-h-[1.75rem] flex-wrap items-baseline gap-x-2 font-mono text-sm text-muted sm:text-base"
          >
            <span>{hero.typedLabel}</span>
            <TypedText phrases={hero.typedPhrases} paused={!ready} className="text-ink" />
          </motion.p>
          <motion.p variants={largeText} className="mt-6 max-w-xl text-lead text-muted">
            {hero.tagline}
          </motion.p>

          <motion.div variants={RISE} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button href="#projects" icon={ArrowDown}>
                {hero.buttons.projects}
              </Button>
            </Magnetic>
            {__CV_AVAILABLE__ && (
              <Magnetic>
                <Button href={CV_URL} download variant="secondary" icon={Download}>
                  {hero.buttons.cv}
                </Button>
              </Magnetic>
            )}
            <Button href="#contact" variant={__CV_AVAILABLE__ ? 'ghost' : 'secondary'} icon={Send}>
              {hero.buttons.contact}
            </Button>
          </motion.div>

          <motion.div variants={RISE} className="mt-8">
            <SocialLinks />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
          className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          <span
            aria-hidden="true"
            className="absolute -right-3 -top-6 h-14 w-14 rounded-full border-2 border-accent/60 motion-safe:animate-float"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-5 -left-3 h-9 w-9 rotate-12 rounded-lg bg-accent2/40 motion-safe:animate-float [animation-delay:-3s]"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-8 right-10 h-3 w-3 rounded-full bg-warm motion-safe:animate-float [animation-delay:-5s]"
          />
          <ProfileCard {...hero.profileCard} ready={ready} />
        </motion.div>
      </div>

      <a
        href={`#${sections[0].id}`}
        aria-label={`Scroll to ${sections[0].label}`}
        className="absolute bottom-6 left-1/2 hidden h-11 w-7 -translate-x-1/2 justify-center rounded-full border-2 border-line/40 pt-2 transition-colors hover:border-accent md:flex"
      >
        <span className="h-2 w-1 rounded-full bg-accent motion-safe:animate-scroll-dot" />
      </a>
    </section>
  );
}
