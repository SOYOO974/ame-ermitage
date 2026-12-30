// Lagon en 3D : une île et son récif fabriqués par le code (aucun modèle ni texture à télécharger).
// Vue d'ensemble, puis plongée dans une escale : la caméra reste sur place et tourne sur elle-même.
// Les espèces sont des boutons HTML (photo nette, toucher multi-doigts) que le moteur place à l'écran à chaque image.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createHerd } from './lagoonAnimals';
import { ZONES, type ZoneId } from './zones';

/** Réglages de sensation, à ajuster après essai en classe. */
export const TUNE = {
  /** Durée du vol entre deux vues (s). */
  fly: 1.7,
  /** Freinage de la rotation quand le doigt se lève (plus grand = s'arrête plus vite). */
  brake: 4.5,
  /** Inclinaison maximale vers le haut et le bas (radians). */
  tilt: 0.55,
  /** Nombre maximal de pixels calculés : au-delà (écran 4K), l'image est agrandie. */
  maxPixels: 2_600_000,
};

const D = Math.PI / 180;
const clamp = THREE.MathUtils.clamp;

/** Hasard reproductible : le lagon est le même à chaque visite. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ---------- Relief ----------
// `ring` : distance au bord de l'île, positive vers la terre. L'île est ronde, centrée en (0, 110).
const ISLAND_Z = 110;
const PROFILE: [number, number][] = [
  [-140, -34], [-75, -30], [-60, -24], [-50, -15], [-42, -13.5], [-36, -2.2], [-32, -0.7], [-28, -2.6], [-22, -7], [-6, -6.6], [6, -6], [13, -5], [19, -0.8], [22, 0.7], [30, 1.9], [44, 5], [60, 14], [82, 40], [110, 62],
];
const ringOf = (x: number, z: number) => ISLAND_Z - Math.hypot(x, z - ISLAND_Z) + 2.2 * Math.sin(x * 0.07) + 1.2 * Math.sin(x * 0.19 + 1);
const bumps = (x: number, z: number) => Math.sin(x * 0.31 + z * 0.17) * 0.5 + Math.sin(x * 0.13 - z * 0.37 + 2) * 0.5;
function heightAt(x: number, z: number): number {
  const r = ringOf(x, z);
  let y = PROFILE[0][1];
  for (let i = 1; i < PROFILE.length; i++) {
    const [r0, y0] = PROFILE[i - 1];
    const [r1, y1] = PROFILE[i];
    if (r >= r0) y = y0 + (y1 - y0) * THREE.MathUtils.smoothstep(r, r0, r1);
  }
  const rough = r > 50 ? (r - 50) * 0.16 : r > 16 && r < 34 ? 0.12 : 0.45;
  return y + bumps(x, z) * rough;
}

// ---------- Escales ----------
const STOPS: Record<ZoneId, { x: number; z: number; up: number; yaw: number; dry?: boolean }> = {
  jardin: { x: 12, z: 25, up: 2.6, yaw: 200, dry: true },
  herbier: { x: -13, z: 9, up: 2.8, yaw: 20 },
  corail: { x: 15, z: -8, up: 2.8, yaw: 0 },
  habitants: { x: -8, z: -17, up: 3, yaw: 10 },
  tresors: { x: 17, z: -46, up: 3, yaw: 180 },
  large: { x: -6, z: -78, up: 3, yaw: 180, dry: true },
  alerte: { x: -34, z: -6, up: 2.8, yaw: 330 },
};

/** Étage où vit l'espèce : au sol, ou en haut (ciel, surface, pleine eau). Les autres nagent à hauteur des yeux. */
const HIGH = new Set(['paille-en-queue', 'petrel-de-barau', 'puffin-tropical', 'noddi-brun', 'filao', 'heron-strie', 'porcher', 'tortue-verte', 'raie-aigle-tachetee', 'tortue-imbriquee', 'poisson-perroquet', 'platax', 'demoiselle-bleue-verte', 'sergent-major', 'nason-licorne', 'poisson-flute', 'calmar', 'chirurgien-voile', 'poisson-ballon']);
const LOW = new Set([
  'bernard-l-ermite', 'crabe-fantome', 'crabe-de-rocher', 'patate-a-durand', 'liane-cochon', 'pourpier-bord-de-mer', 'herbier-marin', 'sable', 'vase', 'holothurie-concombre-de-mer', 'raie-fouet', 'synapte', 'oursin-blanc', 'poisson-lezard', 'etoile-coussin', 'grande-nacre',
  'benitier', 'corail-champignon', 'corail-dur-porites', 'corail-dur-cerveau', 'halimeda', 'padine', 'caulerpe', 'anemone', 'ver-sapin', 'eponge-dysidea', 'murene-etoilee', 'murene-javanaise', 'poisson-pierre', 'merou-tapis', 'poisson-lion', 'bichique', 'poisson-coffre',
  'triton', 'lambi', 'porcelaine', 'cone', 'oursin-crayon', 'oursin-perforant', 'etoile-linckia', 'nudibranche', 'baleine-a-bosse', 'cachalot', 'grand-dauphin', 'dauphin-long-bec', 'dauphin-tachete', 'carangue-bleue', 'barracuda', 'physalie',
  'debris-coralliens', 'acanthaster-couronne-epines', 'oursin-diademe',
]);

