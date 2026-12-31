// Animaux du lagon en 3D, modelés par le code : tortue verte, raie aigle, baleine à bosse, zourite, dauphins à long bec, paille-en-queue,
// requin-baleine, raie manta, crabe fantôme, héron strié, couronne d'épines, oursins diadèmes, pétrel de Barau.
// Ils tournent autour du plongeur et entrent dans sa vue à son arrivée. Tables `HOME` et `NIGHT` : qui vit dans quelle escale, le jour et la nuit.
import * as THREE from 'three';
import { ball, dye, fbm, fuse, plain, seeded, smooth, stem, type Matter } from './lagoonShapes';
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

interface Path {
  radius: number;
  up: number;
  speed: number;
  reach: number;
  lean: number;
  level: 'eau' | 'surface' | 'ciel' | 'sol';
  lead: number;
  /** Cap fixe (degrés, comme les escales) : l'animal reste là. */
  spot?: number;
  /** Pivote sur lui-même : 0 = il avance droit devant, π/2 = il fait face au plongeur. */
  turn?: number;
  /** Va-et-vient, à la place de `speed` : angle selon l'heure. */
  roam?: (time: number) => number;
}

interface Animal {
  /** Fiche ouverte quand on le touche. */
  id: string;
  root: THREE.Object3D;
  /** Partie à toucher, si elle bouge dans `root` (sinon `root`). */
  at?: THREE.Object3D;
  /**
   * Rayon du cercle, hauteur par rapport aux yeux, vitesse (rad/s), demi-longueur (pour le toucher), inclinaison vers le plongeur.
   * `level` : sous l'eau, à la surface, dans le ciel, ou posé au sol (`up` : hauteur du corps au-dessus du sol). `lead` : angle de départ, en radians avant le centre de la vue.
   */
  path: Path;
  /** Ce qui change la nuit. */
  nightPath?: Partial<Path>;
  /** `night` : 0 le jour, 1 la nuit. */
  move: (time: number, night: number) => void;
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
    path: { radius: 6.2, up: 0.1, speed: 0.13, reach: 1.5, lean: 0.38, level: 'eau', lead: -0.35 },
    // La nuit, elle se pose au fond et dort.
    nightPath: { radius: 5.6, up: 0.2, speed: 0, lean: 0, level: 'sol', lead: -0.12, turn: 0.35 },
    move(t, night) {
      const rest = night > 0.5;
      const beat = rest ? -0.35 : Math.sin(t * 1.7);
      front.forEach((m, i) => {
        m.rotation.z = (i ? -1 : 1) * (beat * 0.55 + 0.05);
        m.rotation.x = rest ? 0.1 : Math.cos(t * 1.7) * 0.28;
      });
      root.scale.y = rest ? 1 + Math.sin(t * 0.7) * 0.012 : 1;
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
    path: { radius: 6.8, up: 0.1, speed: 0.13, reach: 1.7, lean: 0.75, level: 'eau', lead: -0.35 },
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
    path: { radius: 18, up: 0, speed: 0.055, reach: 5, lean: 0, level: 'surface', lead: -0.35 },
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

function octopus(matter: Matter): Animal {
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.scale.setScalar(0.56);
  root.add(body);
  // Peau tachetée, dessinée en clair : la matière la teinte, et cette teinte change au fil du temps.
  const hide = painted(512, 512, (g) => {
    g.fillStyle = '#d9cbbd';
    g.fillRect(0, 0, 512, 512);
    const r = seeded(77);
    for (let i = 0; i < 1500; i++) {
      const [x, y, s] = [r() * 512, r() * 512, 2 + r() ** 3 * 17];
      g.fillStyle = i % 3 ? `rgb(112 74 56 / ${0.12 + r() * 0.3})` : `rgb(255 248 232 / ${0.2 + r() * 0.45})`;
      for (const dx of [-512, 0, 512]) {
        g.beginPath();
        g.ellipse(x + dx, y, s, s * (0.6 + r() * 0.5), r() * 3, 0, 7);
        g.fill();
      }
    }
  });
  // Bras : deux rangées de ventouses au milieu de l'image, donc du côté intérieur.
  const suckers = painted(128, 1024, (g) => {
    g.fillStyle = '#cdb9a8';
    g.fillRect(0, 0, 128, 1024);
    const r = seeded(5);
    for (let i = 0; i < 420; i++) {
      g.fillStyle = i % 2 ? 'rgb(105 68 52 / 0.3)' : 'rgb(255 246 230 / 0.35)';
      g.beginPath();
      g.arc(r() * 128, r() * 1024, 2 + r() * 7, 0, 7);
      g.fill();
    }
    g.fillStyle = '#f3e6d8';
    g.fillRect(38, 0, 52, 1024);
    for (let i = 0; i < 40; i++)
      for (const s of [-1, 1]) {
        const y = 12 + i * 25.4 + s * 6;
        g.fillStyle = '#ffffff';
        g.beginPath();
        g.ellipse(64 + s * 12, y, 9.5, 9.5, 0, 0, 7);
        g.fill();
        g.fillStyle = '#a8806e';
        g.beginPath();
        g.ellipse(64 + s * 12, y, 4.5, 4.5, 0, 0, 7);
        g.fill();
      }
  });
  const skin = matter.skin(hide, THREE.DoubleSide);
  const armSkin = matter.skin(suckers);

  // Grand sac (le manteau) devant, taille étroite, puis la tête.
  const outline: [number, number][] = [[0.01, -0.42], [0.2, -0.38], [0.3, -0.2], [0.32, 0], [0.3, 0.16], [0.36, 0.36], [0.48, 0.66], [0.52, 0.98], [0.44, 1.3], [0.26, 1.54], [0.01, 1.64]];
  const curve = new THREE.SplineCurve(outline.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(38).map((v) => new THREE.Vector2(Math.max(v.x, 0.005), v.y));
  const sack = new THREE.LatheGeometry(curve, 36).rotateX(Math.PI / 2);
  const sp = sack.getAttribute('position');
  for (let i = 0; i < sp.count; i++) {
    const [x, y, z] = [sp.getX(i), sp.getY(i), sp.getZ(i)];
    // Petites bosses de peau.
    const k = 1 + (fbm(z * 5 + 9, Math.abs(Math.atan2(y, x)) * 3 + 9, 3) - 0.45) * 0.12;
    sp.setXYZ(i, x * k, y * k * 0.86, z);
  }
  sack.computeVertexNormals();
  const mantle = new THREE.Mesh(sack, skin);
  body.add(mantle);

  // Yeux hauts sur la tête : pupille en trait couché.
  const lids = [1, -1].map((s) => mapFromAbove(ball(0.15, 0.17, 0.18, s * 0.2, 0.2, -0.06, 4), 1, 1));
  for (const g of lids) body.add(new THREE.Mesh(g, skin));
  const eyes = [1, -1].flatMap((s) => [plain(ball(0.07, 0.1, 0.11, s * 0.29, 0.24, -0.06, 3), 0xe2b64a), plain(ball(0.03, 0.026, 0.085, s * 0.342, 0.245, -0.06, 2), 0x0b0d10)]);
  body.add(new THREE.Mesh(fuse(eyes), matter.solid));
  // Siphon : c'est par là qu'il chasse l'eau pour avancer.
  const siphon = mapFromAbove(smooth(new THREE.CylinderGeometry(0.06, 0.11, 0.42, 12, 3).rotateX(-1.25)).translate(0, -0.3, -0.1), 1, 1);
  body.add(new THREE.Mesh(siphon, skin));

  // Huit bras et la peau tendue entre eux, recalculés à chaque image.
  const ROWS = 26;
  const SIDES = 8;
  const LONG = 2.35;
  const armPos = new Float32Array(8 * (ROWS + 1) * (SIDES + 1) * 3);
  const armUv: number[] = [];
  const armIdx: number[] = [];
  for (let a = 0; a < 8; a++)
    for (let i = 0; i <= ROWS; i++)
      for (let k = 0; k <= SIDES; k++) {
        armUv.push(k / SIDES, i / ROWS);
        if (i === ROWS || k === SIDES) continue;
        const o = a * (ROWS + 1) * (SIDES + 1) + i * (SIDES + 1) + k;
        armIdx.push(o, o + 1, o + SIDES + 1, o + 1, o + SIDES + 2, o + SIDES + 1);
      }
  const arms = new THREE.BufferGeometry();
  arms.setAttribute('position', new THREE.BufferAttribute(armPos, 3));
  arms.setAttribute('uv', new THREE.Float32BufferAttribute(armUv, 2));
  arms.setIndex(armIdx);
  body.add(new THREE.Mesh(arms, armSkin));
  const WEB = 9;
  const FOLD = 4;
  const webPos = new Float32Array((WEB + 1) * (8 * FOLD + 1) * 3);
  const webUv: number[] = [];
  const webIdx: number[] = [];
  for (let i = 0; i <= WEB; i++)
    for (let k = 0; k <= 8 * FOLD; k++) {
      webUv.push(k / 16, i / WEB / 2);
      if (i === WEB || k === 8 * FOLD) continue;
      const o = i * (8 * FOLD + 1) + k;
      webIdx.push(o, o + 1, o + 8 * FOLD + 1, o + 1, o + 8 * FOLD + 2, o + 8 * FOLD + 1);
    }
  const web = new THREE.BufferGeometry();
  web.setAttribute('position', new THREE.BufferAttribute(webPos, 3));
  web.setAttribute('uv', new THREE.Float32BufferAttribute(webUv, 2));
  web.setIndex(webIdx);
  body.add(new THREE.Mesh(web, skin));

  const spine = Array.from({ length: 8 * (ROWS + 1) }, () => new THREE.Vector3());
  const ahead = new THREE.Vector3();
  const outward = new THREE.Vector3();
  const across = new THREE.Vector3();
  const brown = new THREE.Color(0xa8583c);
  const sandy = new THREE.Color(0xe6cfa6);
  const PULSE = 3.4;
  return {
    id: 'zourite',
    root,
    // Tout près du plongeur : les rochers du tombant commencent juste derrière.
    path: { radius: 3.3, up: 0.45, speed: 0.13, reach: 1.05, lean: 0.12, level: 'eau', lead: -0.45 },
    move(t) {
      // Un coup d'eau : les bras s'ouvrent lentement puis se referment d'un coup, et il file.
      const k = (t % PULSE) / PULSE;
      const open = 0.1 + 0.9 * THREE.MathUtils.smoothstep(k, 0.08, 0.68) * (1 - THREE.MathUtils.smoothstep(k, 0.72, 0.98));
      const swell = 0.94 + open * 0.13;
      mantle.scale.set(swell, swell, 1.03 - open * 0.05);
      body.position.z = 0.3 - open * 0.6;
      for (let a = 0; a < 8; a++) {
        const phi = ((a + 0.5) / 8) * Math.PI * 2;
        for (let i = 0; i <= ROWS; i++) {
          const s = i / ROWS;
          const wave = Math.sin(t * 2.1 - s * 5 + a * 1.9) * s * 0.17;
          const wide = 0.2 + open * 1.05 * Math.sin(s * 2.3) + (1 - open) * 0.16 * Math.sin(s * 3);
          const turn = phi + Math.sin(t * 1.3 + a * 2.4 - s * 3) * s * 0.22;
          spine[a * (ROWS + 1) + i].set(Math.cos(turn) * (wide + wave), Math.sin(turn) * (wide + wave) * 0.9, -0.24 - s * LONG * (1 - open * 0.3) + open * 0.3 * s * s);
        }
      }
      let n = 0;
      for (let a = 0; a < 8; a++)
        for (let i = 0; i <= ROWS; i++) {
          const o = a * (ROWS + 1);
          const c = spine[o + i];
          ahead.subVectors(spine[o + Math.min(i + 1, ROWS)], spine[o + Math.max(i - 1, 0)]).normalize();
          outward.set(c.x, c.y, 0).normalize().addScaledVector(ahead, -(c.x * ahead.x + c.y * ahead.y) / Math.max(Math.hypot(c.x, c.y), 0.01)).normalize();
          across.crossVectors(ahead, outward);
          const r = 0.115 * (1 - i / ROWS) ** 0.8 + 0.006;
          for (let q = 0; q <= SIDES; q++) {
            const b = (q / SIDES) * Math.PI * 2;
            const [u, v] = [Math.cos(b) * r, Math.sin(b) * r];
            armPos[n++] = c.x + outward.x * u + across.x * v;
            armPos[n++] = c.y + outward.y * u + across.y * v;
            armPos[n++] = c.z + outward.z * u + across.z * v;
          }
        }
      n = 0;
      for (let i = 0; i <= WEB; i++)
        for (let q = 0; q <= 8 * FOLD; q++) {
          const a = Math.floor(q / FOLD) % 8;
          const f = (q % FOLD) / FOLD;
          // Entre deux bras, la peau se creuse et s'arrête plus tôt.
          const dip = Math.sin(f * Math.PI);
          const row = i * (1 - dip * 0.28);
          const low = Math.floor(row);
          const mix = row - low;
          ahead.lerpVectors(spine[a * (ROWS + 1) + low], spine[a * (ROWS + 1) + low + 1], mix);
          outward.lerpVectors(spine[((a + 1) % 8) * (ROWS + 1) + low], spine[((a + 1) % 8) * (ROWS + 1) + low + 1], mix);
          ahead.lerp(outward, f);
          webPos[n++] = ahead.x;
          webPos[n++] = ahead.y;
          webPos[n++] = ahead.z;
        }
      for (const g of [arms, web]) {
        g.getAttribute('position').needsUpdate = true;
        g.computeVertexNormals();
      }
      // Il change de couleur.
      skin.color.copy(brown).lerp(sandy, THREE.MathUtils.smoothstep(Math.sin(t * 0.55), -0.35, 0.75));
      armSkin.color.copy(skin.color);
    },
  };
}

/** Dauphins à long bec : un petit groupe, qui saute en tournant sur lui-même. */
function spinners(matter: Matter): Animal {
  const root = new THREE.Group();
  const cape = new THREE.Color(0x3b4752);
  const flank = new THREE.Color(0x8d9ba5);
  const belly = new THREE.Color(0xf3f2ee);
  const outline: [number, number][] = [[0.01, -1.72], [0.055, -1.6], [0.1, -1.36], [0.185, -0.98], [0.28, -0.5], [0.335, 0], [0.335, 0.36], [0.29, 0.7], [0.235, 0.93], [0.165, 1.1], [0.098, 1.24], [0.08, 1.38], [0.066, 1.56], [0.04, 1.66], [0.01, 1.69]];
  const curve = new THREE.SplineCurve(outline.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(56).map((v) => new THREE.Vector2(Math.max(v.x, 0.005), v.y));
  const trunk = smooth(new THREE.LatheGeometry(curve, 30).rotateX(Math.PI / 2), (p) => {
    // Front bombé au-dessus du bec, bec un peu plus bas, queue pincée sur les côtés.
    const brow = Math.exp(-(((p.z - 0.98) / 0.17) ** 2));
    if (p.y > 0) p.y *= 1 + brow * 0.17;
    p.y -= THREE.MathUtils.smoothstep(p.z, 0.95, 1.25) * 0.055;
    if (p.z > 1.2) p.y *= 0.92;
    if (p.z < -0.8) p.x *= 1 - Math.min(0.5, (-0.8 - p.z) * 0.6);
  });
  dye(trunk, (x, y, z, c) => {
    const bend = 0.1 - Math.exp(-(((z + 0.1) / 0.45) ** 2)) * 0.07;
    c.copy(belly)
      .lerp(flank, THREE.MathUtils.smoothstep(y, -0.17, -0.11))
      .lerp(cape, THREE.MathUtils.smoothstep(y, bend, bend + 0.05));
    // Dessus et pointe du bec sombres, trait de l'œil à la nageoire.
    if (z > 1.16) c.copy(y > -0.055 ? cape : belly).lerp(cape, THREE.MathUtils.smoothstep(z, 1.6, 1.68));
    if (z > 0.5 && z < 0.94 && Math.abs(y - (0.02 - (0.94 - z) * 0.28)) < 0.028 && Math.abs(x) > 0.1) c.lerp(cape, 0.8);
  });
  const eyes = [1, -1].map((s) => plain(ball(0.025, 0.036, 0.042, s * 0.226, 0.03, 0.9, 3), 0x070a0d));
  // Aileron haut et droit.
  const dorsal = plain(smooth(new THREE.ConeGeometry(0.26, 0.46, 14, 6).scale(0.17, 1, 1), (p) => (p.z -= (p.y + 0.23) * 0.42)).translate(0, 0.5, -0.1), 0x3b4752);
  /** Nageoire pointue, large à la base. */
  const blade = (length: number, width: number, sweep: number) =>
    dye(
      smooth(new THREE.IcosahedronGeometry(1, 7), (p) => {
        const f = (p.x + 1) / 2;
        p.set(f * length, p.y * 0.035 * (1.15 - f), p.z * (width / 2) * ((1 - f) ** 0.6 + 0.06) * 1.25 - f ** 1.4 * sweep);
      }),
      (_x, _y, _z, c) => c.copy(cape),
    );
  const flippers = [1, -1].map((s) => {
    const g = blade(0.5, 0.26, 0.26).rotateZ(-0.5);
    if (s < 0) mirror(g);
    return g.translate(s * 0.22, -0.16, 0.6);
  });
  const shape = fuse([trunk, ...eyes, dorsal, ...flippers]);
  const lobes = [1, -1].map((s) => {
    const g = blade(0.46, 0.34, 0.26).translate(-0.03, 0, 0);
    if (s < 0) mirror(g);
    return g;
  });
  const tail = fuse(lobes);
  const drop = painted(64, 64, (g) => {
    const r = seeded(3);
    for (let i = 0; i < 46; i++) {
      const [a, d] = [r() * 6.3, r() ** 0.8 * 26];
      g.fillStyle = `rgb(255 255 255 / ${0.35 + r() * 0.6})`;
      g.beginPath();
      g.arc(32 + Math.cos(a) * d, 32 + Math.sin(a) * d, 1 + r() * 4.5, 0, 7);
      g.fill();
    }
  });
  const CYCLE = 10;
  const LEAP = 0.18;
  const pod = [[0, 0, 0.88], [-1.5, -1.9, 0.52], [1.3, -2.9, 0.2]].map(([x, z, late], i) => {
    const body = new THREE.Group();
    body.scale.setScalar([1, 0.95, 0.88][i]);
    const fluke = new THREE.Mesh(tail, matter.solid);
    fluke.position.z = -1.58;
    body.add(new THREE.Mesh(shape, matter.solid), fluke);
    const splash = new THREE.Sprite(new THREE.SpriteMaterial({ map: drop, transparent: true, depthWrite: false }));
    root.add(body, splash);
    return { body, fluke, splash, x, z, late };
  });
  return {
    id: 'dauphin-long-bec',
    root,
    at: pod[0].body,
    path: { radius: 10, up: 0, speed: 0.17, reach: 2, lean: 0, level: 'surface', lead: -0.45 },
    move(t) {
      for (const { body, fluke, splash, x, z, late } of pod) {
        const k = (t / CYCLE + late) % 1;
        let y: number;
        let pitch: number;
        let roll = 0;
        if (k < LEAP) {
          // Le saut : presque trois tours sur lui-même.
          const s = k / LEAP;
          y = -0.8 + 4 * 3.2 * s * (1 - s);
          pitch = Math.cos(s * Math.PI) * (0.45 + 0.75 * Math.sin(s * Math.PI));
          roll = THREE.MathUtils.smootherstep(s, 0.02, 0.98) * Math.PI * 6;
        } else {
          const u = ((k - LEAP) / (1 - LEAP)) * Math.PI * 5;
          y = -0.8 - 0.5 * Math.sin(u);
          pitch = -0.45 * Math.cos(u);
        }
        body.position.set(x, y, z);
        body.rotation.set(-pitch, 0, roll);
        fluke.rotation.x = Math.sin(t * 5 + late * 9) * 0.38;
        // Gerbe d'eau à la sortie, puis à la retombée.
        const [out, back] = [(k - LEAP * 0.07) * CYCLE, (k - LEAP * 0.93) * CYCLE];
        const b = back >= 0 ? back / 0.9 : out / 0.7;
        splash.visible = b > 0 && b < 1;
        if (splash.visible) {
          splash.position.set(x, 0.15 + b * (1 - b) * 2.4, z);
          splash.scale.setScalar(0.9 + b * 2);
          splash.material.opacity = 1 - b;
        }
      }
    },
  };
}

/** Oiseau de mer : paille-en-queue le jour, pétrel de Barau (`petrel`) la nuit. */
function seabird(matter: Matter, petrel: boolean): Animal {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const white = new THREE.Color(0xffffff);
  const slate = new THREE.Color(0x4a525c);
  const soot = new THREE.Color(0x1b2026);
  const outline: [number, number][] = [[0.01, -0.82], [0.05, -0.7], [0.11, -0.45], [0.165, -0.12], [0.175, 0.12], [0.14, 0.34], [0.112, 0.46], [0.118, 0.58], [0.09, 0.69], [0.035, 0.75], [0.01, 0.76]];
  const curve = new THREE.SplineCurve(outline.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(36).map((v) => new THREE.Vector2(Math.max(v.x, 0.004), v.y));
  const trunk = dye(smooth(new THREE.LatheGeometry(curve, 24).rotateX(Math.PI / 2)), (x, y, z, c) => {
    c.copy(white);
    if (!petrel) return;
    // Dos gris ardoise, calotte noire, front et ventre blancs.
    c.lerp(slate, THREE.MathUtils.smoothstep(y + Math.abs(x) * 0.25, 0.02, 0.06) * THREE.MathUtils.smoothstep(-z, -0.62, -0.5));
    if (z > 0.42 && z < 0.68) c.lerp(soot, THREE.MathUtils.smoothstep(y, 0.0, 0.03));
  });
  // Trait noir devant et derrière l'œil.
  const eyes = [1, -1].flatMap((s) => [plain(ball(0.02, 0.026, 0.085, s * 0.098, 0.045, 0.61, 4), 0x14181c), plain(ball(0.006, 0.007, 0.007, s * 0.119, 0.056, 0.63, 1), 0xffffff)]);
  const bill = plain(smooth(new THREE.ConeGeometry(0.042, 0.24, 12, 4).scale(0.7, 1, 1).rotateX(Math.PI / 2), (p) => (p.y -= Math.max(0, p.z) ** 2 * 1.6)).translate(0, -0.005, 0.82), petrel ? 0x14171b : 0xf0a52a);
  body.add(new THREE.Mesh(fuse([trunk, ...eyes, bill]), matter.solid));

  // Ailes étroites et pointues : une grille qui bat, comme pour la raie.
  const top = new THREE.PlaneGeometry(2, 2, 36, 6).rotateX(-Math.PI / 2);
  const under = top.clone();
  const p = top.getAttribute('position');
  const q = under.getAttribute('position');
  const rest = Array.from({ length: p.count }, (_, i) => {
    const s = p.getX(i);
    const v = p.getZ(i);
    const a = Math.abs(s);
    const chord = (petrel ? 0.235 : 0.2) * (1 - a ** 2.4) ** 0.8 + 0.006;
    // Poignet avancé, main tirée vers l'arrière.
    const lead = 0.17 * Math.sin(Math.min(a / 0.42, 1) * 1.57) - Math.max(0, a - 0.42) ** 1.25 * 0.85;
    return { x: s * 1.32, z: v * chord + lead + 0.02, a, thick: 0.03 * (1 - a) * Math.sqrt(Math.max(0, 1 - v * v)) + 0.003 };
  });
  const plumage = (above: boolean) =>
    painted(1024, 256, (g) => {
      g.fillStyle = petrel && above ? '#59626d' : '#ffffff';
      g.fillRect(0, 0, 1024, 256);
      for (const s of [-1, 1]) {
        g.save();
        // Bas de l'image : bord avant de l'aile.
        g.translate(512, 256);
        g.scale(s, -1);
        // Plumes.
        g.strokeStyle = 'rgb(150 168 180 / 0.45)';
        g.lineWidth = 2;
        for (let i = 0; i < 26; i++) {
          g.beginPath();
          g.moveTo(60 + i * 18, 110);
          g.lineTo(74 + i * 18, 256);
          g.stroke();
        }
        if (petrel) {
          g.fillStyle = '#1d2329';
          g.beginPath();
          if (above) {
            // Dessus : un grand M sombre d'une aile à l'autre.
            g.moveTo(30, 256);
            g.lineTo(120, 256);
            g.lineTo(250, 110);
            g.lineTo(512, 120);
            g.lineTo(512, 0);
            g.lineTo(250, 0);
            g.fill();
          } else {
            // Dessous : blanc, bordé de noir.
            g.moveTo(200, 0);
            g.lineTo(512, 0);
            g.lineTo(512, 256);
            g.lineTo(400, 200);
            g.lineTo(250, 40);
            g.fill();
            g.fillRect(60, 236, 452, 20);
          }
        } else if (above) {
          g.fillStyle = '#14181c';
          // Barre noire en biais près du corps, puis bout d'aile noir.
          g.beginPath();
          g.moveTo(70, 256);
          g.lineTo(150, 256);
          g.quadraticCurveTo(210, 150, 262, 104);
          g.quadraticCurveTo(180, 110, 70, 226);
          g.fill();
          g.beginPath();
          g.moveTo(278, 40);
          g.lineTo(500, 40);
          g.lineTo(500, 128);
          g.lineTo(440, 140);
          g.lineTo(290, 98);
          g.fill();
        }
        g.restore();
      }
    });
  body.add(new THREE.Mesh(top, matter.skin(plumage(true))), new THREE.Mesh(under, matter.skin(plumage(false), THREE.BackSide)));

  // Les deux « pailles » : de longues plumes souples.
  const straws = plain(fuse([1, -1].map((s) => plain(smooth(new THREE.CylinderGeometry(0.004, 0.02, 1.75, 5, 18).scale(1, 1, 0.6).rotateX(-Math.PI / 2)).translate(s * 0.022, 0, -1.55), 0xffffff))), 0xffffff);
  const fan = plain(smooth(new THREE.IcosahedronGeometry(1, 5).scale(0.11, 0.014, 0.26)).translate(0, 0, -0.82), petrel ? 0x3a4149 : 0xffffff);
  const sp = straws.getAttribute('position');
  const still = Float32Array.from(sp.array);
  if (!petrel) body.add(new THREE.Mesh(straws, matter.solid));
  body.add(new THREE.Mesh(fan, matter.solid));
  return {
    id: petrel ? 'petrel-de-barau' : 'paille-en-queue',
    root,
    path: { radius: petrel ? 7 : 7.4, up: petrel ? 2.5 : 2.1, speed: petrel ? 0.3 : 0.24, reach: 1.2, lean: petrel ? -0.45 : 0.35, level: 'ciel', lead: -0.6 },
    move(t) {
      // Des battements rapides, puis un moment à planer.
      const beat = petrel ? THREE.MathUtils.smoothstep(Math.sin(t * 0.7), 0.35, 0.8) * 0.8 : THREE.MathUtils.smoothstep(Math.sin(t * 0.8 + 0.6), -0.45, 0.25);
      rest.forEach((r, i) => {
        const y = r.a ** 1.2 * (0.16 + Math.sin(t * 11 - r.a * 1.1) * 0.52 * beat) - r.a ** 3 * 0.12;
        p.setXYZ(i, r.x * (1 - Math.abs(y) * 0.12), y + r.thick + 0.05, r.z);
        q.setXYZ(i, r.x * (1 - Math.abs(y) * 0.12), y - r.thick + 0.05, r.z);
      });
      p.needsUpdate = q.needsUpdate = true;
      top.computeVertexNormals();
      under.computeVertexNormals();
      body.position.y = -Math.sin(t * 11) * 0.045 * beat;
      if (petrel) {
        // Grandes glissades penchées, typiques des pétrels.
        body.rotation.z = Math.sin(t * 0.55) * 0.5;
        return;
      }
      for (let i = 0; i < sp.count; i++) {
        const back = Math.max(0, -still[i * 3 + 2] - 0.7);
        const side = Math.sign(still[i * 3]) || 1;
        sp.setX(i, still[i * 3] + side * back * 0.07 + Math.sin(t * 2.3 - back * 2 + side) * back * back * 0.05);
        sp.setY(i, still[i * 3 + 1] - back * back * 0.05 + Math.sin(t * 3 - back * 2.4) * back * 0.05);
      }
      sp.needsUpdate = true;
    },
  };
}

/** Requin-baleine : corps souple qui ondule de droite à gauche, dos à pois et à lignes claires. */
function whaleShark(matter: Matter): Animal {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const back = new THREE.Color(0x4b687c);
  // u : tour du corps (0,5 = milieu du dos) ; haut de l'image : la tête.
  const hide = painted(1024, 1024, (g) => {
    const f = g.createLinearGradient(0, 0, 1024, 0);
    f.addColorStop(0, '#eef1ea');
    f.addColorStop(0.2, '#e6ebe6');
    f.addColorStop(0.27, '#4b687c');
    f.addColorStop(0.5, '#324b5e');
    f.addColorStop(0.73, '#4b687c');
    f.addColorStop(0.8, '#e6ebe6');
    f.addColorStop(1, '#eef1ea');
    g.fillStyle = f;
    g.fillRect(0, 0, 1024, 1024);
    const r = seeded(12);
    // Carènes le long du dos, puis barres claires en travers.
    g.strokeStyle = 'rgb(150 178 194 / 0.55)';
    g.lineWidth = 5;
    for (const x of [330, 390, 450, 512, 574, 634, 694]) {
      g.beginPath();
      g.moveTo(x, 190);
      g.lineTo(512 + (x - 512) * 0.8, 1024);
      g.stroke();
    }
    g.lineWidth = 4;
    for (let y = 230; y < 960; y += 44) {
      g.beginPath();
      g.moveTo(285, y);
      g.lineTo(739, y);
      g.stroke();
      for (let x = 300; x < 730; x += 42) {
        g.fillStyle = '#f2f8f8';
        g.beginPath();
        g.ellipse(x + r() * 10, y + 20 + r() * 8, 7 + r() * 3, 6 + r() * 3, 0, 0, 7);
        g.fill();
      }
    }
    // Tête : petits pois serrés.
    for (let i = 0; i < 210; i++) {
      g.fillStyle = 'rgb(242 248 248 / 0.9)';
      g.beginPath();
      g.arc(280 + r() * 464, 30 + r() * 180, 3 + r() * 4, 0, 7);
      g.fill();
    }
    // Cinq grandes fentes de chaque côté.
    g.strokeStyle = '#16242f';
    g.lineWidth = 6;
    for (const s of [-1, 1])
      for (let i = 0; i < 5; i++) {
        g.beginPath();
        g.moveTo(512 + s * 205, 232 + i * 21);
        g.lineTo(512 + s * 282, 238 + i * 21);
        g.stroke();
      }
  });
  const outline: [number, number][] = [[0.05, -4.9], [0.16, -4.5], [0.34, -3.6], [0.62, -2.3], [0.95, -0.8], [1.16, 0.8], [1.2, 2.2], [1.14, 3.3], [1.05, 4.1], [0.9, 4.5], [0.5, 4.68], [0.01, 4.72]];
  const curve = new THREE.SplineCurve(outline.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(44).map((v) => new THREE.Vector2(Math.max(v.x, 0.01), v.y));
  const trunk = new THREE.LatheGeometry(curve, 28).rotateX(Math.PI / 2);
  const p = trunk.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    // Tête très large et plate, queue pincée.
    const front = THREE.MathUtils.smoothstep(p.getZ(i), 1.2, 4.4);
    const rear = THREE.MathUtils.smoothstep(-p.getZ(i), 1.5, 4.5);
    p.setX(i, p.getX(i) * (1 + front * 0.3 - rear * 0.3));
    p.setY(i, p.getY(i) * (1 - front * 0.4));
  }
  trunk.computeVertexNormals();
  const still = Float32Array.from(p.array);
  body.add(new THREE.Mesh(trunk, matter.skin(hide)));

  const tint = (g: THREE.BufferGeometry) => dye(g, (x, _y, z, c) => c.copy(back).multiplyScalar(0.9 + fbm(x * 2 + 4, z * 2 + 4, 3) * 0.35));
  /** Nageoire de requin : large à la base, pointue, tirée vers l'arrière. */
  const blade = (length: number, width: number, sweep: number) =>
    smooth(new THREE.IcosahedronGeometry(1, 6), (v) => {
      const f = (v.x + 1) / 2;
      v.set(f * length - 0.06, v.y * 0.09 * (1.1 - f), v.z * (width / 2) * ((1 - f) ** 0.65 * 1.5 + 0.05) - f ** 1.3 * sweep);
    });
  // Une nageoire par côté, puis les deux ailerons du dos.
  const pectorals = [1, -1].map((s) => {
    const g = tint(blade(2.3, 1.1, 1.25));
    if (s < 0) mirror(g);
    const m = new THREE.Mesh(g, matter.solid);
    m.position.set(s * 0.95, -0.35, 1.7);
    body.add(m);
    return m;
  });
  const upright = (length: number, width: number, sweep: number, z: number, y: number) => tint(blade(length, width, sweep).rotateZ(Math.PI / 2).translate(0, y, z));
  const head = [1, -1].map((s) => plain(ball(0.05, 0.07, 0.07, s * 1.36, -0.02, 4.05, 2), 0x05090c));
  const mouth = plain(ball(1.02, 0.09, 0.1, 0, -0.06, 4.68, 4), 0x101c26);
  const fixed = new THREE.Mesh(fuse([...head, mouth]), matter.solid);
  const dorsal = new THREE.Mesh(upright(1.05, 1.15, 0.75, -0.5, 0.8), matter.solid);
  const small = new THREE.Mesh(upright(0.45, 0.55, 0.35, -2.6, 0.42), matter.solid);
  const tail = new THREE.Mesh(fuse([tint(blade(1.9, 0.8, 1.5).rotateZ(Math.PI / 2)), tint(blade(1.1, 0.7, 0.75).rotateZ(-Math.PI / 2))]), matter.solid);
  body.add(fixed, dorsal, small, tail);
  /** Écart de côté du corps à la hauteur `z`. */
  const sway = (z: number, t: number) => Math.sin(t * 1.25 + z * 0.55) * 0.03 * Math.max(0, 3.2 - z) ** 1.45;
  return {
    id: 'requin-baleine',
    root,
    path: { radius: 12.5, up: 0, speed: 0.06, reach: 3.6, lean: 0, level: 'surface', lead: 0.05 },
    move(t) {
      body.position.y = -1.15 + Math.sin(t * 0.4) * 0.3;
      body.rotation.x = -Math.cos(t * 0.4) * 0.03;
      for (let i = 0; i < p.count; i++) p.setX(i, still[i * 3] + sway(still[i * 3 + 2], t));
      p.needsUpdate = true;
      for (const [m, z] of [[dorsal, -0.6], [small, -2.7], [tail, -4.75]] as const) m.position.x = sway(z, t);
      tail.position.z = -4.75;
      tail.rotation.y = Math.atan2(sway(-4.6, t) - sway(-4.9, t), 0.3) * 1.5;
      pectorals.forEach((m, i) => (m.rotation.z = (i ? 1 : -1) * (0.32 + Math.sin(t * 0.7) * 0.07)));
    },
  };
}

/** Raie manta : grandes ailes lentes, deux « cornes » de chaque côté de la bouche. */
function manta(matter: Matter): Animal {
  const root = new THREE.Group();
  const top = new THREE.PlaneGeometry(2, 2, 32, 12).rotateX(-Math.PI / 2);
  const under = top.clone();
  const p = top.getAttribute('position');
  const q = under.getAttribute('position');
  const rest = Array.from({ length: p.count }, (_, i) => {
    const s = p.getX(i);
    const v = p.getZ(i);
    const a = Math.abs(s);
    const chord = (1 - a ** 1.15) ** 0.85 * 1.05 + 0.02;
    return { x: s * 2.5, z: v * chord - a ** 1.7 * 0.75 + 0.1, a, thick: ((1 - a) ** 2 * 0.3 + 0.014 * (1 - a)) * Math.sqrt(Math.max(0, 1 - v * v)) };
  });
  const coat = painted(1024, 512, (g) => {
    // Bas de l'image : l'avant. Dos sombre, une tache claire sur chaque épaule.
    g.fillStyle = '#1f2c3b';
    g.fillRect(0, 0, 1024, 512);
    const r = seeded(44);
    for (let i = 0; i < 260; i++) {
      g.fillStyle = `rgb(70 92 112 / ${0.08 + r() * 0.14})`;
      g.beginPath();
      g.arc(r() * 1024, r() * 512, 8 + r() * 30, 0, 7);
      g.fill();
    }
    g.fillStyle = '#dfe8ea';
    g.filter = 'blur(5px)';
    for (const s of [-1, 1]) {
      g.beginPath();
      g.moveTo(512 + s * 60, 452);
      g.quadraticCurveTo(512 + s * 150, 440, 512 + s * 250, 330);
      g.quadraticCurveTo(512 + s * 130, 350, 512 + s * 60, 452);
      g.fill();
    }
    g.filter = 'none';
  });
  const pale = painted(8, 8, (g) => {
    g.fillStyle = '#eef0ea';
    g.fillRect(0, 0, 8, 8);
  });
  root.add(new THREE.Mesh(top, matter.skin(coat)), new THREE.Mesh(under, matter.skin(pale, THREE.BackSide)));
  const dark = 0x1f2c3b;
  const head = plain(ball(0.56, 0.22, 0.4, 0, 0.02, 0.98, 6), dark);
  const mouth = plain(ball(0.4, 0.1, 0.06, 0, -0.02, 1.36, 4), 0x070d13);
  const horns = [1, -1].map((s) => plain(smooth(new THREE.IcosahedronGeometry(1, 5).scale(0.07, 0.15, 0.4), (v) => (v.x -= s * Math.max(0, v.z) ** 2 * 0.7)).translate(s * 0.52, -0.03, 1.55), dark));
  const eyes = [1, -1].map((s) => plain(ball(0.05, 0.055, 0.06, s * 0.56, 0.04, 1.12, 2), 0x05080b));
  const tail = plain(smooth(new THREE.CylinderGeometry(0.008, 0.045, 1.9, 6, 6).rotateX(-Math.PI / 2)).translate(0, 0.03, -1.8), dark);
  root.add(new THREE.Mesh(fuse([head, mouth, ...horns, ...eyes, tail]), matter.solid));
  return {
    id: 'raie-manta',
    root,
    path: { radius: 10.5, up: 0, speed: 0.12, reach: 2.2, lean: 0.35, level: 'eau', lead: -0.8 },
    nightPath: { up: 1.6 },
    move(t) {
      rest.forEach((r, i) => {
        const y = Math.sin(t * 1.25 - r.a * 1.4) * r.a ** 1.6 * 0.85;
        p.setXYZ(i, r.x * (1 - Math.abs(y) * 0.06), y + r.thick, r.z);
        q.setXYZ(i, r.x * (1 - Math.abs(y) * 0.06), y - r.thick * 0.7, r.z);
      });
      p.needsUpdate = q.needsUpdate = true;
      top.computeVertexNormals();
      under.computeVertexNormals();
    },
  };
}

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Crabe fantôme : il court de côté, s'arrête, porte sa pince à la bouche, repart. `n` : chacun son trajet. */
function crab(matter: Matter, n: number): Animal {
  const root = new THREE.Group();
  root.scale.setScalar([0.85, 0.72, 0.62][n - 1]);
  const sand = new THREE.Color(0xcdb98e);
  const speck = new THREE.Color(0x7d6d55);
  const pale = new THREE.Color(0xf4ecd8);
  const skin = (x: number, y: number, z: number, c: THREE.Color) => c.copy(sand).lerp(speck, THREE.MathUtils.smoothstep(fbm(x * 9 + 7, z * 9 + y * 5 + 7, 3), 0.42, 0.6) * 0.75);
  // Carapace presque carrée, bombée, plus étroite derrière.
  const square = (v: number) => Math.sign(v) * Math.abs(v) ** 0.62;
  const shell = dye(
    smooth(new THREE.IcosahedronGeometry(1, 10), (p) => {
      const back = 1 - Math.max(0, -p.z) * 0.22;
      p.set(square(p.x) * 0.34 * back, square(p.y) * (p.y > 0 ? 0.17 : 0.15), square(p.z) * 0.27);
    }),
    (x, y, z, c) => {
      skin(x, y, z, c);
      if (y < -0.02) c.lerp(pale, THREE.MathUtils.smoothstep(-y, 0.02, 0.09));
      // Face : creux violacés sous les yeux.
      if (z > 0.2 && y < 0.09 && y > -0.08 && Math.abs(x) > 0.08) c.lerp(speck, 0.55);
    },
  );
  const parts: THREE.BufferGeometry[] = [shell];
  for (const s of [1, -1]) {
    // Yeux dressés, avec leur pointe.
    parts.push(
      plain(stem([V(s * 0.1, 0.1, 0.22), V(s * 0.13, 0.18, 0.25)], 0.026, 0.026, 7, [1, 1]), 0xe6dcc4),
      dye(ball(0.052, 0.105, 0.052, s * 0.14, 0.27, 0.255, 4), (_x, y, _z, c) => c.set(0xf3efe2).lerp(speck, THREE.MathUtils.smoothstep(y, 0.3, 0.37) * 0.7)),
      plain(ball(0.013, 0.06, 0.02, s * 0.145, 0.28, 0.302, 2), 0x14100d),
      plain(stem([V(s * 0.14, 0.36, 0.255), V(s * 0.145, 0.47, 0.25)], 0.02, 0.008, 6, [1, 1]), 0x4a2c26),
    );
  }
  root.add(new THREE.Mesh(fuse(parts), matter.solid));

  // Pinces : une grande, une petite, tenues devant.
  const claw = (side: number, size: number) => {
    const g = new THREE.Group();
    const arm = dye(stem([V(0, 0, 0), V(side * 0.14, 0.03, 0.08), V(side * 0.13, -0.03, 0.2)], 0.055, 0.06, 8, [1, 1]), skin);
    const palm = plain(ball(0.085 * size, 0.1 * size, 0.13 * size, side * 0.05, -0.05, 0.28, 5), 0xf6f1e6);
    const finger = (up: number) => plain(stem([V(side * 0.02, -0.05 + up * 0.035 * size, 0.36), V(side * -0.05, -0.05 + up * 0.06 * size, 0.36 + 0.09 * size), V(side * -0.11, -0.05 + up * 0.012, 0.36 + 0.15 * size)], 0.045 * size, 0.012, 7, [1, 1]), 0xfdfaf2);
    g.add(new THREE.Mesh(fuse([arm, palm, finger(1), finger(-1)]), matter.solid));
    g.position.set(side * 0.27, -0.05, 0.18);
    root.add(g);
    return g;
  };
  const claws = [claw(1, 1.35), claw(-1, 0.9)];

  // Pattes : deux groupes qui avancent à tour de rôle.
  const GROUND = -0.42;
  const sets = [0, 1].map((k) => {
    const legs: THREE.BufferGeometry[] = [];
    for (const s of [1, -1])
      for (let i = 0; i < 4; i++) {
        if ((i + (s > 0 ? 0 : 1)) % 2 !== k) continue;
        const z = 0.15 - i * 0.12;
        const out = (0.34 - i * 0.22) * 0.55;
        const long = [0.94, 1.06, 1, 0.82][i];
        legs.push(dye(stem([V(s * 0.27, -0.05, z), V(s * 0.45 * long, 0.12, z + out * 0.4), V(s * 0.62 * long, 0.08, z + out * 0.75), V(s * 0.76 * long, -0.14, z + out), V(s * 0.86 * long, GROUND, z + out * 1.15)], 0.058, 0.014, 7, [1, 1]), skin));
      }
    const m = new THREE.Mesh(fuse(legs), matter.solid);
    root.add(m);
    return m;
  });

  const PERIOD = 4.6 + n * 0.7;
  const goal = seeded(n * 613);
  const goals = Array.from({ length: 64 }, () => (goal() - 0.5) * 1.15);
  goals[63] = 0.35;
  const roam = (t: number) => {
    const k = Math.floor(t / PERIOD);
    return THREE.MathUtils.lerp(goals[(k + 63) % 64], goals[k % 64], THREE.MathUtils.smoothstep(t / PERIOD - k, 0.02, 0.36));
  };
  const radius = [6, 7.4, 6.8][n - 1];
  return {
    id: 'crabe-fantome',
    root,
    path: { radius, up: 0.4 * root.scale.x, speed: 0, reach: 0.95 * root.scale.x, lean: 0, level: 'sol', lead: [-0.1, 0.75, -0.95][n - 1], turn: Math.PI / 2, roam },
    move(t) {
      const run = roam(t) * radius * 7;
      const pace = Math.min(1, Math.abs(roam(t + 0.05) - roam(t - 0.05)) * 30);
      sets.forEach((m, i) => {
        const a = run + i * Math.PI;
        m.position.x = Math.sin(a) * 0.07 * pace;
        m.position.y = Math.max(0, Math.cos(a)) * 0.07 * pace;
      });
      // À l'arrêt, il mange : une pince puis l'autre.
      claws.forEach((g, i) => {
        const bite = (1 - pace) * Math.max(0, Math.sin(t * 3.2 + i * Math.PI));
        g.rotation.x = -bite * 0.45;
        g.rotation.y = (i ? 1 : -1) * bite * 0.35;
      });
    },
  };
}

/** Rocher de basalte, posé avec l'animal qui s'en sert. */
const boulder = (seed: number, w: number, h: number, l: number) =>
  dye(
    smooth(new THREE.IcosahedronGeometry(1, 9), (p) => {
      const n = 0.72 + fbm(p.x * 1.5 + seed, p.z * 1.5 + p.y + seed, 4) * 0.55;
      p.set(p.x * w * n, p.y * h * n, p.z * l * n);
    }),
    (x, y, z, c) => c.set(0x4b494b).multiplyScalar(0.7 + fbm(x * 3 + seed, z * 3 + y * 2, 4) * 0.75),
  );

/** Héron strié : immobile sur son rocher, puis un coup de bec. */
function heron(matter: Matter): Animal {
  const root = new THREE.Group();
  const bird = new THREE.Group();
  bird.position.set(0, 0.62, 0);
  root.add(new THREE.Mesh(boulder(4.4, 1.05, 0.72, 0.95), matter.solid), bird);
  const slate = new THREE.Color(0x76878a);
  const wing = new THREE.Color(0x42524f);
  const edge = new THREE.Color(0xcfd2bd);
  const buff = new THREE.Color(0xb7a99a);
  // Corps penché vers l'avant : dos gris, ventre clair, plumes d'aile bordées de clair.
  const body = dye(
    smooth(new THREE.IcosahedronGeometry(1, 12), (p) => {
      const rear = Math.max(0, -p.z);
      p.set(p.x * 0.2 * (1 - rear * 0.4), p.y * 0.23 * (1 - rear * 0.45), p.z * 0.44);
    }),
    (x, y, z, c) => {
      c.copy(buff).lerp(slate, THREE.MathUtils.smoothstep(y, -0.09, 0.02));
      if (Math.abs(x) > 0.075 && z < 0.24 && y > -0.12) {
        const row = Math.abs(Math.sin((z * 1.15 - y * 1.5) * 17));
        c.copy(wing).lerp(edge, row < 0.2 ? 0.85 : 0);
      }
    },
  ).rotateX(-0.62).translate(0, 0.55, 0);
  const tail = plain(ball(0.075, 0.03, 0.19, 0, 0, 0, 4).rotateX(-0.75).translate(0, 0.3, -0.36), 0x3b4a49);
  const legs = [1, -1].map((s) => plain(stem([V(s * 0.08, 0.42, 0), V(s * 0.09, 0.2, 0.05), V(s * 0.095, 0.015, -0.01)], 0.03, 0.02, 7, [1, 1]), 0xdca03a));
  const toes = [1, -1].flatMap((s) => [-0.5, 0, 0.5].map((a) => plain(stem([V(s * 0.095, 0.015, 0), V(s * 0.095 + Math.sin(a) * 0.13, 0.008, Math.cos(a) * 0.13)], 0.016, 0.009, 5, [1, 1]), 0xdca03a)));
  bird.add(new THREE.Mesh(fuse([body, tail, ...legs, ...toes]), matter.solid));

  // Cou, tête et long bec : c'est cette partie qui frappe.
  const neck = new THREE.Group();
  neck.position.set(0, 0.74, 0.22);
  bird.add(neck);
  const throat = dye(stem([V(0, -0.14, -0.1), V(0, 0.0, 0.03), V(0, 0.12, 0.12), V(0, 0.2, 0.22)], 0.15, 0.085, 14, [1, 1]), (x, y, z, c) => c.copy(slate).lerp(buff, THREE.MathUtils.smoothstep(z - y * 0.7, -0.02, 0.09)).lerp(edge, Math.abs(x) < 0.025 && z > 0.08 ? 0.5 : 0));
  const cap = new THREE.Color(0x1f2e35);
  const head = dye(
    smooth(new THREE.IcosahedronGeometry(1, 8), (p) => p.set(p.x * 0.088, p.y * 0.088 + 0.23, p.z * 0.16 + 0.27)),
    (_x, y, z, c) => c.copy(buff).lerp(cap, THREE.MathUtils.smoothstep(y, 0.235 - (z - 0.27) * 0.1, 0.262 - (z - 0.27) * 0.1)),
  );
  const crest = plain(stem([V(0, 0.29, 0.2), V(0, 0.27, 0.06), V(0, 0.2, -0.08)], 0.045, 0.006, 7, [1, 1]), 0x1f2e35);
  const bill = dye(smooth(new THREE.ConeGeometry(0.04, 0.44, 12, 4).rotateX(Math.PI / 2)).translate(0, 0.222, 0.62), (_x, y, _z, c) => c.set(y > 0.218 ? 0x2f3331 : 0xb9a24c));
  const eyes = [1, -1].flatMap((s) => [plain(ball(0.014, 0.026, 0.028, s * 0.078, 0.238, 0.345, 3), 0xf4cf3c), plain(ball(0.007, 0.013, 0.013, s * 0.09, 0.238, 0.35, 2), 0x0b0d0e), plain(ball(0.008, 0.012, 0.06, s * 0.066, 0.224, 0.405, 2), 0xd8c152)]);
  neck.add(new THREE.Mesh(fuse([throat, head, crest, bill, ...eyes]), matter.solid));
  const CYCLE = 9;
  const step = THREE.MathUtils.smoothstep;
  return {
    id: 'heron-strie',
    root,
    at: neck,
    path: { radius: 7, up: 0.1, speed: 0, reach: 1.15, lean: 0, level: 'sol', lead: 0, spot: 292, turn: Math.PI + 0.35 },
    move(t) {
      const k = t % CYCLE;
      // Il se tasse, vise, frappe d'un coup, puis se redresse lentement.
      const aim = step(k, 4.5, 6.4) * (1 - step(k, 6.6, 6.75));
      const hit = step(k, 6.6, 6.75) * (1 - step(k, 6.95, 7.7));
      neck.rotation.x = Math.sin(t * 0.5) * 0.04 + aim * 0.2 + hit * 0.95;
      neck.position.z = 0.22 - aim * 0.07 + hit * 0.16;
      neck.position.y = 0.74 - aim * 0.05;
      neck.rotation.y = Math.sin(t * 0.37) * 0.25 * (1 - Math.max(aim, hit));
      bird.rotation.x = aim * 0.06 + hit * 0.2;
    },
  };
}

/** Couronne d'épines sur un corail : derrière elle, le squelette est tout blanc. */
function crownOfThorns(matter: Matter): Animal {
  const root = new THREE.Group();
  const live = new THREE.Color(0xa9713f);
  const bare = new THREE.Color(0xf4f1e6);
  const eaten = (x: number, z: number) => THREE.MathUtils.smoothstep(x + (fbm(x * 2.4 + 9, z * 2.4 + 9, 3) - 0.45) * 1.7, -0.08, 0.1);
  const [W, H] = [1.45, 0.72];
  /** Hauteur du corail à cette distance de son centre. */
  const top = (d: number) => H * Math.sqrt(Math.max(0, 1 - (d / W) ** 2));
  const mound = dye(smooth(new THREE.IcosahedronGeometry(1, 9).scale(W, H, W)), (x, y, z, c) => c.copy(live).lerp(bare, eaten(x, z)).multiplyScalar(0.6 + 0.35 * Math.max(0, y / H)));
  const r = seeded(808);
  const twigs = Array.from({ length: 250 }, (_, i) => {
    const a = i * 2.4;
    const d = Math.sqrt((i + 0.5) / 250) * W * 0.97;
    const [x, z] = [Math.sin(a) * d, Math.cos(a) * d];
    const y = top(d) - 0.03;
    const h = 0.12 + r() * 0.08;
    const n = V(x / W ** 2, y / H ** 2, z / W ** 2).normalize();
    const g = stem([V(x, y, z), V(x + n.x * h, y + n.y * h, z + n.z * h)], 0.055, 0.032, 5, [0.72, 1.12]);
    const shade = g.getAttribute('color');
    const c = live.clone().lerp(bare, eaten(x, z));
    for (let k = 0; k < shade.count; k++) shade.setXYZ(k, shade.getX(k) * c.r, shade.getX(k) * c.g, shade.getX(k) * c.b);
    return g;
  });
  root.add(new THREE.Mesh(fuse([mound, ...twigs]), matter.solid));

  // L'étoile épouse le corail : chaque point garde son bras et sa distance au centre, la forme est recalculée quand elle bouge.
  const ARMS = 15;
  const purple = new THREE.Color(0x6a3fb4);
  const wine = new THREE.Color(0x8a1f58);
  const star = new THREE.Group();
  root.add(star);
  const bits: THREE.BufferGeometry[] = [];
  bits.push(dye(smooth(new THREE.IcosahedronGeometry(1, 8), (p) => p.set(p.x * 0.5, p.y * 0.13 + 0.1, p.z * 0.5)), (x, _y, z, c) => c.copy(wine).lerp(purple, THREE.MathUtils.smoothstep(fbm(x * 9 + 3, z * 9 + 3, 3), 0.4, 0.55))));
  for (let a = 0; a < ARMS; a++) {
    const t = (a / ARMS) * Math.PI * 2;
    const long = 1.06 + r() * 0.14;
    const pts = Array.from({ length: 9 }, (_, i) => V(Math.sin(t) * (0.3 + (long - 0.3) * (i / 8)), 0.09, Math.cos(t) * (0.3 + (long - 0.3) * (i / 8))));
    bits.push(
      dye(stem(pts, 0.115, 0.045, 9, [1, 1]), (x, y, z, c) => {
        const across = Math.abs(x * Math.cos(t) - z * Math.sin(t));
        c.copy(purple).lerp(wine, THREE.MathUtils.smoothstep(across, 0.03, 0.085)).multiplyScalar(y > 0.09 ? 1.15 : 0.6);
      }),
    );
  }
  const spike = (x: number, z: number, lean: number, len: number) => {
    const a = Math.atan2(x, z) + (r() - 0.5) * 1.5;
    const g = new THREE.ConeGeometry(0.02, len, 5, 1).translate(0, len / 2, 0).rotateX(lean).rotateY(a).translate(x, 0.13, z);
    g.deleteAttribute('uv');
    bits.push(dye(g, (px, py, pz, c) => c.set(0x8c86a8).lerp(new THREE.Color(0xd8405a), THREE.MathUtils.smoothstep(Math.hypot(px - x, py - 0.13, pz - z) / len, 0.55, 1))));
  };
  for (let i = 0; i < 70; i++) spike(Math.sin(i * 2.4) * Math.sqrt(i / 70) * 0.46, Math.cos(i * 2.4) * Math.sqrt(i / 70) * 0.46, 0.15 + r() * 0.45, 0.2 + r() * 0.07);
  for (let a = 0; a < ARMS; a++)
    for (let i = 0; i < 20; i++) {
      const t = (a / ARMS) * Math.PI * 2 + ((i % 3) - 1) * 0.06;
      const d = 0.42 + (i / 20) * 0.7;
      spike(Math.sin(t) * d, Math.cos(t) * d, 0.35 + r() * 0.6, 0.2 + r() * 0.08);
    }
  const shape = fuse(bits);
  const p = shape.getAttribute('position');
  const still = Float32Array.from(p.array);
  star.add(new THREE.Mesh(shape, matter.solid));
  const drape = (t: number, sx: number, sz: number) => {
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [still[i * 3], still[i * 3 + 1], still[i * 3 + 2]];
      const d = Math.hypot(x, z);
      const a = Math.atan2(x, z);
      // Bouts des bras qui se soulèvent l'un après l'autre.
      const curl = Math.max(0, d - 0.75) * (0.12 + 0.3 * Math.max(0, Math.sin(t * 0.9 + a * 3)));
      const side = Math.sin(t * 0.6 + a * 5) * Math.max(0, d - 0.5) * 0.09;
      const nx = x + Math.cos(a) * side;
      const nz = z - Math.sin(a) * side;
      p.setXYZ(i, nx, y + 0.17 + top(Math.min(W * 0.93, Math.hypot(nx + sx, nz + sz))) + curl, nz);
    }
    p.needsUpdate = true;
  };
  return {
    id: 'acanthaster-couronne-epines',
    root,
    path: { radius: 5.6, up: -0.1, speed: 0, reach: 1.4, lean: 0, level: 'sol', lead: 0, spot: 322, turn: Math.PI / 2 },
    move(t, night) {
      // Très lente ; un peu plus active la nuit.
      const go = t * (night ? 0.16 : 0.07);
      const sx = -0.22 + Math.sin(go) * 0.16;
      const sz = Math.sin(go * 0.7) * 0.14;
      star.position.set(sx, 0, sz);
      drape(t * (night ? 1.5 : 1), sx, sz);
    },
  };
}

/** Trois oursins diadèmes : serrés contre leur rocher le jour, dehors la nuit pour brouter. */
function urchins(matter: Matter): Animal {
  const root = new THREE.Group();
  const stone = new THREE.Mesh(dye(boulder(7.7, 1.15, 0.85, 0.8), (x, y, z, c) => c.set(0xa39684).multiplyScalar(0.62 + fbm(x * 3 + 2, z * 3 + y * 2, 4) * 0.8)), matter.solid);
  stone.position.set(0, 0.2, -0.75);
  root.add(stone);
  const r = seeded(66);
  const core = [
    plain(ball(0.25, 0.2, 0.25, 0, 0.24, 0, 5), 0x17141d),
    // Petit sac clair, au sommet, avec son anneau orange ; cinq points bleus autour.
    plain(ball(0.055, 0.055, 0.055, 0, 0.47, 0, 3), 0xd9cfd6),
    plain(ball(0.03, 0.02, 0.03, 0, 0.522, 0, 2), 0xe5672c),
    ...Array.from({ length: 5 }, (_, i) => plain(ball(0.017, 0.017, 0.017, Math.sin(i * 1.257) * 0.135, 0.42, Math.cos(i * 1.257) * 0.135, 1), 0x58b7ff)),
  ];
  const needles = Array.from({ length: 190 }, (_, i) => {
    // Réparties sur la boule, sauf dessous.
    const y = 1 - (i / 190) * 1.35;
    const a = i * 2.39996;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const dir = V(Math.sin(a) * ring, y, Math.cos(a) * ring).add(V((r() - 0.5) * 0.24, (r() - 0.5) * 0.2, (r() - 0.5) * 0.24)).normalize();
    const len = (y < 0 ? 0.4 : 0.72 + r() * 0.38) * (i < 6 ? 0.6 : 1);
    const from = V(dir.x * 0.2, 0.24 + dir.y * 0.16, dir.z * 0.2);
    return dye(stem([from, from.clone().addScaledVector(dir, len)], 0.012, 0.003, 3, [1, 1]), (x, yy, z, c) => c.set(0x1b1826).lerp(new THREE.Color(0x625a86), Math.min(1, Math.hypot(x, yy - 0.24, z) * 0.75)));
  });
  const shape = fuse([...core, ...needles]);
  const p = shape.getAttribute('position');
  const still = Float32Array.from(p.array);
  const team = [[-0.95, 0.1, 1.05], [0.15, 0.32, 0.9], [1.15, 0, 0.75]].map(([x, z, size], i) => {
    const m = new THREE.Mesh(shape, matter.solid);
    m.scale.setScalar(size);
    root.add(m);
    return { m, x, z, i };
  });
  return {
    id: 'oursin-diademe',
    root,
    path: { radius: 5.9, up: 0, speed: 0, reach: 1.5, lean: 0, level: 'sol', lead: 0, spot: 0, turn: Math.PI / 2 },
    move(t, night) {
      for (let i = 0; i < p.count; i++) {
        const [x, y, z] = [still[i * 3], still[i * 3 + 1], still[i * 3 + 2]];
        const d = Math.max(0, Math.hypot(x, y - 0.24, z) - 0.27);
        const a = Math.atan2(x, z);
        p.setX(i, x + Math.sin(t * 1.5 + a * 4 + y * 6) * d * 0.13);
        p.setZ(i, z + Math.cos(t * 1.2 + a * 3 - y * 5) * d * 0.13);
      }
      p.needsUpdate = true;
      for (const { m, x, z, i } of team) {
        const out = night ? 0.45 + Math.sin(t * 0.12 + i * 2) * 0.3 : 0;
        m.position.set(x * (1 + out * 0.35), 0, z + out);
        m.rotation.y = i * 2 + t * (night ? 0.05 : 0.01);
      }
    },
  };
}

type Kind = 'tortue' | 'raie' | 'baleine' | 'zourite' | 'dauphins' | 'oiseau' | 'requin' | 'manta' | 'crabe' | 'crabe2' | 'crabe3' | 'heron' | 'couronne' | 'oursins' | 'petrel';
/**
 * Animaux de chaque escale. Une ligne = une place : plusieurs noms sur la même ligne se relaient, jamais ensemble.
 * C'est ce qui garde la fluidité : ajouter un nom à une ligne ne coûte rien de plus par image ; ajouter une ligne, si.
 */
const HOME: Partial<Record<ZoneId, Kind[][]>> = {
  jardin: [['crabe'], ['heron']],
  herbier: [['tortue']],
  corail: [['raie']],
  habitants: [['raie']],
  tresors: [['zourite']],
  large: [['requin', 'baleine'], ['dauphins', 'manta'], ['oiseau']],
  alerte: [['couronne'], ['oursins']],
};
/** La nuit : seulement les escales qui changent. Le zourite chasse le jour, le paille-en-queue aussi. */
const NIGHT: typeof HOME = {
  jardin: [['crabe'], ['crabe2'], ['crabe3']],
  tresors: [['manta']],
  large: [['baleine', 'requin'], ['dauphins', 'manta'], ['petrel']],
};
/** Temps minimum avant qu'un animal cède sa place (secondes). */
const STAY = 32;

export interface Herd {
  /** Le plongeur arrive : les animaux de l'escale entrent dans sa vue. `null` : tous s'en vont. */
  visit: (zone: ZoneId | null, eye: THREE.Vector3, yaw: number, time: number, dark: boolean) => void;
  /** `yaw` : direction de la vue. Un animal hors de la vue n'est ni calculé ni dessiné. */
  update: (time: number, camera: THREE.PerspectiveCamera, yaw: number, night: number) => void;
  /** Animaux présents, pour le toucher. */
  current: () => { id: string; at: THREE.Vector3; reach: number; drawn: boolean }[];
}

interface Place {
  team: Animal[];
  turn: number;
  /** Heure et angle d'entrée. */
  since: number;
  from: number;
}

export function createHerd(scene: THREE.Scene, matter: Matter, heightAt: (x: number, z: number) => number): Herd {
  const all: Record<Kind, Animal> = {
    tortue: turtle(matter),
    raie: eagleRay(matter),
    baleine: whale(matter),
    zourite: octopus(matter),
    dauphins: spinners(matter),
    oiseau: seabird(matter, false),
    petrel: seabird(matter, true),
    crabe: crab(matter, 1),
    crabe2: crab(matter, 2),
    crabe3: crab(matter, 3),
    heron: heron(matter),
    couronne: crownOfThorns(matter),
    oursins: urchins(matter),
    requin: whaleShark(matter),
    manta: manta(matter),
  };
  for (const a of Object.values(all)) {
    a.root.visible = false;
    a.root.traverse((o) => (o.frustumCulled = false));
    scene.add(a.root);
  }
  const sprites: THREE.SpriteMaterial[] = [];
  for (const a of Object.values(all)) a.root.traverse((o) => void (o instanceof THREE.Sprite && sprites.push(o.material)));
  let places: Place[] = [];
  let dark = false;
  const pathOf = (a: Animal): Path => (dark && a.nightPath ? { ...a.path, ...a.nightPath } : a.path);
  const slope = new THREE.Vector3();
  const upward = new THREE.Vector3(0, 1, 0);
  const tip = new THREE.Quaternion();
  let visits = 0;
  /** À l'arrivée, les remplaçants sont dessinés une fois, cachés sous le sol : leur entrée ne fera pas d'à-coup. */
  let warm = false;
  const eye = new THREE.Vector3();
  const frustum = new THREE.Frustum();
  const matrix = new THREE.Matrix4();
  const bounds = new THREE.Sphere();
  const actor = (s: Place) => s.team[s.turn % s.team.length];
  const angleOf = (s: Place, time: number) => {
    const { roam, speed } = pathOf(actor(s));
    return s.from + (roam ? roam(time - s.since) : (time - s.since) * speed);
  };

  return {
    visit(zone, at, yaw, time, night) {
      dark = night;
      for (const s of places) for (const a of s.team) a.root.visible = false;
      eye.copy(at);
      // Droit devant : angle π − yaw. À chaque visite, l'équipe change.
      places = ((zone && ((dark && NIGHT[zone]) || HOME[zone])) || []).map((kinds) => {
        const team = kinds.map((kind) => all[kind]);
        const turn = visits % team.length;
        return { team, turn, since: time, from: Math.PI - (pathOf(team[turn]).spot === undefined ? yaw : (pathOf(team[turn]).spot! * Math.PI) / 180) + pathOf(team[turn]).lead };
      });
      if (places.some((s) => s.team.length > 1)) {
        visits++;
        warm = true;
      }
    },
    update(time, camera, yaw, night) {
      if (!places.length) return;
      for (const m of sprites) m.color.setScalar(1 - night * 0.55);
      if (warm)
        for (const s of places)
          for (const a of s.team) {
            a.root.visible = true;
            a.root.position.set(eye.x, -400, eye.z);
          }
      else for (const s of places) for (const a of s.team) a.root.visible = false;
      warm = false;
      const half = Math.atan(Math.tan((camera.fov * Math.PI) / 360) * camera.aspect);
      const ahead = Math.PI - yaw;
      /** Angle, depuis le centre de la vue, où un animal est tout juste hors champ. */
      const edge = (a: Animal, path = pathOf(a)) => half + Math.asin(Math.min(1, (path.reach * 1.5) / path.radius)) + 0.08;
      for (const s of places) {
        if (s.team.length < 2 || time - s.since < STAY) continue;
        const off = angleOf(s, time) - ahead;
        const next = s.team[(s.turn + 1) % s.team.length];
        if (Math.abs(Math.atan2(Math.sin(off), Math.cos(off))) < edge(actor(s))) continue;
        s.turn++;
        s.since = time;
        s.from = ahead - edge(next);
      }
      camera.updateMatrixWorld();
      frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      for (const s of places) {
        const { root, move } = actor(s);
        const path = pathOf(actor(s));
        const t = time - s.since;
        const a = angleOf(s, time);
        const x = eye.x + Math.sin(a) * path.radius;
        const z = eye.z + Math.cos(a) * path.radius;
        const float = eye.y + path.up + Math.sin(t * 0.5) * 0.35;
        const y = path.level === 'surface' ? 0 : path.level === 'ciel' ? float : path.level === 'sol' ? heightAt(x, z) + path.up : Math.min(Math.max(float, heightAt(x, z) + 1.4), -0.9);
        root.position.set(x, y, z);
        root.rotation.set(0, a + Math.PI / 2 + (path.turn ?? 0), -path.lean, 'YXZ');
        if (path.level === 'sol') {
          // Posé à plat sur la pente.
          slope.set(heightAt(x - 0.5, z) - heightAt(x + 0.5, z), 1, heightAt(x, z - 0.5) - heightAt(x, z + 0.5)).normalize();
          root.quaternion.premultiply(tip.setFromUnitVectors(upward, slope));
        }
        // Assez large pour la queue, le souffle et les sauts.
        bounds.set(root.position, path.reach * 2.8);
        root.visible = frustum.intersectsSphere(bounds);
        if (root.visible) move(t, dark ? 1 : 0);
      }
    },
    current: () =>
      places.map((s) => {
        const a = actor(s);
        return { id: a.id, at: (a.at ?? a.root).getWorldPosition(new THREE.Vector3()), reach: pathOf(a).reach, drawn: a.root.visible };
      }),
  };
}
