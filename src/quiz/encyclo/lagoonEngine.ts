// Lagon en 3D : une île et son récif fabriqués par le code (aucun modèle ni texture à télécharger).
// Vue d'ensemble, puis plongée dans une escale : la caméra reste sur place et tourne sur elle-même.
// Les espèces sont des boutons HTML (photo nette, toucher multi-doigts) que le moteur place à l'écran à chaque image.
import * as THREE from 'three';
import { createHerd } from './lagoonAnimals';
import { createMatter, createShapes, dotTexture, fbm, seeded } from './lagoonShapes';
import { ZONES, type ZoneId } from './zones';

/** Réglages de sensation, à ajuster après essai en classe. */
export const TUNE = {
  /** Durée du vol entre deux vues (s). */
  fly: 1.7,
  /** Durée du passage du jour à la nuit (s). */
  dusk: 1.6,
  /** Freinage de la rotation quand le doigt se lève (plus grand = s'arrête plus vite). */
  brake: 4.5,
  /** Inclinaison maximale vers le haut et le bas (radians). */
  tilt: 0.55,
  /** Nombre maximal de pixels calculés : au-delà (écran 4K), l'image est agrandie. */
  maxPixels: 2_600_000,
};

const D = Math.PI / 180;
const clamp = THREE.MathUtils.clamp;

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
  const rough = r > 50 ? (r - 50) * 0.1 : r > 16 && r < 34 ? 0.12 : 0.4;
  // Crêtes et ravines sur la montagne, creux et bosses doux ailleurs.
  const fine = r > 46 ? (0.5 - Math.abs(fbm(x * 0.06 + 40, z * 0.06 + 40, 5) - 0.48) * 4) * (r - 46) * 0.2 : (fbm(x * 0.3 + 50, z * 0.3 + 50, 3) - 0.45) * (r > 13 ? 0.5 : 1.1);
  return y + bumps(x, z) * rough + fine;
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
  'requin-corail', 'requin-baleine', 'requin-marteau', 'requin-tigre', 'requin-bouledogue', 'raie-manta', 'tortue-caouanne', 'poisson-lune', 'coryphene',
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
  /** Animal en 3D touché à cet endroit de l'image (pixels), sinon null. */
  pick: (x: number, y: number) => string | null;
  /** Passe doucement au jour ou à la nuit. */
  night: (on: boolean) => void;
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

  const matter = createMatter();

  // Terrain : mailles serrées au milieu, là où l'on plonge, larges au loin.
  const N = 210;
  const ground = new THREE.PlaneGeometry(2, 2, N, N).rotateX(-Math.PI / 2);
  const p = ground.getAttribute('position');
  const colors = new Float32Array(p.count * 3);
  const c = new THREE.Color();
  const other = new THREE.Color();
  const spread = (t: number) => t * 0.32 + t ** 3 * 0.68;
  for (let i = 0; i < p.count; i++) {
    const x = spread(p.getX(i)) * 170;
    const w = p.getZ(i);
    const z = -14 + spread(w) * (w > 0 ? 244 : 98);
    const y = heightAt(x, z);
    p.setXYZ(i, x, y, z);
    const r = ringOf(x, z);
    const n = (fbm(x * 0.16 + 30, z * 0.16 + 30, 4) - 0.47) * 3.4;
    const grass = THREE.MathUtils.smoothstep(r + n * 2.5, 31, 38);
    const hill = THREE.MathUtils.smoothstep(r, 48, 70);
    if (r > 14) {
      c.set(0xf4e4ba).lerp(other.set(0xdcc592), clamp(n * 0.5 + 0.3, 0, 1));
      if (r < 21) c.lerp(other.set(0xc9b283), (21 - r) / 9);
      c.lerp(other.set(0x6fae5c), grass).lerp(other.set(n > 0 ? 0x3f8a4c : 0x5b9a50), hill).lerp(other.set(0x7c7a58), clamp((y - 34) / 30 + n * 0.25, 0, 0.8));
    } else if (r > -42) {
      // Du sable clair de l'herbier au fond brun rosé du récif, sans limite nette.
      c.set(0xf1e6c4).lerp(other.set(0x8fae74), clamp(n * 0.7, 0, 0.5));
      const reefy = THREE.MathUtils.smoothstep(-r + n * 3, 2, 10);
      c.lerp(other.set(n > 0.1 ? 0xa9826c : 0xd8c79c), reefy).lerp(other.set(0xb4838e), reefy * clamp(-n - 0.35, 0, 0.7));
    } else c.set(0x9aa99c).lerp(other.set(0x2a5f7a), clamp((-42 - r) / 28, 0, 1));
    c.toArray(colors, i * 3);
  }
  ground.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  ground.computeVertexNormals();
  const abyssMat = new THREE.MeshBasicMaterial({ color: 0x1b5f86 });
  const abyss = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600).rotateX(-Math.PI / 2).translate(0, -35, 0), abyssMat);
  scene.add(new THREE.Mesh(ground, matter.ground), abyss);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 24), matter.sky);
  dome.renderOrder = -1;
  scene.add(dome);
  const stars = new THREE.Mesh(new THREE.SphereGeometry(490, 32, 24), matter.stars);
  stars.renderOrder = -2;
  const moon = new THREE.Sprite(matter.moon);
  moon.renderOrder = -1;
  moon.scale.setScalar(150);
  scene.add(stars, moon);

  // Eau : une surface, vue de dessus comme de dessous.
  const ripples = rippleTexture();
  const waterMat = new THREE.MeshBasicMaterial({ map: ripples, color: 0x38b6c9, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600).rotateX(-Math.PI / 2), waterMat));

  // Décor répété : une seule commande d'affichage par sorte et par niveau de détail.
  const geo = createShapes();
  const rand = seeded(20261230);
  const dummy = new THREE.Object3D();
  const eyes = (Object.keys(STOPS) as ZoneId[]).map(eyeOf);
  interface Seat {
    m: THREE.Matrix4;
    c: THREE.Color;
    x: number;
    z: number;
  }
  const decor: { near: THREE.InstancedMesh; far: THREE.InstancedMesh | null; seats: Seat[] }[] = [];
  /** Part du décor affichée : baisse si l'appareil peine. */
  let density = 1;
  /** Détail fin autour de l'escale visitée, forme simple ailleurs, rien au-delà de la brume. */
  const arrange = (at: ZoneId | null) => {
    const e = at ? STOPS[at] : null;
    for (const { near, far, seats } of decor) {
      let n = 0;
      let f = 0;
      for (let i = 0; i < seats.length * density; i++) {
        const s = seats[i];
        const gap = e ? Math.hypot(e.x - s.x, e.z - s.z) : 99;
        if (e && !e.dry && gap > 48) continue;
        const fine = !far || gap < 13;
        const mesh = fine ? near : far;
        const k = fine ? n++ : f++;
        mesh.setMatrixAt(k, s.m);
        mesh.setColorAt(k, s.c);
      }
      for (const [mesh, k] of [[near, n], [far, f]] as const) {
        if (!mesh) continue;
        mesh.count = k;
        mesh.visible = k > 0;
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      }
    }
  };
  type Shape = THREE.BufferGeometry | { near: THREE.BufferGeometry; far: THREE.BufferGeometry };
  /** `mats` : une matière, ou plusieurs formes liées (tronc et feuillage) posées aux mêmes endroits. */
  const scatter = (layers: [Shape, THREE.Material][], count: number, tint: number[], size: [number, number], where: () => [number, number], ok: (r: number, x: number, z: number) => boolean, sink = 0.1) => {
    const spots: Seat[] = [];
    for (let tries = 0; spots.length < count && tries < count * 12; tries++) {
      const [x, z] = where();
      const gap = Math.min(...eyes.map((e) => Math.hypot(e.x - x, e.z - z)));
      // Rien devant les yeux du plongeur.
      if (!ok(ringOf(x, z), x, z) || gap < 4.2 || hides(x, z)) continue;
      const s = size[0] + rand() * (size[1] - size[0]);
      dummy.position.set(x, heightAt(x, z) - sink, z);
      dummy.rotation.set((rand() - 0.5) * 0.2, rand() * 6.3, (rand() - 0.5) * 0.2);
      dummy.scale.set(s, s * (0.85 + rand() * 0.3), s);
      dummy.updateMatrix();
      // Même sorte, teintes voisines : pas deux colonies identiques.
      spots.push({ m: dummy.matrix.clone(), c: new THREE.Color(tint[Math.floor(rand() * tint.length)]).offsetHSL((rand() - 0.5) * 0.03, 0, (rand() - 0.5) * 0.08), x, z });
    }
    for (const [shape, mat] of layers) {
      const make = (g: THREE.BufferGeometry) => {
        const mesh = new THREE.InstancedMesh(g, mat, spots.length);
        mesh.frustumCulled = false;
        scene.add(mesh);
        return mesh;
      };
      decor.push('near' in shape ? { near: make(shape.near), far: make(shape.far), seats: spots } : { near: make(shape), far: null, seats: spots });
    }
  };
  /** Place nette autour des animaux posés, et entre eux et le plongeur. */
  const POSED: [ZoneId, number, number][] = [['alerte', 322, 5.6], ['alerte', 0, 5.9], ['herbier', 27, 5.6]];
  const posed = POSED.map(([zone, cap, far]) => ({ from: STOPS[zone], dx: Math.sin(cap * D), dz: -Math.cos(cap * D), far }));
  const hides = (x: number, z: number) =>
    posed.some(({ from, dx, dz, far }) => {
      const along = clamp((x - from.x) * dx + (z - from.z) * dz, 0, far);
      return Math.hypot(x - from.x - dx * along, z - from.z - dz * along) < 0.7 + (along / far) * 1.3;
    });
  const around = (zone: ZoneId, radius: number) => (): [number, number] => {
    const a = rand() * 6.3;
    const d = 4 + rand() * radius;
    return [STOPS[zone].x + Math.sin(a) * d, STOPS[zone].z + Math.cos(a) * d];
  };
  const band = (width: number, z0: number, z1: number) => (): [number, number] => [(rand() - 0.5) * width, z0 + rand() * (z1 - z0)];
  const sick = (x: number, z: number) => Math.hypot(x - STOPS.alerte.x, z - STOPS.alerte.z) < 17;
  const reef = (r: number, x: number, z: number) => r < -7 && r > -33 && !sick(x, z);
  const { solid, brain, grass } = matter;
  const LIVE = [0xd9964a, 0xc7793a, 0x9a74d6, 0xdd74a8, 0xa9bd58, 0x55aecb, 0xe8b058, 0xe88a6a];
  scatter([[geo.branch, solid]], 230, LIVE, [0.8, 1.7], band(130, -34, 4), reef);
  scatter([[geo.branch2, solid]], 210, LIVE, [0.7, 1.5], band(130, -34, 4), reef);
  scatter([[geo.branch2, solid]], 46, LIVE, [0.8, 1.7], around('corail', 13), reef);
  scatter([[geo.table, solid]], 105, [0xb08a5a, 0x93a066, 0xb58a72], [0.8, 1.7], band(120, -34, 2), reef);
  scatter([[geo.dome, brain]], 120, [0xc9a765, 0xa3b26c, 0xb79a72, 0xd0b88a], [0.6, 1.8], band(130, -34, 4), reef);
  scatter([[geo.dome, solid]], 60, [0xc7a25a, 0xb58ba0, 0x9a8f5c], [0.5, 1.5], band(130, -34, 4), reef);
  scatter([[geo.rock2, solid]], 90, [0xa08c80, 0x8c8278], [0.5, 1.3], band(130, -34, 6), (r, x, z) => reef(r, x, z) || (r > -8 && r < 2));
  for (const zone of ['corail', 'habitants'] as const) {
    scatter([[geo.sponge, solid]], 14, [0x9a6fd0, 0xe0b640, 0xd9744e], [0.7, 1.3], around(zone, 11), reef);
    scatter([[geo.fan, matter.fan]], 12, [0xc0569a, 0xe08a3c, 0x8e63c4], [0.6, 1.1], around(zone, 12), reef);
  }
  scatter([[geo.grass, grass]], 1700, [0x5ea64e, 0x79bd62, 0x4a8f4b], [0.7, 1.5], around('herbier', 26), (r) => r > -8 && r < 13);
  // Récif abîmé : squelettes blancs et gris, algues brunes qui prennent la place.
  scatter([[geo.branch, solid]], 70, [0xe8e4d8, 0xcfcabc, 0xa9a698], [0.8, 1.5], around('alerte', 14), (r) => r < 6 && r > -30);
  scatter([[geo.dome, brain]], 16, [0xe2ddcf, 0xbdb8a8], [0.6, 1.3], around('alerte', 13), (r) => r < 6 && r > -30);
  scatter([[geo.weed, grass]], 330, [0x9a8f3e, 0x7f8a3a, 0xa98544], [0.6, 1.3], around('alerte', 14), (r) => r < 6 && r > -30);
  // Tombant : gros rochers usés, éponges, gorgones et coraux.
  const slope = (r: number, x: number, z: number) => r < -38 && Math.hypot(x - STOPS.tresors.x, z - STOPS.tresors.z) > 6;
  scatter([[geo.rock, solid]], 44, [0x8d949a, 0x767f8a, 0xb0a28c], [0.6, 1.5], around('tresors', 21), slope, 0.35);
  scatter([[geo.rock2, solid]], 40, [0x8d949a, 0x767f8a, 0xb0a28c], [0.4, 1.1], around('tresors', 17), slope, 0.2);
  scatter([[geo.branch2, solid]], 64, [0xe07fa0, 0xe8b058, 0x9a84e0, 0x5fb0c0], [0.6, 1.3], around('tresors', 15), (r) => r < -38);
  scatter([[geo.sponge, solid]], 26, [0xe0b640, 0x9a6fd0, 0xd9604e], [0.8, 1.6], around('tresors', 13), (r) => r < -38);
  scatter([[geo.fan, matter.fan]], 38, [0xd0508a, 0xe8923c, 0x9a63cc], [0.8, 1.5], around('tresors', 14), (r) => r < -38);
  // Plage
  scatter([[geo.filao.wood, solid], [geo.filao.leaves, matter.needles]], 95, [0xffffff, 0xeef6e4], [0.8, 1.25], band(150, 26, 52), (r) => r > 34 && r < 50);
  scatter([[geo.bush, matter.leaves]], 170, [0xffffff, 0xe9f2cf], [0.7, 1.5], band(130, 24, 48), (r, x, z) => r > 29 && r < 46 && Math.hypot(x - STOPS.jardin.x, z - STOPS.jardin.z) > 9);
  scatter([[geo.rock, solid]], 26, [0x6f6c68, 0x5b5a5e], [0.6, 1.5], () => [22 + rand() * 14, 18 + rand() * 12], (r) => r > 15 && r < 26, 0.3);

  scatter([[geo.burrow, solid]], 15, [0xeedcae, 0xe4d09e], [0.42, 0.7], around('jardin', 9), (r) => r > 22.5 && r < 30, 0.03);

  arrange(null);

  // Vagues sur la barrière : un rouleau d'écume qui suit la courbe du récif.
  const rolls = [0, 1].map((k) => {
    const g = new THREE.PlaneGeometry(1, 1, 190, 5);
    const f = g.getAttribute('position');
    const uv = g.getAttribute('uv');
    for (let i = 0; i < f.count; i++) {
      const a = f.getX(i) * 2.7;
      const v = f.getY(i) + 0.5;
      const d = ISLAND_Z + 29.5 + k * 3 + v * 5.5;
      const x = Math.sin(a) * d;
      const z0 = ISLAND_Z - Math.cos(a) * d;
      f.setXYZ(i, x, 0.08 + Math.sin(v * Math.PI) * (0.75 - k * 0.3), z0 + 2.2 * Math.sin(x * 0.07) + 1.2 * Math.sin(x * 0.19 + 1));
      uv.setXY(i, a * 11 + k * 0.4, v);
    }
    const mesh = new THREE.Mesh(g, matter.foam);
    mesh.renderOrder = 2;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  });

  // Rayons de soleil et poussières de vie, autour du plongeur seulement.
  const under = new THREE.Group();
  const shafts = Array.from({ length: 9 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6 + rand() * 3, 16), matter.shaft);
    const a = (i / 9) * 6.3 + rand() * 0.4;
    const d = 9 + rand() * 9;
    m.position.set(Math.sin(a) * d, -4, Math.cos(a) * d);
    m.rotation.set(0, a, 0.32, 'YXZ');
    under.add(m);
    return m;
  });
  const specks = new THREE.BufferGeometry();
  specks.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 260 * 3 }, (_, i) => (rand() - 0.5) * (i % 3 === 1 ? 9 : 24)), 3));
  const motes = new THREE.PointsMaterial({ map: dotTexture(), color: 0xf2fffb, size: 0.08, transparent: true, opacity: 0.55, depthWrite: false });
  const dust = new THREE.Points(specks, motes);
  under.add(dust);
  under.visible = false;
  scene.add(under);

  // Poissons de décor : trois bancs qui tournent autour de l'escale.
  const schools = geo.fish.map((g, k) => {
    const mesh = new THREE.InstancedMesh(g, matter.fish, 20);
    mesh.frustumCulled = false;
    mesh.visible = false;
    for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, c.set(0xffffff));
    scene.add(mesh);
    // Un banc : même sens, même vitesse, places voisines.
    const [a, d, y, v] = [rand() * 6.3, 10 + k * 3.5, 0.2 + k * 0.7, (k === 1 ? -1 : 1) * (0.1 + rand() * 0.05)];
    return { mesh, v, fish: Array.from({ length: mesh.count }, () => ({ a: a + (rand() - 0.5) * 0.95, d: d + (rand() - 0.5) * 3.2, y: y + (rand() - 0.5) * 1.9, s: 0.75 + rand() * 0.5, p: rand() * 6.3 })) };
  });
  const herd = createHerd(scene, matter, heightAt);

  // ---------- Jour et nuit ----------
  let dark = false;
  /** 0 le jour, 1 la nuit : glisse de l'un à l'autre. */
  let night = 0;
  /** Lune (cap, hauteur en degrés) : au-dessus de l'île vue du large, au-dessus de la mer vue de la plage. */
  const MOON: Partial<Record<ZoneId, [number, number]>> = { jardin: [318, 21] };
  const toMoon = new THREE.Vector3();
  const toSun = new THREE.Vector3(-60, 90, -30).normalize();
  const pair = (day: number, dusk: number) => [new THREE.Color(day), new THREE.Color(dusk)] as const;
  const HUES = {
    sky: pair(0xeafcff, 0x7f9fe0),
    earth: pair(0x6fae9f, 0x28405e),
    sun: pair(0xfff3d6, 0xb9ceff),
    shallow: pair(0x2fb3c4, 0x0c3a58),
    deep: pair(0x0d5478, 0x04172b),
    air: pair(0xc9ebf4, 0x1d3c60),
    below: pair(0xd8fbff, 0x2f6288),
    above: pair(0x38b6c9, 0x24568a),
    abyss: pair(0x1b5f86, 0x07182c),
    foam: pair(0xffffff, 0x7f9cc8),
    dust: pair(0xf2fffb, 0x7ff3ff),
  };
  const hue = (out: THREE.Color, name: keyof typeof HUES) => out.copy(HUES[name][0]).lerp(HUES[name][1], night);
  const mid = (day: number, dusk: number) => day + (dusk - day) * night;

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
    arrange(next);
    const list = next ? spotsOf(next) : [];
    spots = next ? new Map(list.map((s) => [s.id, s.pos])) : pins;
    dirs = new Map(list.map((s) => [s.id, s.yaw]));
    for (const s of schools) s.mesh.visible = false;
    under.visible = false;
    herd.visit(null, base, 0, time, dark);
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
      if (slow / 40 > 0.036 && quality > 0.5 && !(import.meta.env.DEV && 'lagonNet' in window)) {
        quality -= 0.17;
        fit();
        // Toujours trop lent : on éclaircit aussi le décor.
        if (quality < 0.75) {
          density = quality < 0.6 ? 0.45 : 0.7;
          arrange(zone);
        }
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
        herd.visit(zone, base, yaw, time, dark);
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

    if (night !== (dark ? 1 : 0)) {
      const was = night;
      night = clamp(night + ((dark ? 1 : -1) * dt) / (calm ? 0.01 : TUNE.dusk), 0, 1);
      // Au plus sombre du passage, les animaux du jour laissent la place à ceux de la nuit.
      if (was < 0.5 !== night < 0.5 && !flight) herd.visit(zone, base, yaw, time, dark);
    }
    hue(sky.color, 'sky');
    hue(sky.groundColor, 'earth');
    hue(sun.color, 'sun');
    hue(abyssMat.color, 'abyss');
    hue(matter.foam.color, 'foam');
    matter.night.value = night;
    // Sous l'eau seulement : sur la plage et au large, une lampe gênerait les oiseaux de mer.
    matter.lamp.value = zone && !STOPS[zone].dry && !flight ? night : 0;
    const [cap, up] = (zone && MOON[zone]) || [197, 25];
    toMoon.copy(direction(cap * D, up * D));
    moon.position.copy(camera.position).addScaledVector(toMoon, 480);
    sun.position.lerpVectors(toSun, toMoon, night).setY(Math.max(0.55, toSun.y + (toMoon.y - toSun.y) * night)).multiplyScalar(100);
    matter.moon.opacity = matter.stars.opacity = night;

    // Sous l'eau : la brume bleue s'épaissit avec la profondeur.
    const y = camera.position.y;
    if (y < 0) {
      hue(background, 'shallow').lerp(hue(c, 'deep'), clamp(-y / 13, 0, 1));
      fog.near = mid(6, 4);
      fog.far = mid(46, 34);
      hue(waterMat.color, 'below');
      waterMat.opacity = 0.55;
      sky.intensity = mid(1.6, 0.8);
      sun.intensity = mid(1.7, 0.6);
    } else {
      hue(background, 'air');
      fog.near = 110;
      fog.far = 480;
      hue(waterMat.color, 'above');
      waterMat.opacity = 0.2;
      sky.intensity = mid(1.9, 0.85);
      sun.intensity = mid(2, 0.95);
    }
    fog.color.copy(background);

    ripples.offset.set(time * 0.012, time * 0.02);
    matter.time.value = time;
    matter.above.value = y < 0 ? 0 : 1;
    dome.position.copy(camera.position);
    stars.position.copy(camera.position);
    dome.visible = y >= 0 && night < 1;
    stars.visible = moon.visible = y >= 0 && night > 0;
    rolls.forEach((m, k) => {
      m.position.y = Math.sin(time * 0.9 + k * 2) * 0.12;
      m.scale.y = 0.85 + Math.sin(time * 0.7 + k * 3) * 0.2;
    });
    matter.foam.map!.offset.set(time * 0.03, -time * 0.035);
    if (zone && !STOPS[zone].dry && !flight) {
      under.visible = true;
      matter.shaft.opacity = mid(0.16, 0.025);
      // La nuit, les poussières deviennent du plancton qui brille.
      hue(motes.color, 'dust');
      motes.size = mid(0.08, 0.1);
      motes.opacity = mid(0.55, 0.65 + Math.sin(time * 1.7) * 0.3);
      // Les bancs de poissons de jour rentrent dormir.
      const awake = clamp(1 - night * 2, 0, 1);
      under.position.set(base.x, Math.min(base.y + 4, -0.2), base.z);
      shafts.forEach((m, i) => (m.scale.x = 0.7 + Math.sin(time * 0.35 + i * 1.9) * 0.45));
      dust.position.set(Math.sin(time * 0.1) * 1.2, -4 + Math.sin(time * 0.17) * 0.6, Math.cos(time * 0.08) * 1.2);
      for (const { mesh, v, fish } of schools) {
        mesh.visible = awake > 0;
        if (!awake) continue;
        fish.forEach((f, i) => {
          const a = f.a + time * v;
          dummy.position.set(base.x + Math.sin(a) * f.d, Math.min(base.y + f.y + Math.sin(time * 0.8 + f.p) * 0.25, -0.8), base.z + Math.cos(a) * f.d);
          dummy.rotation.set(0, a + (v > 0 ? Math.PI / 2 : -Math.PI / 2) + Math.sin(time * 0.6 + f.p) * 0.15, 0);
          dummy.scale.setScalar(f.s * awake);
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
        });
        mesh.instanceMatrix.needsUpdate = true;
      }
    }
    herd.update(time, camera, yaw, night);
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

  // Mesures pendant le développement : window.__lagon(), et avance du temps.
  if (import.meta.env.DEV)
    Object.assign(window, {
      __lagonAvance: (s: number) => (time += s),
      __lagonTourne: (y: number) => ((yaw = y), (spin = 0)),
      __lagon: () => ({
        ...renderer.info.render,
        quality,
        moteur: renderer.info.programs?.length,
        animaux: herd.current().map(({ id, at, drawn }) => {
          const v = at.clone().project(camera);
          return { id, drawn, x: ((v.x + 1) / 2) * size.w, y: ((1 - v.y) / 2) * size.h, devant: v.z < 1 };
        }),
      }),
    });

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
      if (flight) return null;
      // Le mieux visé, si plusieurs animaux se croisent.
      let best: string | null = null;
      let score = 1;
      for (const animal of herd.current()) {
        if (!animal.drawn) continue;
        const dist = animal.at.distanceTo(camera.position);
        v3.copy(animal.at).project(camera);
        if (v3.z > 1) continue;
        const reach = ((animal.reach / dist / Math.tan((camera.fov * D) / 2)) * size.h) / 2;
        const gap = Math.hypot(((v3.x + 1) / 2) * size.w - x, ((1 - v3.y) / 2) * size.h - y) / Math.max(reach, 34);
        if (gap >= score) continue;
        score = gap;
        best = animal.id;
      }
      return best;
    },
    night(on) {
      dark = on;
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
        if (o instanceof THREE.InstancedMesh) o.dispose();
        if (!(o instanceof THREE.Mesh || o instanceof THREE.Points || o instanceof THREE.Sprite)) return;
        o.geometry.dispose();
        const m = o.material as THREE.MeshBasicMaterial;
        m.map?.dispose();
        m.dispose();
      });
      matter.dispose();
      renderer.dispose();
      if (!canvas.isConnected) renderer.forceContextLoss();
    },
  };
}
