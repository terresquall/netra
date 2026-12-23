'use client';

export default function SolarEye() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 400"
      width="100%"
      height="100%"
      className="solar-eye"
    >
      <defs>
        <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f4d03f" />
          <stop offset="50%" stopColor="#c9a227" />
          <stop offset="100%" stopColor="#b8860b" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f4d03f" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#c9a227" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft glow behind */}
      <circle cx="200" cy="200" r="160" fill="url(#glow)" />

      {/* Outer orbit rings (static, subtle) */}
      <circle cx="200" cy="200" r="140" fill="none" stroke="url(#gold)" strokeWidth="0.5" opacity="0.25" />
      <circle cx="200" cy="200" r="110" fill="none" stroke="url(#gold)" strokeWidth="0.5" opacity="0.2" />
      <circle cx="200" cy="200" r="80" fill="none" stroke="url(#gold)" strokeWidth="0.5" opacity="0.15" />

      {/* Orbiting planets */}
      <g>
        {/* Mercury-like - fast, close */}
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 200 200"
            to="360 200 200"
            dur="8s"
            repeatCount="indefinite"
          />
          <circle cx="200" cy="120" r="4" fill="#e8e8e8" />
        </g>

        {/* Venus-like */}
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 200 200"
            to="360 200 200"
            dur="12s"
            repeatCount="indefinite"
          />
          <circle cx="200" cy="105" r="5.5" fill="#f5d76e" />
        </g>

        {/* Earth-like */}
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 200 200"
            to="360 200 200"
            dur="18s"
            repeatCount="indefinite"
          />
          <circle cx="200" cy="90" r="6" fill="#5dade2" />
        </g>

        {/* Mars-like */}
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 200 200"
            to="360 200 200"
            dur="24s"
            repeatCount="indefinite"
          />
          <circle cx="200" cy="70" r="4.5" fill="#e74c3c" />
        </g>

        {/* Outer planet - slow */}
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 200 200"
            to="360 200 200"
            dur="40s"
            repeatCount="indefinite"
          />
          <circle cx="200" cy="50" r="7" fill="#d4a574" />
        </g>
      </g>

      {/* Central eye */}
      <g transform="translate(100, 100) scale(1)">
        <circle cx="100" cy="100" r="90" fill="none" stroke="url(#gold)" strokeWidth="2" opacity="0.6" />
        <circle cx="100" cy="100" r="78" fill="none" stroke="url(#gold)" strokeWidth="1" opacity="0.4" />
        <ellipse cx="100" cy="100" rx="55" ry="32" fill="none" stroke="url(#gold)" strokeWidth="3" />
        <circle cx="100" cy="100" r="18" fill="url(#gold)" />
        <circle cx="100" cy="100" r="8" fill="#0f0f12" />
        <circle cx="105" cy="95" r="4" fill="#fff" opacity="0.8" />
        <polygon points="100,30 103,40 100,38 97,40" fill="url(#gold)" />
        <polygon points="170,100 160,103 162,100 160,97" fill="url(#gold)" />
        <polygon points="100,170 97,160 100,162 103,160" fill="url(#gold)" />
        <polygon points="30,100 40,97 38,100 40,103" fill="url(#gold)" />
      </g>
    </svg>
  );
}
