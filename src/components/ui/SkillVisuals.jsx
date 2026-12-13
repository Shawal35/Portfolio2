import { useEffect, useId, useState } from 'react';
import { motion } from 'framer-motion';
import { Database, ScrollText, Workflow } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn, EASE } from './cn';

// Small animated illustrations for the skill cards, one per `visual` key in
// src/data/portfolio.js. They are decorative (hidden from assistive tech), and
// every CSS loop is `motion-safe:` so reduced-motion visitors get a still frame.
// The card pauses the loops while it is off screen (see .pause-anim).

const ONCE = { once: true, margin: '0px 0px -10% 0px' };

function Frame({ className, children }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative overflow-hidden rounded-xl border border-line/10 bg-bg/50',
        className,
      )}
    >
      {children}
    </div>
  );
}

// --- Generative AI: an agent graph feeding a streamed structured output ----

const AGENT_NODES = [
  { label: 'ml.predict()', x: 2, y: 62, w: 104, h: 32 },
  { label: 'tools', x: 180, y: 4, w: 80, h: 28 },
  { label: 'context', x: 180, y: 124, w: 80, h: 28 },
  { label: 'output.json', x: 334, y: 62, w: 104, h: 32 },
];

const AGENT_EDGES = [
  { d: 'M106 78H162', delay: 0 },
  { d: 'M210 58V32', delay: 0.75 },
  { d: 'M230 32V58', delay: 1.25 },
  { d: 'M220 124V98', delay: 0.4 },
  { d: 'M278 78H334', delay: 1.8 },
];

const OUTPUT_LINES = [
  [['{', 'text-muted']],
  [['  "prediction"', 'text-accent'], [': ', 'text-muted'], ['"denial_risk"', 'text-warm'], [',', 'text-muted']],
  [['  "reason"', 'text-accent'], [': ', 'text-muted'], ['"invalid POS code"', 'text-warm'], [',', 'text-muted']],
  [['  "prevention"', 'text-accent'], [': ', 'text-muted'], ['"verify POS before submit"', 'text-warm']],
  [['}', 'text-muted']],
];

// Reveals the output one line at a time, holds it, then starts over.
function useStreamedLines(total, active) {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduced || !active) return undefined;
    const done = count >= total;
    const timer = setTimeout(() => setCount(done ? 0 : count + 1), done ? 3200 : 480);
    return () => clearTimeout(timer);
  }, [active, count, reduced, total]);

  return reduced ? total : count;
}

