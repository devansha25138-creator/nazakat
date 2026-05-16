const beadAngles = Array.from({ length: 24 }, (_, index) => 205 - index * (230 / 23));

function polarToCartesian(angle, radiusX = 190, radiusY = 82) {
  const rad = (angle * Math.PI) / 180;
  return {
    x: 320 + Math.cos(rad) * radiusX,
    y: 224 + Math.sin(rad) * radiusY,
  };
}

function Charm({ type = "evil-eye" }) {
  if (type === "bow") {
    return (
      <g>
        <circle cx="320" cy="224" r="22" fill="url(#gold)" />
        <path d="M292 204 L318 220 L292 238 Q276 221 292 204Z" fill="#f1aab5" stroke="#a86c20" strokeWidth="4" />
        <path d="M348 204 L322 220 L348 238 Q364 221 348 204Z" fill="#f1aab5" stroke="#a86c20" strokeWidth="4" />
        <circle cx="320" cy="222" r="10" fill="url(#goldBright)" />
      </g>
    );
  }

  if (type === "name") {
    return (
      <g>
        <path d="M218 221 C248 190 286 190 320 221 C354 190 392 190 422 221" fill="none" stroke="url(#gold)" strokeWidth="12" strokeLinecap="round" />
        <text x="320" y="238" textAnchor="middle" fontFamily="Georgia, serif" fontSize="74" fontStyle="italic" fill="url(#goldBright)" stroke="#8f5c1b" strokeWidth="1.5">
          Anaya
        </text>
      </g>
    );
  }

  if (type === "diamond" || type === "heart") {
    return (
      <g>
        <path d="M320 267 C266 232 263 183 299 177 C312 175 321 184 320 197 C319 184 329 175 342 177 C378 183 374 232 320 267Z" fill="url(#goldBright)" stroke="#8f5c1b" strokeWidth="5" />
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={320 + Math.cos(angle) * 37}
              cy={216 + Math.sin(angle) * 30}
              r="3.2"
              fill="#fff7d4"
            />
          );
        })}
      </g>
    );
  }

  if (type === "om") {
    return (
      <g>
        <circle cx="320" cy="224" r="54" fill="url(#goldBright)" stroke="#8f5c1b" strokeWidth="5" />
        <text x="320" y="244" textAnchor="middle" fontFamily="Georgia, serif" fontSize="42" fill="#4f3217">
          Om
        </text>
      </g>
    );
  }

  if (type === "moon") {
    return (
      <g>
        <circle cx="320" cy="224" r="54" fill="url(#goldBright)" stroke="#8f5c1b" strokeWidth="5" />
        <path d="M334 184 C298 202 299 245 336 261 C286 259 262 224 286 194 C299 179 316 176 334 184Z" fill="#fff4ca" stroke="#8f5c1b" strokeWidth="4" />
        <path d="M361 205 L368 221 L384 225 L369 232 L363 248 L356 232 L340 226 L356 220Z" fill="#d98c8f" />
      </g>
    );
  }

  if (type === "rakhi") {
    return (
      <g>
        <circle cx="320" cy="224" r="58" fill="#f1aab5" stroke="#8f5c1b" strokeWidth="5" />
        <circle cx="320" cy="224" r="35" fill="url(#goldBright)" />
        <path d="M320 190 L330 214 L356 214 L335 230 L344 256 L320 240 L296 256 L305 230 L284 214 L310 214Z" fill="#fff7d4" />
      </g>
    );
  }

  if (type === "crown") {
    return (
      <g>
        <path d="M260 250 L276 193 L306 226 L322 180 L342 226 L370 193 L384 250Z" fill="url(#goldBright)" stroke="#8f5c1b" strokeWidth="5" strokeLinejoin="round" />
        <rect x="258" y="250" width="128" height="25" fill="url(#gold)" stroke="#8f5c1b" strokeWidth="5" />
        <circle cx="322" cy="180" r="8" fill="#fff3bd" />
        <circle cx="276" cy="193" r="7" fill="#fff3bd" />
        <circle cx="370" cy="193" r="7" fill="#fff3bd" />
      </g>
    );
  }

  if (type === "bangle") {
    return (
      <g>
        <ellipse cx="320" cy="224" rx="126" ry="82" fill="none" stroke="url(#goldBright)" strokeWidth="20" />
        <ellipse cx="320" cy="224" rx="104" ry="62" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="4" />
        <circle cx="204" cy="224" r="13" fill="#0d0d0e" />
        <circle cx="436" cy="224" r="13" fill="#0d0d0e" />
      </g>
    );
  }

  return (
    <g>
      <circle cx="320" cy="224" r="55" fill="url(#goldBright)" stroke="#8f5c1b" strokeWidth="5" />
      <circle cx="320" cy="224" r="34" fill="#113c74" />
      <circle cx="320" cy="224" r="22" fill="#f7f5ed" />
      <circle cx="320" cy="224" r="10" fill="#173e78" />
      <circle cx="314" cy="218" r="4" fill="#ffffff" opacity=".8" />
    </g>
  );
}

