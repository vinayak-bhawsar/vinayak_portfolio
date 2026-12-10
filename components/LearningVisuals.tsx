import React from "react";

export function RagArchitectureCover() {
  return (
    <svg
      viewBox="0 0 800 400"
      className="w-full h-full block select-none bg-white"
      role="img"
      aria-label="Beyond Naive RAG editorial architecture cover"
    >
      <rect x="0" y="0" width="800" height="400" fill="#FFFFFF" />

      {/* Subtle warm cream highlight strip matching editorial marker style */}
      <rect x="52" y="218" width="328" height="46" rx="10" fill="#FEF0D1" />

      {/* Left Editorial Typography */}
      <text
        x="56"
        y="138"
        fill="#141414"
        fontSize="44"
        fontWeight="600"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-1.2"
      >
        Beyond Naive
      </text>
      <text
        x="56"
        y="192"
        fill="#141414"
        fontSize="44"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-1.2"
      >
        RAG with Qdrant
      </text>
      <text
        x="62"
        y="251"
        fill="#141414"
        fontSize="33"
        fontWeight="600"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-0.8"
      >
        hybrid retrieval.
      </text>

      {/* Hand-drawn annotation label & curved arrow */}
      <text
        x="575"
        y="58"
        fill="#3F3D39"
        fontSize="20"
        fontStyle="italic"
        fontFamily="Georgia, serif"
      >
        Qdrant + LangChain
      </text>
      <path
        d="M 655 72 Q 670 105 636 122"
        fill="none"
        stroke="#141414"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M 644 110 L 634 123 L 650 125"
        fill="none"
        stroke="#141414"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right Clean Vector RAG Flow Card */}
      <rect
        x="432"
        y="128"
        width="314"
        height="214"
        rx="16"
        fill="#FAF8F5"
        stroke="#E5E2DA"
        strokeWidth="2"
      />

      {/* Step 1: Query + Windowing */}
      <rect x="456" y="152" width="266" height="44" rx="10" fill="#FFFFFF" stroke="#E5E2DA" strokeWidth="1.5" />
      <circle cx="480" cy="174" r="10" fill="#9C0D0C" fillOpacity="0.12" />
      <text x="480" y="178" textAnchor="middle" fill="#9C0D0C" fontSize="11" fontWeight="700" fontFamily="monospace">01</text>
      <text x="502" y="178" fill="#141414" fontSize="14" fontWeight="600" fontFamily="system-ui, sans-serif">Parent-Child Windowing</text>

      {/* Step 2: Hybrid Search */}
      <rect x="456" y="212" width="266" height="44" rx="10" fill="#FFFFFF" stroke="#9C0D0C" strokeOpacity="0.4" strokeWidth="1.5" />
      <circle cx="480" cy="234" r="10" fill="#9C0D0C" />
      <text x="480" y="238" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">02</text>
      <text x="502" y="238" fill="#141414" fontSize="14" fontWeight="600" fontFamily="system-ui, sans-serif">Dense + BM25 Hybrid Search</text>

      {/* Step 3: Grounded LLM */}
      <rect x="456" y="272" width="266" height="44" rx="10" fill="#141414" />
      <circle cx="480" cy="294" r="10" fill="#FFFFFF" fillOpacity="0.18" />
      <text x="480" y="298" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">03</text>
      <text x="502" y="298" fill="#FFFFFF" fontSize="14" fontWeight="600" fontFamily="system-ui, sans-serif">Re-Ranked Context → LLM</text>
    </svg>
  );
}

