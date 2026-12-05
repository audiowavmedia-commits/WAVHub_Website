/**
 * ChristmasSparkle — subtle Filipino parol-inspired particle overlay.
 * Tiny ✦ / ★ glyphs drift downward at very low opacity.
 * Purely decorative: pointer-events-none, aria-hidden, no JS animation loop.
 * Remove this file and its import in RootLayout.tsx after the holiday season.
 */

// Each particle: symbol, left%, animation-duration, animation-delay, drift, spin, opacity, size
const PARTICLES: {
  sym: string;
  left: number;
  dur: number;
  delay: number;
  drift: string;
  spin: string;
  opacity: number;
  size: number;
}[] = [
  { sym: '✦', left:  4, dur: 18, delay:  0,   drift: '12px',  spin: '30deg',  opacity: 0.18, size: 8  },
  { sym: '★', left: 11, dur: 22, delay:  3.5, drift: '-8px',  spin: '-20deg', opacity: 0.12, size: 6  },
  { sym: '✦', left: 19, dur: 16, delay:  7,   drift: '16px',  spin: '45deg',  opacity: 0.20, size: 7  },
  { sym: '✧', left: 27, dur: 25, delay:  1.2, drift: '-14px', spin: '-35deg', opacity: 0.14, size: 9  },
  { sym: '★', left: 35, dur: 20, delay:  9,   drift: '10px',  spin: '25deg',  opacity: 0.16, size: 6  },
  { sym: '✦', left: 43, dur: 17, delay:  4.8, drift: '-6px',  spin: '-15deg', opacity: 0.22, size: 8  },
  { sym: '✧', left: 51, dur: 23, delay:  0.5, drift: '18px',  spin: '50deg',  opacity: 0.13, size: 7  },
  { sym: '★', left: 58, dur: 19, delay:  6.3, drift: '-10px', spin: '-28deg', opacity: 0.17, size: 6  },
  { sym: '✦', left: 66, dur: 21, delay:  2.1, drift: '8px',   spin: '20deg',  opacity: 0.19, size: 9  },
  { sym: '✧', left: 74, dur: 15, delay:  8.7, drift: '-16px', spin: '-40deg', opacity: 0.15, size: 7  },
  { sym: '★', left: 82, dur: 24, delay:  3,   drift: '14px',  spin: '35deg',  opacity: 0.13, size: 6  },
  { sym: '✦', left: 90, dur: 18, delay:  5.5, drift: '-12px', spin: '-22deg', opacity: 0.21, size: 8  },
  { sym: '✧', left: 96, dur: 20, delay: 11,   drift: '6px',   spin: '18deg',  opacity: 0.14, size: 7  },
  // A few gold-tinted ones at key positions
  { sym: '✦', left: 15, dur: 26, delay: 13,   drift: '20px',  spin: '60deg',  opacity: 0.25, size: 10 },
  { sym: '★', left: 48, dur: 28, delay: 15,   drift: '-18px', spin: '-55deg', opacity: 0.20, size: 9  },
  { sym: '✦', left: 78, dur: 24, delay: 17,   drift: '15px',  spin: '42deg',  opacity: 0.22, size: 10 },
];

// Alternate gold and red — classic parol colours, via CSS variables
const COLORS = [
  'var(--xmas-gold)', 'var(--xmas-gold)', 'var(--xmas-gold)',
  'var(--xmas-red)',  'var(--xmas-gold)', 'var(--xmas-gold)',
  'var(--xmas-red)',
];

export default function ChristmasSparkle() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9999,
        overflow: 'hidden',
      }}
    >
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            top: '-20px',
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            color: COLORS[i % COLORS.length],
            opacity: 0,
            userSelect: 'none',
            animation: `xmasFloat ${p.dur}s linear ${p.delay}s infinite`,
            // CSS custom properties for per-particle drift + spin
            ['--xmas-drift' as string]: p.drift,
            ['--xmas-spin' as string]: p.spin,
          }}
        >
          {p.sym}
        </span>
      ))}
    </div>
  );
}
