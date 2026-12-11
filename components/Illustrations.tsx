/* Original, lightweight SVG illustrations in the site's palette. Swap for brand artwork when available. */

export function Orb({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden>
      <defs>
        <radialGradient id="orb-fill" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#f4f2ff" />
          <stop offset="45%" stopColor="#b9b4ee" />
          <stop offset="100%" stopColor="#3d2a9c" />
        </radialGradient>
        <pattern id="orb-dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill="#ffffff" opacity="0.55" />
        </pattern>
      </defs>
      <circle cx="150" cy="150" r="146" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />
      <circle cx="150" cy="150" r="104" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />
      <circle cx="160" cy="150" r="72" fill="url(#orb-fill)" />
      <path d="M118 196c40 6 86-22 104-70 4 40-28 86-74 92-12 2-22-6-30-22z" fill="url(#orb-dots)" />
      <circle cx="136" cy="118" r="7" fill="#4320b5" />
    </svg>
  );
}

export function Heart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 240" className={className} aria-hidden>
      <defs>
        <linearGradient id="heart-side" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#f3cf4f" />
          <stop offset="55%" stopColor="#e8894a" />
          <stop offset="100%" stopColor="#c4441f" />
        </linearGradient>
        <linearGradient id="heart-face" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#f9c6ea" />
          <stop offset="100%" stopColor="#e477ab" />
        </linearGradient>
      </defs>
      <path d="M118 222L22 120C-8 88 6 30 52 22c26-4 48 8 62 30 14-22 38-34 64-30 46 8 58 66 28 98z" fill="url(#heart-side)" />
      <path d="M140 214L48 116C20 86 34 34 76 28c24-3 44 8 58 28 14-20 36-31 60-28 42 6 54 58 26 88z" fill="url(#heart-face)" />
      <path d="M140 158l-40-42c-12-13-6-36 12-38 10-1 20 4 28 14 8-10 18-15 28-14 18 2 24 25 12 38z" fill="#2b1477" />
    </svg>
  );
}

export function Pencil({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 420" className={className} aria-hidden>
      <defs>
        <linearGradient id="pencil-body" x1="0" x2="1">
          <stop offset="0%" stopColor="#fdf3b0" />
          <stop offset="60%" stopColor="#f3cf4f" />
          <stop offset="100%" stopColor="#e8894a" />
        </linearGradient>
      </defs>
      <rect x="30" y="40" width="60" height="300" rx="6" fill="url(#pencil-body)" />
      <path d="M45 40v300M60 40v300M75 40v300" stroke="#c4441f" strokeOpacity="0.5" strokeWidth="2" />
      <path d="M30 340h60l-30 70z" fill="#f6d9b6" />
      <path d="M52 392h16l-8 18z" fill="#2b1477" />
      <rect x="30" y="10" width="60" height="34" rx="6" fill="#e477ab" />
    </svg>
  );
}

export function Bubble({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 160" className={className} aria-hidden>
      <path d="M20 20h180a12 12 0 0112 12v80a12 12 0 01-12 12H90l-40 30 6-30H20A12 12 0 018 112V32A12 12 0 0120 20z" fill="#2b1477" />
      <path d="M20 20h180a12 12 0 0112 12v80a12 12 0 01-12 12H90l-40 30 6-30H20A12 12 0 018 112V32A12 12 0 0120 20z" fill="none" stroke="#f3cf4f" strokeDasharray="2 7" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <circle cx="70" cy="72" r="12" fill="none" stroke="#f9c6ea" strokeWidth="3" />
      <circle cx="110" cy="72" r="12" fill="none" stroke="#f9c6ea" strokeWidth="3" />
      <circle cx="150" cy="72" r="12" fill="none" stroke="#f9c6ea" strokeWidth="3" />
    </svg>
  );
}

export function Cube({ className = "", tint = "#fbf3cf" }: { className?: string; tint?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <path d="M60 8l48 26v52l-48 26-48-26V34z" fill="#5b5fb8" />
      <path d="M60 8l48 26-48 26-48-26z" fill={tint} />
      <path d="M60 60v52l48-26V34z" fill="#4a4ea3" />
    </svg>
  );
}

export function Envelope({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 140" className={className} aria-hidden>
      <rect x="10" y="20" width="180" height="110" rx="10" fill="#2b1477" transform="rotate(-14 100 75)" />
      <path d="M22 40l78 52 82-60" fill="none" stroke="#f9c6ea" strokeWidth="3" transform="rotate(-14 100 75)" />
      <circle cx="112" cy="78" r="9" fill="#f3cf4f" />
    </svg>
  );
}

export function Cup({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 180" className={className} aria-hidden>
      <path d="M86 4l-16 64" stroke="#2b1477" strokeWidth="8" strokeLinecap="round" />
      <path d="M24 56h92l-12 112H36z" fill="#f2603a" />
      <path d="M24 56h92l-4 30H28z" fill="#ffffff" opacity="0.25" />
      <ellipse cx="70" cy="56" rx="46" ry="10" fill="#f3cf4f" />
      <path d="M40 110c20 10 40 10 60 0" stroke="#fbe3a6" strokeWidth="2" fill="none" />
    </svg>
  );
}
