export default function LogoMark({ width = 56 }) {
  return (
    <svg
      width={width}
      height={width}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <circle cx="24" cy="36" r="16" stroke="#2bb5c4" strokeWidth="6" />
      <circle cx="40" cy="36" r="16" stroke="#9b3f96" strokeWidth="6" />
      <path d="M18 20a18 18 0 0 1 28 0" stroke="#0e7c8a" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
