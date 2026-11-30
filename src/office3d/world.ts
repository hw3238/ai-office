import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export interface WorldAgentInput {
  id: string;
  name: string;
  color: string;
  guest?: boolean;
}

export type AgentMode = 'idle' | 'meet' | 'work';

export interface AgentActivityInput {
  mode: AgentMode;
  chip?: string;
}

export interface AgentSnapshot {
  id: string;
  name: string;
  x: number;
  z: number;
  mode: AgentMode;
  speaking: boolean;
  moving: boolean;
}

const SKIN = ['#F6D7C3', '#F1C9AE', '#E9B995', '#F8DFCB', '#EFC3A3', '#F3D0B6'];

interface Agent {
  id: string;
  name: string;
  color: string;
  guest: boolean;
  root: THREE.Group;
  body: THREE.Group;
  legs: THREE.Group[];
  arms: THREE.Group[];
  head: THREE.Group;
  ring: THREE.Mesh;
  monitor?: THREE.Mesh;
  monitorLight?: THREE.PointLight;
  mode: AgentMode;
  speaking: boolean;
  moving: boolean;
  phase: number;
  seat: THREE.Vector3;
  desk: THREE.Vector3;
  deskFace: THREE.Vector3;
  wander: THREE.Vector3;
  wanderAt: number;
  accessories: THREE.Object3D[];
}

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function color(c: string): THREE.Color {
  try {
    return new THREE.Color(c);
  } catch {
    return new THREE.Color('#7C8BFF');
  }
}

