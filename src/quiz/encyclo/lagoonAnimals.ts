// Grands animaux du lagon en 3D, modelés par le code : tortue verte, raie aigle, baleine à bosse.
// Un seul par escale. Il tourne autour du plongeur et entre dans la vue à son arrivée.
import * as THREE from 'three';
import { ball, dye, fbm, fuse, plain, seeded, smooth, type Matter } from './lagoonShapes';
import type { ZoneId } from './zones';

/** Nageoire souple et bombée, attachée à l'origine, tendue vers +x et courbée vers l'arrière. */
const fin = (length: number, width: number, sweep: number, thick = 0.075) =>
  smooth(new THREE.IcosahedronGeometry(1, 7), (p) => {
    const f = (p.x + 1) / 2;
    const chord = (width / 2) * (0.45 + 0.75 * Math.sin(Math.min(f * 1.25 + 0.35, 2.6)));
    p.set(f * length, p.y * thick * Math.sqrt(length) * (1.1 - f * 0.7), p.z * chord - f ** 1.6 * sweep);
  });

/** Texture dessinée sur une petite image. */
function painted(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
/** Place une image vue de dessus : u selon x, v selon z. */
function mapFromAbove(g: THREE.BufferGeometry, halfX: number, halfZ: number) {
  const p = g.getAttribute('position');
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) uv.set([0.5 + p.getX(i) / halfX / 2, 0.5 + p.getZ(i) / halfZ / 2], i * 2);
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

interface Animal {
  /** Fiche ouverte quand on le touche. */
  id: string;
  root: THREE.Object3D;
  /** Rayon du cercle, hauteur par rapport aux yeux, vitesse (rad/s), demi-longueur (pour le toucher), inclinaison vers le plongeur. */
  path: { radius: number; up: number; speed: number; reach: number; lean: number };
  move: (time: number) => void;
}

function turtle(matter: Matter): Animal {
  const root = new THREE.Group();
  const outline = (p: THREE.Vector3) => {
    // Carapace en goutte : large devant, pointue derrière.
    const w = 0.88 - Math.max(0, -p.z) ** 2 * 0.3;
    p.x *= w;
    p.z *= 1.12;
  };
  const shell = mapFromAbove(
    smooth(new THREE.IcosahedronGeometry(1, 12), (p) => {
      outline(p);
      p.y = p.y > 0 ? p.y * 0.46 + 0.02 : p.y * 0.06;
    }),
    0.9,
    1.14,
  );
  // Écailles de la carapace : cinq au centre, quatre de chaque côté, petites au bord, avec leurs rayons clairs.
  const plates = painted(512, 512, (g) => {
    g.fillStyle = '#3d3a1f';
    g.fillRect(0, 0, 512, 512);
    const r = seeded(9);
    const plate = (pts: [number, number][]) => {
      const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
      const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
      const path = new Path2D();
      pts.forEach(([x, y], i) => path[i ? 'lineTo' : 'moveTo'](cx + (x - cx) * 0.95, cy + (y - cy) * 0.95));
      path.closePath();
      const f = g.createRadialGradient(cx, cy, 4, cx, cy, 74);
      f.addColorStop(0, '#6b5a28');
      f.addColorStop(1, '#a08a45');
      g.fillStyle = f;
      g.fill(path);
      g.save();
      g.clip(path);
      for (let i = 0; i < 44; i++) {
        const a = r() * 6.3;
        g.strokeStyle = i % 2 ? 'rgb(214 190 112 / 0.5)' : 'rgb(58 48 20 / 0.5)';
        g.lineWidth = 1.5 + r() * 3;
        g.beginPath();
        g.moveTo(cx + Math.cos(a) * 12, cy + Math.sin(a) * 12);
        g.lineTo(cx + Math.cos(a) * 90, cy + Math.sin(a) * 90);
        g.stroke();
      }
      g.restore();
    };
    for (let i = 0; i < 5; i++) {
      const y = 62 + i * 78;
      plate([[206, y + 8], [306, y + 8], [332, y + 44], [306, y + 80], [206, y + 80], [180, y + 44]]);
    }
    for (const s of [-1, 1])
      for (let i = 0; i < 4; i++) {
        const y = 100 + i * 78;
        const x = (n: number) => 256 + s * n;
        plate([[x(54), y], [x(78), y + 6], [x(182), y - 6], [x(190), y + 66], [x(78), y + 80], [x(54), y + 70]]);
      }
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * 6.283;
      const b = a + 6.283 / 26;
      const at = (t: number, d: number): [number, number] => [256 + Math.sin(t) * d, 256 + Math.cos(t) * d];
      plate([at(a, 206), at(b, 206), at(b, 262), at(a, 262)]);
    }
  });
  const belly = plain(
    smooth(new THREE.IcosahedronGeometry(1, 6), (p) => {
      outline(p);
      p.multiplyScalar(0.93);
      p.y = p.y * 0.2 - 0.05;
    }),
    0xf0e4b8,
  );
  root.add(new THREE.Mesh(shell, matter.skin(plates)));

  // Peau : plaques sombres bordées de clair.
  const scales = (x: number, y: number, z: number, c: THREE.Color) => {
    const cell = Math.abs(Math.sin(x * 15 + Math.sin(z * 9)) * Math.sin(z * 15 + Math.sin(x * 11)));
    c.set(cell > 0.16 ? 0x6b7446 : 0xd9d3a0);
    if (y < -0.03) c.lerp(new THREE.Color(0xeee3bd), 0.75);
  };
  const head = smooth(new THREE.IcosahedronGeometry(1, 9), (p) => {
    const beak = Math.max(0, p.z) ** 2;
    p.set(p.x * (0.25 - beak * 0.1), p.y * (0.215 - beak * 0.06) + 0.1 - beak * 0.03, p.z * 0.35 + 1.36);
  });
  const neck = ball(0.2, 0.16, 0.32, 0, 0.05, 1.06, 5);
  const eyes = [1, -1].flatMap((s) => [plain(ball(0.05, 0.062, 0.062, s * 0.185, 0.15, 1.47, 3), 0x0d1513), plain(ball(0.012, 0.014, 0.014, s * 0.232, 0.172, 1.49, 1), 0xffffff)]);
  root.add(new THREE.Mesh(fuse([belly, dye(head, (x, y, z, c) => scales(x, y - 0.06, z, c)), dye(neck, (_x, y, _z, c) => c.set(y < 0.03 ? 0xeee3bd : 0xb9b885)), ...eyes]), matter.solid));

  const limb = (side: number, z: number, length: number, width: number, sweep: number) => {
    const g = dye(fin(length, width, sweep), (x, y, zz, c) => scales(x, y, zz, c));
    if (side < 0) mirror(g);
    const m = new THREE.Mesh(g, matter.solid);
    m.position.set(side * 0.58, -0.02, z);
    root.add(m);
    return m;
  };
  const front = [limb(1, 0.72, 1.5, 0.55, 0.85), limb(-1, 0.72, 1.5, 0.55, 0.85)];
  const back = [limb(1, -0.72, 0.66, 0.4, 0.34), limb(-1, -0.72, 0.66, 0.4, 0.34)];
  return {
    id: 'tortue-verte',
    root,
    path: { radius: 6.2, up: 0.1, speed: 0.13, reach: 1.5, lean: 0.38 },
    move(t) {
      const beat = Math.sin(t * 1.7);
      front.forEach((m, i) => {
        m.rotation.z = (i ? -1 : 1) * (beat * 0.55 + 0.05);
        m.rotation.x = Math.cos(t * 1.7) * 0.28;
      });
      back.forEach((m, i) => (m.rotation.z = (i ? 1 : -1) * beat * 0.16));
    },
  };
}
/** Symétrique gauche-droite, avec les faces remises à l'endroit. */
function mirror(g: THREE.BufferGeometry) {
  g.scale(-1, 1, 1);
  const i = g.getIndex()!;
  for (let k = 0; k < i.count; k += 3) {
    const a = i.getX(k);
    i.setX(k, i.getX(k + 1));
    i.setX(k + 1, a);
  }
  g.computeVertexNormals();
}

