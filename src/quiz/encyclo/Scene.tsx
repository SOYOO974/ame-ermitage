import type { ReactNode } from 'react';
import type { ZoneId } from './zones';

// Décors dessinés par le code : légers, nets sur un très grand écran, sans image à charger.
const Rays = () => (
  <g fill="#fff" opacity="0.09">
    <path d="M120 0h90l170 600H190zM430 0h60l110 600H500zM720 0h110l90 600H770z" />
  </g>
);
const Coral = ({ x, s = 1, c }: { x: number; s?: number; c: string }) => (
  <g transform={`translate(${x} 600) scale(${s})`} stroke={c} strokeWidth="13" strokeLinecap="round" fill="none">
    <path d="M0 0v-70M0-30l-32-38v-34M0-44l30-32v-38M-32-70l-22-20M30-78l22-18M0-70l-10-44" />
  </g>
);
const Grass = ({ from, to, c }: { from: number; to: number; c: string }) => (
  <g stroke={c} strokeWidth="5" strokeLinecap="round" fill="none">
    {Array.from({ length: Math.round((to - from) / 13) }, (_, i) => {
      const x = from + i * 13;
      const h = 46 + ((i * 37) % 50);
      return <path key={x} d={`M${x} 600q${i % 2 ? 9 : -9}-${h / 2} ${i % 3 ? 5 : -7}-${h}`} />;
    })}
  </g>
);

const SCENES: Record<ZoneId, { sky: [string, string]; draw: ReactNode }> = {
  jardin: {
    sky: ['#4fb9dd', '#c9eef0'],
    draw: (
      <>
        <circle cx="850" cy="85" r="46" fill="#fbd679" />
        <path d="M0 250h1000v90H0z" fill="#19b8c4" />
        <path d="M0 262q125-14 250 0t250 0 250 0 250 0v14q-125 14-250 0t-250 0-250 0-250 0z" fill="#fff" opacity="0.5" />
        <path d="M0 330q250-46 520-14t480-20v304H0z" fill="#f0dcae" />
        <path d="M0 440q300-50 560-4t440-16v180H0z" fill="#e6cb92" />
        <g fill="#3f9a5c">
          <path d="M-20 600q-10-150 70-150t70 150zM880 600q0-130 70-130t80 130z" />
          <path d="M70 600q10-90 70-90t60 90zM800 600q10-80 60-80t60 80z" fill="#55b06d" />
        </g>
      </>
    ),
  },
  herbier: {
    sky: ['#6fd8df', '#0f8fa6'],
    draw: (
      <>
        <Rays />
        <path d="M0 500q250-44 500-8t500-10v118H0z" fill="#efdcb2" />
        <Grass from={0} to={330} c="#3d9c55" />
        <Grass from={690} to={1000} c="#4bab60" />
      </>
    ),
  },
  corail: {
    sky: ['#2fb4cc', '#0a5d7a'],
    draw: (
      <>
        <Rays />
        <path d="M0 520q180-60 400-16t600-24v120H0z" fill="#0b5068" />
        <Coral x={70} s={1.2} c="#f2806a" />
        <Coral x={180} s={0.8} c="#f5b83d" />
        <Coral x={830} s={0.9} c="#d98bd0" />
        <Coral x={940} s={1.3} c="#f2806a" />
        <path d="M250 600q0-70 80-70t80 70zM640 600q0-54 66-54t66 54z" fill="#c9a24e" />
      </>
    ),
  },
  habitants: {
    sky: ['#1c93b5', '#06324a'],
    draw: (
      <>
        <Rays />
        <path d="M0 540q220-70 460-18t540-30v108H0z" fill="#07415a" />
        <Coral x={60} s={1} c="#19a5a8" />
        <Coral x={920} s={1.15} c="#19a5a8" />
        <g fill="#8fe6e0" opacity="0.35">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path key={i} transform={`translate(${380 + i * 42} ${70 + ((i * 29) % 52)})`} d="M0 0q12-9 24 0q-12 9-24 0zM1 0l-9-6v12z" />
          ))}
        </g>
      </>
    ),
  },
  tresors: {
    sky: ['#1a7f9c', '#0a3550'],
    draw: (
      <>
        <path d="M0 0h1000v70q-120 70-260 26T500 92 250 84 0 120z" fill="#082b40" />
        <path d="M0 0v600h90q50-120 6-230T70 150 120 0zM1000 0v600h-90q-60-130-10-250t10-220-40-130z" fill="#0b4058" />
        <path d="M0 520q240-60 500-14t500-16v110H0z" fill="#d9bf8c" />
        <path d="M190 600q0-62 74-62t76 62zM660 600q0-80 96-80t92 80z" fill="#0b4058" />
        <Coral x={60} s={0.9} c="#e0719a" />
        <Coral x={945} s={1.05} c="#f5b83d" />
      </>
    ),
  },
  large: {
    sky: ['#8fd3ec', '#e4f6f7'],
    draw: (
      <>
        <circle cx="140" cy="90" r="42" fill="#fbd679" />
        <g fill="#fff" opacity="0.85">
          <path d="M640 110q6-34 44-30 18-36 58-20 34-10 40 26 40-2 38 24zM330 70q4-22 30-20 14-22 40-10 24-4 26 16 24 0 22 14z" />
        </g>
        <path d="M0 260h1000v340H0z" fill="#12789a" />
        <path d="M0 268q83-22 167 0t167 0 166 0 167 0 167 0 166 0v70H0z" fill="#2f9dba" />
        <path d="M0 380q125-26 250 0t250 0 250 0 250 0v220H0z" fill="#0d5f80" />
        <path d="M0 490q125-24 250 0t250 0 250 0 250 0v110H0z" fill="#083f5a" />
      </>
    ),
  },
  alerte: {
    sky: ['#7fa7a0', '#2f5a5c'],
    draw: (
      <>
        <path d="M0 520q240-60 480-12t520-22v114H0z" fill="#6d6a55" />
        <Coral x={80} s={1.1} c="#e9e6dc" />
        <Coral x={210} s={0.75} c="#d9d5c8" />
        <Coral x={920} s={1.2} c="#e9e6dc" />
        <Grass from={620} to={840} c="#6f8a35" />
        <path d="M0 0h1000v60q-150 60-330 20T330 90 0 60z" fill="#7a5a3a" opacity="0.28" />
      </>
    ),
  },
};

export function Scene({ zone }: { zone: ZoneId }) {
  const { sky, draw } = SCENES[zone];
  return (
    <svg className="en-scene" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`en-sky-${zone}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} />
          <stop offset="1" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width="1000" height="600" fill={`url(#en-sky-${zone})`} />
      {draw}
    </svg>
  );
}
