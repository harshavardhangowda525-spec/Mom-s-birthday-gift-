"use client";

import { useEffect, useState } from "react";

/**
 * An original illustrated ladies' watch: rose-gold case and bracelet,
 * pearl dial, and hands that show the real time and tick live.
 * `hands` can override the angles (used for the spinning clock intro).
 */
export function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export function DialFace({ hour, minute, second, id = "w" }: { hour: number; minute: number; second?: number; id?: string }) {
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-pearl`} cx="38%" cy="32%" r="80%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#fbf1ee" />
          <stop offset="65%" stopColor="#efe2f2" />
          <stop offset="100%" stopColor="#e6d3c8" />
        </radialGradient>
        <linearGradient id={`${id}-rose`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbe3d6" />
          <stop offset="35%" stopColor="#e7b49c" />
          <stop offset="65%" stopColor="#c98a70" />
          <stop offset="100%" stopColor="#f3d2c0" />
        </linearGradient>
        <linearGradient id={`${id}-hand`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8a5444" />
          <stop offset="50%" stopColor="#c98a70" />
          <stop offset="100%" stopColor="#8a5444" />
        </linearGradient>
      </defs>
      <circle r="100" fill={`url(#${id}-pearl)`} />
      {/* iridescent shimmer rings */}
      <circle r="78" fill="none" stroke="#e8a7b6" strokeOpacity="0.18" strokeWidth="18" />
      <circle r="52" fill="none" stroke="#b9a5d1" strokeOpacity="0.15" strokeWidth="14" />
      {/* minute track */}
      {Array.from({ length: 60 }).map((_, i) => (
        <line key={i} x1="0" y1="-93" x2="0" y2={i % 5 === 0 ? -86 : -90} stroke="#b07a63" strokeWidth={i % 5 === 0 ? 1.6 : 0.6} transform={`rotate(${i * 6})`} />
      ))}
      {/* hour indices */}
      {Array.from({ length: 12 }).map((_, i) =>
        i === 0 ? null : <rect key={i} x="-2" y="-82" width="4" height={i % 3 === 0 ? 16 : 10} rx="2" fill={`url(#${id}-rose)`} stroke="#a8705a" strokeWidth="0.4" transform={`rotate(${i * 30})`} />,
      )}
      {/* 12 o'clock: a little diamond */}
      <path d="M0 -84 L 6 -76 L 0 -66 L -6 -76 Z" fill="#ffffff" stroke="#c98a70" strokeWidth="1" />
      <path d="M0 -84 L 6 -76 L -6 -76 Z" fill="#f6eefb" />
      <text y="38" textAnchor="middle" fill="#8a5444" style={{ fontFamily: "var(--font-cormorant)", fontSize: 13, letterSpacing: 3, fontWeight: 600 }}>
        FOR MOM
      </text>
      <text y="52" textAnchor="middle" fill="#b07a63" style={{ fontFamily: "var(--font-caveat)", fontSize: 11 }}>
        with love
      </text>
      {/* hands */}
      <g transform={`rotate(${hour})`}>
        <path d="M-4 10 L -3 -42 L 0 -50 L 3 -42 L 4 10 Z" fill={`url(#${id}-hand)`} />
      </g>
      <g transform={`rotate(${minute})`}>
        <path d="M-3 12 L -2 -68 L 0 -76 L 2 -68 L 3 12 Z" fill={`url(#${id}-hand)`} />
      </g>
      {second !== undefined && (
        <g transform={`rotate(${second})`}>
          <line x1="0" y1="16" x2="0" y2="-80" stroke="#e8a7b6" strokeWidth="1.2" />
          <circle cy="-62" r="3" fill="none" stroke="#e8a7b6" strokeWidth="1.2" />
        </g>
      )}
      <circle r="6" fill={`url(#${id}-rose)`} stroke="#8a5444" strokeWidth="0.8" />
      <circle r="2" fill="#fff" />
    </g>
  );
}

export default function WatchArt({ className = "" }: { className?: string }) {
  const now = useClock();
  const h = now ? ((now.getHours() % 12) + now.getMinutes() / 60) * 30 : 300;
  const m = now ? (now.getMinutes() + now.getSeconds() / 60) * 6 : 60;
  const s = now ? now.getSeconds() * 6 : 0;
  return (
    <svg viewBox="-150 -280 300 560" className={`overflow-visible ${className}`} aria-hidden>
      <defs>
        <linearGradient id="wa-rose" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbe3d6" />
          <stop offset="35%" stopColor="#e7b49c" />
          <stop offset="65%" stopColor="#c98a70" />
          <stop offset="100%" stopColor="#f3d2c0" />
        </linearGradient>
        <linearGradient id="wa-link" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b9775e" />
          <stop offset="30%" stopColor="#f6d6c4" />
          <stop offset="55%" stopColor="#d89c82" />
          <stop offset="100%" stopColor="#a8664e" />
        </linearGradient>
        <radialGradient id="wa-glass" cx="30%" cy="25%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="40%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <clipPath id="wa-face">
          <circle r="100" />
        </clipPath>
      </defs>

      {/* bracelet: tapered links above and below */}
      {[-1, 1].map((dir) => (
        <g key={dir}>
          {Array.from({ length: 9 }).map((_, i) => {
            const y = dir * (112 + i * 19);
            const w = 78 - i * 2.2;
            return (
              <g key={i}>
                <rect x={-w / 2} y={dir < 0 ? y - 17 : y} width={w} height="17" rx="5" fill="url(#wa-link)" stroke="#9a5e47" strokeWidth="0.8" />
                <rect x={-w / 6} y={dir < 0 ? y - 17 : y} width={w / 3} height="17" rx="3" fill="#f8e2d5" opacity="0.6" />
              </g>
            );
          })}
        </g>
      ))}
      {/* lugs */}
      <path d="M-52 -96 L -46 -120 L 46 -120 L 52 -96 Z" fill="url(#wa-rose)" stroke="#9a5e47" strokeWidth="0.8" />
      <path d="M-52 96 L -46 120 L 46 120 L 52 96 Z" fill="url(#wa-rose)" stroke="#9a5e47" strokeWidth="0.8" />
      {/* crown */}
      <rect x="116" y="-11" width="16" height="22" rx="4" fill="url(#wa-rose)" stroke="#9a5e47" strokeWidth="0.8" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={119 + i * 2.5} y1="-9" x2={119 + i * 2.5} y2="9" stroke="#9a5e47" strokeWidth="0.6" />
      ))}
      {/* case + bezel with crystals */}
      <circle r="120" fill="url(#wa-rose)" stroke="#9a5e47" strokeWidth="1" />
      <circle r="110" fill="none" stroke="#fff1e8" strokeWidth="2" opacity="0.7" />
      {Array.from({ length: 24 }).map((_, i) => (
        <circle key={i} cx="0" cy="-110" r="3.2" fill="#ffffff" stroke="#e7b49c" strokeWidth="0.6" transform={`rotate(${i * 15})`} />
      ))}
      <circle r="103" fill="#9a5e47" />
      <g clipPath="url(#wa-face)">
        <DialFace hour={h} minute={m} second={s} id="wa" />
        <circle r="100" fill="url(#wa-glass)" />
        {/* sweeping shine across the crystal */}
        <g transform="rotate(25)">
          <rect x="-200" y="-160" width="56" height="320" fill="#ffffff" opacity="0.35" style={{ animation: "watch-sheen 4.5s ease-in-out 1.2s infinite" }} />
        </g>
      </g>
    </svg>
  );
}
