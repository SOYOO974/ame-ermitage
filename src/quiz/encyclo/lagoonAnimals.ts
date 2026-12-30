// Grands animaux du lagon en 3D, modelés par le code : tortue verte, raie aigle, baleine à bosse.
// Un seul par escale. Il tourne autour du plongeur et entre dans la vue à son arrivée.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { ZoneId } from './zones';

/** Couleur par sommet : `dye` choisit la teinte selon la hauteur (dos sombre, ventre clair). */
function tint(geo: THREE.BufferGeometry, dye: (y: number, x: number, z: number) => number): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const p = g.getAttribute('position');
  const colors = new Float32Array(p.count * 3);
  const c = new THREE.Color();
  // Une seule teinte par facette : même style que le décor.
  for (let i = 0; i < p.count; i += 3) {
    const mid = (get: (k: number) => number) => (get(i) + get(i + 1) + get(i + 2)) / 3;
    c.set(dye(mid((k) => p.getY(k)), mid((k) => p.getX(k)), mid((k) => p.getZ(k))));
    for (let k = i; k < i + 3; k++) c.toArray(colors, k * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.deleteAttribute('uv');
  g.computeVertexNormals();
  return g;
}
const blob = (w: number, h: number, l: number, x: number, y: number, z: number, detail = 1) => new THREE.IcosahedronGeometry(1, detail).scale(w, h, l).translate(x, y, z);
/** Nageoire plate, attachée à l'origine et tendue vers +x. */
const fin = (length: number, width: number, sweep: number) => {
  const g = new THREE.IcosahedronGeometry(1, 1).scale(length / 2, 0.07 * Math.sqrt(length), width / 2).translate(length / 2, 0, 0);
  const p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - (p.getX(i) / length) ** 1.5 * sweep);
  return g;
};

interface Animal {
  /** Fiche ouverte quand on le touche. */
  id: string;
  root: THREE.Object3D;
  /** Rayon du cercle, hauteur par rapport aux yeux, vitesse (rad/s), demi-longueur (pour le toucher), inclinaison vers le plongeur. */
  path: { radius: number; up: number; speed: number; reach: number; lean: number };
  move: (time: number) => void;
}

function turtle(mat: THREE.Material): Animal {
  const root = new THREE.Group();
  const shell = tint(blob(0.86, 0.4, 1.08, 0, 0.06, 0, 2), (y, x, z) => (y < 0.02 ? 0xeadcae : Math.sin(x * 7) * Math.cos(z * 6) > 0.1 ? 0x5f5a2c : 0x8a7a3e));
  const skin = 0x7f8f5a;
  const head = tint(blob(0.25, 0.22, 0.36, 0, 0.1, 1.32), (y) => (y < 0.03 ? 0xe3dcae : skin));
  const neck = tint(blob(0.2, 0.16, 0.3, 0, 0.04, 1.02), () => 0xc9c794);
  const eyes = tint(mergeGeometries([blob(0.05, 0.05, 0.05, 0.2, 0.16, 1.45, 0), blob(0.05, 0.05, 0.05, -0.2, 0.16, 1.45, 0)]), () => 0x1a2420);
  root.add(new THREE.Mesh(mergeGeometries([shell, head, neck, eyes]), mat));
  const limb = (side: number, z: number, length: number, width: number, sweep: number) => {
    const m = new THREE.Mesh(tint(fin(length, width, sweep), (_, x) => (x > length * 0.7 ? 0x66754a : skin)), mat);
    m.position.set(side * 0.62, -0.02, z);
    m.scale.x = side;
    root.add(m);
    return m;
  };
  // Miroir par échelle négative : la facette se retourne, d'où un matériau double face.
  const front = [limb(1, 0.7, 1.35, 0.5, 0.75), limb(-1, 0.7, 1.35, 0.5, 0.75)];
  const back = [limb(1, -0.78, 0.6, 0.36, 0.3), limb(-1, -0.78, 0.6, 0.36, 0.3)];
  return {
    id: 'tortue-verte',
    root,
    path: { radius: 6.4, up: 0.2, speed: 0.13, reach: 1.5, lean: 0.25 },
    move(t) {
      const beat = Math.sin(t * 1.7);
      front.forEach((m, i) => {
        m.rotation.z = (i ? -1 : 1) * (beat * 0.55 + 0.05);
        m.rotation.x = Math.cos(t * 1.7) * 0.28;
      });
      back.forEach((m, i) => (m.rotation.z = (i ? 1 : -1) * beat * 0.16));
      root.children[0].rotation.x = beat * 0.04;
    },
  };
}