export default function ProductVisual({ type = "evil-eye", label = "NAZAKAT", compact = false }) {
  const isBangle = type === "bangle";
  const angles = isBangle ? [] : beadAngles;

  return (
    <svg
      viewBox="0 0 640 460"
      role="img"
      aria-label={label}
      className="drop-shadow-[0_30px_50px_rgba(84,49,19,.18)]"
    >
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7eb" />
          <stop offset="48%" stopColor="#efd2ad" />
          <stop offset="100%" stopColor="#fff8ef" />
        </linearGradient>
        <radialGradient id="goldBright" cx="36%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#fff6bf" />
          <stop offset="34%" stopColor="#e9bc54" />
          <stop offset="74%" stopColor="#9d651b" />
          <stop offset="100%" stopColor="#ffe49b" />
        </radialGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8a571a" />
          <stop offset="45%" stopColor="#f0ce76" />
          <stop offset="100%" stopColor="#a46a1e" />
        </linearGradient>
      </defs>

      <rect width="640" height="460" fill="url(#bg)" />
      <circle cx="100" cy="72" r="84" fill="#fffdf6" opacity=".24" />
      <circle cx="548" cy="374" r="118" fill="#f4c1c8" opacity=".18" />
      <path d="M0 366 C130 318 220 414 348 356 C470 301 530 332 640 286 V460 H0Z" fill="#fff8ef" opacity=".45" />
      <g opacity=".45">
        {Array.from({ length: 24 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 73) % 640}
            cy={(i * 41) % 460}
            r={i % 3 === 0 ? 2.2 : 1.2}
            fill="#c18a36"
          />
        ))}
      </g>

      <g transform={compact ? "translate(0 10) scale(.98)" : ""}>
        {!isBangle && (
          <>
            <path d="M126 244 C188 172 452 172 514 244" fill="none" stroke="#d7aa5a" strokeWidth="6" strokeLinecap="round" />
            {angles.map((angle, index) => {
              const point = polarToCartesian(angle);
              const isGold = index % 3 === 1;
              return (
                <circle
                  key={angle}
                  cx={point.x}
                  cy={point.y}
                  r={isGold ? 12 : 14}
                  fill={isGold ? "url(#goldBright)" : "#0d0c0d"}
                  stroke={isGold ? "#8f5c1b" : "#202020"}
                  strokeWidth="2"
                />
              );
            })}
            <path d="M134 245 C96 268 96 307 132 319" fill="none" stroke="url(#gold)" strokeWidth="7" strokeLinecap="round" />
            <path d="M506 245 C544 268 544 307 508 319" fill="none" stroke="url(#gold)" strokeWidth="7" strokeLinecap="round" />
          </>
        )}
        <Charm type={type === "evil-eye-blue" ? "evil-eye" : type} />
      </g>
    </svg>
  );
}
