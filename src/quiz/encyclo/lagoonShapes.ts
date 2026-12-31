// Formes, textures et matières du lagon 3D. Tout est calculé à l'ouverture, rien n'est téléchargé.
// Règle : une forme détaillée près des escales, une forme simple au loin (voir `scatter` dans lagoonEngine.ts).
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** Hasard reproductible : le lagon est le même à chaque visite. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ---------- Bruit ----------
const TABLE = (() => {
  const r = seeded(7919);
  return Float32Array.from({ length: 4096 }, () => r());
})();
/** Bruit doux entre 0 et 1. `wrap` : période, pour des textures qui se répètent sans couture. */
export function noise(x: number, y: number, wrap = 64): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const fx = x - xi;
  const fy = y - yi;
  const m = (n: number) => ((n % wrap) + wrap) % wrap;
  const v = (a: number, b: number) => TABLE[(m(b) % 64) * 64 + (m(a) % 64)];
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const top = v(xi, yi) + (v(xi + 1, yi) - v(xi, yi)) * sx;
  const low = v(xi, yi + 1) + (v(xi + 1, yi + 1) - v(xi, yi + 1)) * sx;
  return top + (low - top) * sy;
}
export const fbm = (x: number, y: number, octaves = 4, wrap = 64): number => {
  let sum = 0;
  let amp = 0.5;
  let w = wrap;
  for (let i = 0; i < octaves; i++) {
    sum += noise(x, y, Math.min(w, 64)) * amp;
    x *= 2;
    y *= 2;
    w *= 2;
    amp /= 2;
  }
  return sum;
};

// ---------- Textures ----------
function texture(size: number, dot: (u: number, v: number) => [number, number, number, number?], repeat = true): THREE.DataTexture {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const [r, g, b, a = 1] = dot(x / size, y / size);
      data.set([r * 255, g * 255, b * 255, a * 255].map((n) => Math.max(0, Math.min(255, n))), (y * size + x) * 4);
    }
  const t = new THREE.DataTexture(data, size, size);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}