function woodTexture(): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const x = c.getContext('2d');
  if (x) {
    x.fillStyle = '#EADCC6';
    x.fillRect(0, 0, 256, 256);
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        const tone = 226 + ((row * 7 + col * 13) % 14);
        x.fillStyle = `rgb(${tone}, ${tone - 14}, ${tone - 38})`;
        x.fillRect(col * 64 + 1, row * 64 + 1, 62, 62);
        x.strokeStyle = 'rgba(163,132,96,.18)';
        x.lineWidth = 1;
        for (let g = 0; g < 3; g += 1) {
          x.beginPath();
          x.moveTo(col * 64 + 6, row * 64 + 12 + g * 16 + ((col * 3) % 6));
          x.bezierCurveTo(col * 64 + 24, row * 64 + 8 + g * 16, col * 64 + 42, row * 64 + 18 + g * 16, col * 64 + 58, row * 64 + 10 + g * 16);
          x.stroke();
        }
      }
    }
    x.strokeStyle = 'rgba(150,118,84,.22)';
    for (let i = 0; i <= 4; i += 1) {
      x.beginPath();
      x.moveTo(i * 64, 0);
      x.lineTo(i * 64, 256);
      x.stroke();
      x.beginPath();
      x.moveTo(0, i * 64);
      x.lineTo(256, i * 64);
      x.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function skyTexture(): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const x = c.getContext('2d');
  if (x) {
    const g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, '#BFE3FF');
    g.addColorStop(0.62, '#E6F3FF');
    g.addColorStop(1, '#FFF3DA');
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 256);
    x.fillStyle = 'rgba(255,214,140,.9)';
    x.beginPath();
    x.arc(88, 64, 20, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = 'rgba(255,255,255,.9)';
    x.beginPath();
    x.ellipse(34, 108, 24, 9, 0, 0, Math.PI * 2);
    x.fill();
    x.beginPath();
    x.ellipse(58, 104, 15, 7, 0, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = 'rgba(160,205,170,.55)';
    x.beginPath();
    x.moveTo(0, 230);
    x.quadraticCurveTo(50, 196, 128, 226);
    x.lineTo(128, 256);
    x.lineTo(0, 256);
    x.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function boardTexture(): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 288;
  const x = c.getContext('2d');
  if (x) {
    x.fillStyle = '#FDFCF7';
    x.fillRect(0, 0, 512, 288);
    x.strokeStyle = '#E6DFD2';
    x.lineWidth = 4;
    x.strokeRect(8, 8, 496, 272);
    x.fillStyle = '#4A4757';
    x.font = '900 30px Pretendard, sans-serif';
    x.fillText('오늘의 목표', 34, 62);
    x.fillStyle = '#8E8A99';
    x.font = '600 19px Pretendard, sans-serif';
    const lines = ['1. 회의 → 자동 작업 → 실행', '2. 첫 화면에서 결과 보이기', '3. 버튼은 두 개만', '4. 모바일 390px 확인'];
    lines.forEach((l, i) => x.fillText(l, 34, 112 + i * 34));
    x.strokeStyle = '#8B7CFF';
    x.lineWidth = 4;
    x.beginPath();
    x.arc(420, 80, 28, 0, Math.PI * 2);
    x.stroke();
    x.strokeStyle = '#FF9B85';
    x.beginPath();
    x.moveTo(392, 130);
    x.lineTo(452, 130);
    x.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class OfficeScene {
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly renderer: THREE.WebGLRenderer;
  private controls: OrbitControls;
  private container: HTMLElement;
  private agents = new Map<string, Agent>();
  private raycaster = new THREE.Raycaster();
  private clock = new THREE.Clock();
  private frame = 0;
  private raf = 0;
  private disposed = false;
  private preset: 'overview' | 'meeting' | 'desk' = 'overview';
  private tween: { from: THREE.Vector3; to: THREE.Vector3; fromT: THREE.Vector3; toT: THREE.Vector3; t: number } | null = null;
  private onPick?: (id: string) => void;
  private pointerDown = { x: 0, y: 0 };
  private height = 0;
  private pseudo: THREE.Vector3[] = [];
  private fps = 0;
  private fpsFrames = 0;
  private fpsAt = performance.now();
  private staticGroup = new THREE.Group();
  private matCache = new Map<string, THREE.MeshLambertMaterial>();
  private texWood?: THREE.Texture;
  private texSky?: THREE.Texture;
  private texBoard?: THREE.Texture;

  constructor(container: HTMLElement, onPick?: (id: string) => void) {
    this.container = container;
    this.onPick = onPick;
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 300;
    this.height = height;

    const wideInit = (container.clientWidth || 360) > 520;
    this.renderer = new THREE.WebGLRenderer({ antialias: wideInit, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, wideInit ? 1.75 : 1.6));
    this.renderer.setSize(width, height, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = false;
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.setAttribute('aria-label', '3D 오피스 공간');
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#F8F2E8');
    this.scene.fog = new THREE.Fog('#F8F2E8', 22, 40);

    this.camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
    this.camera.position.set(0, 9.4, 13.4);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(0, 0.9, -0.5);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 4;
    this.controls.maxDistance = 26;
    this.controls.maxPolarAngle = Math.PI * 0.48;
    this.controls.enablePan = false;
    this.controls.update();

    this.buildRoom();
    this.mergeStatic();
    this.bindPointer();
    this.animate();
  }

  /* ─────────── 방 만들기 ─────────── */
  private matC(c: string, opts: THREE.MeshStandardMaterialParameters = {}): THREE.MeshLambertMaterial {
    const key = `${c}|${JSON.stringify(opts)}`;
    const hit = this.matCache.get(key);
    if (hit) return hit;
    const rest = { ...opts } as Record<string, unknown>;
    delete rest.roughness;
    delete rest.metalness;
    const m = new THREE.MeshLambertMaterial({ color: c, ...rest });
    this.matCache.set(key, m);
    return m;
  }

  private addStatic(o: THREE.Object3D) {
    this.staticGroup.add(o);
  }

  private mergeStatic() {
    this.staticGroup.updateMatrixWorld(true);
    const groups = new Map<string, { mat: THREE.Material; geos: THREE.BufferGeometry[] }>();
    this.staticGroup.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!(m as THREE.Mesh).isMesh || !m.material || Array.isArray(m.material)) return;
      const material = m.material as THREE.Material;
      const geo = m.geometry.clone();
      geo.applyMatrix4(m.matrixWorld);
      const entry = groups.get(material.uuid) ?? { mat: material, geos: [] };
      entry.geos.push(geo);
      groups.set(material.uuid, entry);
    });
    this.scene.remove(this.staticGroup);
    groups.forEach(({ mat, geos }) => {
      if (!geos.length) return;
      if (geos.length === 1) {
        this.scene.add(new THREE.Mesh(geos[0], mat));
        return;
      }
      const merged = mergeGeometries(geos, false);
      if (merged) {
        this.scene.add(new THREE.Mesh(merged, mat));
        geos.forEach((g) => g.dispose());
      } else {
        geos.forEach((g) => this.scene.add(new THREE.Mesh(g, mat)));
      }
    });
    this.staticGroup.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) m.geometry.dispose();
    });
    this.staticGroup.clear();
  }

  private buildRoom() {
    const s = this.scene;
    this.scene.add(this.staticGroup);
    this.texWood = woodTexture();
    this.texSky = skyTexture();
    this.texBoard = boardTexture();
    const mat = (c: string, opts: THREE.MeshStandardMaterialParameters = {}) => this.matC(c, opts);

    const ambient = new THREE.HemisphereLight('#FFF6E6', '#D8C7AE', 1.15);
    s.add(ambient);
    const sun = new THREE.DirectionalLight('#FFE7C2', 1.9);
    sun.position.set(-5, 11, 8);
    sun.castShadow = false;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -12;
    sun.shadow.camera.right = 12;
    sun.shadow.camera.top = 12;
    sun.shadow.camera.bottom = -10;
    s.add(sun);
    const fill = new THREE.DirectionalLight('#DCE9FF', 0.5);
    fill.position.set(6, 6, -4);
    s.add(fill);

    // 바닥
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(17, 13), new THREE.MeshLambertMaterial({ map: this.texWood }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.addStatic(floor);

    // 벽
    const wallMat = mat('#F6ECDD', { roughness: 0.95 });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(17, 6.4, 0.25), wallMat);
    backWall.position.set(0, 3.2, -6.55);
    backWall.receiveShadow = true;
    this.addStatic(backWall);
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.25, 6.4, 13), mat('#F2E7D6', { roughness: 0.95 }));
    leftWall.position.set(-8.55, 3.2, 0);
    leftWall.receiveShadow = true;
    this.addStatic(leftWall);
    const rightWall = leftWall.clone();
    rightWall.position.x = 8.55;
    this.addStatic(rightWall);

    // 걸레받이
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(17, 0.28, 0.06), mat('#E4D5BE'));
    skirt.position.set(0, 0.14, -6.4);
    this.addStatic(skirt);

    // 창문 (뒷벽 왼쪽)
    this.addWindow(-4.4, 2.5, -6.38, 4.6, 2.9);
    this.addWindow(4.6, 2.6, -6.38, 2.6, 2.4);

    // 화이트보드
    const board = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.95), new THREE.MeshLambertMaterial({ map: this.texBoard }));
    board.position.set(0.55, 2.35, -6.36);
    this.addStatic(board);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(3.56, 2.1, 0.07), mat('#E0D2BC'));
    frame.position.set(0.55, 2.35, -6.41);
    this.addStatic(frame);

    // 중앙 회의 테이블
    const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.62, 0.14, 48), mat('#F5E6CF', { roughness: 0.6 }));
    tableTop.position.set(0, 1.0, -1.1);
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    this.addStatic(tableTop);
    const tableEdge = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.07, 10, 48), mat('#E4CFAF'));
    tableEdge.rotation.x = Math.PI / 2;
    tableEdge.position.set(0, 1.0, -1.1);
    this.addStatic(tableEdge);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.95, 20), mat('#DCC5A4'));
    leg.position.set(0, 0.48, -1.1);
    this.addStatic(leg);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.8, 0.1, 24), mat('#DCC5A4'));
    base.position.set(0, 0.05, -1.1);
    this.addStatic(base);

    // 테이블 위 소품
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.26, 16), mat('#E9A98E'));
    pot.position.set(0, 1.2, -1.2);
    this.addStatic(pot);
    for (let i = 0; i < 4; i += 1) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), mat('#8FCBA7'));
      leaf.position.set(Math.cos(i * 1.6) * 0.1, 1.42 + (i % 2) * 0.06, -1.2 + Math.sin(i * 1.6) * 0.1);
      leaf.scale.set(1, 0.7, 1);
      this.addStatic(leaf);
    }
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.24, 14), mat('#BFD9F2'));
    mug.position.set(1.1, 1.18, -1.4);
    this.addStatic(mug);
    const papers = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.03, 0.66), mat('#FFFDF8'));
    papers.position.set(-0.95, 1.08, -0.85);
    papers.rotation.y = 0.3;
    this.addStatic(papers);

    const meetRug = new THREE.Mesh(new THREE.CircleGeometry(3.05, 44), mat('#F3EBFA', { roughness: 1 }));
    meetRug.rotation.x = -Math.PI / 2;
    meetRug.position.set(0, 0.011, -1.1);
    this.addStatic(meetRug);

    // 회의 의자 6개
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      this.addChair(Math.cos(a) * 2.42, -1.1 + Math.sin(a) * 2.42, Math.atan2(-Math.cos(a), -Math.sin(a)));
    }

    // 직원 책상 6개 (좌우 벽면)
    const deskZ = [-3.5, -0.4, 2.7];
    for (let i = 0; i < 3; i += 1) {
      this.addDesk(-6.6, deskZ[i], 1);
      this.addDesk(6.6, deskZ[i], -1);
    }

    // 라운지
    const sofa = new THREE.Group();
    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.55, 1.15), mat('#E8DFF7'));
    sofaBase.position.y = 0.35;
    sofaBase.castShadow = true;
    sofa.add(sofaBase);
    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.85, 0.35), mat('#E0D5F4'));
    sofaBack.position.set(0, 0.72, -0.42);
    sofa.add(sofaBack);
    for (let i = -1; i <= 1; i += 1) {
      const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.18, 0.9), mat(i === 0 ? '#FFE1D6' : '#F7EFFC'));
      cushion.position.set(i * 0.98, 0.7, 0.06);
      sofa.add(cushion);
    }
    sofa.position.set(5.1, 0, 4.5);
    sofa.rotation.y = -0.5;
    this.addStatic(sofa);

    const ct = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.09, 28), mat('#F1DFC6'));
    ct.position.set(3.3, 0.52, 3.9);
    this.addStatic(ct);
    const ctLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.5, 10), mat('#D8BE99'));
    ctLeg.position.set(3.3, 0.26, 3.9);
    this.addStatic(ctLeg);
    const book = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 0.26), mat('#FFC2B0'));
    book.position.set(3.3, 0.6, 3.9);
    book.rotation.y = 0.4;
    this.addStatic(book);

    const rug = new THREE.Mesh(new THREE.CircleGeometry(2.5, 40), mat('#F3E6F7', { roughness: 1 }));
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(4.6, 0.012, 3.4);
    rug.scale.set(1, 1.35, 1);
    this.addStatic(rug);

    // 책장
    this.addShelf(-8.15, 1.35, -3.2);
    this.addShelf(-8.15, 1.35, 2.4);

    // 화분
    this.addPlant(-7.5, -5.3);
    this.addPlant(7.5, -5.1);
    this.addPlant(7.4, 5.5);
    this.addPlant(-7.4, 5.3);

    // 천장 조명
    for (const x of [-4.4, 0.4, 4.8]) {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.1, 6), mat('#C9B79C'));
      cord.position.set(x, 4.75, -0.8);
      this.addStatic(cord);
      const shade = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), mat('#FFE3B8', { emissive: new THREE.Color('#FFC978'), emissiveIntensity: 0.5 }));
      shade.position.set(x, 4.2, -0.8);
      this.addStatic(shade);
    }

    // 벽시계
    const clock = new THREE.Mesh(new THREE.CircleGeometry(0.42, 32), mat('#FFFDF8'));
    clock.position.set(7.1, 3.5, -6.36);
    this.addStatic(clock);
    const clockRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 8, 32), mat('#E4D2B7'));
    clockRing.position.set(7.1, 3.5, -6.34);
    this.addStatic(clockRing);

    // 벽 액자
    for (let i = 0; i < 2; i += 1) {
      const art = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 1.1), mat(i === 0 ? '#FFE0D0' : '#DCEBFF'));
      art.position.set(-8.42, 2.6 + i * 0.05, -2.2 + i * 1.6);
      art.rotation.y = Math.PI / 2;
      this.addStatic(art);
    }
  }

  private addWindow(x: number, y: number, z: number, w: number, h: number) {
    const g = new THREE.Group();
    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: this.texSky, transparent: false }),
    );
    glass.position.set(0, 0, 0.02);
    g.add(glass);
    const frameMat = this.matC('#EFE2CC', { roughness: 0.7 });
    const top = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.12, 0.12), frameMat);
    top.position.set(0, h / 2, 0.06);
    g.add(top);
    const bottom = top.clone();
    bottom.position.y = -h / 2;
    g.add(bottom);
    const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.12, h + 0.12, 0.12), frameMat);
    sideL.position.set(-w / 2, 0, 0.06);
    g.add(sideL);
    const sideR = sideL.clone();
    sideR.position.x = w / 2;
    g.add(sideR);
    const mid = new THREE.Mesh(new THREE.BoxGeometry(0.07, h, 0.08), frameMat);
    mid.position.set(0, 0, 0.07);
    g.add(mid);
    const midH = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, 0.08), frameMat);
    midH.position.set(0, 0.1, 0.07);
    g.add(midH);
    // 햇살
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.9, h * 0.9), new THREE.MeshBasicMaterial({ color: '#FFF1CC', transparent: true, opacity: 0.16 }));
    glow.position.set(0, 0, 0.04);
    g.add(glow);
    g.position.set(x, y, z);
    this.addStatic(g);
  }

  private addChair(x: number, z: number, rotY: number) {
    const g = new THREE.Group();
    const m = this.matC('#F7EBD8', { roughness: 0.8 });
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.42, 0.12, 20), m);
    seat.position.y = 0.52;
    seat.castShadow = true;
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.62, 0.1), m);
    back.position.set(0, 0.86, -0.38);
    back.castShadow = true;
    g.add(back);
    for (let i = 0; i < 4; i += 1) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.5, 6), this.matC('#D8BE99'));
      leg.position.set(Math.cos(a) * 0.3, 0.25, Math.sin(a) * 0.3);
      g.add(leg);
    }
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    this.addStatic(g);
  }

  private addDesk(x: number, z: number, side: number) {
    const g = new THREE.Group();
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 1.05), this.matC('#F3E4CE', { roughness: 0.65 }));
    top.position.y = 0.92;
    top.castShadow = true;
    top.receiveShadow = true;
    g.add(top);
    for (const dx of [-0.95, 0.95]) {
      for (const dz of [-0.4, 0.4]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.9, 0.08), this.matC('#DCC5A4'));
        leg.position.set(dx, 0.45, dz);
        g.add(leg);
      }
    }
    // 모니터
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.24, 8), this.matC('#C9C2B6'));
    stand.position.set(0, 1.09, -0.24);
    g.add(stand);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.6, 0.06), this.matC('#4C4855', { roughness: 0.5 }));
    frame.position.set(0, 1.45, -0.24);
    g.add(frame);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.88, 0.52),
      new THREE.MeshStandardMaterial({ color: '#DDEBFF', emissive: new THREE.Color('#9CCBFF'), emissiveIntensity: 0.5, roughness: 0.4 }),
    );
    screen.userData.monitor = true;
    screen.position.set(x + side * -0.208, 1.45, z);
    screen.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
    this.scene.add(screen);
    // 키보드
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.03, 0.22), this.matC('#EDE7DC'));
    kb.position.set(0, 0.985, 0.18);
    g.add(kb);
    // 개인 소품
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.16, 12), this.matC(['#FFC7B5', '#BFE3CF', '#CBD8FF'][Math.abs(hash(`${x}${z}`)) % 3]));
    mug.position.set(0.68, 1.03, 0.18);
    g.add(mug);
    // 의자
    const chair = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.36, 0.1, 18), this.matC('#EADFF8'));
    seat.position.y = 0.5;
    chair.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.58, 0.08), this.matC('#E2D6F5'));
    back.position.set(0, 0.82, 0.34);
    chair.add(back);
    chair.position.set(0, 0, 1.05);
    g.add(chair);

    g.position.set(x, 0, z);
    g.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
    this.addStatic(g);
    // 모니터 참조를 위해 저장
    this.pseudo.push(new THREE.Vector3(x, z, side));
    this.desks.push({ screen, frame, side, x, z });
  }

  private desks: { screen: THREE.Mesh; frame: THREE.Mesh; side: number; x: number; z: number }[] = [];

  private addShelf(x: number, y: number, z: number) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 2.4, 2.6), this.matC('#EFE0C9', { roughness: 0.85 }));
    body.position.y = 0;
    g.add(body);
    for (let i = 0; i < 4; i += 1) {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 2.5), this.matC('#E3D0B3'));
      shelf.position.set(0, -0.9 + i * 0.6, 0);
      g.add(shelf);
      for (let k = 0; k < 4; k += 1) {
        const b = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.34, 0.16),
          this.matC(['#FFB8A8', '#A9D6FF', '#FFD79B', '#B9E3C8', '#D3C4FF'][(i + k) % 5]),
        );
        b.position.set(0.02, -0.68 + i * 0.6, -0.95 + k * 0.5);
        g.add(b);
      }
    }
    g.position.set(x, y, z);
    this.addStatic(g);
  }

  private addPlant(x: number, z: number) {
    const g = new THREE.Group();
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.22, 0.52, 16), this.matC('#E9B49E'));
    pot.position.y = 0.26;
    pot.castShadow = true;
    g.add(pot);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.7, 6), this.matC('#8BAA7A'));
    stem.position.y = 0.8;
    g.add(stem);
    for (let i = 0; i < 5; i += 1) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), this.matC(i % 2 ? '#8FCBA7' : '#7DBF97', { roughness: 0.9 }));
      const a = (i / 5) * Math.PI * 2;
      leaf.position.set(Math.cos(a) * 0.24, 1.15 + (i % 2) * 0.22, Math.sin(a) * 0.24);
      leaf.scale.set(1, 0.62, 1);
      leaf.castShadow = true;
      g.add(leaf);
    }
    g.position.set(x, 0, z);
    this.addStatic(g);
  }

  /* ─────────── 캐릭터 ─────────── */
  setAgents(list: WorldAgentInput[]) {
    const keep = new Set(list.map((a) => a.id));
    for (const [id, a] of this.agents) {
      if (!keep.has(id)) {
        this.scene.remove(a.root);
        this.agents.delete(id);
      }
    }
    const seats = this.seatPositions(Math.max(6, list.length));
    list.forEach((info, i) => {
      let a = this.agents.get(info.id);
      if (!a) {
        a = this.createAgent(info, i);
        this.agents.set(info.id, a);
        this.scene.add(a.root);
      }
      a.seat.copy(seats[i % seats.length]);
      const deskIndex = Math.min(this.desks.length - 1, i % Math.max(1, this.desks.length));
      const d = this.desks[deskIndex];
      if (d) {
        const outward = d.side > 0 ? 1 : -1;
        a.desk.set(d.x + outward * 1.35, 0, d.z);
        a.deskFace.set(d.x, 0, d.z);
        a.monitor = d.screen;
        if (!a.monitorLight) {
          const light = new THREE.PointLight(color(info.color).getHex(), 0, 3, 2);
          light.position.set(d.x + outward * 0.6, 1.4, d.z);
          this.scene.add(light);
          a.monitorLight = light;
        } else {
          a.monitorLight.position.set(d.x + outward * 0.6, 1.4, d.z);
        }
        (a.monitor.material as THREE.MeshStandardMaterial).color.set(color(info.color).getHex());
        (a.monitor.material as THREE.MeshStandardMaterial).emissive.set(color(info.color).getHex());
      }
      a.root.position.set(a.seat.x * 0.4 + (i % 2 ? 1.2 : -1.2), 0, a.seat.z * 0.4 + 2.6);
      a.mode = 'idle';
      a.wander.copy(a.root.position);
    });
  }

  private seatPositions(count: number): THREE.Vector3[] {
    const out: THREE.Vector3[] = [];
    for (let i = 0; i < Math.min(6, count); i += 1) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      out.push(new THREE.Vector3(Math.cos(a) * 2.5, 0, -1.1 + Math.sin(a) * 2.5));
    }
    let extra = 0;
    for (let i = 6; i < count; i += 1) {
      const a = (extra / 4) * Math.PI * 2 + Math.PI / 4;
      out.push(new THREE.Vector3(Math.cos(a) * 3.7, 0, -1.1 + Math.sin(a) * 3.2));
      extra += 1;
    }
    return out.length ? out : [new THREE.Vector3(0, 0, 2)];
  }

  private createAgent(info: WorldAgentInput, index: number): Agent {
    const c = color(info.color);
    const skin = new THREE.Color(SKIN[index % SKIN.length]);
    const root = new THREE.Group();
    const body = new THREE.Group();
    root.add(body);

    const bodyMat = this.matC(`#${c.getHexString()}`, { roughness: 0.72 });
    const skinMat = this.matC(`#${skin.getHexString()}`, { roughness: 0.8 });
    const darkMat = this.matC('#4A3B36', { roughness: 0.7 });

    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.42, 6, 14), bodyMat);
    torso.position.y = 0.74;
    torso.castShadow = true;
    body.add(torso);
    const head = new THREE.Group();
    head.position.y = 1.36;
    body.add(head);
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.33, 20, 16), skinMat);
    face.castShadow = true;
    head.add(face);

    const eyeGeo = new THREE.SphereGeometry(0.042, 8, 8);
    for (const ex of [-0.1, 0.1]) {
      const eye = new THREE.Mesh(eyeGeo, darkMat);
      eye.position.set(ex, 0.02, 0.275);
      head.add(eye);
    }
    const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 6, 12, Math.PI), darkMat);
    mouth.position.set(0, -0.09, 0.28);
    mouth.rotation.z = Math.PI;
    head.add(mouth);
    // 볼
    for (const bx of [-0.17, 0.17]) {
      const blush = new THREE.Mesh(new THREE.CircleGeometry(0.045, 10), new THREE.MeshBasicMaterial({ color: '#F3A9A0', transparent: true, opacity: 0.55 }));
      blush.position.set(bx, -0.05, 0.27);
      head.add(blush);
    }

    // 머리카락
    const hairMat = this.matC(index % 3 === 0 ? '#5A4A42' : index % 3 === 1 ? '#3E3630' : '#7A5A44', { roughness: 0.9 });
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.345, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.42), hairMat);
    hair.position.y = 0.02;
    hair.scale.set(1.02, 1.06, 1.02);
    head.add(hair);

    const accessory: THREE.Object3D[] = [];
    if (info.id === 'hark') {
      const g = new THREE.Group();
      for (const ex of [-0.1, 0.1]) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.012, 6, 14), this.matC('#4A4757'));
        ring.position.set(ex, 0.02, 0.29);
        g.add(ring);
      }
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.012, 0.012), this.matC('#4A4757'));
      bridge.position.set(0, 0.02, 0.295);
      g.add(bridge);
      head.add(g);
      accessory.push(g);
    } else if (info.id === 'ria') {
      const beret = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), this.matC('#FF8FA8', { roughness: 0.9 }));
      beret.position.set(0.07, 0.22, -0.02);
      beret.scale.set(1.1, 0.6, 1.1);
      beret.rotation.z = -0.3;
      head.add(beret);
      accessory.push(beret);
    } else if (info.id === 'theo') {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.028, 8, 20), this.matC('#3B4A5A'));
      band.position.y = 0.1;
      band.rotation.x = Math.PI / 2;
      head.add(band);
      for (const ex of [-0.28, 0.28]) {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 12), this.matC('#3B4A5A'));
        cup.position.set(ex, 0.02, 0);
        cup.rotation.z = Math.PI / 2;
        head.add(cup);
      }
      accessory.push(band);
    } else if (info.id === 'momo') {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), hairMat);
      bun.position.set(0, 0.2, -0.24);
      head.add(bun);
      const pin = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), this.matC('#FFD166'));
      pin.position.set(0.14, 0.16, 0.16);
      head.add(pin);
      accessory.push(bun);
    } else if (info.id === 'jun') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.29, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.45), this.matC('#5D7CE0'));
      cap.position.y = 0.06;
      head.add(cap);
      const brim = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.04, 0.22), this.matC('#4C66C2'));
      brim.position.set(0, 0.08, 0.26);
      head.add(brim);
      accessory.push(cap);
    } else if (info.id === 'cota') {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 6), this.matC('#8E8A99'));
      stem.position.set(0, 0.36, 0);
      head.add(stem);
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.07, 0), new THREE.MeshStandardMaterial({ color: '#FFD166', emissive: new THREE.Color('#FFC978'), emissiveIntensity: 0.8 }));
      star.position.set(0, 0.5, 0);
      head.add(star);
      accessory.push(star);
    } else if (info.guest) {
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 20), new THREE.MeshStandardMaterial({ color: '#FFD166', emissive: new THREE.Color('#FFC978'), emissiveIntensity: 0.6 }));
      halo.position.y = 0.42;
      halo.rotation.x = Math.PI / 2;
      head.add(halo);
      accessory.push(halo);
    } else {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), this.matC(`#${c.getHexString()}`));
      dot.position.set(0, 0.32, 0);
      head.add(dot);
      accessory.push(dot);
    }

    // 팔
    const arms: THREE.Group[] = [];
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.33, 0.98, 0);
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.34, 4, 8), bodyMat);
      arm.position.y = -0.2;
      arm.castShadow = true;
      pivot.add(arm);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), skinMat);
      hand.position.y = -0.42;
      pivot.add(hand);
      body.add(pivot);
      arms.push(pivot);
    }
    // 다리
    const legs: THREE.Group[] = [];
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.14, 0.42, 0);
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.3, 4, 8), this.matC('#5C5A66', { roughness: 0.8 }));
      leg.position.y = -0.17;
      leg.castShadow = true;
      pivot.add(leg);
      body.add(pivot);
      legs.push(pivot);
    }

    // 말하는 중 표시 링
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.42, 0.55, 32),
      new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.6, side: THREE.DoubleSide }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.03;
    ring.visible = false;
    root.add(ring);

    const blob = new THREE.Mesh(
      new THREE.CircleGeometry(0.36, 16),
      new THREE.MeshBasicMaterial({ color: '#7A6448', transparent: true, opacity: 0.16 }),
    );
    blob.rotation.x = -Math.PI / 2;
    blob.position.y = 0.015;
    blob.scale.set(1, 0.7, 1);
    root.add(blob);

    root.userData.agentId = info.id;
    root.traverse((o) => {
      o.userData.agentId = info.id;
    });

    return {
      id: info.id,
      name: info.name,
      color: info.color,
      guest: Boolean(info.guest),
      root,
      body,
      legs,
      arms,
      head,
      ring,
      mode: 'idle',
      speaking: false,
      moving: false,
      phase: Math.random() * 6,
      seat: new THREE.Vector3(),
      desk: new THREE.Vector3(),
      deskFace: new THREE.Vector3(),
      wander: new THREE.Vector3(),
      wanderAt: 0,
      accessories: accessory,
    };
  }

  setActivity(map: Record<string, AgentActivityInput>) {
    for (const [id, a] of this.agents) {
      const next = map[id]?.mode ?? 'idle';
      if (next !== a.mode) {
        a.mode = next;
        if (next === 'idle') {
          a.wanderAt = 0;
        }
      }
    }
  }

  setSpeaking(id: string | null) {
    for (const [aid, a] of this.agents) a.speaking = aid === id;
  }

  setPreset(p: 'overview' | 'meeting' | 'desk') {
    this.preset = p;
    const aspect = this.camera.aspect;
    const wide = aspect > 1.55;
    const from = this.camera.position.clone();
    const fromT = this.controls.target.clone();
    let to: THREE.Vector3;
    let toT: THREE.Vector3;
    if (p === 'meeting') {
      to = new THREE.Vector3(0, wide ? 3.4 : 3.6, wide ? 6.4 : 7.0);
      toT = new THREE.Vector3(0, 0.98, -0.9);
    } else if (p === 'desk') {
      to = new THREE.Vector3(wide ? -1.6 : -1.2, wide ? 3.6 : 4.0, wide ? 6.8 : 7.6);
      toT = new THREE.Vector3(-4.8, 1.0, 0.3);
    } else {
      to = new THREE.Vector3(0, wide ? 5.6 : 6.2, wide ? 11.6 : 12.2);
      toT = new THREE.Vector3(0, 1.05, -0.5);
    }
    this.tween = { from, to, fromT, toT, t: 0 };
  }

  private bindPointer() {
    const el = this.renderer.domElement;
    el.addEventListener('pointerdown', (e) => {
      this.pointerDown = { x: e.clientX, y: e.clientY };
    });
    el.addEventListener('pointerup', (e) => {
      const dx = e.clientX - this.pointerDown.x;
      const dy = e.clientY - this.pointerDown.y;
      if (Math.hypot(dx, dy) > 8) return;
      const rect = el.getBoundingClientRect();
      const mouse = new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
      this.raycaster.setFromCamera(mouse, this.camera);
      const hits = this.raycaster.intersectObjects(
        Array.from(this.agents.values()).map((a) => a.root),
        true,
      );
      if (!hits.length) return;
      const id = hits[0].object.userData.agentId as string | undefined;
      if (id) this.onPick?.(id);
    });
  }

  private animate = () => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.animate);
    const dt = Math.min(0.05, this.clock.getDelta());
    const now = performance.now();
    this.frame += 1;

    if (this.tween) {
      this.tween.t = Math.min(1, this.tween.t + dt * 1.6);
      const e = 1 - Math.pow(1 - this.tween.t, 3);
      this.camera.position.lerpVectors(this.tween.from, this.tween.to, e);
      this.controls.target.lerpVectors(this.tween.fromT, this.tween.toT, e);
      if (this.tween.t >= 1) this.tween = null;
    }
    this.controls.update();

    const occ = [new THREE.Vector2(0, -1.1)];
    for (const agent of this.agents.values()) this.updateAgent(agent, dt, now, occ);

    // 모니터 빛
    for (const a of this.agents.values()) {
      const on = a.mode === 'work' ? 0.75 + Math.sin(now / 260 + a.phase) * 0.25 : 0.12;
      if (a.monitor) {
        const m = a.monitor.material as THREE.MeshStandardMaterial;
        m.emissiveIntensity = on;
      }
      if (a.monitorLight) a.monitorLight.intensity = a.mode === 'work' ? 0.7 : 0;
    }

    this.renderer.render(this.scene, this.camera);

    this.fpsFrames += 1;
    if (now - this.fpsAt > 1000) {
      this.fps = Math.round((this.fpsFrames * 1000) / (now - this.fpsAt));
      this.fpsFrames = 0;
      this.fpsAt = now;
      const w = window as unknown as { __AI_OFFICE_3D__?: Record<string, unknown> };
      w.__AI_OFFICE_3D__ = {
        ready: true,
        webgl: true,
        fps: this.fps,
        calls: this.renderer.info.render.calls,
        tris: this.renderer.info.render.triangles,
        preset: this.preset,
        agents: this.getSnapshot(),
      };
    }
  };

  private updateAgent(a: Agent, dt: number, now: number, occ: THREE.Vector2[]) {
    const pos = a.root.position;
    let target: THREE.Vector3 | null = null;
    let face: THREE.Vector3 | null = null;
    if (a.mode === 'meet') {
      target = a.seat;
      face = new THREE.Vector3(0, 0, -1.1);
    } else if (a.mode === 'work') {
      target = a.desk;
      face = a.deskFace;
    } else {
      if (!a.wanderAt || now > a.wanderAt) {
        const spots = [
          new THREE.Vector3(-5.2, 0, 4.6),
          new THREE.Vector3(-2.4, 0, 4.9),
          new THREE.Vector3(2.2, 0, 4.9),
          new THREE.Vector3(4.0, 0, 2.6),
          new THREE.Vector3(-6.6, 0, 0.2),
          new THREE.Vector3(6.4, 0, 0.4),
          new THREE.Vector3(0, 0, 4.2),
        ];
        a.wander.copy(spots[Math.floor(Math.random() * spots.length)]);
        a.wanderAt = now + 3500 + Math.random() * 4000;
      }
      target = a.wander;
      face = new THREE.Vector3(pos.x * 0.4, 0, 6.5);
    }
    const dx = target.x - pos.x;
    const dz = target.z - pos.z;
    const dist = Math.hypot(dx, dz);
    a.moving = dist > 0.14;
    if (a.moving) {
      const speed = a.mode === 'work' ? 2.0 : 1.25;
      let vx = (dx / dist) * speed * dt;
      let vz = (dz / dist) * speed * dt;
      // 테이블·소파 회피
      const tx = pos.x - 0;
      const tz = pos.z + 1.1;
      const td = Math.hypot(tx, tz);
      if (td < 2.9 && td > 0.01) {
        const push = (2.9 - td) * dt * 2.2;
        vx += (tx / td) * push;
        vz += (tz / td) * push;
      }
      pos.x += vx;
      pos.z += vz;
      pos.x = THREE.MathUtils.clamp(pos.x, -7.7, 7.7);
      pos.z = THREE.MathUtils.clamp(pos.z, -5.8, 5.9);
      const want = Math.atan2(dx, dz);
      let diff = want - a.root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      a.root.rotation.y += diff * Math.min(1, dt * 8);
      a.phase += dt * 9;
    } else if (face) {
      const want = Math.atan2(face.x - pos.x, face.z - pos.z);
      let diff = want - a.root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      a.root.rotation.y += diff * Math.min(1, dt * 6);
      a.phase += dt * 2;
    } else {
      a.phase += dt * 1.4;
    }

    // 걷기·숨쉬기·말하기 애니메이션
    const walk = a.moving ? 1 : 0;
    a.legs.forEach((leg, i) => {
      leg.rotation.x = Math.sin(a.phase + i * Math.PI) * 0.55 * walk;
    });
    a.arms.forEach((arm, i) => {
      const swing = Math.sin(a.phase + i * Math.PI + Math.PI) * 0.45 * walk;
      const typing = a.mode === 'work' && !a.moving ? Math.sin(now / 90 + i) * 0.12 + 0.5 : 0;
      arm.rotation.x = swing;
      arm.rotation.z = typing;
    });
    const breathe = Math.sin(now / 900 + a.phase) * 0.012;
    a.body.position.y = (a.moving ? Math.abs(Math.sin(a.phase)) * 0.045 : 0) + breathe + (a.speaking ? Math.abs(Math.sin(now / 180)) * 0.05 : 0);
    a.head.rotation.z = a.speaking ? Math.sin(now / 220) * 0.07 : 0;
    a.ring.visible = a.speaking;
    if (a.speaking) {
      const s = 1 + Math.sin(now / 200) * 0.12;
      a.ring.scale.set(s, s, s);
      (a.ring.material as THREE.MeshBasicMaterial).opacity = 0.45 + Math.sin(now / 200) * 0.2;
    }
    void occ;
  }

  getSnapshot(): AgentSnapshot[] {
    return Array.from(this.agents.values()).map((a) => ({
      id: a.id,
      name: a.name,
      x: Math.round(a.root.position.x * 100) / 100,
      z: Math.round(a.root.position.z * 100) / 100,
      mode: a.mode,
      speaking: a.speaking,
      moving: a.moving,
    }));
  }

  resetView() {
    this.setPreset('overview');
  }

  resize() {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (!w || !h) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.height = h;
  }

  project(id: string): { x: number; y: number; visible: boolean } {
    const a = this.agents.get(id);
    if (!a) return { x: 0, y: 0, visible: false };
    const v = new THREE.Vector3();
    a.root.getWorldPosition(v);
    v.y += 1.98;
    v.project(this.camera);
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h, visible: v.z < 1 && v.z > -1 };
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.controls.dispose();
    this.scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const mat = mesh.material;
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
      else if (mat) (mat as THREE.Material).dispose();
    });
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
    void this.height;
  }
}