export interface Spot {
  id: string;
  /** Direction depuis la caméra de l'escale (radians). */
  yaw: number;
  tilt: number;
  pos: THREE.Vector3;
}
const eyeOf = (zone: ZoneId): THREE.Vector3 => {
  const s = STOPS[zone];
  return new THREE.Vector3(s.x, s.dry ? Math.max(heightAt(s.x, s.z), 0) + s.up : Math.min(heightAt(s.x, s.z) + s.up, -1.2), s.z);
};
/** Direction (yaw 0 = vers le large, positif vers la droite). */
const direction = (yaw: number, tilt: number) => new THREE.Vector3(Math.sin(yaw) * Math.cos(tilt), Math.sin(tilt), -Math.cos(yaw) * Math.cos(tilt));

/** Place les espèces d'une escale tout autour de la caméra, sur trois étages réguliers : elles ne se cachent pas entre elles. */
export function spotsOf(zone: ZoneId): Spot[] {
  const { articles } = ZONES.find((z) => z.id === zone)!;
  const eye = eyeOf(zone);
  const rand = seeded(zone.length * 977 + zone.charCodeAt(0));
  const rows: string[][] = [articles.filter((id) => LOW.has(id)), articles.filter((id) => !LOW.has(id) && !HIGH.has(id)), articles.filter((id) => HIGH.has(id))];
  const tilts = [-17, 2, 19];
  return rows.flatMap((ids, row) =>
    ids.map((id, i) => {
      const step = 360 / ids.length;
      const yaw = (STOPS[zone].yaw + i * step + row * 17 + (rand() - 0.5) * Math.min(step * 0.25, 10)) * D;
      const tilt = (tilts[row] + (rand() - 0.5) * 4) * D;
      return { id, yaw, tilt, pos: eye.clone().addScaledVector(direction(yaw, tilt), 8.6 + rand() * 2.2) };
    }),
  );
}

// ---------- Décor ----------
/** Donne une couleur unie à une forme, pour fondre plusieurs formes en une seule. */
function paint(geo: THREE.BufferGeometry, color: number): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(color);
  const n = g.getAttribute('position').count;
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(Array.from({ length: n * 3 }, (_, i) => [c.r, c.g, c.b][i % 3])), 3));
  g.deleteAttribute('uv');
  return g;
}
const at = (g: THREE.BufferGeometry, x: number, y: number, z: number, rx = 0, rz = 0) => g.rotateX(rx).rotateZ(rz).translate(x, y, z);

