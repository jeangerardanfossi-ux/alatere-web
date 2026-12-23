'use client';

/**
 * Décoration de Noël de la page d'accueil : neige légère sur le hero, petit
 * sapin et guirlande lumineuse autour du badge Alatere.
 *
 * Période : du 15 décembre au 4 janvier inclus, heure de Paris. La date est
 * lue dans le navigateur (et non au build) pour que la décoration s'arrête
 * d'elle-même sans nouvelle mise en ligne.
 *
 * Aperçu hors période : ?noel=on · pour la couper : ?noel=off.
 */

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import styles from './Noel.module.css';

function inSeason(now = new Date()): boolean {
  const [m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', month: '2-digit', day: '2-digit' })
    .format(now)
    .split('-')
    .map(Number);
  return (m === 12 && d >= 15) || (m === 1 && d <= 4);
}

const NoelCtx = createContext(false);

export function NoelProvider({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('noel');
    setOn(param === 'on' ? true : param === 'off' ? false : inSeason());
  }, []);
  return <NoelCtx.Provider value={on}>{children}</NoelCtx.Provider>;
}

const useNoel = () => useContext(NoelCtx);

/* ---------- Neige (calque du hero) ---------- */
const FLAKES = Array.from({ length: 46 }, (_, i) => {
  // Pseudo-aléatoire déterministe : même rendu à chaque visite.
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  const dur = 9 + r(1) * 9;
  return { left: r(2) * 100, size: 2 + Math.round(r(3) * 4), dur, delay: -r(4) * dur };
});

export function NoelHeroLayer() {
  if (!useNoel()) return null;
  return (
    <div className={styles.layer} aria-hidden="true">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className={styles.flake}
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------- Guirlande autour du badge + sapin ---------- */
const BULB_COUNT = 18;
const BULB_COLORS = ['#e4c078', '#d9503f', '#e4c078', '#88b456'];

/** Fil de la guirlande : un cercle légèrement festonné entre chaque ampoule. */
const WIRE = Array.from({ length: 361 }, (_, deg) => {
  const a = (deg * Math.PI) / 180;
  const r = 45 - Math.abs(Math.sin((a * BULB_COUNT) / 2)) * 2.4;
  return `${deg === 0 ? 'M' : 'L'}${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`;
}).join(' ');

const BULBS = Array.from({ length: BULB_COUNT }, (_, i) => {
  const a = (i / BULB_COUNT) * 2 * Math.PI;
  return { x: 50 + 45 * Math.cos(a), y: 50 + 45 * Math.sin(a), color: BULB_COLORS[i % BULB_COLORS.length] };
});

export function NoelBadgeDecor() {
  if (!useNoel()) return null;
  return (
    <>
      <svg className={styles.ring} viewBox="0 0 100 100" aria-hidden="true">
        <path d={WIRE} fill="none" stroke="#2f4a22" strokeWidth="0.9" />
        {BULBS.map((b, i) => (
          <g key={i} className={styles.bulb} style={{ animationDelay: `${(i % 6) * 0.4}s` }}>
            <circle cx={b.x} cy={b.y} r="3.4" fill={b.color} opacity="0.28" />
            <circle cx={b.x} cy={b.y} r="1.9" fill={b.color} />
          </g>
        ))}
      </svg>
      <svg className={styles.tree} viewBox="0 0 60 84" aria-hidden="true">
        <rect x="26" y="70" width="8" height="10" rx="1" fill="#7a4e2a" />
        <path d="M30 14 L48 40 H38 L54 60 H40 L56 74 H4 L20 60 H6 L22 40 H12 Z" fill="#305424" />
        <path d="M30 14 L48 40 H38 L54 60 H40 L56 74 H30 Z" fill="#3e6a2e" />
        <path d="M17 46 Q30 52 42 44 M12 64 Q30 70 48 62" fill="none" stroke="#e4c078" strokeWidth="1.2" />
        <circle className={styles.ball} cx="22" cy="54" r="2.6" fill="#d9503f" />
        <circle className={styles.ball} cx="38" cy="50" r="2.6" fill="#e4c078" style={{ animationDelay: '0.6s' }} />
        <circle className={styles.ball} cx="30" cy="66" r="2.6" fill="#e4c078" style={{ animationDelay: '1.2s' }} />
        <circle className={styles.ball} cx="45" cy="69" r="2.6" fill="#d9503f" style={{ animationDelay: '0.3s' }} />
        <path
          className={styles.star}
          d="M30 3 L32.4 9.2 L39 9.4 L33.8 13.4 L35.6 19.8 L30 16 L24.4 19.8 L26.2 13.4 L21 9.4 L27.6 9.2 Z"
          fill="#e4c078"
        />
      </svg>
    </>
  );
}