function eagleRay(mat: THREE.Material): Animal {
  const root = new THREE.Group();
  // Ailes : une grille en losange dont chaque rangée ondule avec un temps de retard.
  const wings = new THREE.PlaneGeometry(2, 2, 14, 6).rotateX(-Math.PI / 2);
  const p = wings.getAttribute('position');
  const rest = Array.from({ length: p.count }, (_, i) => {
    const s = p.getX(i);
    const a = Math.abs(s);
    const chord = (1 - a) ** 0.85 * 0.95 + 0.02;
    return { x: s * 1.95, z: p.getZ(i) * chord - a * 0.55 + 0.15, a, thick: (1 - a) ** 2 * (1 - p.getZ(i) ** 2) };
  });
  rest.forEach((r, i) => p.setXYZ(i, r.x, 0, r.z));
  // Dos sombre à pois blancs, dessiné sur une petite image.
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#2c3f5c';
  g.fillRect(0, 0, 256, 128);
  g.fillStyle = '#eef4f6';
  for (let i = 0; i < 90; i++) {
    g.beginPath();
    g.arc((i * 97.3) % 256, (i * 41.7 + 9) % 128, 2.2 + (i % 3) * 0.7, 0, 7);
    g.fill();
  }
  const spots = new THREE.CanvasTexture(c);
  spots.colorSpace = THREE.SRGBColorSpace;
  root.add(new THREE.Mesh(wings, new THREE.MeshLambertMaterial({ map: spots })), new THREE.Mesh(wings, new THREE.MeshLambertMaterial({ color: 0xf1f3ee, side: THREE.BackSide })));
  const dark = 0x2c3f5c;
  const body = [
    tint(blob(0.4, 0.2, 0.95, 0, 0.02, 0.2), (y) => (y < -0.02 ? 0xf1f3ee : dark)),
    tint(blob(0.27, 0.15, 0.4, 0, 0, 1.2), (y) => (y < -0.02 ? 0xf1f3ee : 0x3a4f6e)),
    tint(mergeGeometries([blob(0.05, 0.05, 0.05, 0.26, 0.05, 1.12, 0), blob(0.05, 0.05, 0.05, -0.26, 0.05, 1.12, 0)]), () => 0x10181f),
  ];
  root.add(new THREE.Mesh(mergeGeometries(body), mat));
  const tail = new THREE.Mesh(tint(new THREE.CylinderGeometry(0.012, 0.055, 3.4, 5).rotateX(-Math.PI / 2).translate(0, 0, -1.7), () => dark), mat);
  tail.position.z = -0.7;
  root.add(tail);
  return {
    id: 'raie-aigle-tachetee',
    root,
    path: { radius: 6.8, up: 0.1, speed: 0.13, reach: 1.7, lean: 0.75 },
    move(t) {
      rest.forEach((r, i) => p.setY(i, Math.sin(t * 2 - r.a * 1.5) * r.a ** 1.4 * 0.75 + r.thick * 0.12));
      p.needsUpdate = true;
      wings.computeVertexNormals();
      tail.rotation.x = Math.sin(t * 2 + 1) * 0.06;
      tail.rotation.y = Math.sin(t * 0.8) * 0.1;
    },
  };
}