function eagleRay(matter: Matter): Animal {
  const root = new THREE.Group();
  // Ailes : une grille en losange dont chaque rangée ondule avec un temps de retard. Dessus et dessous séparés d'une épaisseur.
  const top = new THREE.PlaneGeometry(2, 2, 34, 14).rotateX(-Math.PI / 2);
  const under = top.clone();
  const p = top.getAttribute('position');
  const q = under.getAttribute('position');
  const rest = Array.from({ length: p.count }, (_, i) => {
    const s = p.getX(i);
    const v = p.getZ(i);
    const a = Math.abs(s);
    const chord = (1 - a ** 1.25) ** 0.9 * 0.98 + 0.015;
    const mid = (1 - a) ** 3;
    return { x: s * 1.95, z: v * chord - a ** 1.35 * 0.62 + 0.18 + mid * v * 0.12, a, thick: ((1 - a) ** 2.2 * 0.24 + 0.012 * (1 - a)) * Math.sqrt(Math.max(0, 1 - v * v)) };
  });
  const spots = painted(1024, 512, (g) => {
    const f = g.createLinearGradient(0, 0, 0, 512);
    f.addColorStop(0, '#22344f');
    f.addColorStop(1, '#30486b');
    g.fillStyle = f;
    g.fillRect(0, 0, 1024, 512);
    const r = seeded(31);
    const put: [number, number][] = [];
    for (let i = 0; i < 900 && put.length < 230; i++) {
      const x = r() * 1024;
      const y = r() * 512;
      if (put.some(([a, b]) => Math.hypot(a - x, b - y) < 27)) continue;
      put.push([x, y]);
      const size = 4.5 + r() * 4.5;
      g.fillStyle = '#eef5f6';
      g.beginPath();
      g.ellipse(x, y, size, size * 1.05, 0, 0, 7);
      g.fill();
      // Vers l'arrière, les pois deviennent des anneaux.
      if (y > 250 && r() > 0.45) {
        g.fillStyle = '#2b4263';
        g.beginPath();
        g.arc(x, y, size * 0.5, 0, 7);
        g.fill();
      }
    }
  });
  const pale = painted(64, 64, (g) => {
    g.fillStyle = '#eef0ea';
    g.fillRect(0, 0, 64, 64);
  });
  root.add(new THREE.Mesh(top, matter.skin(spots)), new THREE.Mesh(under, matter.skin(pale, THREE.BackSide)));
  const dark = new THREE.Color(0x283c59);
  const light = new THREE.Color(0xeef0ea);
  const twoTone = (cut: number) => (_x: number, y: number, _z: number, c: THREE.Color) => c.copy(dark).lerp(light, THREE.MathUtils.smoothstep(-y, cut, cut + 0.05));
  const head = smooth(new THREE.IcosahedronGeometry(1, 8), (v) => {
    // Museau en bec de canard, typique de la raie aigle.
    const nose = Math.max(0, v.z) ** 1.5;
    v.set(v.x * (0.3 - nose * 0.14), v.y * (0.2 - nose * 0.13) + 0.03, v.z * 0.62 + 1.02);
  });
  const eyes = [1, -1].map((s) => plain(ball(0.045, 0.05, 0.06, s * 0.27, 0.06, 1.12, 3), 0x0a1015));
  const dorsal = smooth(new THREE.ConeGeometry(0.12, 0.2, 8, 3).scale(0.35, 1, 1).rotateX(-0.5)).translate(0, 0.1, -0.85);
  root.add(new THREE.Mesh(fuse([dye(head, twoTone(0)), ...eyes, dye(dorsal, (_x, _y, _z, c) => c.copy(dark))]), matter.solid));
  // Queue : un long fouet qui ondule.
  const tail = smooth(new THREE.CylinderGeometry(0.008, 0.05, 3.8, 7, 24).rotateX(-Math.PI / 2).translate(0, 0.03, -2.65));
  dye(tail, (_x, _y, _z, c) => c.copy(dark));
  const tp = tail.getAttribute('position');
  const still = Float32Array.from(tp.array);
  root.add(new THREE.Mesh(tail, matter.solid));
  return {
    id: 'raie-aigle-tachetee',
    root,
    path: { radius: 6.8, up: 0.1, speed: 0.13, reach: 1.7, lean: 0.75 },
    move(t) {
      rest.forEach((r, i) => {
        const y = Math.sin(t * 2 - r.a * 1.6) * r.a ** 1.5 * 0.78;
        p.setXYZ(i, r.x, y + r.thick, r.z);
        q.setXYZ(i, r.x, y - r.thick * 0.7, r.z);
      });
      p.needsUpdate = q.needsUpdate = true;
      top.computeVertexNormals();
      under.computeVertexNormals();
      for (let i = 0; i < tp.count; i++) {
        const back = Math.max(0, -still[i * 3 + 2] - 0.75);
        tp.setX(i, still[i * 3] + Math.sin(t * 1.6 - back * 1.3) * back * 0.07);
        tp.setY(i, still[i * 3 + 1] + Math.sin(t * 2 - back) * back * 0.05);
      }
      tp.needsUpdate = true;
    },
  };
}

