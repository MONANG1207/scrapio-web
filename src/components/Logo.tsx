export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill="#12B857" />
        <path
          d="M11 15.5C11 11.9 13.9 9 17.5 9H20.5L18.5 6.8M25 20.5C25 24.1 22.1 27 18.5 27H15.5L17.5 29.2"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="18" r="4.5" fill="#F5B820" />
      </svg>
      <span
        className="text-xl font-bold tracking-tight text-[#1C1B1F]"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        Scrapio
      </span>
    </span>
  );
}
