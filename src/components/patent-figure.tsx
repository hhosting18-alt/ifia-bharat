/**
 * Hero illustration in the style of a patent drawing: FIG. 1 with reference numerals.
 * Strokes draw on once at page load, then the filament lights in saffron.
 * All motion is disabled under prefers-reduced-motion (see globals.css).
 */
export default function PatentFigure({ className = "" }: { className?: string }) {
  const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      viewBox="0 0 440 520"
      role="img"
      aria-label="Patent-style line drawing of a lightbulb, labelled figure 1"
      className={`patent-figure text-white/80 ${className}`}
    >
      <defs>
        <radialGradient id="bulb-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF9933" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#FF9933" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FF9933" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Drawing-sheet corner marks */}
      <g {...stroke} strokeWidth={1} className="text-white/30">
        <path d="M10 34 V10 H34" />
        <path d="M406 10 H430 V34" />
        <path d="M10 486 V510 H34" />
        <path d="M406 510 H430 V486" />
      </g>

      {/* Light, revealed last */}
      <circle className="glow" cx="200" cy="226" r="150" fill="url(#bulb-glow)" />

      {/* Glass envelope */}
      <path
        className="draw"
        pathLength={1}
        {...stroke}
        strokeWidth={2}
        d="M200 40 C112 40 60 108 60 182 C60 246 104 284 128 322 L142 362 H258 L272 322 C296 284 340 246 340 182 C340 108 288 40 200 40 Z"
      />
      <path
        className="draw draw-late"
        pathLength={1}
        {...stroke}
        strokeWidth={1.25}
        d="M112 176 C116 124 148 90 186 80"
      />

      {/* Supports and filament */}
      <path className="draw draw-late" pathLength={1} {...stroke} strokeWidth={1.5} d="M172 362 L182 238" />
      <path className="draw draw-late" pathLength={1} {...stroke} strokeWidth={1.5} d="M228 362 L218 238" />
      <path
        className="draw draw-late"
        pathLength={1}
        {...stroke}
        strokeWidth={1.75}
        d="M182 238 Q186 210 191 238 Q195 210 200 238 Q205 210 209 238 Q214 210 218 238"
      />
      <path
        className="glow"
        fill="none"
        stroke="#FFB566"
        strokeWidth={2.5}
        strokeLinecap="round"
        d="M182 238 Q186 210 191 238 Q195 210 200 238 Q205 210 209 238 Q214 210 218 238"
      />

      {/* Screw base */}
      <path className="draw" pathLength={1} {...stroke} strokeWidth={2} d="M144 366 L152 444 H248 L256 366" />
      <path className="draw draw-late" pathLength={1} {...stroke} strokeWidth={1.5} d="M146 388 L254 378" />
      <path className="draw draw-late" pathLength={1} {...stroke} strokeWidth={1.5} d="M148 408 L252 398" />
      <path className="draw draw-late" pathLength={1} {...stroke} strokeWidth={1.5} d="M150 428 L250 418" />
      <path className="draw draw-late" pathLength={1} {...stroke} strokeWidth={2} d="M176 444 Q200 472 224 444" />

      {/* Leader lines and reference numerals */}
      <g className="label" {...stroke} strokeWidth={1}>
        <path d="M316 116 Q350 96 380 92" />
        <path d="M216 222 Q300 196 380 192" />
        <path d="M224 318 Q300 322 380 300" />
        <path d="M252 424 Q320 444 380 434" />
      </g>
      <g className="label" fill="currentColor" fontSize="15" fontWeight={600}>
        <text x="388" y="97">10</text>
        <text x="388" y="197">12</text>
        <text x="388" y="305">14</text>
        <text x="388" y="439">16</text>
        <text x="200" y="500" textAnchor="middle" fontSize="16" letterSpacing="2" fontStyle="italic">
          FIG. 1
        </text>
      </g>
    </svg>
  );
}