function whale(matter: Matter): Animal {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const back = new THREE.Color(0x2c3e4d);
  const pale = new THREE.Color(0xe6ecec);
  const groove = new THREE.Color(0x8c9ba2);
  const outline: [number, number][] = [[0.02, 6.75], [0.5, 6.55], [0.95, 5.9], [1.3, 4.9], [1.58, 3.5], [1.72, 1.7], [1.6, -0.5], [1.2, -2.6], [0.7, -4.5], [0.36, -5.8], [0.24, -6.4], [0.02, -6.55]];
  const curve = new THREE.SplineCurve(outline.map(([r, y]) => new THREE.Vector2(r, y)).reverse()).getPoints(46).map((v) => new THREE.Vector2(Math.max(v.x, 0.01), v.y));
  const trunk = smooth(new THREE.LatheGeometry(curve, 40).rotateX(Math.PI / 2), (p) => {
    // Tête aplatie, gorge ample, queue comprimée sur les côtés.
    const front = THREE.MathUtils.smoothstep(p.z, 2.5, 6.5);
    p.y *= p.y > 0 ? 1 - front * 0.42 : 1 - front * 0.12;
    if (p.z < -3) p.x *= 1 - Math.min(0.45, (-3 - p.z) * 0.14);
  });
  dye(trunk, (x, y, z, c) => {
    const edge = -0.35 + (fbm(z * 0.9 + 20, x * 0.9 + 20, 3) - 0.45) * 0.9;
    const belly = THREE.MathUtils.smoothstep(-y, -edge - 0.12, -edge + 0.16) * THREE.MathUtils.smoothstep(z, -3.4, -1.6);
    c.copy(back).multiplyScalar(0.85 + fbm(z * 1.4 + 5, x * 1.8 + y + 5, 4) * 0.4);
    // Sillons de la gorge.
    const stripe = z > 0.2 ? Math.abs(Math.sin(Math.atan2(x, -y) * 19)) : 1;
    c.lerp(stripe < 0.35 ? groove : pale, belly);
  });
  // Bosses de la tête : c'est à elles, et aux longues nageoires, qu'on la reconnaît.
  const spots: [number, number, number][] = [[0, 0.62, 6.1], [0, 0.78, 5.5], [0, 0.92, 4.9], [0.35, 0.6, 5.7], [-0.35, 0.6, 5.7], [0.55, 0.7, 5.1], [-0.55, 0.7, 5.1], [0.75, 0.72, 4.5], [-0.75, 0.72, 4.5], [0.62, 0.05, 6], [-0.62, 0.05, 6], [0.95, 0.05, 5.4], [-0.95, 0.05, 5.4]];
  const knobs = spots.map(([x, y, z]) => plain(ball(0.1, 0.085, 0.11, x, y, z, 3), 0x35495a));
  const eyes = [1, -1].map((s) => plain(ball(0.05, 0.08, 0.1, s * 1.42, -0.1, 3.9, 3), 0x05090c));
  const dorsal = dye(smooth(new THREE.ConeGeometry(0.55, 0.62, 16, 5).scale(0.26, 1, 1.5), (p) => (p.z -= (p.y + 0.31) * 0.75)).translate(0, 1.36, -2), (_x, _y, _z, c) => c.copy(back));
  body.add(new THREE.Mesh(fuse([trunk, ...knobs, ...eyes, dorsal]), matter.solid));

  const flipper = (side: number) => {
    const g = smooth(new THREE.IcosahedronGeometry(1, 10), (p) => {
      const f = (p.x + 1) / 2;
      const w = 0.62 * (0.7 + 0.4 * Math.sin(f * 2.6)) * (1 + (p.z > 0 ? 0.09 * Math.sin(f * 30) : 0));
      p.set(f * 4.5, p.y * 0.15 * (1.1 - f * 0.6), p.z * w - f ** 1.7 * 1.7);
    });
    dye(g, (x, y, z, c) => c.copy(pale).lerp(back, y > 0 ? THREE.MathUtils.smoothstep(fbm(x * 1.3 + 3, z * 2 + 3, 3), 0.42, 0.62) * 0.75 : 0.05));
    if (side < 0) mirror(g);
    const m = new THREE.Mesh(g, matter.solid);
    m.position.set(side * 1.2, -0.75, 3);
    body.add(m);
    return m;
  };
  const flippers = [flipper(1), flipper(-1)];
  const fluke = new THREE.Group();
  fluke.position.z = -6.2;
  for (const side of [1, -1]) {
    const g = smooth(new THREE.IcosahedronGeometry(1, 9), (p) => {
      const f = (p.x + 1) / 2;
      const w = 0.72 * (1 - f) ** 0.7 + 0.04;
      p.set(f * 2.5 - 0.1, p.y * 0.12 * (1.1 - f), p.z * w - f ** 1.4 * 1 + (p.z < 0 ? Math.sin(f * 26) * 0.03 : 0));
    });
    dye(g, (_x, y, _z, c) => c.copy(y < 0 ? pale : back));
    if (side < 0) mirror(g);
    fluke.add(new THREE.Mesh(g, matter.solid));
  }
  body.add(fluke);

  // Souffle : bouffées floues quand le dos sort de l'eau.
  const cloud = painted(64, 64, (g) => {
    const f = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    f.addColorStop(0, 'rgb(255 255 255 / 0.75)');
    f.addColorStop(1, 'rgb(255 255 255 / 0)');
    g.fillStyle = f;
    g.fillRect(0, 0, 64, 64);
  });
  const puffs = Array.from({ length: 16 }, (_, i) => {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloud, transparent: true, depthWrite: false }));
    m.userData = { side: ((i * 37) % 16) / 8 - 1, late: i / 16 };
    root.add(m);
    return m;
  });
  const CYCLE = 11;
  return {
    id: 'baleine-a-bosse',
    root,
    path: { radius: 18, up: 0, speed: 0.055, reach: 5, lean: 0 },
    move(t) {
      // Elle monte respirer, montre son dos, puis replonge doucement.
      const k = (t % CYCLE) / CYCLE;
      body.position.y = -1.75 + Math.sin(k * Math.PI * 2) * 1.5;
      body.rotation.x = -Math.cos(k * Math.PI * 2) * 0.13;
      fluke.rotation.x = Math.sin(t * 1.1) * 0.35;
      flippers.forEach((m, i) => (m.rotation.z = (i ? 1 : -1) * (0.45 + Math.sin(t * 0.8) * 0.2)));
      const blow = (k - 0.15) / 0.28;
      for (const m of puffs) {
        const b = blow * 1.5 - (m.userData.late as number) * 0.5;
        m.visible = b > 0 && b < 1;
        if (!m.visible) continue;
        m.position.set((m.userData.side as number) * b * 1.2, 1 + b * 5 - b * b * 1.5, 4.3 - b);
        m.scale.setScalar(0.8 + b * 3);
        m.material.opacity = 1 - b;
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

export function createHerd(scene: THREE.Scene, matter: Matter, heightAt: (x: number, z: number) => number): Herd {
  const all = { tortue: turtle(matter), raie: eagleRay(matter), baleine: whale(matter) };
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