function AgentVisual({ active, className }) {
  const id = useId();
  const gradient = `${id}-g`;
  const blur = `${id}-b`;
  const shown = useStreamedLines(OUTPUT_LINES.length, active);

  return (
    <Frame className={cn('flex flex-col', className)}>
      <div className="absolute inset-0 dot-grid opacity-70" />
      <div className="relative flex items-center gap-2 border-b border-line/10 bg-surface/50 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
        </span>
        <span className="ml-2 truncate font-mono text-[11px] text-muted">claims_agent.graph</span>
        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-500">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inset-0 rounded-full bg-emerald-500 motion-safe:animate-ping" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          running
        </span>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-3 py-5 sm:px-6">
        <svg viewBox="0 0 440 156" fill="none" className="h-auto w-full max-w-[540px]">
          <defs>
            <linearGradient id={gradient} x1="0" y1="0" x2="440" y2="156" gradientUnits="userSpaceOnUse">
              <stop style={{ stopColor: 'rgb(var(--c-accent))' }} />
              <stop offset="1" style={{ stopColor: 'rgb(var(--c-accent-2))' }} />
            </linearGradient>
            <filter id={blur} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>

          {AGENT_EDGES.map(({ d, delay }) => (
            <g key={d}>
              <path d={d} className="stroke-line/30" strokeWidth="1.5" strokeDasharray="3 4" />
              <path
                d={d}
                pathLength="100"
                stroke={`url(#${gradient})`}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="15 185"
                strokeDashoffset="15"
                className="motion-safe:animate-packet"
                style={{ animationDelay: `${delay}s` }}
              />
            </g>
          ))}

          {AGENT_NODES.map(({ label, x, y, w, h }) => (
            <g key={label}>
              <rect x={x} y={y} width={w} height={h} rx="9" className="fill-surface stroke-line/25" />
              <text
                x={x + w / 2}
                y={y + h / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="13"
                className="fill-muted font-mono"
              >
                {label}
              </text>
            </g>
          ))}

          <rect
            x="156"
            y="52"
            width="128"
            height="52"
            rx="16"
            fill={`url(#${gradient})`}
            filter={`url(#${blur})`}
            opacity="0.55"
            className="motion-safe:animate-soft-pulse"
          />
          <rect x="162" y="58" width="116" height="40" rx="12" className="fill-surface" stroke={`url(#${gradient})`} strokeWidth="1.5" />
          <text
            x="220"
            y="78"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="13.5"
            fontWeight="600"
            className="fill-ink font-mono"
          >
            agent · gpt-4
          </text>
        </svg>
      </div>

      <div className="relative m-3 mt-1 rounded-lg border border-line/10 bg-surface/80 sm:m-4 sm:mt-1">
        <div className="flex items-center gap-2 border-b border-line/10 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          structured output
        </div>
        <pre className="overflow-hidden px-3 py-2.5 font-mono text-[11px] leading-5 sm:text-xs sm:leading-[1.35rem]">
          {OUTPUT_LINES.map((parts, index) => (
            <span
              key={index}
              className={cn(
                'block whitespace-pre transition-[opacity,transform] duration-300 ease-out-expo',
                index < shown ? 'opacity-100' : 'translate-y-1 opacity-0',
              )}
            >
              {parts.map(([text, color]) => (
                <span key={text} className={color}>
                  {text}
                </span>
              ))}
              {index === shown - 1 && shown < OUTPUT_LINES.length && (
                <span className="ml-0.5 inline-block h-3.5 w-[7px] translate-y-0.5 bg-accent motion-safe:animate-caret" />
              )}
            </span>
          ))}
        </pre>
      </div>
    </Frame>
  );
}

// --- Machine learning: feature importance bars beside a ROC curve -----------

const IMPORTANCE = [94, 78, 64, 52, 39, 27];

function BoostingVisual({ className }) {
  const id = useId();

  return (
    <Frame className={cn('flex h-28 gap-4 p-3', className)}>
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <span className="font-mono text-[10px] text-muted">feature_importance</span>
        <div className="space-y-[7px]">
          {IMPORTANCE.map((width, index) => (
            <motion.span
              key={width}
              className="block h-1.5 origin-left rounded-full bg-accent-gradient"
              style={{ width: `${width}%`, opacity: 1 - index * 0.11 }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={ONCE}
              transition={{ duration: 0.9, delay: 0.15 + index * 0.08, ease: EASE }}
            />
          ))}
        </div>
      </div>

      <div className="relative w-[38%] shrink-0 border-b border-l border-line/20">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop style={{ stopColor: 'rgb(var(--c-accent))', stopOpacity: 0.35 }} />
              <stop offset="1" style={{ stopColor: 'rgb(var(--c-accent))', stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <path d="M0 100L100 0" className="stroke-line/25" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
          <motion.path
            d="M0 100C3 34 24 8 100 3V100Z"
            fill={`url(#${id})`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={ONCE}
            transition={{ duration: 0.8, delay: 0.7 }}
          />
          <motion.path
            d="M0 100C3 34 24 8 100 3"
            fill="none"
            className="stroke-accent"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={ONCE}
            transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
          />
        </svg>
        <span className="absolute bottom-1 right-1.5 font-mono text-[10px] text-muted">roc</span>
      </div>
    </Frame>
  );
}

// --- Computer vision: ViT patches with a sweeping attention wave ------------

const COLS = 18;
const ROWS = 6;

function VisionVisual({ className }) {
  return (
    <Frame className={cn('h-28', className)}>
      <div
        className="absolute inset-2 grid gap-[3px]"
        style={{
          gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: COLS * ROWS }, (_, index) => {
          const col = index % COLS;
          const row = Math.floor(index / COLS);
          return (
            <span
              key={index}
              className={cn(
                'rounded-[3px] motion-safe:animate-patch',
                (col + row * 2) % 7 === 0 ? 'bg-accent2' : 'bg-accent',
              )}
              style={{
                opacity: 0.08 + ((col * 7 + row * 13) % 10) / 28,
                animationDelay: `${(col + row) * 0.09}s`,
              }}
            />
          );
        })}
      </div>

      <div className="absolute left-[52%] top-[26%] h-[52%] w-[22%]">
        {[
          'left-0 top-0 border-l-2 border-t-2 rounded-tl',
          'right-0 top-0 border-r-2 border-t-2 rounded-tr',
          'bottom-0 left-0 border-b-2 border-l-2 rounded-bl',
          'bottom-0 right-0 border-b-2 border-r-2 rounded-br',
        ].map((corner) => (
          <span key={corner} className={cn('absolute h-3 w-3 border-ink', corner)} />
        ))}
        <span className="absolute -top-[18px] left-0 rounded bg-ink px-1.5 font-mono text-[10px] leading-4 text-bg">
          glioma
        </span>
      </div>

      <span className="absolute left-2 top-2 rounded-md bg-bg/85 px-1.5 py-0.5 font-mono text-[10px] text-muted">
        vit.attention
      </span>
    </Frame>
  );
}

// --- MLOps: a run moving through the model lifecycle ------------------------

const STAGES = ['train', 'track', 'version', 'serve'];

function PipelineVisual({ className }) {
  return (
    <Frame className={cn('flex h-20 items-center px-1', className)}>
      <div className="relative grid w-full grid-cols-4">
        <span className="absolute inset-x-[12.5%] top-1/2 h-px bg-line/25" />
        <span className="absolute inset-x-[12.5%] top-1/2 -mt-1 hidden motion-safe:block motion-safe:animate-travel">
          <span className="block h-2 w-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_3px_rgb(var(--c-accent)/0.7)]" />
        </span>
        {STAGES.map((stage, index) => (
          <span
            key={stage}
            className="relative mx-auto rounded-md border border-line/20 bg-surface px-2 py-1 font-mono text-[11px] leading-4 text-muted motion-safe:animate-stage"
            style={{ animationDelay: `${index}s` }}
          >
            {stage}
          </span>
        ))}
      </div>
    </Frame>
  );
}

// --- Backend: a scrolling request log --------------------------------------

const REQUESTS = [
  ['POST', '/predict', '200'],
  ['GET', '/health', '200'],
  ['POST', '/predict/batch', '202'],
  ['GET', '/metrics', '200'],
  ['POST', '/explain', '200'],
];

function ApiVisual({ className }) {
  return (
    <Frame className={cn('h-20', className)}>
      <div className="h-full [mask-image:linear-gradient(transparent,#000_30%,#000_70%,transparent)]">
        <ul className="px-3 font-mono text-[11px] leading-6 motion-safe:animate-log-scroll">
          {[...REQUESTS, ...REQUESTS].map(([method, path, status], index) => (
            <li key={index} className="flex gap-3">
              <span className="w-9 shrink-0 text-accent">{method}</span>
              <span className="min-w-0 flex-1 truncate text-ink/80">{path}</span>
              <span className="text-emerald-500">{status}</span>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

// --- Data: records flowing from SQL Server through an async batch job -------

function DataNode({ icon: Icon, label, highlight = false }) {
  return (
    <span className="flex shrink-0 flex-col items-center gap-1">
      <span
        className={cn(
          'inline-flex h-8 w-8 items-center justify-center rounded-lg border',
          highlight ? 'border-accent/50 bg-accent/10 text-accent' : 'border-line/20 bg-surface text-muted',
        )}
      >
        <Icon size={15} />
      </span>
      <span className="font-mono text-[10px] leading-3 text-muted">{label}</span>
    </span>
  );
}

function DataTrack({ offset = 0 }) {
  return (
    <span className="relative mx-1.5 -mt-4 h-px flex-1 bg-line/25">
      {[0, 0.8, 1.6].map((delay) => (
        <span
          key={delay}
          className="absolute inset-0 hidden motion-safe:block motion-safe:animate-flow"
          style={{ animationDelay: `${delay + offset}s` }}
        >
          <span className="absolute -top-[3px] left-0 h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_8px_rgb(var(--c-accent)/0.8)]" />
        </span>
      ))}
    </span>
  );
}

function DataVisual({ className }) {
  return (
    <Frame className={cn('flex h-20 items-center px-3', className)}>
      <DataNode icon={Database} label="sql server" />
      <DataTrack />
      <DataNode icon={Workflow} label="asyncio" highlight />
      <DataTrack offset={0.4} />
      <DataNode icon={ScrollText} label="audit log" />
    </Frame>
  );
}

const VISUALS = {
  agent: AgentVisual,
  boosting: BoostingVisual,
  vision: VisionVisual,
  pipeline: PipelineVisual,
  api: ApiVisual,
  data: DataVisual,
};

export default function SkillVisual({ kind, active = true, className }) {
  const Visual = VISUALS[kind];
  return Visual ? <Visual active={active} className={className} /> : null;
}
