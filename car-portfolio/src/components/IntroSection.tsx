import { useEffect, useRef, useState } from "react";

export default function IntroSection() {
  const [typedText, setTypedText] = useState("");
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartX = useRef(0);
  const rotationStart = useRef(0);

  const fullText = "Software Engineer";

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, index + 1));
      index++;

      if (index >= fullText.length) {
        clearInterval(interval);
      }
    }, 90);

    return () => clearInterval(interval);
  }, []);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    setIsDragging(true);

    dragStartX.current = event.clientX;
    rotationStart.current = rotation;

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!isDragging) return;

    const deltaX = event.clientX - dragStartX.current;

    const newRotation =
      rotationStart.current + deltaX * 0.5;

    setRotation(newRotation);
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    setIsDragging(false);

    try {
      event.currentTarget.releasePointerCapture(
        event.pointerId
      );
    } catch {
      // Pointer capture may already be released.
    }
  };

  const handlePointerCancel = () => {
    setIsDragging(false);
  };

  return (
    <section
      data-section="Introduction"
      className="relative min-h-[90vh] w-full overflow-hidden flex items-center px-6 sm:px-10 lg:px-20 py-20"
    >
      {/* Background ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-[8%] top-[25%] h-72 w-72 rounded-full blur-[120px] opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.8), transparent 70%)",
          }}
        />

        <div
          className="absolute right-[8%] bottom-[15%] h-96 w-96 rounded-full blur-[140px] opacity-15"
          style={{
            background:
              "radial-gradient(circle, rgba(56,189,248,0.8), transparent 70%)",
          }}
        />
      </div>

      {/* Decorative grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-10">
        {/* =========================
            LEFT — INTRODUCTION
        ========================== */}
        <div className="relative">
          {/* Status badge */}
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-xl">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>

            <span className="text-xs font-medium tracking-[0.2em] text-white/60 uppercase">
              Available for opportunities
            </span>
          </div>

          {/* Greeting */}
          <p className="mb-3 text-sm font-medium tracking-[0.3em] text-white/40 uppercase">
            Hello, I'm
          </p>

          {/* Name */}
          <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-white via-white to-white/50 bg-clip-text text-transparent">
              Armaan Ali
            </span>
          </h1>

          {/* Animated profession */}
          <div className="mt-5 flex min-h-[42px] items-center">
            <span className="text-xl font-medium text-indigo-300 sm:text-2xl">
              {typedText}
            </span>

            <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-indigo-400" />
          </div>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-8 text-white/50 sm:text-lg">
            I'm a passionate Software Engineer who enjoys creating the
            connection between{" "}
            <span className="text-white/80">Design</span> and{" "}
            <span className="text-white/80">Technology</span>.
          </p>

          <p className="mt-4 max-w-xl text-base leading-8 text-white/40 sm:text-lg">
            I focus on developing digital experiences that are functional,
            scalable, and visually refined. I care about how things work —
            but also how they feel.
          </p>

          {/* Tech chips */}
          <div className="mt-8 flex flex-wrap gap-2">
            {[
              "React",
              "TypeScript",
              "Node.js",
              "Java",
              "Spring Boot",
              "Three.js",
            ].map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs text-white/45 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white/80"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Bottom metadata */}
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <div>
              <p className="text-xs tracking-widest text-white/30 uppercase">
                Focus
              </p>

              <p className="mt-1 text-sm text-white/65">
                Full-Stack Development
              </p>
            </div>

            <div className="hidden h-8 w-px bg-white/10 sm:block" />

            <div>
              <p className="text-xs tracking-widest text-white/30 uppercase">
                Background
              </p>

              <p className="mt-1 text-sm text-white/65">
                Software Engineering
              </p>
            </div>
          </div>
        </div>

        {/* =========================
            RIGHT — INTERACTIVE SETUP
        ========================== */}
        <div className="relative flex min-h-[480px] items-center justify-center">
          {/* Outer glow */}
          <div
            className="absolute h-[340px] w-[340px] rounded-full blur-[100px]"
            style={{
              background:
                "radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)",
            }}
          />

          {/* Orbit rings */}
          <div
            className="absolute h-[390px] w-[390px] rounded-full border border-white/[0.035]"
            style={{
              animation: "spin 25s linear infinite",
            }}
          />

          <div
            className="absolute h-[320px] w-[320px] rounded-full border border-dashed border-indigo-400/[0.08]"
            style={{
              animation: "spinReverse 18s linear infinite",
            }}
          />

          {/* Floating particles */}
          <div className="absolute left-[13%] top-[18%] h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-300" />

          <div
            className="absolute right-[14%] top-[30%] h-1 w-1 animate-pulse rounded-full bg-cyan-300"
            style={{
              animationDelay: "700ms",
            }}
          />

          <div
            className="absolute bottom-[18%] left-[20%] h-1 w-1 animate-pulse rounded-full bg-purple-300"
            style={{
              animationDelay: "1200ms",
            }}
          />

          {/* =========================
              360° INTERACTIVE AREA
          ========================== */}
          <div
            className={`relative z-10 w-full max-w-[540px] select-none touch-pan-y ${
              isDragging
                ? "cursor-grabbing"
                : "cursor-grab"
            }`}
            style={{
              perspective: "1400px",
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onPointerLeave={() => {
              if (isDragging) {
                setIsDragging(false);
              }
            }}
          >
            {/* Complete person + computer composition */}
            <div
              className="relative w-full"
              style={{
                transform: `rotateY(${rotation}deg)`,
                transformStyle: "preserve-3d",
                transition: isDragging
                  ? "none"
                  : "transform 300ms ease-out",
                willChange: "transform",
              }}
            >
              <svg
                viewBox="0 0 600 520"
                className="h-auto w-full overflow-visible"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Desk */}
                  <linearGradient
                    id="deskGradient"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#18181f"
                    />

                    <stop
                      offset="100%"
                      stopColor="#09090d"
                    />
                  </linearGradient>

                  {/* Screen */}
                  <linearGradient
                    id="screenGradient"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#15152b"
                    />

                    <stop
                      offset="50%"
                      stopColor="#111827"
                    />

                    <stop
                      offset="100%"
                      stopColor="#080b13"
                    />
                  </linearGradient>

                  {/* Hoodie */}
                  <linearGradient
                    id="hoodieGradient"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#3730a3"
                    />

                    <stop
                      offset="45%"
                      stopColor="#1e1b4b"
                    />

                    <stop
                      offset="100%"
                      stopColor="#0f172a"
                    />
                  </linearGradient>

                  {/* Hoodie shadow */}
                  <linearGradient
                    id="hoodieDarkGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#312e81"
                    />

                    <stop
                      offset="100%"
                      stopColor="#111827"
                    />
                  </linearGradient>

                  {/* Skin */}
                  <linearGradient
                    id="skinGradient"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#f5c7a9"
                    />

                    <stop
                      offset="100%"
                      stopColor="#c98268"
                    />
                  </linearGradient>

                  {/* Screen glow */}
                  <filter id="screenGlow">
                    <feGaussianBlur
                      stdDeviation="10"
                      result="blur"
                    />

                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Soft glow */}
                  <filter id="softGlow">
                    <feGaussianBlur stdDeviation="18" />
                  </filter>
                </defs>

                {/* Ground shadow */}
                <ellipse
                  cx="300"
                  cy="470"
                  rx="190"
                  ry="24"
                  fill="rgba(0,0,0,0.5)"
                />

                {/* Ambient monitor glow */}
                <ellipse
                  cx="305"
                  cy="225"
                  rx="160"
                  ry="120"
                  fill="#6366f1"
                  opacity="0.08"
                  filter="url(#softGlow)"
                />

                {/* =========================
                    COMPUTER
                ========================== */}

                {/* Monitor outer frame */}
                <rect
                  x="160"
                  y="65"
                  width="280"
                  height="190"
                  rx="16"
                  fill="#09090d"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="2"
                />

                {/* Monitor screen */}
                <rect
                  x="175"
                  y="80"
                  width="250"
                  height="160"
                  rx="9"
                  fill="url(#screenGradient)"
                />

                {/* Screen glow */}
                <rect
                  x="175"
                  y="80"
                  width="250"
                  height="160"
                  rx="9"
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="1"
                  opacity="0.35"
                  filter="url(#screenGlow)"
                />

                {/* Browser / IDE top bar */}
                <rect
                  x="175"
                  y="80"
                  width="250"
                  height="22"
                  rx="9"
                  fill="#0c0c14"
                />

                <circle
                  cx="188"
                  cy="91"
                  r="3"
                  fill="#ef4444"
                  opacity="0.7"
                />

                <circle
                  cx="198"
                  cy="91"
                  r="3"
                  fill="#eab308"
                  opacity="0.7"
                />

                <circle
                  cx="208"
                  cy="91"
                  r="3"
                  fill="#22c55e"
                  opacity="0.7"
                />

                {/* Code */}
                <g
                  fontFamily="monospace"
                  fontSize="8"
                >
                  <text
                    x="190"
                    y="123"
                    fill="#818cf8"
                  >
                    const
                  </text>

                  <text
                    x="220"
                    y="123"
                    fill="#67e8f9"
                  >
                    developer
                  </text>

                  <text
                    x="268"
                    y="123"
                    fill="#94a3b8"
                  >
                    =
                  </text>

                  <text
                    x="278"
                    y="123"
                    fill="#86efac"
                  >
                    {"{"}
                  </text>

                  <text
                    x="202"
                    y="140"
                    fill="#a78bfa"
                  >
                    passion:
                  </text>

                  <text
                    x="245"
                    y="140"
                    fill="#f9a8d4"
                  >
                    "code"
                  </text>

                  <text
                    x="202"
                    y="157"
                    fill="#a78bfa"
                  >
                    creativity:
                  </text>

                  <text
                    x="257"
                    y="157"
                    fill="#f9a8d4"
                  >
                    true
                  </text>

                  <text
                    x="202"
                    y="174"
                    fill="#a78bfa"
                  >
                    design:
                  </text>

                  <text
                    x="245"
                    y="174"
                    fill="#f9a8b4"
                  >
                    "refined"
                  </text>

                  <text
                    x="202"
                    y="191"
                    fill="#a78bfa"
                  >
                    scalable:
                  </text>

                  <text
                    x="252"
                    y="191"
                    fill="#86efac"
                  >
                    true
                  </text>

                  <text
                    x="190"
                    y="208"
                    fill="#818cf8"
                  >
                    {"}"}
                  </text>

                  <rect
                    x="198"
                    y="216"
                    width="6"
                    height="9"
                    fill="#818cf8"
                    className="animate-pulse"
                  />
                </g>

                {/* Monitor stand */}
                <path
                  d="M275 255 L325 255 L340 300 L260 300 Z"
                  fill="#101016"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="2"
                />

                <rect
                  x="235"
                  y="297"
                  width="130"
                  height="12"
                  rx="6"
                  fill="#111118"
                  stroke="rgba(255,255,255,0.08)"
                />

                {/* =========================
                    DESK
                ========================== */}

                <path
                  d="M85 315 Q300 300 515 315 L495 350 Q300 337 105 350 Z"
                  fill="url(#deskGradient)"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="2"
                />

                <path
                  d="M105 350 L495 350 L480 405 L120 405 Z"
                  fill="#0b0b10"
                  stroke="rgba(255,255,255,0.05)"
                />

                {/* Desk legs */}
                <path
                  d="M130 405 L155 405 L145 465 L120 465 Z"
                  fill="#111116"
                />

                <path
                  d="M470 405 L445 405 L455 465 L480 465 Z"
                  fill="#111116"
                />

                {/* Keyboard */}
                <rect
                  x="275"
                  y="320"
                  width="125"
                  height="28"
                  rx="6"
                  fill="#101016"
                  stroke="rgba(255,255,255,0.1)"
                />

                <g opacity="0.5">
                  {Array.from({
                    length: 30,
                  }).map((_, index) => {
                    const row = Math.floor(
                      index / 10
                    );

                    const col = index % 10;

                    return (
                      <rect
                        key={index}
                        x={283 + col * 11}
                        y={325 + row * 6}
                        width="7"
                        height="3"
                        rx="1"
                        fill="#6366f1"
                        opacity={
                          index % 4 === 0
                            ? "0.8"
                            : "0.3"
                        }
                      />
                    );
                  })}
                </g>

                {/* Mouse */}
                <ellipse
                  cx="425"
                  cy="335"
                  rx="13"
                  ry="18"
                  fill="#111118"
                  stroke="rgba(255,255,255,0.1)"
                />

                <line
                  x1="425"
                  y1="319"
                  x2="425"
                  y2="329"
                  stroke="#6366f1"
                  strokeWidth="2"
                />

                {/* =========================
                    PERSON
                ========================== */}

                {/* Hoodie torso */}
                <path
                  d="
                    M185 430
                    Q187 370 203 337
                    Q214 313 238 301
                    Q258 292 280 302
                    Q306 313 321 340
                    Q335 368 350 430
                    Z
                  "
                  fill="url(#hoodieGradient)"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="2"
                />

                {/* Hoodie shoulder highlight */}
                <path
                  d="
                    M205 340
                    Q226 312 250 309
                  "
                  fill="none"
                  stroke="#818cf8"
                  strokeWidth="3"
                  opacity="0.35"
                  strokeLinecap="round"
                />

                {/* Hood behind head */}
                <path
                  d="
                    M211 302
                    Q215 265 250 254
                    Q287 260 299 302
                    L282 325
                    Q270 306 250 303
                    Q230 306 218 325
                    Z
                  "
                  fill="url(#hoodieDarkGradient)"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="2"
                />

                {/* Hoodie opening */}
                <path
                  d="
                    M231 302
                    Q250 319 271 302
                  "
                  fill="none"
                  stroke="#111827"
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {/* Hoodie drawstrings */}
                <path
                  d="M238 308 L241 335"
                  stroke="#c4b5fd"
                  strokeWidth="2"
                  opacity="0.45"
                />

                <path
                  d="M262 308 L259 335"
                  stroke="#c4b5fd"
                  strokeWidth="2"
                  opacity="0.45"
                />

                {/* Head facing computer */}
                <ellipse
                  cx="249"
                  cy="263"
                  rx="38"
                  ry="47"
                  fill="url(#skinGradient)"
                />

                {/* Side-facing hair */}
                <path
                  d="
                    M215 269
                    Q205 218 247 207
                    Q286 209 294 246
                    Q280 231 263 227
                    Q250 249 215 269
                    Z
                  "
                  fill="#17151a"
                />

                {/* Ear */}
                <ellipse
                  cx="211"
                  cy="266"
                  rx="7"
                  ry="11"
                  fill="#d99a7e"
                />

                {/* Face turned toward monitor */}
                <path
                  d="
                    M260 254
                    Q273 260 279 271
                    Q271 276 260 274
                  "
                  fill="url(#skinGradient)"
                />

                {/* Single visible eye facing screen */}
                <ellipse
                  cx="267"
                  cy="260"
                  rx="3"
                  ry="2.5"
                  fill="#21191a"
                />

                {/* Nose pointing toward screen */}
                <path
                  d="
                    M273 267
                    Q280 270 273 273
                  "
                  fill="none"
                  stroke="#8c5145"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Subtle mouth */}
                <path
                  d="
                    M266 282
                    Q273 285 279 281
                  "
                  fill="none"
                  stroke="#8c5145"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                {/* Neck */}
                <path
                  d="
                    M238 291
                    L238 308
                    Q249 317 262 307
                    L262 289
                    Z
                  "
                  fill="url(#skinGradient)"
                />

                {/* Arm reaching keyboard */}
                <path
                  d="
                    M214 337
                    Q239 338 267 354
                    Q295 371 324 366
                  "
                  fill="none"
                  stroke="url(#hoodieGradient)"
                  strokeWidth="27"
                  strokeLinecap="round"
                />

                {/* Hand */}
                <circle
                  cx="325"
                  cy="365"
                  r="13"
                  fill="url(#skinGradient)"
                />

                {/* Other arm */}
                <path
                  d="
                    M299 337
                    Q328 346 349 365
                  "
                  fill="none"
                  stroke="url(#hoodieGradient)"
                  strokeWidth="26"
                  strokeLinecap="round"
                />

                {/* =========================
                    COFFEE
                ========================== */}

                <g>
                  <rect
                    x="135"
                    y="320"
                    width="34"
                    height="38"
                    rx="6"
                    fill="#15151b"
                    stroke="rgba(255,255,255,0.1)"
                  />

                  <path
                    d="
                      M169 329
                      Q185 329 180 343
                      Q176 351 169 350
                    "
                    fill="none"
                    stroke="#27272f"
                    strokeWidth="5"
                  />

                  <path
                    d="
                      M146 311
                      Q140 301 147 293
                    "
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    opacity="0.35"
                  />

                  <path
                    d="
                      M157 311
                      Q151 300 158 290
                    "
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    opacity="0.25"
                  />
                </g>

                {/* Floating code symbols */}
                <g
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  <text
                    x="92"
                    y="190"
                    fontSize="20"
                    fill="#6366f1"
                    opacity="0.35"
                    className="animate-pulse"
                  >
                    {"</>"}
                  </text>

                  <text
                    x="455"
                    y="220"
                    fontSize="18"
                    fill="#22d3ee"
                    opacity="0.3"
                    className="animate-pulse"
                  >
                    {"{}"}
                  </text>

                  <text
                    x="475"
                    y="395"
                    fontSize="15"
                    fill="#a78bfa"
                    opacity="0.3"
                    className="animate-pulse"
                  >
                    {"01"}
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* Interaction hint */}
          <div
            className="
              absolute
              bottom-[7%]
              right-[3%]
              hidden
              rounded-2xl
              border
              border-white/10
              bg-black/40
              px-4
              py-3
              shadow-2xl
              backdrop-blur-xl
              sm:block
              pointer-events-none
            "
          >
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-300">
                ↔
              </div>

              <div>
                <p className="text-[10px] tracking-wider text-white/30 uppercase">
                  Interactive
                </p>

                <p className="mt-0.5 text-xs text-white/70">
                  Drag to rotate 360°
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-full bg-gradient-to-t from-black to-transparent" />

      {/* Local animation styles */}
      <style>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes spinReverse {
          from {
            transform: rotate(360deg);
          }

          to {
            transform: rotate(0deg);
          }
        }
      `}</style>
    </section>
  );
}