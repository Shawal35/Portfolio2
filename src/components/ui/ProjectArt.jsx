import { useId } from 'react';

function AccentGradient({ id }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop style={{ stopColor: 'rgb(var(--c-accent))' }} />
      <stop offset="1" style={{ stopColor: 'rgb(var(--c-accent-2))' }} />
    </linearGradient>
  );
}

// Source documents -> retrieval -> grounded answer with citations.
function RagArt() {
  const gradientId = useId();
  const gradient = `url(#${gradientId})`;

  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
      <defs>
        <AccentGradient id={gradientId} />
      </defs>

      <g strokeWidth="1.5">
        <rect x="30" y="56" width="70" height="88" rx="8" transform="rotate(-8 65 100)" className="fill-raised stroke-line/30" />
        <rect x="46" y="60" width="70" height="88" rx="8" transform="rotate(5 81 104)" className="fill-raised stroke-line/30" />
        <rect x="38" y="66" width="70" height="88" rx="8" className="fill-surface stroke-accent/70" />
      </g>
      <g strokeWidth="3" strokeLinecap="round">
        <line x1="48" y1="82" x2="96" y2="82" className="stroke-line/35" />
        <line x1="48" y1="96" x2="98" y2="96" className="stroke-accent" />
        <line x1="48" y1="110" x2="84" y2="110" className="stroke-line/35" />
        <line x1="48" y1="124" x2="98" y2="124" className="stroke-accent" />
        <line x1="48" y1="138" x2="76" y2="138" className="stroke-line/35" />
      </g>

      <g fill="none" strokeWidth="1.5" strokeDasharray="3 5" strokeLinecap="round" className="stroke-accent/70">
        <path d="M108 96 C140 96 146 106 166 108" />
        <path d="M108 124 C140 124 146 114 166 112" />
        <path d="M234 110 H262" />
      </g>

      <circle cx="200" cy="110" r="44" fill="none" strokeDasharray="2 7" strokeLinecap="round" className="stroke-line/35" />
      <circle cx="200" cy="110" r="32" stroke={gradient} strokeWidth="2" className="fill-surface" />
      <g className="fill-accent">
        {[-12, 0, 12].flatMap((dx) =>
          [-12, 0, 12].map((dy) => (
            <circle
              key={`${dx}:${dy}`}
              cx={200 + dx}
              cy={110 + dy}
              r={dx === dy ? 3 : 2}
              opacity={dx === dy ? 1 : 0.45}
            />
          )),
        )}
      </g>

      <rect x="284" y="40" width="88" height="32" rx="12" strokeWidth="1.5" className="fill-raised stroke-line/35" />
      <line x1="298" y1="56" x2="350" y2="56" strokeWidth="3" strokeLinecap="round" className="stroke-line/45" />

      <rect x="264" y="84" width="108" height="96" rx="14" strokeWidth="1.5" stroke={gradient} className="fill-accent2/10" />
      <g strokeWidth="3" strokeLinecap="round" className="stroke-ink/60">
        <line x1="280" y1="104" x2="354" y2="104" />
        <line x1="280" y1="118" x2="344" y2="118" />
        <line x1="280" y1="132" x2="356" y2="132" />
      </g>
      <g strokeWidth="1.5" className="fill-accent/15 stroke-accent">
        <rect x="280" y="150" width="22" height="16" rx="5" />
        <rect x="308" y="150" width="22" height="16" rx="5" />
      </g>
    </svg>
  );
}

// Scan split into patches -> two models -> ensemble -> class labels.
function VisionArt({ labels = [] }) {
  const gradientId = useId();
  const gradient = `url(#${gradientId})`;
  const labelGap = 152 / Math.max(labels.length, 1);

  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
      <defs>
        <AccentGradient id={gradientId} />
      </defs>

      <rect x="24" y="34" width="152" height="152" rx="14" strokeWidth="1.5" className="fill-raised stroke-line/30" />
      <ellipse cx="100" cy="110" rx="50" ry="58" strokeWidth="2" className="fill-surface stroke-line/50" />
      <g fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-line/45">
        <path d="M100 58 V162" />
        <path d="M82 78 C68 88 70 104 82 110 C68 118 70 136 84 144" />
        <path d="M118 78 C132 88 130 104 118 110 C132 118 130 136 116 144" />
      </g>
      <rect x="100" y="72" width="38" height="38" className="fill-accent/20" />
      <g strokeWidth="1" className="stroke-accent/45">
        {[62, 100, 138].map((position) => (
          <g key={position}>
            <line x1={position} y1="34" x2={position} y2="186" />
            <line x1="24" y1={position + 10} x2="176" y2={position + 10} />
          </g>
        ))}
      </g>
      <rect x="100" y="72" width="38" height="38" fill="none" strokeWidth="1.5" className="stroke-accent" />

      <g fill="none" strokeWidth="1.5" strokeDasharray="3 5" strokeLinecap="round" className="stroke-accent/70">
        <path d="M176 110 C186 110 186 78 198 78" />
        <path d="M176 110 C186 110 186 142 198 142" />
        <path d="M252 78 C262 78 262 110 270 110" />
        <path d="M252 142 C262 142 262 110 270 110" />
        <path d="M292 110 H304" />
      </g>

      <g strokeWidth="1.5" className="fill-surface stroke-accent2/80">
        <rect x="198" y="62" width="54" height="32" rx="9" />
        <rect x="198" y="126" width="54" height="32" rx="9" />
      </g>
      <g textAnchor="middle" className="fill-ink font-mono text-[11px]">
        <text x="225" y="82">ViT</text>
        <text x="225" y="146">ResNet</text>
      </g>

      <circle cx="281" cy="110" r="11" strokeWidth="2" stroke={gradient} className="fill-surface" />
      <path d="M276 110 H286 M281 105 V115" strokeWidth="2" strokeLinecap="round" className="stroke-accent" />

      {labels.map((label, index) => {
        const y = 34 + labelGap * index + (labelGap - 26) / 2;
        return (
          <g key={label}>
            <rect x="304" y={y} width="80" height="26" rx="8" strokeWidth="1.5" className="fill-raised stroke-line/35" />
            <text x="344" y={y + 17} textAnchor="middle" className="fill-muted font-mono text-[10px]">
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const ART = { rag: RagArt, vision: VisionArt };

// Generated illustration for a project card. Decorative: the card text
// carries the same information.
export default function ProjectArt({ kind, labels }) {
  const Art = ART[kind];
  return Art ? <Art labels={labels} /> : null;
}