function shapes() {
  const branch = (len: number, r: number, ry: number, lean: number, y: number) => {
    const g = new THREE.CylinderGeometry(r * 0.55, r, len, 5).translate(0, len / 2, 0).rotateZ(lean).rotateY(ry).translate(0, y, 0);
    return paint(g, 0xffffff);
  };
  const branching = mergeGeometries([
    branch(1.1, 0.16, 0, 0, 0), branch(0.9, 0.13, 0, 0.7, 0.2), branch(0.95, 0.13, 1.3, 0.75, 0.25), branch(0.85, 0.13, 2.6, 0.65, 0.15), branch(0.95, 0.12, 3.9, 0.8, 0.2), branch(0.9, 0.12, 5.1, 0.6, 0.3), branch(0.5, 0.09, 0.6, 0.45, 0.85), branch(0.5, 0.09, 3.4, 0.5, 0.8),
  ]);
  const table = mergeGeometries([paint(new THREE.CylinderGeometry(0.16, 0.28, 0.6, 6).translate(0, 0.3, 0), 0xffffff), paint(new THREE.CylinderGeometry(1.25, 0.7, 0.2, 11).translate(0, 0.68, 0), 0xffffff)]);
  const boulder = paint(new THREE.IcosahedronGeometry(0.8, 1).scale(1, 0.72, 1).translate(0, 0.25, 0), 0xffffff);
  const rock = paint(new THREE.DodecahedronGeometry(1, 0).scale(1.2, 0.8, 1).translate(0, 0.25, 0), 0xffffff);
  const blade = (x: number, z: number, h: number, lean: number) => paint(at(new THREE.ConeGeometry(0.06, h, 3).translate(0, h / 2, 0), x, 0, z, lean * 0.5, lean), 0xffffff);
  const tuft = mergeGeometries([blade(0, 0, 1.1, 0.08), blade(0.2, 0.1, 0.85, -0.22), blade(-0.18, 0.14, 0.95, 0.25), blade(0.05, -0.2, 0.75, -0.1), blade(-0.1, -0.12, 0.6, 0.35)]);
  // Filao : tronc haut et fin, feuillage léger en touffes décalées (surtout pas un sapin).
  const puff = (x: number, y: number, z: number, w: number, h: number, color: number) => paint(new THREE.IcosahedronGeometry(1, 0).scale(w, h, w).translate(x, y, z), color);
  const filao = mergeGeometries([
    paint(new THREE.CylinderGeometry(0.09, 0.22, 6.4, 5).translate(0, 3.2, 0), 0x8a7060),
    puff(0.7, 3.4, 0.2, 0.75, 0.6, 0x7fa582), puff(-0.75, 4.1, -0.2, 0.85, 0.7, 0x739b78), puff(0.45, 4.9, -0.5, 0.8, 0.8, 0x86ab84), puff(-0.35, 5.7, 0.4, 0.75, 0.85, 0x7ba17d), puff(0.15, 6.7, 0, 0.55, 0.95, 0x90b48c),
  ]);
  const bush = mergeGeometries([
    paint(new THREE.IcosahedronGeometry(0.9, 0).translate(0, 0.6, 0), 0x63b06c), paint(new THREE.IcosahedronGeometry(0.7, 0).translate(0.8, 0.45, 0.2), 0x7cc27a), paint(new THREE.IcosahedronGeometry(0.65, 0).translate(-0.7, 0.4, -0.2), 0x55a162),
  ]);
  const fish = mergeGeometries([paint(new THREE.OctahedronGeometry(0.3, 1).scale(0.4, 0.75, 1.25), 0xffffff), paint(new THREE.ConeGeometry(0.2, 0.32, 4).rotateX(Math.PI / 2).scale(0.3, 1, 1).translate(0, 0, -0.46), 0xffffff)]);
  return { branching, table, boulder, rock, tuft, filao, bush, fish };
}

/** Motif clair et répété pour la surface de l'eau. */
function rippleTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#b9ecee';
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = '#fff';
  g.lineWidth = 3;
  g.lineCap = 'round';
  const rand = seeded(42);
  for (let i = 0; i < 26; i++) {
    const [x, y, w] = [rand() * 256, rand() * 256, 14 + rand() * 26];
    g.globalAlpha = 0.35 + rand() * 0.5;
    for (const dx of [-256, 0, 256])
      for (const dy of [-256, 0, 256]) {
        g.beginPath();
        g.moveTo(x + dx - w, y + dy);
        g.quadraticCurveTo(x + dx, y + dy - 9, x + dx + w, y + dy);
        g.stroke();
      }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(60, 60);
  return t;
}