function drawn(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Filets de lumière qui dansent au fond de l'eau. */
const causticTexture = () =>
  texture(256, (u, v) => {
    const T = Math.PI * 2;
    const px = ((u * T) % T) - 250;
    const py = ((v * T) % T) - 250;
    let ix = px;
    let iy = py;
    let c = 1;
    for (let n = 0; n < 5; n++) {
      const t = 23 * (1 - 3.5 / (n + 1));
      const nx = px + Math.cos(t - ix) + Math.sin(t + iy);
      iy = py + Math.sin(t - iy) + Math.cos(t + ix);
      ix = nx;
      c += 1 / Math.hypot(px / (Math.sin(ix + t) / 0.005), py / (Math.cos(iy + t) / 0.005));
    }
    c = Math.abs(1.17 - (c / 5) ** 1.4) ** 8;
    return [c, c, c];
  });
/** Grain fin : sable, peau du corail, roche. */
const grainTexture = () => texture(256, (u, v) => {
  const a = fbm(u * 8, v * 8, 5, 8);
  const b = noise(u * 64, v * 64, 64);
  return [a * 0.75 + b * 0.25, b, a];
});
/** Sillons du corail cerveau. */
const brainTexture = () => {
  const t = texture(256, (u, v) => {
    // Lignes de niveau d'un bruit fin : elles serpentent et se referment, comme les vrais sillons.
    const w = noise(u * 16, v * 16, 16) + (noise(u * 32 + 7, v * 32 + 3, 32) - 0.5) * 0.35;
    const s = Math.min(1, Math.abs(((w * 3) % 1) - 0.5) * 3.4);
    const k = 0.5 + 0.62 * s;
    return [k, k, k * 0.94];
  });
  return t;
};
const foamTexture = () => texture(256, (u, v) => {
  const n = fbm(u * 16, v * 6, 5, 16);
  const edge = Math.sin(v * Math.PI);
  return [1, 1, 1, Math.max(0, (n * 1.7 + edge * 0.75 - 1.02) * 2.6)];
});
/** Feuillage du filao : fins rameaux qui pendent. */
const needleTexture = () => drawn(256, 256, (g) => {
  const r = seeded(5);
  g.lineCap = 'round';
  for (let i = 0; i < 150; i++) {
    const x = 128 + (r() - 0.5) * 150;
    const y = 20 + r() * 90;
    g.strokeStyle = ['#6d9166', '#86a878', '#577a55', '#9ab98a'][i % 4];
    g.lineWidth = 1.6 + r() * 1.8;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + (x - 128) * 0.35, y + 40, x + (x - 128) * 0.45 + (r() - 0.5) * 16, y + 70 + r() * 70);
    g.stroke();
  }
});
/** Bouquet de feuilles charnues, pour les arbustes de la plage. */
const leafTexture = () => drawn(256, 256, (g) => {
  const r = seeded(11);
  g.translate(128, 128);
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4;
    const len = 118 - i * 3.2;
    g.save();
    g.rotate(a);
    const shade = g.createLinearGradient(0, 0, len, 0);
    const base = 88 + i * 3 + r() * 14;
    shade.addColorStop(0, `hsl(${100 + r() * 14} 38% ${base * 0.24}%)`);
    shade.addColorStop(1, `hsl(${96 + r() * 14} 40% ${base * 0.38}%)`);
    g.fillStyle = shade;
    g.beginPath();
    g.moveTo(8, 0);
    g.bezierCurveTo(len * 0.4, -len * 0.26, len * 0.85, -len * 0.22, len, 0);
    g.bezierCurveTo(len * 0.85, len * 0.22, len * 0.4, len * 0.26, 8, 0);
    g.fill();
    g.strokeStyle = 'rgb(226 240 200 / 0.45)';
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(10, 0);
    g.lineTo(len * 0.92, 0);
    g.stroke();
    g.restore();
  }
});
/** Gorgone : un éventail de branches fines. */
const fanTexture = () => drawn(256, 256, (g) => {
  const r = seeded(23);
  g.strokeStyle = '#fff';
  g.lineCap = 'round';
  const grow = (x: number, y: number, a: number, len: number, w: number) => {
    if (len < 7) return;
    const nx = x + Math.sin(a) * len;
    const ny = y - Math.cos(a) * len;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(nx, ny);
    g.stroke();
    for (const side of [-1, 1]) grow(nx, ny, a * 0.92 + side * (0.22 + r() * 0.24), len * (0.76 + r() * 0.1), Math.max(w * 0.74, 1.8));
  };
  grow(128, 254, 0, 46, 9);
});
/** Rayons de soleil dans l'eau. */
const shaftTexture = () => texture(128, (u, v) => {
  const k = Math.sin(u * Math.PI) ** 2 * (0.55 + 0.45 * noise(u * 9, 3.3)) * Math.min(1, v * 1.15) ** 1.6 * Math.min(1, (1 - v) * 4);
  return [k, k, k];
}, false);
/** Point flou : poussières en suspension. */
export const dotTexture = () => texture(32, (u, v) => [1, 1, 1, Math.max(0, 1 - Math.hypot(u - 0.5, v - 0.5) * 2) ** 1.5], false);
/** Ciel de nuit : étoiles serrées en haut, voile de la Voie lactée. */
const starTexture = () => drawn(2048, 1024, (g) => {
  const sky = g.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#071127');
  sky.addColorStop(0.7, '#10264a');
  sky.addColorStop(1, '#1d3c60');
  g.fillStyle = sky;
  g.fillRect(0, 0, 2048, 1024);
  g.fillStyle = '#1d3c60';
  g.fillRect(0, 512, 2048, 512);
  const r = seeded(1912);
  const way = (x: number) => 250 + Math.sin((x / 2048) * Math.PI * 2 + 1) * 150;
  for (let i = 0; i < 260; i++) {
    const x = r() * 2048;
    const y = way(x) + (r() - 0.5) * 90;
    const rad = 24 + r() * 60;
    const f = g.createRadialGradient(x, y, 0, x, y, rad);
    f.addColorStop(0, 'rgb(150 180 230 / 0.055)');
    f.addColorStop(1, 'rgb(150 180 230 / 0)');
    g.fillStyle = f;
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  for (let i = 0; i < 2100; i++) {
    const x = r() * 2048;
    const y = i % 3 ? r() * 500 : way(x) + (r() - 0.5) * 120;
    const big = r() ** 9;
    // L'image est tassée près du zénith : on élargit les étoiles pour qu'elles restent rondes.
    const wide = Math.min(6, 1 / Math.max(0.12, Math.sin((y / 1024) * Math.PI)));
    g.fillStyle = `rgb(${i % 5 ? '235 243 255' : '255 232 200'} / ${(0.35 + r() * 0.6) * Math.min(1, (512 - y) / 90)})`;
    g.beginPath();
    g.ellipse(x, y, (0.55 + big * 1.8) * wide, 0.55 + big * 1.8, 0, 0, 7);
    g.fill();
  }
});
/** Pleine lune et son halo. */
const moonTexture = () => drawn(256, 256, (g) => {
  const halo = g.createRadialGradient(128, 128, 30, 128, 128, 128);
  halo.addColorStop(0, 'rgb(190 212 255 / 0.55)');
  halo.addColorStop(0.4, 'rgb(170 198 250 / 0.16)');
  halo.addColorStop(1, 'rgb(170 198 250 / 0)');
  g.fillStyle = halo;
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#f6f3e4';
  g.beginPath();
  g.arc(128, 128, 40, 0, 7);
  g.fill();
  g.clip();
  const r = seeded(29);
  for (let i = 0; i < 16; i++) {
    g.fillStyle = `rgb(168 170 172 / ${0.14 + r() * 0.2})`;
    g.beginPath();
    g.arc(96 + r() * 64, 96 + r() * 64, 3 + r() * 12, 0, 7);
    g.fill();
  }
});
const skyTexture = () => {
  const t = drawn(1024, 512, (g) => {
    const sky = g.createLinearGradient(0, 0, 0, 256);
    sky.addColorStop(0, '#3f9bd6');
    sky.addColorStop(0.65, '#86cbea');
    sky.addColorStop(1, '#c9ebf4');
    g.fillStyle = sky;
    g.fillRect(0, 0, 1024, 512);
    g.fillStyle = '#c9ebf4';
    g.fillRect(0, 256, 1024, 256);
    // Alizés : petits nuages alignés, à base plate.
    const r = seeded(77);
    for (let i = 0; i < 26; i++) {
      const x = r() * 1024;
      const y = 150 + r() * 84;
      const s = (0.5 + r()) * (1.25 - (y - 150) / 110);
      for (let k = 0; k < 14; k++) {
        const cx = x + (r() - 0.5) * 90 * s;
        const cy = y - r() * 15 * s;
        const rad = (8 + r() * 14) * s;
        for (const dx of [-1024, 0, 1024]) {
          const puff = g.createRadialGradient(cx + dx, cy, 0, cx + dx, cy, rad);
          puff.addColorStop(0, 'rgb(255 255 255 / 0.55)');
          puff.addColorStop(1, 'rgb(255 255 255 / 0)');
          g.fillStyle = puff;
          g.fillRect(cx + dx - rad, cy - rad, rad * 2, rad * 2);
        }
      }
    }
  });
  return t;
};

// ---------- Matières ----------
export interface Matter {
  time: { value: number };
  /** 1 quand on regarde depuis la surface ou le ciel : l'eau colore le fond selon sa profondeur. */
  above: { value: number };
  /** 0 le jour, 1 la nuit. */
  night: { value: number };
  /** Lampe du plongeur : éclaire ce qu'il regarde, la nuit sous l'eau seulement. */
  lamp: { value: number };
  /** Corail, roche, animaux : couleur par sommet, grain, lumière dansante. */
  solid: THREE.MeshLambertMaterial;
  ground: THREE.MeshLambertMaterial;
  brain: THREE.MeshLambertMaterial;
  grass: THREE.MeshLambertMaterial;
  fish: THREE.MeshLambertMaterial;
  needles: THREE.MeshLambertMaterial;
  leaves: THREE.MeshLambertMaterial;
  fan: THREE.MeshLambertMaterial;
  /** Peaux dessinées des animaux. */
  skin: (map: THREE.Texture, side?: THREE.Side) => THREE.MeshLambertMaterial;
  foam: THREE.MeshBasicMaterial;
  shaft: THREE.MeshBasicMaterial;
  sky: THREE.MeshBasicMaterial;
  stars: THREE.MeshBasicMaterial;
  moon: THREE.SpriteMaterial;
  dispose: () => void;
}

export function createMatter(): Matter {
  const time = { value: 0 };
  const above = { value: 1 };
  const night = { value: 0 };
  const lamp = { value: 0 };
  const caustic = causticTexture();
  const grain = grainTexture();
  const extra: { dispose: () => void }[] = [caustic, grain];

  /** Ajoute à une matière simple : lumière dansante sous l'eau, grain, et mouvement (herbes ou nage). */
  const wet = (mat: THREE.MeshLambertMaterial, { rough = 0, fine = 0.6, motion = '' }: { rough?: number; fine?: number; motion?: string }) => {
    mat.onBeforeCompile = (s) => {
      s.uniforms.uTime = time;
      s.uniforms.uAbove = above;
      s.uniforms.uNight = night;
      s.uniforms.uLamp = lamp;
      s.uniforms.uCaustic = { value: caustic };
      s.uniforms.uGrain = { value: grain };
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uTime;\nvarying vec3 vSpot;\nvarying float vUp;')
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          mat4 place = modelMatrix;
          #ifdef USE_INSTANCING
            place = modelMatrix * instanceMatrix;
          #endif
          vec3 root = place[3].xyz;
          ${motion}
          vSpot = (place * vec4(transformed, 1.0)).xyz;
          vUp = normalize(mat3(place) * objectNormal).y;`,
        );
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float uTime;\nuniform float uAbove;\nuniform float uNight;\nuniform float uLamp;\nuniform sampler2D uCaustic;\nuniform sampler2D uGrain;\nvarying vec3 vSpot;\nvarying float vUp;')
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          ${rough ? `float speck = texture2D(uGrain, (vSpot.xz + vSpot.yy * vec2(0.61, 0.37)) * ${fine.toFixed(3)}).r;
          float wide = texture2D(uGrain, vSpot.xz * ${(fine * 0.13).toFixed(3)} + vSpot.y * 0.05).b;
          diffuseColor.rgb *= 1.0 + ((speck - 0.5) * 1.5 + (wide - 0.47) * 1.1) * ${rough.toFixed(3)};` : ''}`,
        )
        .replace(
          '#include <opaque_fragment>',
          `float wetness = smoothstep(0.3, -1.0, vSpot.y) * smoothstep(-24.0, -5.0, vSpot.y);
          vec2 cell = vSpot.xz * 0.17 + vSpot.y * 0.05;
          float glint = min(texture2D(uCaustic, cell + uTime * vec2(0.021, 0.013)).r, texture2D(uCaustic, cell * 0.83 - uTime * vec2(0.016, 0.023) + 0.37).r);
          outgoingLight += diffuseColor.rgb * vec3(0.95, 1.1, 1.0) * glint * wetness * (0.3 + 0.7 * max(vUp, 0.0)) * (1.5 - uAbove) * (1.0 - 0.88 * uNight);
          float far = length(vViewPosition);
          outgoingLight += diffuseColor.rgb * vec3(1.0, 0.95, 0.82) * smoothstep(0.76, 0.99, vViewPosition.z / far) * exp(-far * 0.085) * uLamp * 1.5;
          float under = max(-vSpot.y, 0.0);
          outgoingLight = mix(outgoingLight, mix(vec3(0.05, 0.5, 0.55), vec3(0.012, 0.13, 0.26), smoothstep(6.0, 22.0, under)) * mix(vec3(1.0), vec3(0.16, 0.15, 0.27), uNight), (1.0 - exp(-under * 0.16)) * uAbove * 0.92);
          #include <opaque_fragment>`,
        );
    };
    mat.customProgramCacheKey = () => `lagon-${rough}-${fine}-${motion.length}`;
    extra.push(mat);
    return mat;
  };
  const SWAY = 'float bend = position.y * position.y * 0.16; transformed.x += sin(uTime * 1.25 + root.x * 0.45 + root.z * 0.3) * bend; transformed.z += cos(uTime * 0.95 + root.z * 0.5) * bend * 0.6;';
  const SWIM = 'float wag = 0.35 - position.z; transformed.x += sin(uTime * 9.0 + root.x + position.z * 3.5) * wag * wag * 0.13;';
  const BREEZE = 'transformed.x += sin(uTime * 0.9 + root.x + position.y * 0.6) * position.y * 0.012;';

  const lambert = (o: THREE.MeshLambertMaterialParameters) => new THREE.MeshLambertMaterial({ vertexColors: true, ...o });
  const keep = <T extends THREE.Texture>(t: T) => (extra.push(t), t);
  const srgb = (t: THREE.DataTexture) => ((t.colorSpace = THREE.SRGBColorSpace), keep(t));
  const basic = (o: THREE.MeshBasicMaterialParameters) => {
    const m = new THREE.MeshBasicMaterial(o);
    extra.push(m);
    return m;
  };

  return {
    time,
    above,
    night,
    lamp,
    solid: wet(lambert({}), { rough: 0.42, fine: 0.55 }),
    ground: wet(lambert({}), { rough: 0.3, fine: 0.21 }),
    brain: wet(lambert({ map: srgb(brainTexture()) }), { rough: 0.15 }),
    grass: wet(lambert({ side: THREE.DoubleSide }), { motion: SWAY }),
    fish: wet(lambert({ side: THREE.DoubleSide }), { motion: SWIM }),
    needles: wet(lambert({ map: keep(needleTexture()), alphaTest: 0.35, side: THREE.DoubleSide }), { motion: BREEZE }),
    leaves: wet(lambert({ map: keep(leafTexture()), alphaTest: 0.5, side: THREE.DoubleSide }), {}),
    fan: wet(lambert({ map: keep(fanTexture()), alphaTest: 0.4, side: THREE.DoubleSide }), { motion: SWAY }),
    skin: (map, side = THREE.FrontSide) => wet(new THREE.MeshLambertMaterial({ map: keep(map), side }), { rough: 0.12, fine: 0.9 }),
    foam: basic({ map: keep(foamTexture()), transparent: true, depthWrite: false, side: THREE.DoubleSide }),
    shaft: basic({ map: keep(shaftTexture()), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, opacity: 0.16, fog: false }),
    sky: basic({ map: keep(skyTexture()), side: THREE.BackSide, fog: false, depthWrite: false }),
    stars: basic({ map: keep(starTexture()), side: THREE.BackSide, fog: false, depthWrite: false, transparent: true, opacity: 0 }),
    moon: (() => {
      const m = new THREE.SpriteMaterial({ map: keep(moonTexture()), fog: false, depthWrite: false, transparent: true, opacity: 0 });
      extra.push(m);
      return m;
    })(),
    dispose: () => extra.forEach((e) => e.dispose()),
  };
}

