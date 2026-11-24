import { motion } from 'framer-motion';
import { EASE } from './cn';
import GlassCard from './GlassCard';

const LINES = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.55 } },
};

const LINE = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
};

function JsonValue({ value }) {
  if (!Array.isArray(value)) return <span className="text-ink">{`"${value}"`}</span>;

  return (
    <>
      [
      {value.map((entry, index) => (
        <span key={entry} className="block pl-5">
          <span className="text-ink">{`"${entry}"`}</span>
          {index < value.length - 1 && ','}
        </span>
      ))}
      ]
    </>
  );
}

// The hero intro restated as a JSON "structured output". Decorative, so it is
// hidden from assistive tech; the same facts are in the hero text.
export default function ProfileCard({ filename, fields, ready }) {
  return (
    <GlassCard aria-hidden="true" className="overflow-hidden font-mono text-[13px] leading-7 text-muted sm:text-sm sm:leading-7">
      <div className="flex items-center gap-2 border-b border-line/15 px-5 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-line/35" />
        <span className="h-2.5 w-2.5 rounded-full bg-line/35" />
        <span className="h-2.5 w-2.5 rounded-full bg-line/35" />
        <span className="ml-2 text-xs">{filename}</span>
      </div>
      <motion.div
        variants={LINES}
        initial="hidden"
        animate={ready ? 'show' : 'hidden'}
        className="px-5 py-4"
      >
        <motion.div variants={LINE}>{'{'}</motion.div>
        {fields.map(([key, value], index) => (
          <motion.div key={key} variants={LINE} className="pl-5">
            <span className="text-accent">{`"${key}"`}</span>: <JsonValue value={value} />
            {index < fields.length - 1 && ','}
          </motion.div>
        ))}
        <motion.div variants={LINE}>{'}'}</motion.div>
      </motion.div>
    </GlassCard>
  );
}
