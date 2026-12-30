export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[28rem] lg:max-w-none">
      <div className="rounded-lg border border-border bg-surface/60 p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between border-b border-border/80 pb-3">
          <p className="font-mono text-[0.6875rem] tracking-[0.18em] text-muted uppercase">
            problem_space.map()
          </p>
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-accent/80"
          />
        </div>

        <svg viewBox="0 0 420 320" aria-hidden="true" className="h-auto w-full">
          <defs>
            <pattern
              id="hero-grid"
              x="0"
              y="0"
              width="30"
              height="30"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 30 0 L 0 0 0 30"
                fill="none"
                stroke="var(--border)"
                strokeWidth="0.8"
                opacity="0.7"
              />
            </pattern>
          </defs>

          <rect width="420" height="320" rx="10" fill="url(#hero-grid)" />
          <rect
            x="0.5"
            y="0.5"
            width="419"
            height="319"
            rx="10"
            fill="none"
            stroke="var(--border)"
            strokeWidth="1"
          />

          {/* Connections */}
          <g
            stroke="var(--muted)"
            strokeWidth="1.2"
            opacity="0.55"
            strokeLinecap="round"
          >
            <line x1="90" y1="90" x2="210" y2="70" />
            <line x1="210" y1="70" x2="320" y2="120" />
            <line x1="90" y1="90" x2="140" y2="180" />
            <line x1="140" y1="180" x2="210" y2="70" />
            <line x1="140" y1="180" x2="250" y2="220" />
            <line x1="320" y1="120" x2="250" y2="220" />
            <line x1="250" y1="220" x2="330" y2="255" />
            <line x1="140" y1="180" x2="95" y2="260" />
          </g>

          {/* Accent path */}
          <path
            d="M 90 90 L 140 180 L 250 220 L 320 120"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
          />

          {/* Nodes */}
          <g>
            <circle
              cx="90"
              cy="90"
              r="7"
              fill="var(--surface-raised)"
              stroke="var(--accent)"
              strokeWidth="1.5"
            />
            <circle
              cx="210"
              cy="70"
              r="6"
              fill="var(--surface-raised)"
              stroke="var(--muted)"
              strokeWidth="1.2"
            />
            <circle
              cx="320"
              cy="120"
              r="8"
              fill="var(--surface-raised)"
              stroke="var(--accent)"
              strokeWidth="1.5"
            />
            <circle
              cx="140"
              cy="180"
              r="9"
              fill="color-mix(in srgb, var(--accent) 14%, var(--surface-raised))"
              stroke="var(--accent)"
              strokeWidth="1.6"
            />
            <circle
              cx="250"
              cy="220"
              r="7"
              fill="var(--surface-raised)"
              stroke="var(--accent-secondary)"
              strokeWidth="1.4"
            />
            <circle
              cx="95"
              cy="260"
              r="5"
              fill="var(--surface-raised)"
              stroke="var(--muted)"
              strokeWidth="1.2"
            />
            <circle
              cx="330"
              cy="255"
              r="5"
              fill="var(--surface-raised)"
              stroke="var(--muted)"
              strokeWidth="1.2"
            />
          </g>

          {/* Labels */}
          <g
            fontFamily="var(--font-jetbrains-mono), ui-monospace, monospace"
            fontSize="10"
            fill="var(--muted)"
          >
            <text x="106" y="86">
              input
            </text>
            <text x="226" y="66">
              analyze
            </text>
            <text x="286" y="104">
              build
            </text>
            <text x="156" y="176">
              solve
            </text>
            <text x="266" y="216">
              test
            </text>
            <text x="60" y="280">
              learn
            </text>
            <text x="300" y="275">
              iterate
            </text>
          </g>

          {/* Small status card */}
          <g>
            <rect
              x="24"
              y="24"
              width="118"
              height="34"
              rx="8"
              fill="var(--surface-raised)"
              stroke="var(--border)"
            />
            <circle cx="40" cy="41" r="3" fill="var(--accent)" />
            <text
              x="50"
              y="45"
              fontFamily="var(--font-jetbrains-mono), ui-monospace, monospace"
              fontSize="10"
              fill="var(--foreground)"
            >
              build: passing
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
