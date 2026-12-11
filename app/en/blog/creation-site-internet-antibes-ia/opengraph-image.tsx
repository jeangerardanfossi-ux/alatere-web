import { ImageResponse } from 'next/og';

/** Carte sociale de l'article A8, version anglaise (1200×630). */
export const alt =
  'Building a website in Antibes: agency, freelancer or AI, which should you choose?';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '90px',
          background: 'linear-gradient(135deg, #163a6e 0%, #0f2a52 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 26,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#C0934A',
            marginBottom: 28,
          }}
        >
          Alatere ecoM · Resources
        </div>
        <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.1, marginBottom: 28 }}>
          Building a website in Antibes: agency or AI?
        </div>
        <div style={{ fontSize: 34, color: '#c8d6ee', lineHeight: 1.35 }}>
          Real budgets · What AI does alone · Getting found on Google
        </div>
        <div style={{ fontSize: 26, color: '#8fa6c9', marginTop: 44 }}>
          alatere-web.com
        </div>
      </div>
    ),
    size,
  );
}
