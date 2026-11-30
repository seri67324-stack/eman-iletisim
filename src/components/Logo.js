export default function LogoMark({ width = 56 }) {
  const height = Math.round((width * 318) / 435);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 435 318"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: 'block', flexShrink: 0, height: 'auto' }}
    >
      <defs>
        <linearGradient id="emanTealGrad" x1="20" y1="70" x2="230" y2="295" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2CD4E2" />
          <stop offset="55%" stopColor="#1598AE" />
          <stop offset="100%" stopColor="#1B3C73" />
        </linearGradient>
        <linearGradient id="emanMagGrad" x1="200" y1="80" x2="415" y2="295" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F268AE" />
          <stop offset="55%" stopColor="#C8439B" />
          <stop offset="100%" stopColor="#6D2C87" />
        </linearGradient>
        <linearGradient id="emanTopBridge" x1="115" y1="12" x2="320" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26C6D6" />
          <stop offset="100%" stopColor="#176B8A" />
        </linearGradient>
      </defs>

      {/* Top connecting arch */}
      <path
        d="M116 68C144 33 182 16 218 16C255 16 293 34 321 70L294 92C273 64 246 50 218 50C190 50 164 63 142 90L116 68Z"
        fill="url(#emanTopBridge)"
      />

      {/* Left teal ring */}
      <circle
        cx="134"
        cy="192"
        r="96"
        stroke="url(#emanTealGrad)"
        strokeWidth="34"
      />

      {/* Right magenta ring */}
      <circle
        cx="301"
        cy="192"
        r="96"
        stroke="url(#emanMagGrad)"
        strokeWidth="34"
      />

      {/* Interlock overlap highlight on left ring */}
      <path
        d="M204 126C222 145 232 168 232 192C232 222 218 249 196 266"
        stroke="#27C8D8"
        strokeWidth="34"
        strokeLinecap="round"
      />

      {/* Smartphone icon inside left ring */}
      <g transform="translate(106, 138)" fill="#1F356B">
        <rect x="4" y="2" width="48" height="88" rx="9" />
        <rect x="10" y="12" width="36" height="60" rx="3" fill="#FFFFFF" />
        <circle cx="28" cy="81" r="4.5" fill="#FFFFFF" />
        <rect x="21" y="6.5" width="14" height="2.5" rx="1.25" fill="#FFFFFF" />
      </g>

      {/* Laptop icon inside right ring */}
      <g transform="translate(254, 152)" fill="#2D2966">
        <rect x="10" y="6" width="74" height="48" rx="6" />
        <rect x="16" y="12" width="62" height="36" rx="2.5" fill="#FFFFFF" />
        <path d="M2 58H92L87 67C86 68.8 84.1 70 82 70H12C9.9 70 8 68.8 7 67L2 58Z" />
      </g>
    </svg>
  );
}