export function FastApiAsyncCover() {
  return (
    <svg
      viewBox="0 0 800 400"
      className="w-full h-full block select-none"
      role="img"
      aria-label="Designing Non-Blocking Async LLM and Database Endpoints in FastAPI diagram"
    >
      <defs>
        <linearGradient id="fa-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#031B16" />
          <stop offset="55%" stopColor="#052C24" />
          <stop offset="100%" stopColor="#021914" />
        </linearGradient>
        <radialGradient id="fa-glow" cx="0.48" cy="0.6" r="0.55">
          <stop offset="0%" stopColor="#00E5A3" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#00E5A3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="800" height="400" fill="url(#fa-bg)" />
      <rect width="800" height="400" fill="url(#fa-glow)" />

      {/* Subtle emerald flowing wave lines */}
      <path d="M-20,335 Q180,295 390,340 T820,310" fill="none" stroke="#00E5A3" strokeOpacity="0.16" strokeWidth="1.5" />
      <path d="M-20,352 Q190,312 400,356 T820,326" fill="none" stroke="#00E5A3" strokeOpacity="0.11" strokeWidth="1.2" />
      <path d="M420,-10 Q590,115 820,75" fill="none" stroke="#00E5A3" strokeOpacity="0.13" strokeWidth="1.3" />

      {/* Top Brand Header */}
      <circle cx="52" cy="42" r="14" fill="#00D992" />
      <path d="M54 33 L46 43 H52 L50 51 L58 41 H52 Z" fill="#FFFFFF" />
      <text x="74" y="48" fill="#FFFFFF" fontSize="20" fontWeight="600" fontFamily="system-ui, -apple-system, sans-serif">
        FastAPI
      </text>

      {/* Top Right Pill */}
      <rect x="606" y="27" width="160" height="30" rx="15" fill="#042921" stroke="#00D992" strokeOpacity="0.45" strokeWidth="1.2" />
      <text x="686" y="46" textAnchor="middle" fill="#6EE7B7" fontSize="13" fontWeight="500" fontFamily="system-ui, -apple-system, sans-serif">
        Async · Non-Blocking
      </text>

      {/* Editorial Headline */}
      <text x="40" y="102" fill="#FFFFFF" fontSize="30" fontWeight="600" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="-0.6">
        Designing Non-Blocking
      </text>
      <text x="40" y="138" fill="#FFFFFF" fontSize="30" fontWeight="600" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="-0.6">
        Async LLM &amp; Database Endpoints
      </text>
      <text x="40" y="174" fill="#FFFFFF" fontSize="30" fontWeight="600" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="-0.6">
        in <tspan fill="#00E5A3">FastAPI</tspan>
      </text>

      {/* Diagram: Client Card */}
      <rect x="40" y="242" width="128" height="86" rx="12" fill="#072B23" stroke="#2DD4BF" strokeOpacity="0.38" strokeWidth="1.3" />
      <rect x="86" y="259" width="36" height="22" rx="3" fill="none" stroke="#99F6E4" strokeWidth="1.8" />
      <path d="M81 285 H127" stroke="#99F6E4" strokeWidth="2" strokeLinecap="round" />
      <text x="104" y="311" textAnchor="middle" fill="#E2E8F0" fontSize="14.5" fontWeight="500" fontFamily="system-ui, sans-serif">
        Client
      </text>

      {/* Arrow Client <-> FastAPI */}
      <line x1="176" y1="285" x2="218" y2="285" stroke="#99F6E4" strokeWidth="1.8" />
      <path d="M182 279 L174 285 L182 291" fill="none" stroke="#99F6E4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M212 279 L220 285 L212 291" fill="none" stroke="#99F6E4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Diagram: Center FastAPI Card */}
      <rect x="228" y="236" width="184" height="98" rx="14" fill="#063B2F" stroke="#00E5A3" strokeWidth="1.8" />
      <path d="M276 260 L267 273 H274 L272 283 L282 270 H275 Z" fill="#00E5A3" />
      <text x="292" y="278" fill="#FFFFFF" fontSize="19" fontWeight="700" fontFamily="system-ui, sans-serif">
        FastAPI
      </text>
      <text x="320" y="309" textAnchor="middle" fill="#A7F3D0" fontSize="14" fontWeight="500" fontFamily="system-ui, sans-serif">
        Async Endpoints
      </text>

      {/* Branch Connectors */}
      <path d="M412 268 H446 Q456 268 456 258 V224 Q456 214 466 214 H496" fill="none" stroke="#CBD5E1" strokeWidth="1.6" />
      <path d="M490 209 L498 214 L490 219" fill="none" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

      <line x1="412" y1="285" x2="496" y2="285" stroke="#CBD5E1" strokeWidth="1.6" />
      <path d="M490 280 L498 285 L490 290" fill="none" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

      <path d="M412 302 H446 Q456 302 456 312 V344 Q456 354 466 354 H496" fill="none" stroke="#CBD5E1" strokeWidth="1.6" />
      <path d="M490 349 L498 354 L490 359" fill="none" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right Branch 1: LLM Streaming */}
      <rect x="502" y="188" width="256" height="52" rx="11" fill="#1E1835" fillOpacity="0.92" stroke="#A78BFA" strokeOpacity="0.55" strokeWidth="1.3" />
      <circle cx="536" cy="214" r="13" fill="#A78BFA" fillOpacity="0.16" stroke="#C4B5FD" strokeWidth="1.4" />
      <path d="M536 205 V223 M531 209 Q526 214 531 219 M541 209 Q546 214 541 219" fill="none" stroke="#DDD6FE" strokeWidth="1.4" strokeLinecap="round" />
      <text x="562" y="219" fill="#FFFFFF" fontSize="16" fontWeight="600" fontFamily="system-ui, sans-serif">
        LLM <tspan fill="#DDD6FE" fontSize="13.5" fontWeight="400">(Streaming)</tspan>
      </text>

      {/* Right Branch 2: PostgreSQL */}
      <rect x="502" y="258" width="256" height="52" rx="11" fill="#0D253A" fillOpacity="0.92" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1.3" />
      <ellipse cx="536" cy="276" rx="10" ry="4" fill="none" stroke="#7DD3FC" strokeWidth="1.5" />
      <path d="M526 276 V292 C526 295 546 295 546 292 V276 M526 284 C526 287 546 287 546 284" fill="none" stroke="#7DD3FC" strokeWidth="1.5" />
      <text x="562" y="290" fill="#FFFFFF" fontSize="16" fontWeight="600" fontFamily="system-ui, sans-serif">
        PostgreSQL
      </text>

      {/* Right Branch 3: ThreadPool */}
      <rect x="502" y="328" width="256" height="54" rx="11" fill="#2A220F" fillOpacity="0.92" stroke="#FBBF24" strokeOpacity="0.55" strokeWidth="1.3" />
      <rect x="524" y="344" width="22" height="4.5" rx="2" fill="#FCD34D" />
      <rect x="524" y="352" width="22" height="4.5" rx="2" fill="#FCD34D" />
      <rect x="524" y="360" width="22" height="4.5" rx="2" fill="#FCD34D" />
      <text x="562" y="351" fill="#FFFFFF" fontSize="15.5" fontWeight="600" fontFamily="system-ui, sans-serif">
        ThreadPool
      </text>
      <text x="562" y="369" fill="#FDE68A" fontSize="12.5" fontWeight="400" fontFamily="system-ui, sans-serif">
        (Blocking Tasks)
      </text>
    </svg>
  );
}