function whale(mat: THREE.Material): Animal {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const outline: [number, number][] = [[0, 6.6], [0.75, 6.2], [1.25, 5.2], [1.6, 3.6], [1.75, 1.6], [1.6, -0.6], [1.15, -2.8], [0.65, -4.8], [0.34, -6.3], [0, -6.5]];
  const trunk = new THREE.LatheGeometry(outline.map(([r, y]) => new THREE.Vector2(r, y)).reverse(), 14).rotateX(Math.PI / 2);
  const back = 0x2f4252;
  const skin = tint(trunk, (y, x, z) => (y < -0.45 && z > -2 ? (Math.floor(Math.atan2(x, -y) * 5) % 2 ? 0xe9eeee : 0xcfd9db) : back));
  // Bosses de la tête : c'est à elles, et aux longues nageoires, qu'on la reconnaît.
  const knobs = mergeGeometries([0.35, -0.35, 0.7, -0.7, 0.1, -0.15].map((x, i) => blob(0.12, 0.1, 0.12, x, 0.98 - Math.abs(x) * 0.55 + (i % 3) * 0.14, 5.5 - (i % 3) * 0.55, 0)));
  const eyes = mergeGeometries([blob(0.09, 0.09, 0.09, 1.5, -0.25, 4, 0), blob(0.09, 0.09, 0.09, -1.5, -0.25, 4, 0)]);
  const dorsal = new THREE.ConeGeometry(0.5, 0.75, 4).scale(0.3, 1, 1.3).rotateX(-0.5).translate(0, 1.35, -2.1);
  body.add(new THREE.Mesh(mergeGeometries([skin, tint(knobs, () => 0x24343f), tint(eyes, () => 0x0d1418), tint(dorsal, () => back)]), mat));
  const flipper = (side: number) => {
    const m = new THREE.Mesh(tint(fin(4.4, 1.15, 1.8), (y) => (y < 0 ? 0xf2f5f4 : 0xc9d3d6)), mat);
    m.position.set(side * 1.25, -0.7, 3);
    m.scale.x = side;
    body.add(m);
    return m;
  };
  const flippers = [flipper(1), flipper(-1)];
  const fluke = new THREE.Group();
  fluke.position.z = -6.1;
  for (const side of [1, -1]) {
    const m = new THREE.Mesh(tint(fin(2.5, 1.2, 0.9), (y) => (y < 0 ? 0xe4eaea : back)), mat);
    m.scale.x = side;
    fluke.add(m);
  }
  body.add(fluke);
  // Souffle : quelques bouffées blanches quand le dos sort de l'eau.
  const mist = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false });
  const puffs = Array.from({ length: 9 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.4, 1), mist);
    m.userData = { side: ((i * 37) % 9) / 4.5 - 1, late: i / 9 };
    root.add(m);
    return m;
  });
  const CYCLE = 11;
  return {
    id: 'baleine-a-bosse',
    root,
    path: { radius: 19, up: 0, speed: 0.055, reach: 5, lean: 0 },
    move(t) {
      // Elle monte respirer, montre son dos, puis replonge doucement.
      const k = (t % CYCLE) / CYCLE;
      const rise = Math.sin(k * Math.PI * 2);
      body.position.y = -1.9 + rise * 1.5;
      body.rotation.x = -Math.cos(k * Math.PI * 2) * 0.13;
      fluke.rotation.x = Math.sin(t * 1.1) * 0.35;
      flippers.forEach((m, i) => {
        m.rotation.z = (i ? 1 : -1) * (0.45 + Math.sin(t * 0.8) * 0.2);
      });
      const blow = (k - 0.15) / 0.28;
      for (const m of puffs) {
        const b = blow * 1.5 - (m.userData.late as number) * 0.5;
        m.visible = b > 0 && b < 1;
        if (!m.visible) continue;
        m.position.set((m.userData.side as number) * b * 1.3, 1.4 + b * 5 - b * b * 1.4, 4.1 - b);
        m.scale.setScalar((0.9 + b * 2.4) * (b > 0.7 ? (1 - b) / 0.3 : 1));
      }
    },
  };
}

const HOME: Partial<Record<ZoneId, 'tortue' | 'raie' | 'baleine'>> = { herbier: 'tortue', corail: 'raie', habitants: 'raie', large: 'baleine' };

export interface Herd {
  /** Le plongeur arrive : l'animal de l'escale entre dans sa vue. `null` : tous s'en vont. */
  visit: (zone: ZoneId | null, eye: THREE.Vector3, yaw: number, time: number) => void;
  update: (time: number) => void;
  /** Animal présent, pour le toucher. */
  current: () => { id: string; at: THREE.Vector3; reach: number } | null;
}

export function createHerd(scene: THREE.Scene, heightAt: (x: number, z: number) => number): Herd {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide });
  const all = { tortue: turtle(mat), raie: eagleRay(mat), baleine: whale(mat) };
  for (const a of Object.values(all)) {
    a.root.visible = false;
    a.root.traverse((o) => (o.frustumCulled = false));
    scene.add(a.root);
  }
  let here: Animal | null = null;
  const eye = new THREE.Vector3();
  let start = 0;
  let since = 0;

  const update = (time: number) => {
    if (!here) return;
    const { root, path } = here;
    const t = time - since;
    const a = start + t * path.speed;
    const x = eye.x + Math.sin(a) * path.radius;
    const z = eye.z + Math.cos(a) * path.radius;
    const y = here.id === 'baleine-a-bosse' ? 0 : Math.min(Math.max(eye.y + path.up + Math.sin(t * 0.5) * 0.35, heightAt(x, z) + 1.4), -0.9);
    root.position.set(x, y, z);
    root.rotation.set(0, a + Math.PI / 2, -path.lean, 'YXZ');
    here.move(t);
  };
  return {
    visit(zone, at, yaw, time) {
      if (here) here.root.visible = false;
      const kind = zone ? HOME[zone] : undefined;
      here = kind ? all[kind] : null;
      if (!here) return;
      eye.copy(at);
      since = time;
      // Droit devant (angle π − yaw), avec un peu de recul pour qu'on le voie arriver.
      start = Math.PI - yaw - 0.35;
      here.root.visible = true;
      update(time);
    },
    update,
    current: () => (here ? { id: here.id, at: here.root.position, reach: here.path.reach } : null),
  };
}
