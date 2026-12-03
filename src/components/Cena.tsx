"use client";

import { useTema } from "./TemaProvider";

/** Gera números "aleatórios" sempre iguais, para a cena não mudar a cada visita. */
function sorteador(semente: number) {
  let s = semente;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function Cena({ className = "", semente = 7 }: { className?: string; semente?: number }) {
  const { tema } = useTema();
  const r = sorteador(semente);
  const pontos = Array.from({ length: 22 }, () => ({
    x: r() * 300,
    y: r() * 85,
    s: r() * 1.6 + 0.6,
    o: 0.4 + r() * 0.6,
  }));
  const id = `ceu-${semente}`;

  return (
    <svg
      viewBox="0 0 300 150"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--t-ceu1)" />
          <stop offset="1" stopColor="var(--t-ceu2)" />
        </linearGradient>
        <mask id={`${id}-lua`}>
          <rect width="300" height="150" fill="#fff" />
          <circle cx="241" cy="54" r="19" fill="#000" />
        </mask>
      </defs>
      <rect width="300" height="150" fill={`url(#${id})`} />

      {tema.enfeite === "estrelas" &&
        pontos.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.s} fill="#fff" opacity={p.o} />)}
      {tema.enfeite === "bolhas" &&
        pontos.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y + 20} r={p.s * 2.2} fill="none" stroke="#bff3ee" strokeWidth="1.2" opacity="0.55" />
        ))}
      {tema.enfeite === "nuvens" &&
        pontos.slice(0, 4).map((p, i) => (
          <g key={i} fill="#fff" opacity="0.8">
            <ellipse cx={p.x} cy={p.y / 1.5 + 10} rx="22" ry="8" />
            <ellipse cx={p.x + 10} cy={p.y / 1.5 + 4} rx="12" ry="9" />
          </g>
        ))}
      {tema.enfeite === "passaros" &&
        pontos.slice(0, 5).map((p, i) => (
          <path
            key={i}
            d={`M${p.x} ${p.y} q4 -4 8 0 q4 -4 8 0`}
            fill="none"
            stroke="var(--t-morro2)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}

      {/* Na Noite Estrelada o astro vira lua crescente (recortada por máscara). */}
      <circle
        cx="232"
        cy="62"
        r="22"
        fill="var(--t-astro)"
        mask={tema.enfeite === "estrelas" ? `url(#${id}-lua)` : undefined}
      />
      <path d="M0 110 Q70 80 150 105 T300 95 V150 H0Z" fill="var(--t-morro1)" />
      <path d="M0 130 Q90 108 170 128 T300 122 V150 H0Z" fill="var(--t-morro2)" />
    </svg>
  );
}
