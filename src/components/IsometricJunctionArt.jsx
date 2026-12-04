import React from 'react';

/**
 * Custom isometric vector illustration inspired by the Train Junction theme:
 * Golden amber (#FFC436), jet black (#111111), and pure white (#FFFFFF)
 * with railway switch tracks, signal posts, high-speed locomotive, and cars.
 */
export default function IsometricJunctionArt() {
  return (
    <svg
      viewBox="0 0 620 430"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      aria-label="Isometric Train Junction Illustration"
    >
      <defs>
        <pattern
          id="halftoneDots"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.15" fill="#111111" opacity="0.22" />
        </pattern>
        <pattern
          id="trackSleepers"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-30)"
        >
          <rect x="0" y="0" width="4" height="14" fill="#111111" />
        </pattern>
      </defs>

      {/* Subtle Isometric Grid / Halftone Ground */}
      <polygon
        points="110,390 590,115 615,210 185,420"
        fill="url(#halftoneDots)"
      />
      <polygon
        points="40,340 500,75 535,130 90,390"
        fill="url(#halftoneDots)"
      />

      {/* === TRACK 1 (Upper Main Line) === */}
      <g stroke="#111111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Track bed */}
        <line x1="55" y1="315" x2="545" y2="32" stroke="#111111" strokeWidth="18" strokeDasharray="3 9" />
        <line x1="48" y1="308" x2="538" y2="25" stroke="#FFC436" strokeWidth="10" />
        <line x1="45" y1="304" x2="535" y2="21" stroke="#111111" strokeWidth="2.5" />
        <line x1="56" y1="322" x2="546" y2="39" stroke="#111111" strokeWidth="2.5" />
      </g>

      {/* === TRACK 2 (Middle Junction Line) === */}
      <g stroke="#111111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="95" y1="385" x2="585" y2="102" stroke="#111111" strokeWidth="18" strokeDasharray="3 9" />
        <line x1="88" y1="378" x2="578" y2="95" stroke="#FFC436" strokeWidth="10" />
        <line x1="85" y1="374" x2="575" y2="91" stroke="#111111" strokeWidth="2.5" />
        <line x1="96" y1="392" x2="586" y2="109" stroke="#111111" strokeWidth="2.5" />
      </g>

      {/* === SWITCH / CROSSOVER TRACK === */}
      <g fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round">
        <path d="M 245 204 C 295 175, 305 220, 360 226" />
        <path d="M 262 214 C 310 186, 320 232, 376 236" />
      </g>

      {/* === TRACK 3 (Lower Freight Line) === */}
      <g stroke="#111111" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="170" y1="418" x2="605" y2="168" stroke="#111111" strokeWidth="18" strokeDasharray="3 9" />
        <line x1="163" y1="411" x2="598" y2="161" stroke="#FFC436" strokeWidth="10" />
        <line x1="160" y1="407" x2="595" y2="157" stroke="#111111" strokeWidth="2.5" />
        <line x1="171" y1="425" x2="606" y2="175" stroke="#111111" strokeWidth="2.5" />
      </g>

      {/* === PLATFORM / JUNCTION TILES === */}
      <g stroke="#111111" strokeWidth="2" strokeLinejoin="round">
        <polygon points="220,165 245,151 268,164 243,178" fill="#FFFFFF" />
        <polygon points="220,165 243,178 243,185 220,172" fill="#111111" />
        <polygon points="243,178 268,164 268,171 243,185" fill="#FFC436" />

        <polygon points="480,315 505,301 528,314 503,328" fill="#FFFFFF" />
        <polygon points="480,315 503,328 503,335 480,322" fill="#111111" />
        <polygon points="503,328 528,314 528,321 503,335" fill="#FFC436" />
      </g>

      {/* === HIGH-SPEED BULLET TRAIN (Track 1) === */}
      <g stroke="#111111" strokeWidth="2.5" strokeLinejoin="round">
        {/* Drop shadow */}
        <polygon points="235,255 462,124 495,143 268,274" fill="#111111" opacity="0.22" stroke="none" />

        {/* Train Body Side (Black) */}
        <polygon points="255,252 465,130 465,172 255,294" fill="#111111" />
        {/* Train Roof (White + Amber highlight) */}
        <polygon points="220,232 430,110 465,130 255,252" fill="#FFFFFF" />
        <polygon points="232,232 430,118 452,130 254,244" fill="#FFC436" />

        {/* Aerodynamic Nose */}
        <path
          d="M 220 232 C 192 248, 185 272, 206 286 C 222 296, 240 298, 255 294 L 255 252 Z"
          fill="#FFC436"
        />
        {/* Cockpit Windshield */}
        <path
          d="M 222 238 C 204 249, 202 264, 216 271 C 228 277, 240 274, 248 268 L 248 250 Z"
          fill="#FFFFFF"
        />
        {/* Nose Stripe & Headlights */}
        <circle cx="204" cy="276" r="3" fill="#FFFFFF" />
        <circle cx="215" cy="283" r="3" fill="#FFFFFF" />

        {/* Passenger Windows on Black Side */}
        <polygon points="274,252 292,241 292,258 274,269" fill="#FFC436" />
        <polygon points="306,233 324,222 324,239 306,250" fill="#FFC436" />
        <polygon points="338,215 356,204 356,221 338,232" fill="#FFC436" />
        <polygon points="370,196 388,185 388,202 370,213" fill="#FFC436" />
        <polygon points="402,178 420,167 420,184 402,195" fill="#FFC436" />
        <polygon points="432,160 448,151 448,168 432,177" fill="#FFC436" />

        {/* Roof AC / Pantograph details */}
        <polygon points="315,180 338,167 348,173 325,186" fill="#FFFFFF" />
        <polygon points="390,137 413,124 423,130 400,143" fill="#FFFFFF" />
      </g>

      {/* === PASSENGER / METRO CAR (Track 2) === */}
      <g stroke="#111111" strokeWidth="2.5" strokeLinejoin="round">
        {/* Side */}
        <polygon points="415,244 555,163 555,204 415,285" fill="#111111" />
        {/* Front Face */}
        <polygon points="382,225 415,244 415,285 382,266" fill="#FFC436" />
        {/* Roof */}
        <polygon points="382,225 522,144 555,163 415,244" fill="#FFFFFF" />
        {/* Front Window */}
        <polygon points="388,236 408,247 408,263 388,252" fill="#FFFFFF" />
        {/* Oval Windows on side */}
        <ellipse cx="436" cy="252" rx="4" ry="7" fill="#FFC436" />
        <ellipse cx="454" cy="242" rx="4" ry="7" fill="#FFC436" />
        <ellipse cx="472" cy="231" rx="4" ry="7" fill="#FFC436" />
        <ellipse cx="490" cy="221" rx="4" ry="7" fill="#FFC436" />
        <ellipse cx="508" cy="210" rx="4" ry="7" fill="#FFC436" />
        <ellipse cx="526" cy="200" rx="4" ry="7" fill="#FFC436" />
      </g>

      {/* === BOX FREIGHT CAR (Track 2 Left) === */}
      <g stroke="#111111" strokeWidth="2.5" strokeLinejoin="round">
        <polygon points="205,342 292,292 292,334 205,384" fill="#111111" />
        <polygon points="172,323 205,342 205,384 172,365" fill="#FFC436" />
        <polygon points="172,323 259,273 292,292 205,342" fill="#FFFFFF" />
        {/* Ribbed Door */}
        <polygon points="232,334 265,315 265,346 232,365" fill="#FFC436" />
        <line x1="248" y1="325" x2="248" y2="355" stroke="#111111" strokeWidth="2" />
      </g>

      {/* === TANKER CAR (Track 3 Right) === */}
      <g stroke="#111111" strokeWidth="2.5" strokeLinejoin="round">
        <polygon points="488,236 558,195 578,207 508,248" fill="#FFFFFF" />
        <path
          d="M 498 214 L 542 188 C 554 181, 570 198, 560 212 L 516 238 Z"
          fill="#FFC436"
        />
        <ellipse cx="507" cy="226" rx="11" ry="15" transform="rotate(-15 507 226)" fill="#FFFFFF" />
        <ellipse cx="507" cy="226" rx="5" ry="7" transform="rotate(-15 507 226)" fill="#111111" />
      </g>

      {/* === SIGNAL POSTS === */}
      <g stroke="#111111" strokeWidth="2.2" strokeLinejoin="round">
        {/* Signal 1 */}
        <polygon points="365,260 378,253 390,260 377,267" fill="#FFFFFF" />
        <line x1="377" y1="260" x2="377" y2="218" stroke="#111111" strokeWidth="3" />
        <rect x="370" y="205" width="14" height="18" rx="4" fill="#111111" />
        <circle cx="377" cy="211" r="2.6" fill="#FFC436" stroke="none" />
        <circle cx="377" cy="218" r="2.6" fill="#FFFFFF" stroke="none" />

        {/* Signal 2 */}
        <polygon points="428,332 441,325 453,332 440,339" fill="#FFFFFF" />
        <line x1="440" y1="332" x2="440" y2="294" stroke="#111111" strokeWidth="3" />
        <rect x="433" y="281" width="14" height="18" rx="4" fill="#111111" />
        <circle cx="440" cy="287" r="2.6" fill="#FFC436" stroke="none" />
        <circle cx="440" cy="294" r="2.6" fill="#FFFFFF" stroke="none" />
      </g>
    </svg>
  );
}
