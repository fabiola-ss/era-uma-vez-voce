/** Ícone da marca: a lua que embala a estrelinha. */
export function Logo({ tamanho = 40, rotulo }: { tamanho?: number; rotulo?: string }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 100 100"
      role={rotulo ? "img" : undefined}
      aria-label={rotulo}
      aria-hidden={rotulo ? undefined : true}
    >
      <rect width="100" height="100" rx="23" fill="#121638" />
      <circle cx="50" cy="52" r="29" fill="#f5c86a" />
      <circle cx="50" cy="39" r="27" fill="#121638" />
      <path
        d="M50 38 L52.94 44.95 L60.46 45.6 L54.76 50.55 L56.47 57.9 L50 54 L43.53 57.9 L45.24 50.55 L39.54 45.6 L47.06 44.95Z"
        fill="#fff1c4"
        stroke="#fff1c4"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M46.2 48.4 q1.3 1.3 2.6 0" fill="none" stroke="#121638" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M51.2 48.4 q1.3 1.3 2.6 0" fill="none" stroke="#121638" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}