// ---------- Outils de forme ----------
/** Arrondit une forme : sommets soudés, normales douces. */
export function smooth(geo: THREE.BufferGeometry, shape?: (p: THREE.Vector3) => void): THREE.BufferGeometry {
  geo.deleteAttribute('uv');
  geo.deleteAttribute('normal');
  const g = mergeVertices(geo, 1e-3);
  if (shape) {
    const p = g.getAttribute('position');
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      shape(v.fromBufferAttribute(p, i));
      p.setXYZ(i, v.x, v.y, v.z);
    }
  }
  g.computeVertexNormals();
  return g;
}
/** Couleur calculée en chaque sommet. */
export function dye(geo: THREE.BufferGeometry, color: (x: number, y: number, z: number, out: THREE.Color) => void): THREE.BufferGeometry {
  const p = geo.getAttribute('position');
  const data = new Float32Array(p.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    color(p.getX(i), p.getY(i), p.getZ(i), c);
    c.toArray(data, i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(data, 3));
  return geo;
}
export const plain = (geo: THREE.BufferGeometry, color: number) => dye(geo, (_x, _y, _z, c) => c.set(color));
export const ball = (w: number, h: number, l: number, x: number, y: number, z: number, detail = 4) => smooth(new THREE.IcosahedronGeometry(1, detail).scale(w, h, l)).translate(x, y, z);
/** Fond plusieurs formes en une (toutes avec position, normale et couleur). */
export const fuse = (parts: THREE.BufferGeometry[]) => mergeGeometries(parts.map((g) => (g.index ? g : mergeVertices(g))));

/** Tige ronde le long d'une courbe, effilée, au bout arrondi. `shade` : clarté du pied et du bout. */
export function stem(points: THREE.Vector3[], r0: number, r1: number, sides: number, shade: [number, number]): THREE.BufferGeometry {
  const pos: number[] = [];
  const col: number[] = [];
  const idx: number[] = [];
  const up = new THREE.Vector3();
  const side = new THREE.Vector3();
  const other = new THREE.Vector3();
  const n = points.length;
  // Deux anneaux de plus que la courbe : ils referment le bout en dôme.
  for (let i = 0; i < n + 1; i++) {
    const k = Math.min(i, n - 1);
    up.copy(points[Math.min(k + 1, n - 1)]).sub(points[Math.max(k - 1, 0)]).normalize();
    side.set(up.y, -up.x, 0.01).normalize();
    other.crossVectors(up, side);
    const f = k / (n - 1);
    const r = (r0 + (r1 - r0) * f) * (i === n ? 0.12 : 1);
    const lift = i === n ? r1 * 0.9 : 0;
    const light = shade[0] + (shade[1] - shade[0]) * f ** 2.2;
    for (let s = 0; s < sides; s++) {
      const a = (s / sides) * Math.PI * 2;
      pos.push(points[k].x + (side.x * Math.cos(a) + other.x * Math.sin(a)) * r + up.x * lift, points[k].y + (side.y * Math.cos(a) + other.y * Math.sin(a)) * r + up.y * lift, points[k].z + (side.z * Math.cos(a) + other.z * Math.sin(a)) * r + up.z * lift);
      col.push(light, light, light);
      if (i < n) {
        const a0 = i * sides + s;
        const a1 = i * sides + ((s + 1) % sides);
        idx.push(a0, a1, a0 + sides, a1, a1 + sides, a0 + sides);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Corail branchu : des branches qui se divisent, au bout plus clair, comme un vrai Acropora. */
function acropora(seed: number, trunks: number, depth: number, sides: number, rings: number): THREE.BufferGeometry {
  const r = seeded(seed);
  const parts: THREE.BufferGeometry[] = [];
  const grow = (from: THREE.Vector3, dir: THREE.Vector3, len: number, radius: number, level: number) => {
    const pts: THREE.Vector3[] = [];
    const bow = new THREE.Vector3((r() - 0.5) * 0.3, 0.28, (r() - 0.5) * 0.3);
    for (let i = 0; i <= rings; i++) {
      const f = i / rings;
      pts.push(from.clone().addScaledVector(dir, len * f).addScaledVector(bow, len * f * f * 0.6));
    }
    const last = level === depth;
    parts.push(stem(pts, radius, radius * (last ? 0.55 : 0.74), sides, [0.5 + level * 0.14, last ? 1.55 : 0.72 + level * 0.14]));
    if (last) return;
    const kids = 2 + (r() > 0.55 ? 1 : 0);
    const turn = r() * 6.3;
    for (let k = 0; k < kids; k++) {
      const a = turn + (k / kids) * 6.3;
      const d = dir.clone().add(new THREE.Vector3(Math.sin(a) * 0.62, 0.22 + r() * 0.3, Math.cos(a) * 0.62)).normalize();
      grow(pts[k === 0 ? rings : Math.max(1, rings - 1)], d, len * (0.66 + r() * 0.2), radius * 0.74, level + 1);
    }
  };
  for (let t = 0; t < trunks; t++) {
    const a = (t / trunks) * 6.3 + r();
    const lean = t ? 0.5 + r() * 0.55 : 0.1;
    grow(new THREE.Vector3(Math.sin(a) * 0.12, 0, Math.cos(a) * 0.12), new THREE.Vector3(Math.sin(a) * lean, 1, Math.cos(a) * lean).normalize(), 0.55 + r() * 0.2, 0.13, 0);
  }
  return fuse(parts);
}

/** Corail en table : plateau ondulé au bord clair, couvert de petits rameaux dressés. */
function table(fine: boolean): THREE.BufferGeometry {
  const r = seeded(91);
  const plate = smooth(new THREE.CylinderGeometry(1.25, 0.5, 0.26, fine ? 40 : 14, 1).translate(0, 0.72, 0), (p) => {
    const a = Math.atan2(p.x, p.z);
    const d = Math.hypot(p.x, p.z);
    const lobes = 1 + 0.1 * Math.sin(a * 5 + 1) + 0.05 * Math.sin(a * 13);
    p.x *= lobes;
    p.z *= lobes;
    p.y += d * 0.1 + Math.sin(a * 3) * 0.05 * d;
  });
  const parts = [dye(plate, (x, y, z, c) => c.setScalar(y > 0.78 ? 0.62 + 0.75 * Math.min(1, Math.hypot(x, z) / 1.35) ** 4 : 0.45)), stem([new THREE.Vector3(), new THREE.Vector3(0.03, 0.3, 0), new THREE.Vector3(0, 0.66, 0)], 0.3, 0.4, fine ? 9 : 5, [0.45, 0.5])];
  if (fine)
    for (let i = 0; i < 80; i++) {
      const a = i * 2.4;
      const d = Math.sqrt(i / 80) * 1.22;
      const x = Math.sin(a) * d;
      const z = Math.cos(a) * d;
      const y = 0.84 + d * 0.1 + Math.sin(a * 3) * 0.05 * d;
      parts.push(stem([new THREE.Vector3(x, y, z), new THREE.Vector3(x * 1.07, y + 0.12 + r() * 0.09, z * 1.07)], 0.045, 0.03, 4, [0.7, 1.45]));
    }
  return fuse(parts);
}

/** Boule de corail massif ou de corail cerveau (avec coordonnées pour la texture de sillons). */
function dome(detail: number): THREE.BufferGeometry {
  const g = smooth(new THREE.IcosahedronGeometry(1, detail), (p) => {
    const k = 1 + (fbm(p.x * 2 + 9, p.z * 2 + p.y + 9, 3) - 0.45) * 0.4;
    p.multiplyScalar(k);
    p.y = p.y * 0.7 + 0.22;
  });
  const p = g.getAttribute('position');
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) uv.set([p.getX(i) * 0.9 + p.getY(i) * 0.35, p.getZ(i) * 0.9 + p.getY(i) * 0.55], i * 2);
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return dye(g, (_x, y, _z, c) => c.setScalar(0.55 + 0.55 * Math.min(1, Math.max(0, y / 0.8))));
}

/** Rocher usé, avec des croûtes d'algues roses comme sur le récif. */
function rock(seed: number, detail: number): THREE.BufferGeometry {
  const g = smooth(new THREE.IcosahedronGeometry(1, detail), (p) => {
    const n = fbm(p.x * 1.6 + seed, p.z * 1.6 + p.y * 1.1 + seed * 2, 4) + fbm(p.y * 2.3 + seed, p.x * 1.9 - p.z, 3) * 0.5;
    p.multiplyScalar(0.62 + n * 0.62);
    p.x *= 1.25;
    p.y = p.y * 0.85 + 0.15;
  });
  const pink = new THREE.Color(1.7, 0.85, 1.15);
  return dye(g, (x, y, z, c) => c.setScalar(0.62 + 0.5 * fbm(x * 3 + 4, z * 3 + y * 2, 3)).lerp(pink, Math.max(0, fbm(x * 1.7 + seed, z * 1.7 + y, 3) - 0.42) * 3.4));
}

/** Feuille en ruban, courbée ; plusieurs font une touffe. */
function tuft(seed: number, blades: number, width: number, steps: number, wavy: number): THREE.BufferGeometry {
  const r = seeded(seed);
  const pos: number[] = [];
  const col: number[] = [];
  const nor: number[] = [];
  const idx: number[] = [];
  for (let b = 0; b < blades; b++) {
    const a = r() * 6.3;
    const [sx, sz] = [(r() - 0.5) * 0.5, (r() - 0.5) * 0.5];
    const h = 0.75 + r() * 0.7;
    const lean = 0.15 + r() * 0.4;
    const w = width * (0.8 + r() * 0.4);
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const out = lean * f * f * h;
      const half = w * (i === steps ? 0.12 : 1 - f * 0.35) * (1 + wavy * Math.sin(f * 11 + b));
      const x = sx + Math.sin(a) * out;
      const z = sz + Math.cos(a) * out;
      const light = 0.42 + f * 0.85;
      for (const s of [-1, 1]) {
        pos.push(x + Math.cos(a) * half * s, h * f, z - Math.sin(a) * half * s);
        // Normale vers le haut : lumière douce et égale sur les deux faces.
        nor.push(Math.sin(a) * 0.3, 0.9, Math.cos(a) * 0.3);
        col.push(light, light, light * 0.85);
      }
      if (i < steps) {
        const k = pos.length / 3 - 2;
        idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}

/** Cartes de feuillage orientées, à fondre en une forme. */
function cards(list: { at: THREE.Vector3; size: number; ry: number; rx: number; normal: THREE.Vector3; light: number }[]): THREE.BufferGeometry {
  return mergeGeometries(
    list.map(({ at, size, ry, rx, normal, light }) => {
      const g = new THREE.PlaneGeometry(size, size).rotateX(rx).rotateY(ry).translate(at.x, at.y, at.z);
      const n = g.getAttribute('normal');
      for (let i = 0; i < n.count; i++) n.setXYZ(i, normal.x, normal.y, normal.z);
      return dye(g, (_x, _y, _z, c) => c.setScalar(light));
    }),
  );
}
function filao() {
  const r = seeded(303);
  const trunk = [0, 1.6, 3.4, 5.2, 7].map((y, i) => new THREE.Vector3(Math.sin(i * 1.3) * 0.16, y, Math.cos(i * 1.7) * 0.12));
  const wood = [stem(trunk, 0.21, 0.05, 7, [0.8, 1])];
  const leaves: Parameters<typeof cards>[0] = [];
  for (let i = 0; i < 17; i++) {
    const y = 2.3 + (i / 17) * 4.7;
    const a = i * 2.4;
    const reach = (1.75 - Math.abs(y - 3.8) * 0.28) * (0.75 + r() * 0.4);
    const tip = new THREE.Vector3(Math.sin(a) * reach, y + 0.55, Math.cos(a) * reach);
    wood.push(stem([new THREE.Vector3(0, y, 0), new THREE.Vector3(tip.x * 0.5, y + 0.4, tip.z * 0.5), tip], 0.05, 0.02, 4, [0.8, 0.9]));
    for (const f of [0.55, 1])
      for (const turn of [0, 1.57]) leaves.push({ at: new THREE.Vector3(tip.x * f, y + 0.1 + f * 0.25, tip.z * f), size: 1.25 + r() * 0.45, ry: a + turn + r() * 0.5, rx: 0, normal: new THREE.Vector3(Math.sin(a) * 0.5, 0.8, Math.cos(a) * 0.5), light: 1.15 + (y / 7) * 0.5 });
  }
  return { wood: dye(fuse(wood), (_x, y, _z, c) => c.set(0x8c7766).multiplyScalar(0.8 + 0.25 * Math.sin(y * 9))), leaves: cards(leaves) };
}
function bush() {
  const r = seeded(404);
  return cards(
    Array.from({ length: 34 }, (_, i) => {
      const a = i * 2.4;
      const up = 1 - (i / 34) * 0.95;
      const d = Math.sqrt(1 - up * up);
      const n = new THREE.Vector3(Math.sin(a) * d, up, Math.cos(a) * d);
      return { at: new THREE.Vector3(n.x * 1.05, 0.12 + n.y * 0.85, n.z * 1.05), size: 0.85 + r() * 0.35, ry: a, rx: -Math.PI / 2 + Math.acos(up) * 0.75, normal: n, light: 0.95 + up * 0.75 };
    }),
  );
}

/** Éponges en tubes. */
function sponge(): THREE.BufferGeometry {
  const r = seeded(55);
  return fuse(
    Array.from({ length: 6 }, (_, i) => {
      const h = 0.7 + r() * 0.8;
      const w = 0.13 + r() * 0.07;
      const profile = [[w * 0.8, 0], [w, h * 0.4], [w * 1.12, h * 0.85], [w * 1.1, h], [w * 0.8, h * 1.01], [w * 0.62, h * 0.9], [w * 0.5, h * 0.55]].map(([x, y]) => new THREE.Vector2(x, y));
      const g = smooth(new THREE.LatheGeometry(profile, 9)).rotateZ(Math.sin(i * 2.4) * 0.28).rotateX(Math.cos(i * 2.4) * 0.28).translate(Math.sin(i * 2.4) * 0.26, 0, Math.cos(i * 2.4) * 0.26);
      return dye(g, (_x, y, _z, c) => c.setScalar(0.6 + 0.6 * Math.min(1, y / 1.2)));
    }),
  );
}
/** Gorgone : éventail plat, légèrement creusé. */
function fan(): THREE.BufferGeometry {
  const g = new THREE.PlaneGeometry(2, 2, 6, 6).translate(0, 1, 0);
  const p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getX(i) ** 2 * 0.22);
  g.computeVertexNormals();
  return dye(g, (_x, y, _z, c) => c.setScalar(0.7 + y * 0.25));
}

/** Petit poisson : corps fuselé, nageoires, œil et rayures. Tête vers +z. */
function fishShape(paint: (y: number, z: number, c: THREE.Color) => void, tall: number, finColor: number): THREE.BufferGeometry {
  const body = smooth(new THREE.SphereGeometry(1, 14, 10), (p) => {
    const taper = p.z < 0 ? 1 - (-p.z) ** 1.6 * 0.72 : 1 - p.z ** 3 * 0.35;
    p.set(p.x * 0.15 * taper, p.y * tall * taper, p.z * 0.46);
  });
  const flat = (pts: [number, number][]) => {
    const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y))));
    g.deleteAttribute('uv');
    // Forme dessinée dans le plan (z, y).
    return plain(g.rotateY(-Math.PI / 2), finColor);
  };
  const eye = (s: number) => plain(ball(0.02, 0.034, 0.034, s * 0.115, tall * 0.12, 0.29, 1), 0x0b1216);
  return fuse([
    dye(body, (_x, y, z, c) => paint(y / tall, z / 0.46, c)),
    flat([[-0.4, 0.05], [-0.4, -0.05], [-0.7, -tall * 0.95], [-0.6, 0], [-0.7, tall * 0.95]]),
    flat([[0.16, tall * 0.88], [-0.05, tall * 1.36], [-0.28, tall * 1.12], [-0.34, tall * 0.5]]),
    flat([[0, -tall * 0.92], [-0.12, -tall * 1.32], [-0.3, -tall * 1.02], [-0.33, -tall * 0.5]]),
    eye(1),
    eye(-1),
  ]);
}

/** Terrier de crabe : un trou sombre et la butte de sable sortie en creusant. */
function burrow(): THREE.BufferGeometry {
  const heap = smooth(new THREE.IcosahedronGeometry(1, 4), (p) => {
    const k = 0.8 + fbm(p.x * 3 + 5, p.z * 3 + 5, 3) * 0.45;
    p.set(p.x * 0.42 * k, p.y * 0.17 * k, p.z * 0.34 * k + 0.42);
  });
  const hole = new THREE.CircleGeometry(0.17, 18).rotateX(-Math.PI / 2).translate(0, 0.07, 0);
  const rim = smooth(new THREE.TorusGeometry(0.19, 0.055, 6, 20).rotateX(-Math.PI / 2).translate(0, 0.04, 0));
  hole.deleteAttribute('uv');
  return fuse([dye(heap, (_x, y, _z, c) => c.setScalar(0.86 + y * 0.9)), plain(hole, 0x2c2015), dye(rim, (_x, y, _z, c) => c.setScalar(0.72 + y * 2.2))]);
}

export function createShapes() {
  const white = new THREE.Color(0xf4f7f4);
  const black = new THREE.Color(0x15202a);
  return {
    branch: { near: acropora(17, 5, 2, 6, 3), far: acropora(17, 4, 1, 4, 2) },
    branch2: { near: acropora(58, 7, 2, 6, 3), far: acropora(58, 4, 1, 4, 2) },
    table: { near: table(true), far: table(false) },
    dome: { near: dome(9), far: dome(2) },
    rock: { near: rock(3.1, 9), far: rock(3.1, 2) },
    rock2: { near: rock(8.4, 9), far: rock(8.4, 2) },
    grass: { near: tuft(1, 9, 0.034, 5, 0), far: tuft(1, 6, 0.045, 3, 0) },
    weed: { near: tuft(2, 7, 0.1, 6, 0.45), far: tuft(2, 5, 0.1, 3, 0.3) },
    sponge: sponge(),
    burrow: burrow(),
    fan: fan(),
    filao: filao(),
    bush: bush(),
    fish: [
      // Rayé noir et blanc, jaune et noir, bleu à queue jaune : décor seulement, pas des espèces à reconnaître.
      fishShape((_y, z, c) => c.copy(Math.sin(z * 9 + 0.6) > 0.1 ? white : black), 0.27, 0xf0d060),
      fishShape((y, z, c) => c.set(z > 0.52 ? 0x15202a : 0xf6c62f).lerp(white, Math.max(0, -y) * 0.6), 0.3, 0xf2b81e),
      fishShape((y, _z, c) => c.set(0x2f86d8).lerp(black, Math.max(0, y) * 0.45), 0.19, 0xf3cf3a),
    ],
  };
}