export interface LagoonEngine {
  /** Vole vers une escale, ou vers la vue d'ensemble (null). `then` est appelé à l'arrivée. */
  go: (zone: ZoneId | null, then: () => void) => void;
  /** Suit le doigt : déplacement en pixels depuis le dernier appel. */
  drag: (dx: number, dy: number) => void;
  release: () => void;
  /** Tourne doucement d'un angle, en degrés. */
  turn: (degrees: number) => void;
  /** Tourne la vue vers une espèce de l'escale. */
  face: (id: string) => void;
  /** Éléments HTML à placer : identifiant d'espèce, ou d'escale dans la vue d'ensemble. */
  tags: Map<string, HTMLElement>;
  /** Grand animal touché à cet endroit de l'image (pixels), sinon null. */
  pick: (x: number, y: number) => string | null;
  pause: (paused: boolean) => void;
  dispose: () => void;
}

/** Lève une erreur si l'appareil n'a pas la 3D (WebGL). */
export function createLagoon(canvas: HTMLCanvasElement, calm: boolean, onLost: () => void): LagoonEngine {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const scene = new THREE.Scene();
  const fog = new THREE.Fog(0xa9def2, 100, 420);
  scene.fog = fog;
  const background = new THREE.Color();
  scene.background = background;
  const camera = new THREE.PerspectiveCamera(60, 1, 0.3, 700);
  camera.rotation.order = 'YXZ';
  const sky = new THREE.HemisphereLight(0xeafcff, 0x6fae9f, 2);
  const sun = new THREE.DirectionalLight(0xfff3d6, 2);
  sun.position.set(-60, 90, -30);
  scene.add(sky, sun);

  // Terrain
  const ground = new THREE.PlaneGeometry(340, 340, 170, 170).rotateX(-Math.PI / 2).translate(0, 0, 60);
  const p = ground.getAttribute('position');
  const colors = new Float32Array(p.count * 3);
  const c = new THREE.Color();
  const other = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const [x, z] = [p.getX(i), p.getZ(i)];
    const y = heightAt(x, z);
    p.setY(i, y);
    const r = ringOf(x, z);
    const n = bumps(x * 1.7, z * 1.7);
    if (r > 50) c.set(0x4e9a5b).lerp(other.set(0x7d8a5a), clamp((y - 20) / 45 + n * 0.2, 0, 1));
    else if (r > 35) c.set(0x7fbb6d).lerp(other.set(0x5da564), clamp((r - 35) / 15 + n * 0.3, 0, 1));
    else if (r > 14) c.set(0xf3e2b6).lerp(other.set(0xe3cd97), clamp(n * 0.6 + 0.3, 0, 1));
    else if (r > -4) c.set(0xf0e2bb).lerp(other.set(0x79b070), n > 0.15 ? 0.6 : 0.05);
    else if (r > -40) c.set(0xd9c99c).lerp(other.set(0xb98a76), clamp(n * 0.7 + 0.45, 0, 1));
    else c.set(0x8aa39a).lerp(other.set(0x2a5f7a), clamp((-40 - r) / 28, 0, 1));
    c.toArray(colors, i * 3);
  }
  ground.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const solid = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const abyss = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600).rotateX(-Math.PI / 2).translate(0, -35, 0), new THREE.MeshBasicMaterial({ color: 0x1b5f86 }));
  scene.add(new THREE.Mesh(ground, solid), abyss);

  // Eau : une surface, vue de dessus comme de dessous.
  const ripples = rippleTexture();
  const waterMat = new THREE.MeshBasicMaterial({ map: ripples, color: 0x38b6c9, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600).rotateX(-Math.PI / 2), waterMat));

  // Décor répété : une seule commande d'affichage par sorte.
  const geo = shapes();
  const rand = seeded(20261230);
  const dummy = new THREE.Object3D();
  const eyes = (Object.keys(STOPS) as ZoneId[]).map(eyeOf);
  const scatter = (g: THREE.BufferGeometry, count: number, tint: number[], size: [number, number], where: () => [number, number], ok: (r: number, x: number, z: number) => boolean) => {
    const mesh = new THREE.InstancedMesh(g, solid, count);
    let n = 0;
    for (let tries = 0; n < count && tries < count * 12; tries++) {
      const [x, z] = where();
      // Rien devant les yeux du plongeur.
      if (!ok(ringOf(x, z), x, z) || eyes.some((e) => Math.hypot(e.x - x, e.z - z) < 4.2)) continue;
      const s = size[0] + rand() * (size[1] - size[0]);
      dummy.position.set(x, heightAt(x, z) - 0.1, z);
      dummy.rotation.set((rand() - 0.5) * 0.2, rand() * 6.3, (rand() - 0.5) * 0.2);
      dummy.scale.set(s, s * (0.85 + rand() * 0.3), s);
      dummy.updateMatrix();
      mesh.setMatrixAt(n, dummy.matrix);
      mesh.setColorAt(n, c.set(tint[Math.floor(rand() * tint.length)]));
      n++;
    }
    mesh.count = n;
    mesh.frustumCulled = false;
    scene.add(mesh);
  };
  const around = (zone: ZoneId, radius: number) => (): [number, number] => {
    const a = rand() * 6.3;
    const d = 4 + rand() * radius;
    return [STOPS[zone].x + Math.sin(a) * d, STOPS[zone].z + Math.cos(a) * d];
  };
  const band = (width: number, z0: number, z1: number) => (): [number, number] => [(rand() - 0.5) * width, z0 + rand() * (z1 - z0)];
  const sick = (x: number, z: number) => Math.hypot(x - STOPS.alerte.x, z - STOPS.alerte.z) < 17;
  const reef = (r: number, x: number, z: number) => r < -7 && r > -33 && !sick(x, z);
  const LIVE = [0xe9795f, 0xf0a63c, 0xc77fc4, 0x8f7bd0, 0xd8a56a, 0x7fb98d];
  scatter(geo.branching, 420, LIVE, [0.7, 1.5], band(130, -34, 4), reef);
  scatter(geo.branching, 60, LIVE, [0.8, 1.6], around('corail', 14), reef);
  scatter(geo.table, 110, [0xb98f5c, 0x9aa86a, 0xc79a78], [0.7, 1.5], band(120, -34, 2), reef);
  scatter(geo.boulder, 170, [0xc9a65c, 0xa9b46a, 0xb98a9a, 0xd3b27c], [0.6, 1.8], band(130, -34, 4), reef);
  scatter(geo.tuft, 1100, [0x4d9c4f, 0x62b060, 0x3f8b4a], [0.7, 1.5], around('herbier', 26), (r) => r > -8 && r < 13);
  // Récif abîmé : squelettes blancs et gris, algues brunes qui prennent la place.
  scatter(geo.branching, 90, [0xf2efe6, 0xdedacd, 0xbdb9aa], [0.7, 1.4], around('alerte', 14), (r) => r < 6 && r > -30);
  scatter(geo.tuft, 260, [0x8a8a3a, 0x6f7a34, 0x9a7f3c], [0.8, 1.6], around('alerte', 14), (r) => r < 6 && r > -30);
  // Tombant : gros rochers, trous d'ombre, quelques coraux.
  scatter(geo.rock, 60, [0x6f7f88, 0x5c6c78, 0x86827a], [0.8, 2], around('tresors', 22), (r, x, z) => r < -38 && Math.hypot(x - STOPS.tresors.x, z - STOPS.tresors.z) > 7);
  scatter(geo.branching, 60, [0xe0719a, 0xf5b83d, 0x8f7bd0], [0.7, 1.4], around('tresors', 16), (r) => r < -38);
  // Plage
  scatter(geo.filao, 120, [0xffffff, 0xeaf6e4], [0.7, 1.2], band(150, 26, 52), (r) => r > 33 && r < 50);
  scatter(geo.bush, 150, [0xffffff, 0xe6f2cf], [0.6, 1.3], band(130, 24, 48), (r) => r > 29 && r < 46);
  scatter(geo.rock, 26, [0x6b6a66, 0x55565a], [0.6, 1.5], () => [22 + rand() * 14, 18 + rand() * 12], (r) => r > 15 && r < 26);

  // Vagues sur la barrière
  const foam = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }), 150);
  const foamAt = Array.from({ length: foam.count }, () => {
    const a = (rand() - 0.5) * 1.3;
    const d = ISLAND_Z + 31.5 + rand() * 3.5;
    return { x: Math.sin(a) * d, z: ISLAND_Z - Math.cos(a) * d, s: 0.7 + rand() * 1.1, t: rand() * 6.3 };
  }).filter((f) => Math.abs(ringOf(f.x, f.z) + 33) < 4);
  foam.count = foamAt.length;
  foam.frustumCulled = false;
  scene.add(foam);

  // Poissons de décor : un banc qui tourne autour de l'escale.
  const FISH = 54;
  const school = new THREE.InstancedMesh(geo.fish, solid, FISH);
  school.frustumCulled = false;
  const fishAt = Array.from({ length: FISH }, (_, i) => {
    school.setColorAt(i, c.set([0xf5c13d, 0x4aa3e0, 0xf28a5b, 0xdfe9ef][i % 4]));
    return { a: rand() * 6.3, d: 13 + rand() * 9, y: (rand() - 0.3) * 5, v: (0.1 + rand() * 0.12) * (i % 5 ? 1 : -1), s: 0.8 + rand() * 0.9 };
  });
  school.visible = false;
  scene.add(school);
  const herd = createHerd(scene, heightAt);

  // ---------- Vues ----------
  const tags = new Map<string, HTMLElement>();
  let zone: ZoneId | null = null;
  let spots = new Map<string, THREE.Vector3>();
  let dirs = new Map<string, number>();
  let yaw = 0;
  let tilt = 0;
  let spin = 0;
  let nod = 0;
  let held = false;
  let goal: number | null = null;
  let size = { w: 1, h: 1 };
  let time = 0;

  const pins = new Map<string, THREE.Vector3>();
  // Étiquettes de la vue d'ensemble : un peu écartées des vraies escales, pour ne pas se chevaucher.
  const PINS: Record<ZoneId, [number, number]> = { jardin: [10, 27], herbier: [-10, 13], corail: [21, -3], habitants: [-7, -20], tresors: [17, -46], large: [-6, -74], alerte: [-35, -3] };
  for (const [id, [x, z]] of Object.entries(PINS)) pins.set(id, new THREE.Vector3(x, Math.max(heightAt(x, z), 0) + 1.5, z));

  /** Vue d'ensemble : depuis la montagne, le large en haut de l'écran, comme sur le plan du carnet. */
  const overview = () => {
    const tall = camera.aspect < 1;
    const down = (tall ? 64 : 58) * D;
    const high = tall ? 104 : 90;
    return { pos: new THREE.Vector3(-6, high, (tall ? -29 : -23) + high / Math.tan(down)), yaw: 0, tilt: -down };
  };
  const view = () => {
    if (!zone) return overview();
    return { pos: eyeOf(zone), yaw: STOPS[zone].yaw * D, tilt: 0 };
  };

  let flight: { from: THREE.Vector3; to: THREE.Vector3; q0: THREE.Quaternion; q1: THREE.Quaternion; t: number; then: () => void } | null = null;
  const aim = (y: number, t: number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(t, -y, 0, 'YXZ'));
  const base = new THREE.Vector3();

  const go: LagoonEngine['go'] = (next, then) => {
    flight?.then();
    zone = next;
    const list = next ? spotsOf(next) : [];
    spots = next ? new Map(list.map((s) => [s.id, s.pos])) : pins;
    dirs = new Map(list.map((s) => [s.id, s.yaw]));
    school.visible = false;
    herd.visit(null, base, 0, time);
    const v = view();
    yaw = v.yaw;
    tilt = v.tilt;
    spin = nod = 0;
    goal = null;
    flight = { from: camera.position.clone(), to: v.pos, q0: camera.quaternion.clone(), q1: aim(v.yaw, v.tilt), t: calm ? 1 : 0, then };
  };

  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    if (w === size.w && h === size.h) return;
    size = { w, h };
    fit();
    camera.aspect = w / h;
    camera.fov = w < h ? 76 : 66;
    camera.updateProjectionMatrix();
    if (!zone && !flight) {
      const v = overview();
      base.copy(v.pos);
      tilt = v.tilt;
    }
  };
  // Netteté : baissée toute seule si l'appareil peine.
  let quality = 1;
  const fit = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75, Math.sqrt(TUNE.maxPixels / (size.w * size.h))) * quality;
    renderer.setPixelRatio(ratio);
    renderer.setSize(size.w, size.h, false);
  };

  const shallow = new THREE.Color(0x2fb3c4);
  const deep = new THREE.Color(0x0d5478);
  const air = new THREE.Color(0xa9def2);
  const v3 = new THREE.Vector3();
  const place = () => {
    const half = Math.tan((camera.fov * D) / 2);
    for (const [id, el] of tags) {
      const pos = spots.get(id);
      if (!pos || flight) {
        el.style.visibility = 'hidden';
        continue;
      }
      v3.copy(pos);
      if (zone && !calm) v3.y += Math.sin(time * 0.9 + pos.x * 3) * 0.12;
      const dist = v3.distanceTo(camera.position);
      v3.project(camera);
      const seen = v3.z < 1 && Math.abs(v3.x) < 1.5 && Math.abs(v3.y) < 1.5;
      el.style.visibility = seen ? 'visible' : 'hidden';
      if (!seen) continue;
      // Taille d'une bulle de 2 m vue à cette distance ; `--k` vaut 1 pour une bulle à 9,7 m.
      el.style.setProperty('--k', zone ? (9.7 / dist).toFixed(3) : '1');
      el.style.setProperty('--px', `${((2 / dist / half) * size.h * 0.5).toFixed(1)}px`);
      el.style.zIndex = String(Math.max(1, 1000 - Math.round(dist * 5)));
      el.style.transform = `translate3d(${(((v3.x + 1) / 2) * size.w).toFixed(1)}px, ${(((1 - v3.y) / 2) * size.h).toFixed(1)}px, 0) translate(-50%, -50%)`;
    }
  };

  let raf = 0;
  let last = 0;
  let paused = false;
  let slow = 0;
  let frames = 0;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (paused) return;
    const raw = last ? (now - last) / 1000 : 0.016;
    last = now;
    const dt = Math.min(raw, 0.05);
    if (!calm) time += dt;
    resize();

    // Moyenne sur 40 images : sous 28 images par seconde, on baisse la netteté d'un cran.
    slow += raw;
    if (++frames === 40) {
      if (slow / 40 > 0.036 && quality > 0.5) {
        quality -= 0.17;
        fit();
      }
      slow = frames = 0;
    }

    if (flight) {
      flight.t = Math.min(flight.t + dt / TUNE.fly, 1);
      const k = flight.t * flight.t * (3 - 2 * flight.t);
      camera.position.lerpVectors(flight.from, flight.to, k);
      camera.quaternion.slerpQuaternions(flight.q0, flight.q1, k);
      if (flight.t === 1) {
        base.copy(flight.to);
        const { then } = flight;
        flight = null;
        herd.visit(zone, base, yaw, time);
        then();
      }
    } else {
      if (goal !== null) {
        const gap = Math.atan2(Math.sin(goal - yaw), Math.cos(goal - yaw));
        yaw += gap * (calm ? 1 : 1 - Math.exp(-dt * 4));
        if (Math.abs(gap) < 0.005) goal = null;
      } else if (!held) {
        yaw += spin * dt;
        tilt += nod * dt;
        const k = Math.exp(-dt * TUNE.brake);
        spin *= k;
        nod *= k;
      }
      const v = view();
      if (!zone) {
        yaw = clamp(yaw, -22 * D, 22 * D);
        tilt = clamp(tilt, v.tilt - 8 * D, v.tilt + 8 * D);
      } else tilt = clamp(tilt, -TUNE.tilt, TUNE.tilt);
      camera.position.copy(base);
      if (zone && !calm) camera.position.y += Math.sin(time * 0.7) * 0.08;
      camera.quaternion.copy(aim(yaw, tilt));
    }

    // Sous l'eau : la brume bleue s'épaissit avec la profondeur.
    const y = camera.position.y;
    if (y < 0) {
      background.copy(shallow).lerp(deep, clamp(-y / 13, 0, 1));
      fog.near = 6;
      fog.far = 46;
      waterMat.color.set(0xd8fbff);
      waterMat.opacity = 0.55;
    } else {
      background.copy(air);
      fog.near = 110;
      fog.far = 480;
      waterMat.color.set(0x38b6c9);
      waterMat.opacity = 0.5;
    }
    fog.color.copy(background);

    ripples.offset.set(time * 0.012, time * 0.02);
    foamAt.forEach((f, i) => {
      const s = f.s * (0.65 + 0.35 * Math.sin(time * 1.3 + f.t));
      dummy.position.set(f.x, 0.05, f.z);
      dummy.rotation.set(0, f.t, 0);
      dummy.scale.set(s * 1.7, s * 0.5, s);
      dummy.updateMatrix();
      foam.setMatrixAt(i, dummy.matrix);
    });
    foam.instanceMatrix.needsUpdate = true;
    if (zone && !STOPS[zone].dry && !flight) {
      school.visible = true;
      fishAt.forEach((f, i) => {
        const a = f.a + time * f.v;
        dummy.position.set(base.x + Math.sin(a) * f.d, Math.min(base.y + f.y + Math.sin(time + f.a) * 0.3, -0.8), base.z + Math.cos(a) * f.d);
        dummy.rotation.set(0, a + (f.v > 0 ? Math.PI / 2 : -Math.PI / 2) + Math.sin(time * 6 + f.a) * 0.12, 0);
        dummy.scale.setScalar(f.s);
        dummy.updateMatrix();
        school.setMatrixAt(i, dummy.matrix);
      });
      school.instanceMatrix.needsUpdate = true;
    }
    herd.update(time);
    place();
    renderer.render(scene, camera);
  };

  const lost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(raf);
    onLost();
  };
  canvas.addEventListener('webglcontextlost', lost);
  resize();
  {
    const v = overview();
    base.copy(v.pos);
    camera.position.copy(v.pos);
    tilt = v.tilt;
    camera.quaternion.copy(aim(0, tilt));
    spots = pins;
  }
  raf = requestAnimationFrame(frame);

  let moved = 0;
  return {
    go,
    drag(dx, dy) {
      if (flight) return;
      held = true;
      goal = null;
      const perPx = (camera.fov * D) / size.h;
      const now = performance.now();
      const dt = clamp((now - moved) / 1000, 0.008, 0.1);
      moved = now;
      yaw -= dx * perPx;
      tilt += dy * perPx;
      spin = clamp((-dx * perPx) / dt, -4, 4);
      nod = clamp((dy * perPx) / dt, -2, 2);
    },
    release() {
      held = false;
      // Doigt immobile avant de se lever : pas d'élan.
      if (performance.now() - moved > 80) spin = nod = 0;
    },
    turn(degrees) {
      goal = (goal ?? yaw) + degrees * D;
      tilt *= 0.5;
    },
    face(id) {
      const d = dirs.get(id);
      if (d === undefined) return;
      goal = d;
      nod = 0;
    },
    tags,
    pick(x, y) {
      const animal = flight ? null : herd.current();
      if (!animal) return null;
      const dist = animal.at.distanceTo(camera.position);
      v3.copy(animal.at).project(camera);
      if (v3.z > 1) return null;
      const reach = ((animal.reach / dist / Math.tan((camera.fov * D) / 2)) * size.h) / 2;
      const gap = Math.hypot(((v3.x + 1) / 2) * size.w - x, ((1 - v3.y) / 2) * size.h - y);
      return gap < Math.max(reach, 34) ? animal.id : null;
    },
    pause(next) {
      paused = next;
      last = 0;
      slow = frames = 0;
    },
    dispose() {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('webglcontextlost', lost);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
            (m as THREE.MeshLambertMaterial).map?.dispose();
            m.dispose();
          }
        }
        if (o instanceof THREE.InstancedMesh) o.dispose();
      });
      renderer.dispose();
      if (!canvas.isConnected) renderer.forceContextLoss();
    },
  };
}