export function NextJsCachingCover() {
  return (
    <svg
      viewBox="0 0 800 400"
      className="w-full h-full block select-none"
      role="img"
      aria-label="Server vs Client Boundaries and Explicit Caching in Next.js App Router diagram"
    >
      <defs>
        <linearGradient id="nj-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FAF8F4" />
          <stop offset="60%" stopColor="#F8F3EE" />
          <stop offset="100%" stopColor="#F5ECE9" />
        </linearGradient>
      </defs>

      <rect width="800" height="400" fill="url(#nj-bg)" />

      {/* Subtle delicate rose wave accents */}
      <path d="M520,-10 C610,120 710,130 820,210" fill="none" stroke="#9C0D0C" strokeOpacity="0.1" strokeWidth="26" />
      <path d="M-20,280 C90,340 220,390 360,420" fill="none" stroke="#9C0D0C" strokeOpacity="0.08" strokeWidth="22" />

      {/* Top Header */}
      <text x="44" y="45" fill="#141414" fontSize="18" fontWeight="600" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="1.2">
        NEXT<tspan fontSize="12">.JS</tspan>
      </text>
      <line x1="138" y1="28" x2="138" y2="50" stroke="#D5D0C5" strokeWidth="1.5" />
      <text x="154" y="45" fill="#4A4640" fontSize="14.5" fontWeight="500" fontFamily="system-ui, sans-serif">
        App Router
      </text>

      {/* Top Right Black Pill */}
      <rect x="612" y="25" width="148" height="28" rx="14" fill="#141414" />
      <text x="686" y="43" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="500" fontFamily="system-ui, sans-serif">
        RSC · Streaming
      </text>

      {/* Editorial Headline */}
      <text x="44" y="96" fill="#141414" fontSize="29" fontWeight="600" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="-0.6">
        Server vs Client Boundaries &amp;
      </text>
      <text x="44" y="131" fill="#141414" fontSize="29" fontWeight="600" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="-0.6">
        Explicit Caching in <tspan fill="#9C0D0C">Next.js</tspan>
      </text>
      <text x="44" y="166" fill="#141414" fontSize="29" fontWeight="600" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="-0.6">
        App Router
      </text>

      {/* Left Card: Server Component */}
      <rect x="44" y="198" width="278" height="174" rx="16" fill="#FFFFFF" stroke="#E5DFD5" strokeWidth="1.5" />
      {/* Red stacked server icon */}
      <rect x="154" y="216" width="58" height="13" rx="3.5" fill="#FDF2F2" stroke="#9C0D0C" strokeWidth="1.6" />
      <circle cx="163" cy="222.5" r="2" fill="#9C0D0C" />
      <rect x="154" y="233" width="58" height="13" rx="3.5" fill="#FDF2F2" stroke="#9C0D0C" strokeWidth="1.6" />
      <circle cx="163" cy="239.5" r="2" fill="#9C0D0C" />
      <rect x="154" y="250" width="58" height="13" rx="3.5" fill="#FDF2F2" stroke="#9C0D0C" strokeWidth="1.6" />
      <circle cx="163" cy="256.5" r="2" fill="#9C0D0C" />

      <text x="183" y="289" textAnchor="middle" fill="#141414" fontSize="17" fontWeight="600" fontFamily="system-ui, sans-serif">
        Server Component
      </text>

      {[
        { y: 314, label: "Heavy Logic" },
        { y: 336, label: "Data Fetching" },
        { y: 358, label: "Secure & Cached" },
      ].map((row) => (
        <g key={row.label}>
          <circle cx="116" cy={row.y - 4} r="6.5" fill="#FDE8E8" />
          <path d={`M113 ${row.y - 4} L115 ${row.y - 1.5} L119 ${row.y - 6.5}`} fill="none" stroke="#9C0D0C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="132" y={row.y} fill="#4A4640" fontSize="13.5" fontWeight="500" fontFamily="system-ui, sans-serif">
            {row.label}
          </text>
        </g>
      ))}

      {/* Connecting Arrows + Center Caching Node */}
      <line x1="326" y1="286" x2="360" y2="286" stroke="#3F3D39" strokeWidth="1.8" />
      <path d="M332 281 L325 286 L332 291" fill="none" stroke="#3F3D39" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="362" y="246" width="76" height="80" rx="14" fill="#222120" />
      {/* Layers icon */}
      <path d="M400 264 L415 272 L400 280 L385 272 Z" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M385 279 L400 287 L415 279" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M385 286 L400 294 L415 286" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <text x="400" y="314" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="500" fontFamily="system-ui, sans-serif">
        Caching
      </text>

      <line x1="440" y1="286" x2="474" y2="286" stroke="#3F3D39" strokeWidth="1.8" />
      <path d="M468 281 L475 286 L468 291" fill="none" stroke="#3F3D39" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right Card: Client Component */}
      <rect x="478" y="198" width="278" height="174" rx="16" fill="#FFFFFF" stroke="#E5DFD5" strokeWidth="1.5" />
      {/* Indigo browser window + cursor */}
      <rect x="585" y="217" width="60" height="42" rx="6" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.6" />
      <line x1="585" y1="227" x2="645" y2="227" stroke="#6366F1" strokeWidth="1.4" />
      <circle cx="592" cy="222" r="1.5" fill="#6366F1" />
      <circle cx="598" cy="222" r="1.5" fill="#6366F1" />
      <path d="M632 241 L645 251 L639 252 L642 260 L638 261 L635 253 L630 257 Z" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.5" strokeLinejoin="round" />

      <text x="617" y="289" textAnchor="middle" fill="#141414" fontSize="17" fontWeight="600" fontFamily="system-ui, sans-serif">
        Client Component
      </text>

      {[
        { y: 314, label: "Interactivity" },
        { y: 336, label: "User Events" },
        { y: 358, label: "Lightweight UI" },
      ].map((row) => (
        <g key={row.label}>
          <circle cx="554" cy={row.y - 4} r="6.5" fill="#E0E7FF" />
          <path d={`M551 ${row.y - 4} L553 ${row.y - 1.5} L557 ${row.y - 6.5}`} fill="none" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="570" y={row.y} fill="#4A4640" fontSize="13.5" fontWeight="500" fontFamily="system-ui, sans-serif">
            {row.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function ComputerVisionCover() {
  return (
    <svg
      viewBox="0 0 800 400"
      className="w-full h-full block select-none"
      role="img"
      aria-label="Computer vision MobileNetV3 preprocessing pipeline"
    >
      <defs>
        <linearGradient id="cv-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#03170D" />
          <stop offset="55%" stopColor="#072B18" />
          <stop offset="100%" stopColor="#04190E" />
        </linearGradient>
        <radialGradient id="cv-glow" cx="0.52" cy="0.46" r="0.55">
          <stop offset="0%" stopColor="#16A34A" stopOpacity="0.28" />
          <stop offset="60%" stopColor="#065F46" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#03170D" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cv-grain" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="55%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
        <linearGradient id="cv-slab-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#16A34A" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="cv-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0E3320" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#072114" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      <rect width="800" height="400" fill="url(#cv-bg)" />
      <rect width="800" height="400" fill="url(#cv-glow)" />

      {/* Subtle organic highlight leaf shape on top-left */}
      <path
        d="M-20 40 C50 10 135 28 190 -10 L-20 -10 Z"
        fill="#22C55E"
        fillOpacity="0.1"
      />
      <path
        d="M725 240 C755 210 785 215 805 250 L805 320 C765 305 740 275 725 240 Z"
        fill="#D97706"
        fillOpacity="0.14"
      />

      {/* Top Header */}
      <text
        x="38"
        y="37"
        fill="#D1FAE5"
        fillOpacity="0.88"
        fontSize="16"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        Vision / MobileNetV3
      </text>
      <rect
        x="592"
        y="16"
        width="172"
        height="32"
        rx="16"
        fill="#08331D"
        stroke="#22C55E"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <text
        x="678"
        y="37"
        textAnchor="middle"
        fill="#86EFAC"
        fontSize="14.5"
        fontWeight="600"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        OpenCV + PyTorch
      </text>

      {/* Step 1: ROI Crop sample with golden grains */}
      <rect
        x="56"
        y="108"
        width="136"
        height="136"
        rx="10"
        fill="#071C11"
        fillOpacity="0.85"
      />
      {/* Grain cluster inside ROI box */}
      {[
        { cx: 102, cy: 146, r: -28 },
        { cx: 142, cy: 144, r: 22 },
        { cx: 88, cy: 174, r: -14 },
        { cx: 124, cy: 168, r: 8 },
        { cx: 158, cy: 176, r: -35 },
        { cx: 104, cy: 204, r: 32 },
        { cx: 142, cy: 206, r: -18 },
        { cx: 122, cy: 188, r: -8 },
      ].map((g, idx) => (
        <g key={idx} transform={`translate(${g.cx} ${g.cy}) rotate(${g.r})`}>
          <ellipse cx="0" cy="0" rx="22" ry="11" fill="url(#cv-grain)" />
          <line
            x1="-14"
            y1="0"
            x2="14"
            y2="0"
            stroke="#78350F"
            strokeOpacity="0.65"
            strokeWidth="1.4"
          />
        </g>
      ))}
      {/* Crisp white ROI crop corner brackets */}
      <path
        d="M56 128 V108 H76 M172 108 H192 V128 M56 224 V244 H76 M172 244 H192 V224"
        fill="none"
        stroke="#ECFDF5"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Arrow 1 */}
      <path
        d="M210 176 H236 M229 170 L236 176 L229 182"
        fill="none"
        stroke="#4ADE80"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Step 2: Isolated normalized grain */}
      <rect
        x="252"
        y="122"
        width="106"
        height="108"
        rx="12"
        fill="url(#cv-card)"
        stroke="#22C55E"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
      <g transform="translate(305 176) rotate(-38)">
        <ellipse cx="0" cy="0" rx="30" ry="15" fill="url(#cv-grain)" />
        <ellipse
          cx="-4"
          cy="-4"
          rx="18"
          ry="5"
          fill="#FEF3C7"
          fillOpacity="0.28"
        />
        <path
          d="M-21 1 Q0 -2 21 1"
          fill="none"
          stroke="#78350F"
          strokeOpacity="0.7"
          strokeWidth="1.8"
        />
      </g>

      {/* Arrow 2 */}
      <path
        d="M374 176 H400 M393 170 L400 176 L393 182"
        fill="none"
        stroke="#4ADE80"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Step 3: Stacked Emerald Tensor Layers */}
      <g>
        {[34, 16, -2, -20].map((dy, i) => (
          <g key={i} transform={`translate(0 ${dy})`}>
            <polygon
              points="418,176 462,158 506,176 462,194"
              fill={i === 3 ? "url(#cv-slab-top)" : "#10B981"}
              fillOpacity={0.35 + i * 0.18}
              stroke="#6EE7B7"
              strokeOpacity="0.7"
              strokeWidth="1.2"
            />
          </g>
        ))}
      </g>

      {/* Arrow 3 */}
      <path
        d="M522 176 H550 M543 170 L550 176 L543 182"
        fill="none"
        stroke="#4ADE80"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Step 4: MobileNetV3 Inference Hub */}
      <rect
        x="568"
        y="122"
        width="176"
        height="108"
        rx="12"
        fill="url(#cv-card)"
        stroke="#22C55E"
        strokeOpacity="0.45"
        strokeWidth="1.3"
      />
      {/* Connected neural cluster icon */}
      <g
        transform="translate(656 156)"
        stroke="#86EFAC"
        strokeWidth="1.6"
        fill="#064E3B"
      >
        <line x1="0" y1="0" x2="0" y2="-16" />
        <line x1="0" y1="0" x2="15" y2="-8" />
        <line x1="0" y1="0" x2="15" y2="9" />
        <line x1="0" y1="0" x2="-15" y2="9" />
        <line x1="0" y1="0" x2="-15" y2="-8" />
        <circle cx="0" cy="0" r="5" fill="#4ADE80" />
        <circle cx="0" cy="-16" r="3.5" />
        <circle cx="15" cy="-8" r="3.5" />
        <circle cx="15" cy="9" r="3.5" />
        <circle cx="-15" cy="9" r="3.5" />
        <circle cx="-15" cy="-8" r="3.5" />
      </g>
      <text
        x="656"
        y="206"
        textAnchor="middle"
        fill="#ECFDF5"
        fontSize="18"
        fontWeight="600"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        MobileNetV3
      </text>

      {/* Bottom 4 Pipeline Pills */}
      {[
        { x: 56, label: "ROI Crop", icon: "crop" },
        { x: 232, label: "Normalize", icon: "sliders" },
        { x: 408, label: "224 × 224 RGB", icon: "layers" },
        { x: 584, label: "MobileNetV3", icon: "bolt" },
      ].map((item) => (
        <g key={item.label}>
          <rect
            x={item.x}
            y="286"
            width="160"
            height="82"
            rx="12"
            fill="url(#cv-card)"
            stroke="#22C55E"
            strokeOpacity="0.28"
            strokeWidth="1.1"
          />
          {item.icon === "crop" && (
            <path
              d={`M${item.x + 71} 303 V325 H${item.x + 93} M${item.x + 67} 308 H${item.x + 87} V329`}
              fill="none"
              stroke="#A7F3D0"
              strokeWidth="2"
              strokeLinecap="round"
            />
          )}
          {item.icon === "sliders" && (
            <g
              stroke="#A7F3D0"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="#064E3B"
            >
              <line x1={item.x + 66} y1="308" x2={item.x + 94} y2="308" />
              <circle cx={item.x + 75} cy="308" r="3" />
              <line x1={item.x + 66} y1="316" x2={item.x + 94} y2="316" />
              <circle cx={item.x + 86} cy="316" r="3" />
              <line x1={item.x + 66} y1="324" x2={item.x + 94} y2="324" />
              <circle cx={item.x + 78} cy="324" r="3" />
            </g>
          )}
          {item.icon === "layers" && (
            <g fill="none" stroke="#A7F3D0" strokeWidth="1.8" strokeLinejoin="round">
              <polygon
                points={`${item.x + 80},302 ${item.x + 93},309 ${item.x + 80},316 ${item.x + 67},309`}
              />
              <polyline
                points={`${item.x + 67},316 ${item.x + 80},323 ${item.x + 93},316`}
              />
              <polyline
                points={`${item.x + 67},322 ${item.x + 80},329 ${item.x + 93},322`}
              />
            </g>
          )}
          {item.icon === "bolt" && (
            <polygon
              points={`${item.x + 82},301 ${item.x + 71},317 ${item.x + 79},317 ${item.x + 77},330 ${item.x + 89},313 ${item.x + 81},313`}
              fill="#A7F3D0"
            />
          )}
          <text
            x={item.x + 80}
            y="352"
            textAnchor="middle"
            fill="#ECFDF5"
            fontSize="14.5"
            fontWeight="500"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            {item.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function MernApiCover() {
  return (
    <svg
      viewBox="0 0 800 400"
      className="w-full h-full block select-none"
      role="img"
      aria-label="Modular REST API and Zod validation layer"
    >
      <defs>
        <linearGradient id="api-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#040D18" />
          <stop offset="55%" stopColor="#071C30" />
          <stop offset="100%" stopColor="#051120" />
        </linearGradient>
        <radialGradient id="api-glow" cx="0.4" cy="0.55" r="0.5">
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.28" />
          <stop offset="65%" stopColor="#0369A1" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#040D18" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="api-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0C243D" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#07182B" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="api-hex" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#132F4D" />
          <stop offset="100%" stopColor="#091B2E" />
        </linearGradient>
        <linearGradient id="api-slab" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      <rect width="800" height="400" fill="url(#api-bg)" />
      <rect width="800" height="400" fill="url(#api-glow)" />

      {/* Subtle ambient waves along bottom */}
      <path
        d="M0 345 C180 315 340 385 520 345 C650 315 735 350 800 335"
        fill="none"
        stroke="#0284C7"
        strokeOpacity="0.28"
        strokeWidth="2"
      />
      <path
        d="M0 370 C210 335 390 398 590 360 C695 340 755 370 800 358"
        fill="none"
        stroke="#38BDF8"
        strokeOpacity="0.16"
        strokeWidth="1.5"
      />

      {/* Top Header */}
      <text
        x="38"
        y="37"
        fill="#E0F2FE"
        fillOpacity="0.88"
        fontSize="16"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        backend / rest-api
      </text>
      <rect
        x="558"
        y="16"
        width="206"
        height="32"
        rx="16"
        fill="#08243E"
        stroke="#38BDF8"
        strokeOpacity="0.5"
        strokeWidth="1.2"
      />
      <text
        x="661"
        y="37"
        textAnchor="middle"
        fill="#BAE6FD"
        fontSize="14.5"
        fontWeight="600"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Node + Express + MongoDB
      </text>

      {/* Left Client Card */}
      <rect
        x="54"
        y="160"
        width="116"
        height="92"
        rx="12"
        fill="url(#api-card)"
        stroke="#38BDF8"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <rect
        x="94"
        y="180"
        width="36"
        height="24"
        rx="3"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="1.8"
      />
      <line
        x1="88"
        y1="210"
        x2="136"
        y2="210"
        stroke="#7DD3FC"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <text
        x="112"
        y="234"
        textAnchor="middle"
        fill="#E0F2FE"
        fontSize="16"
        fontWeight="500"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Client
      </text>

      {/* Bidirectional Arrow Client <-> REST API */}
      <path
        d="M180 206 H214 M186 200 L180 206 L186 212 M208 200 L214 206 L208 212"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Isometric Blue Stack Underneath */}
      {[34, 18, 2].map((dy, i) => (
        <polygon
          key={i}
          points={`228,${268 + dy} 312,${234 + dy} 396,${268 + dy} 312,${302 + dy}`}
          fill="url(#api-slab)"
          fillOpacity={0.35 + i * 0.2}
          stroke="#7DD3FC"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />
      ))}

      {/* Central Hexagonal REST API Hub */}
      <polygon
        points="312,98 386,136 386,214 312,252 238,214 238,136"
        fill="url(#api-hex)"
        stroke="#38BDF8"
        strokeOpacity="0.65"
        strokeWidth="1.6"
      />
      {/* Inner Green JS Hexagon */}
      <polygon
        points="312,118 334,130 334,154 312,166 290,154 290,130"
        fill="#166534"
        stroke="#4ADE80"
        strokeWidth="2"
      />
      <text
        x="312"
        y="148"
        textAnchor="middle"
        fill="#DCFCE7"
        fontSize="16"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        JS
      </text>
      <text
        x="312"
        y="200"
        textAnchor="middle"
        fill="#F0F9FF"
        fontSize="24"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        REST API
      </text>

      {/* Branching Arrows to Right Layer Cards */}
      <path
        d="M394 176 H440 L458 134 H494 M487 128 L494 134 L487 140"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M394 206 H494 M487 200 L494 206 L487 212"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M394 236 H440 L458 278 H494 M487 272 L494 278 L487 284"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right Card 1: JWT Auth */}
      <rect
        x="502"
        y="104"
        width="238"
        height="58"
        rx="12"
        fill="url(#api-card)"
        stroke="#38BDF8"
        strokeOpacity="0.4"
        strokeWidth="1.2"
      />
      <path
        d="M534 121 L545 125 V134 C545 141 539 145 534 147 C529 145 523 141 523 134 V125 Z"
        fill="#0EA5E9"
        fillOpacity="0.2"
        stroke="#7DD3FC"
        strokeWidth="1.7"
      />
      <path
        d="M529 134 L533 138 L539 131"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="560"
        y="139"
        fill="#F0F9FF"
        fontSize="16.5"
        fontWeight="600"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        JWT Auth
      </text>

      {/* Right Card 2: Schema Validation */}
      <rect
        x="502"
        y="177"
        width="238"
        height="58"
        rx="12"
        fill="url(#api-card)"
        stroke="#38BDF8"
        strokeOpacity="0.4"
        strokeWidth="1.2"
      />
      <rect
        x="522"
        y="194"
        width="24"
        height="24"
        rx="5"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="1.7"
      />
      <path
        d="M528 202 H540 M528 208 H540 M528 214 H536"
        stroke="#7DD3FC"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <text
        x="560"
        y="212"
        fill="#F0F9FF"
        fontSize="16.5"
        fontWeight="600"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Schema Validation
      </text>
      <circle cx="716" cy="206" r="9" fill="#166534" />
      <path
        d="M712 206 L715 209 L721 203"
        fill="none"
        stroke="#4ADE80"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right Card 3: MongoDB */}
      <rect
        x="502"
        y="250"
        width="238"
        height="58"
        rx="12"
        fill="url(#api-card)"
        stroke="#38BDF8"
        strokeOpacity="0.4"
        strokeWidth="1.2"
      />
      {/* Leaf emblem */}
      <path
        d="M534 265 C541 273 542 284 534 291 C526 284 527 273 534 265 Z"
        fill="#4ADE80"
        fillOpacity="0.88"
      />
      <line
        x1="534"
        y1="274"
        x2="534"
        y2="294"
        stroke="#DCFCE7"
        strokeWidth="1.4"
      />
      <text
        x="560"
        y="285"
        fill="#F0F9FF"
        fontSize="16.5"
        fontWeight="600"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        MongoDB
      </text>
    </svg>
  );
}

export function WebSecurityCover() {
  return (
    <svg
      viewBox="0 0 800 400"
      className="w-full h-full block select-none"
      role="img"
      aria-label="Web and network security fundamentals"
    >
      <defs>
        <linearGradient id="sec-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#160406" />
          <stop offset="55%" stopColor="#31080C" />
          <stop offset="100%" stopColor="#190507" />
        </linearGradient>
        <radialGradient id="sec-glow" cx="0.5" cy="0.42" r="0.45">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.34" />
          <stop offset="65%" stopColor="#991B1B" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#160406" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sec-shield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="55%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </linearGradient>
        <linearGradient id="sec-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B0B10" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#230609" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      <rect width="800" height="400" fill="url(#sec-bg)" />
      <rect width="800" height="400" fill="url(#sec-glow)" />

      {/* Subtle ripple rings beneath shield */}
      <ellipse
        cx="400"
        cy="236"
        rx="116"
        ry="22"
        fill="none"
        stroke="#F87171"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />
      <ellipse
        cx="400"
        cy="236"
        rx="168"
        ry="32"
        fill="none"
        stroke="#EF4444"
        strokeOpacity="0.1"
        strokeWidth="1"
      />

      {/* Top Header */}
      <text
        x="38"
        y="37"
        fill="#FEE2E2"
        fillOpacity="0.88"
        fontSize="16"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        security / defensive-labs
      </text>
      <rect
        x="600"
        y="16"
        width="164"
        height="32"
        rx="16"
        fill="#3A0B10"
        stroke="#F87171"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <text
        x="682"
        y="37"
        textAnchor="middle"
        fill="#FECACA"
        fontSize="14.5"
        fontWeight="600"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Fortinet + OWASP
      </text>

      {/* Left Card: Network Attacks */}
      <rect
        x="68"
        y="112"
        width="142"
        height="112"
        rx="12"
        fill="url(#sec-card)"
        stroke="#F87171"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      <rect
        x="120"
        y="132"
        width="38"
        height="24"
        rx="3"
        fill="none"
        stroke="#FCA5A5"
        strokeWidth="1.8"
      />
      <line
        x1="113"
        y1="162"
        x2="165"
        y2="162"
        stroke="#FCA5A5"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <text
        x="139"
        y="188"
        textAnchor="middle"
        fill="#FEE2E2"
        fontSize="15"
        fontWeight="500"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Network
      </text>
      <text
        x="139"
        y="206"
        textAnchor="middle"
        fill="#FEE2E2"
        fontSize="15"
        fontWeight="500"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Attacks
      </text>

      {/* Arrow Left -> Shield */}
      <path
        d="M226 168 H292 M285 162 L292 168 L285 174"
        fill="none"
        stroke="#FCA5A5"
        strokeOpacity="0.7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Central Shield + Lock */}
      <path
        d="M400 78 L478 106 V164 C478 212 442 241 400 256 C358 241 322 212 322 164 V106 Z"
        fill="url(#sec-shield)"
        stroke="#FCA5A5"
        strokeOpacity="0.55"
        strokeWidth="1.8"
      />
      <path
        d="M400 88 L468 112 V163 C468 205 437 230 400 244 C363 230 332 205 332 163 V112 Z"
        fill="none"
        stroke="#FECACA"
        strokeOpacity="0.25"
        strokeWidth="1.2"
      />
      {/* Padlock inside shield */}
      <path
        d="M385 156 V142 C385 133 391 127 400 127 C409 127 415 133 415 142 V156"
        fill="none"
        stroke="#FFF1F2"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect x="377" y="155" width="46" height="38" rx="7" fill="#FFF1F2" />
      <circle cx="400" cy="172" r="4" fill="#991B1B" />
      <line
        x1="400"
        y1="175"
        x2="400"
        y2="182"
        stroke="#991B1B"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Arrow Shield -> Right */}
      <path
        d="M508 168 H574 M567 162 L574 168 L567 174"
        fill="none"
        stroke="#FCA5A5"
        strokeOpacity="0.7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right Card: Application Vulnerabilities */}
      <rect
        x="590"
        y="112"
        width="142"
        height="112"
        rx="12"
        fill="url(#sec-card)"
        stroke="#F87171"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      {/* Bug icon */}
      <g
        transform="translate(661 148)"
        fill="none"
        stroke="#FCA5A5"
        strokeWidth="1.7"
        strokeLinecap="round"
      >
        <ellipse cx="0" cy="3" rx="8" ry="10" />
        <path d="M-5 -6 C-5 -11 5 -11 5 -6" />
        <line x1="-14" y1="-2" x2="-8" y2="0" />
        <line x1="8" y1="0" x2="14" y2="-2" />
        <line x1="-15" y1="5" x2="-8" y2="5" />
        <line x1="8" y1="5" x2="15" y2="5" />
        <line x1="-14" y1="12" x2="-7" y2="9" />
        <line x1="7" y1="9" x2="14" y2="12" />
      </g>
      <text
        x="661"
        y="188"
        textAnchor="middle"
        fill="#FEE2E2"
        fontSize="15"
        fontWeight="500"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Application
      </text>
      <text
        x="661"
        y="206"
        textAnchor="middle"
        fill="#FEE2E2"
        fontSize="15"
        fontWeight="500"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Vulnerabilities
      </text>

      {/* Bottom 4 Security Pillar Cards */}
      {[
        { x: 56, label: "Zero Trust", icon: "shield" },
        { x: 232, label: "Sanitized I/O", icon: "gear" },
        { x: 408, label: "Supply Chain", icon: "chain" },
        { x: 584, label: "Audit Log", icon: "audit" },
      ].map((item) => (
        <g key={item.label}>
          <rect
            x={item.x}
            y="286"
            width="160"
            height="82"
            rx="12"
            fill="url(#sec-card)"
            stroke="#F87171"
            strokeOpacity="0.28"
            strokeWidth="1.1"
          />
          {item.icon === "shield" && (
            <g fill="none" stroke="#FECACA" strokeWidth="1.8" strokeLinejoin="round">
              <path
                d={`M${item.x + 80} 302 L${item.x + 92} 307 V316 C${item.x + 92} 323 ${item.x + 86} 327 ${item.x + 80} 329 C${item.x + 74} 327 ${item.x + 68} 323 ${item.x + 68} 316 V307 Z`}
              />
              <path
                d={`M${item.x + 75} 316 L${item.x + 79} 320 L${item.x + 85} 313`}
                strokeLinecap="round"
              />
            </g>
          )}
          {item.icon === "gear" && (
            <g fill="none" stroke="#FECACA" strokeWidth="1.8">
              <circle cx={item.x + 80} cy="316" r="10" />
              <circle cx={item.x + 80} cy="316" r="4" />
              <path
                d={`M${item.x + 80} 302 V305 M${item.x + 80} 327 V330 M${item.x + 66} 316 H${item.x + 69} M${item.x + 91} 316 H${item.x + 94}`}
                strokeLinecap="round"
              />
            </g>
          )}
          {item.icon === "chain" && (
            <g fill="none" stroke="#FECACA" strokeWidth="1.8" strokeLinecap="round">
              <rect
                x={item.x + 68}
                y="310"
                width="14"
                height="9"
                rx="4.5"
                transform={`rotate(-35 ${item.x + 75} 314)`}
              />
              <rect
                x={item.x + 78}
                y="312"
                width="14"
                height="9"
                rx="4.5"
                transform={`rotate(-35 ${item.x + 85} 316)`}
              />
            </g>
          )}
          {item.icon === "audit" && (
            <g fill="none" stroke="#FECACA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x={item.x + 69} y="304" width="22" height="26" rx="3" />
              <line x1={item.x + 76} y1="302" x2={item.x + 84} y2="302" />
              <path d={`M${item.x + 75} 318 L${item.x + 79} 322 L${item.x + 86} 314`} />
            </g>
          )}
          <text
            x={item.x + 80}
            y="352"
            textAnchor="middle"
            fill="#FEE2E2"
            fontSize="14.5"
            fontWeight="500"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            {item.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
