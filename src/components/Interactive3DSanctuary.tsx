import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { SECTION_COPY } from '../data/kataragamaData';
import {
  getLightingPreset,
  getLocalizedText,
  Language,
  LightingPresetId,
} from '../utils/sanctuaryLogic';

interface Interactive3DSanctuaryProps {
  lang: Language;
}

type CameraPresetId = 'overview' | 'stupa' | 'devalaya' | 'river';

const CAMERA_PRESETS: Record<CameraPresetId, { pos: [number, number, number]; target: [number, number, number] }> = {
  overview: { pos: [11.5, 9.5, 24.5], target: [0.6, 2.8, -1.2] },
  stupa: { pos: [-11.5, 6.8, 12.5], target: [-5.6, 4.2, -2.6] },
  devalaya: { pos: [14.5, 5.0, 11.2], target: [6.8, 2.2, 1.4] },
  river: { pos: [1.5, 4.4, 16.5], target: [0.5, 0.9, 6.2] },
};

// Module-scope scratch math objects to prevent GC inside render loops
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _tempMatrix = new THREE.Matrix4();
const _tempPos = new THREE.Vector3();
const _tempQuat = new THREE.Quaternion();
const _tempScale = new THREE.Vector3();
const _tempEuler = new THREE.Euler();
const _tempColor = new THREE.Color();

function createProceduralGrainTexture(
  baseColor: string,
  grainColor: string,
  size = 256,
  repeat = 4
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 1800; i += 1) {
      const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const y = (Math.sin(i * 78.233) * 43758.5453) % 1;
      const px = Math.abs(x) * size;
      const py = Math.abs(y) * size;
      const alpha = 0.04 + (i % 5) * 0.015;
      ctx.fillStyle = grainColor;
      ctx.globalAlpha = alpha;
      ctx.fillRect(px, py, 2 + (i % 3), 2 + (i % 2));
    }
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  return tex;
}

function buildKiriVeheraStupa(
  plasterMat: THREE.Material,
  stoneMat: THREE.Material,
  goldMat: THREE.Material
): THREE.Group {
  const group = new THREE.Group();
  group.name = 'kiri_vehera_stupa';

  // Stepped square maluwa terrace
  const terraceBase = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.55, 11.6), stoneMat);
  terraceBase.position.y = 0.275;
  terraceBase.receiveShadow = true;
  terraceBase.castShadow = true;
  group.add(terraceBase);

  const terraceUpper = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.35, 10.2), stoneMat);
  terraceUpper.position.y = 0.725;
  terraceUpper.receiveShadow = true;
  terraceUpper.castShadow = true;
  group.add(terraceUpper);

  // Three circular pesawalalu base moldings via LatheGeometry
  const baseProfile = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(4.45, 0),
    new THREE.Vector2(4.45, 0.38),
    new THREE.Vector2(4.08, 0.42),
    new THREE.Vector2(4.08, 0.76),
    new THREE.Vector2(3.75, 0.8),
    new THREE.Vector2(3.75, 1.08),
    new THREE.Vector2(3.52, 1.12),
  ];
  const baseLathe = new THREE.Mesh(new THREE.LatheGeometry(baseProfile, 36), plasterMat);
  baseLathe.position.y = 0.9;
  baseLathe.castShadow = true;
  baseLathe.receiveShadow = true;
  group.add(baseLathe);

  // Hemispherical white dome (garbhaya)
  const domeGeo = new THREE.SphereGeometry(3.52, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.53);
  const dome = new THREE.Mesh(domeGeo, plasterMat);
  dome.position.y = 1.96;
  dome.scale.set(1, 1.08, 1);
  dome.castShadow = true;
  dome.receiveShadow = true;
  group.add(dome);

  // Square relic chamber (hataraskotuwa) with stepped cornice
  const hatharas = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.05, 2.1), plasterMat);
  hatharas.position.y = 5.95;
  hatharas.castShadow = true;
  group.add(hatharas);

  const hatharasTrim = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.16, 2.38), stoneMat);
  hatharasTrim.position.y = 6.52;
  group.add(hatharasTrim);

  // Drum (devata kotuwa)
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, 0.58, 24), plasterMat);
  drum.position.y = 6.86;
  drum.castShadow = true;
  group.add(drum);

  // Ringed conical spire (kot kerella)
  const spireProfile = [
    new THREE.Vector2(0.76, 0),
    new THREE.Vector2(0.64, 0.4),
    new THREE.Vector2(0.55, 0.85),
    new THREE.Vector2(0.45, 1.35),
    new THREE.Vector2(0.35, 1.85),
    new THREE.Vector2(0.24, 2.35),
    new THREE.Vector2(0.14, 2.75),
    new THREE.Vector2(0.06, 2.95),
  ];
  const spire = new THREE.Mesh(new THREE.LatheGeometry(spireProfile, 24), plasterMat);
  spire.position.y = 7.12;
  spire.castShadow = true;
  group.add(spire);

  // Brushed gold pinnacle (kotha)
  const pinnacle = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.72, 16), goldMat);
  pinnacle.position.y = 10.35;
  pinnacle.castShadow = true;
  group.add(pinnacle);

  const pinnacleOrb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), goldMat);
  pinnacleOrb.position.y = 10.12;
  group.add(pinnacleOrb);

  // Four cardinal granite offering altars (mal asana)
  const altarGeo = new THREE.BoxGeometry(1.75, 0.55, 0.7);
  const dirs: Array<[number, number, number]> = [
    [0, 5.15, 0],
    [0, -5.15, 0],
    [5.15, 0, Math.PI / 2],
    [-5.15, 0, Math.PI / 2],
  ];
  for (const [ax, az, rotY] of dirs) {
    const altar = new THREE.Mesh(altarGeo, stoneMat);
    altar.position.set(ax, 0.275, az);
    altar.rotation.y = rotY;
    altar.castShadow = true;
    altar.receiveShadow = true;
    group.add(altar);
  }

  return group;
}

function buildDevalayaPavilion(
  stoneMat: THREE.Material,
  woodMat: THREE.Material,
  roofMat: THREE.Material,
  draperyMat: THREE.Material,
  goldMat: THREE.Material
): THREE.Group {
  const group = new THREE.Group();
  group.name = 'devalaya_pavilion';

  // Stone platform + entry steps
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.55, 5.8), stoneMat);
  plinth.position.y = 0.275;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  group.add(plinth);

  const step1 = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.22, 0.55), stoneMat);
  step1.position.set(0, 0.11, 3.15);
  step1.receiveShadow = true;
  group.add(step1);

  // Inner whitewashed sanctum box
  const sanctum = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.25, 3.0), stoneMat);
  sanctum.position.set(0, 1.65, -0.5);
  sanctum.castShadow = true;
  sanctum.receiveShadow = true;
  group.add(sanctum);

  // Sacred crimson drapery banner framing the threshold
  const curtain = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.9, 0.08), draperyMat);
  curtain.position.set(0, 1.52, 1.03);
  group.add(curtain);

  // Gold valance bar above doorway
  const valance = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.22, 0.16), goldMat);
  valance.position.set(0, 2.55, 2.25);
  group.add(valance);

  // Carved timber columns
  const colGeo = new THREE.CylinderGeometry(0.14, 0.16, 2.35, 12);
  const colPositions: Array<[number, number]> = [
    [-2.7, 2.2], [-0.95, 2.2], [0.95, 2.2], [2.7, 2.2],
    [-2.7, 0.2], [2.7, 0.2], [-2.7, -2.0], [2.7, -2.0],
  ];
  for (const [cx, cz] of colPositions) {
    const col = new THREE.Mesh(colGeo, woodMat);
    col.position.set(cx, 1.72, cz);
    col.castShadow = true;
    group.add(col);
  }

  // Lower Kandyan terracotta hip roof
  const lowerRoof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 1.6, 4), roofMat);
  lowerRoof.position.y = 3.55;
  lowerRoof.rotation.y = Math.PI / 4;
  lowerRoof.scale.set(1.06, 1, 0.88);
  lowerRoof.castShadow = true;
  group.add(lowerRoof);

  // Upper tiered roof
  const upperRoof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.25, 4), roofMat);
  upperRoof.position.y = 4.68;
  upperRoof.rotation.y = Math.PI / 4;
  upperRoof.scale.set(1.05, 1, 0.86);
  upperRoof.castShadow = true;
  group.add(upperRoof);

  // Twin gilded finials along ridge
  const finial = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.65, 12), goldMat);
  finial.position.y = 5.55;
  group.add(finial);

  return group;
}

function buildBodhiTree(woodMat: THREE.Material, leafMat: THREE.Material): THREE.Group {
  const group = new THREE.Group();
  group.name = 'ashtapala_bodhiya';

  // Stone enclosure ring
  const enclosure = new THREE.Mesh(
    new THREE.CylinderGeometry(2.15, 2.28, 0.62, 16),
    new THREE.MeshStandardMaterial({ color: 0x3b3833, roughness: 0.9, metalness: 0.05 })
  );
  enclosure.position.y = 0.31;
  enclosure.castShadow = true;
  enclosure.receiveShadow = true;
  group.add(enclosure);

  // Main trunk
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.54, 3.2, 12), woodMat);
  trunk.position.y = 2.0;
  trunk.castShadow = true;
  group.add(trunk);

  // Secondary branching arms
  const branchAngles: Array<[number, number, number]> = [
    [0.55, 0, 0.45],
    [-0.5, 0.25, -0.38],
    [0.18, -0.45, 0.52],
    [-0.28, -0.42, -0.48],
  ];
  for (const [rx, ry, rz] of branchAngles) {
    const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 2.1, 8), woodMat);
    branch.position.set(Math.sin(rz) * 0.7, 3.45, Math.sin(rx) * 0.6);
    branch.rotation.set(rx, ry, rz);
    branch.castShadow = true;
    group.add(branch);
  }

  // Layered canopy clusters (no single sphere!)
  const clusterGeo = new THREE.DodecahedronGeometry(1.15, 1);
  const canopyOffsets: Array<[number, number, number, number]> = [
    [0, 4.75, 0, 1.38],
    [1.35, 4.1, 0.55, 1.05],
    [-1.4, 4.2, -0.35, 1.12],
    [0.35, 4.2, -1.25, 0.98],
    [-0.55, 4.0, 1.18, 0.95],
  ];
  for (const [cx, cy, cz, s] of canopyOffsets) {
    const cluster = new THREE.Mesh(clusterGeo, leafMat);
    cluster.position.set(cx, cy, cz);
    cluster.scale.set(s * 1.18, s * 0.74, s);
    cluster.castShadow = true;
    group.add(cluster);
  }

  return group;
}

export function Interactive3DSanctuary({ lang }: Interactive3DSanctuaryProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('overview');
  const [atmosphere, setAtmosphere] = useState<LightingPresetId>('dusk');
  const [hudOpen, setHudOpen] = useState(true);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const controlsApiRef = useRef<{
    setCamera: (preset: CameraPresetId) => void;
    setAtmosphere: (id: LightingPresetId) => void;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'h' && document.activeElement?.tagName !== 'INPUT') {
        setHudOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) {
      return;
    }

    // Software WebGL detection per renderer string (never userAgent)
    let isSoftwareGl = false;
    try {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!gl) {
        setWebglUnavailable(true);
        return;
      }
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
      isSoftwareGl = true;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialPreset = getLightingPreset('dusk');
    scene.background = new THREE.Color(initialPreset.backgroundHex);
    scene.fog = new THREE.FogExp2(initialPreset.fogHex, initialPreset.fogDensity);

    // Procedural PBR environment reflection map on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.2,
      140
    );
    camera.position.set(...CAMERA_PRESETS.overview.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.overview.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 8;
    controls.maxDistance = 38;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI * 0.47;
    controls.update();

    // Lighting rig (warm key, cool hemisphere fill, gold rim, unshadowed warm lamp points)
    const keyLight = new THREE.DirectionalLight(initialPreset.keyColorHex, initialPreset.keyIntensity);
    keyLight.position.set(...initialPreset.keyPosition);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 65;
    keyLight.shadow.camera.left = -22;
    keyLight.shadow.camera.right = 22;
    keyLight.shadow.camera.top = 20;
    keyLight.shadow.camera.bottom = -20;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(
      initialPreset.hemiSkyHex,
      initialPreset.hemiGroundHex,
      initialPreset.hemiIntensity
    );
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(initialPreset.rimColorHex, initialPreset.rimIntensity);
    rimLight.position.set(-16, 10, -18);
    scene.add(rimLight);

    const lampLight1 = new THREE.PointLight(0xffa947, initialPreset.lampIntensity * 6, 20, 1.5);
    lampLight1.position.set(6.8, 2.3, 4.8);
    scene.add(lampLight1);

    const lampLight2 = new THREE.PointLight(0xffb85c, initialPreset.lampIntensity * 5.2, 18, 1.5);
    lampLight2.position.set(-5.6, 2.1, 3.2);
    scene.add(lampLight2);

    // Procedural materials with varied roughness/metalness
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const plasterTex = createProceduralGrainTexture('#efeae0', '#d8cfbe', 256, 3);
    plasterTex.anisotropy = maxAniso;
    const sandTex = createProceduralGrainTexture('#26211b', '#3a3026', 256, 8);
    sandTex.anisotropy = maxAniso;

    const plasterMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: plasterTex,
      roughness: 0.72,
      metalness: 0.02,
    });
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x45413b,
      roughness: 0.88,
      metalness: 0.05,
    });
    const woodMat = new THREE.MeshStandardMaterial({
      color: 0x3b281c,
      roughness: 0.82,
      metalness: 0.05,
    });
    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x7b3320,
      roughness: 0.74,
      metalness: 0.08,
    });
    const draperyMat = new THREE.MeshStandardMaterial({
      color: 0x8f1d24,
      roughness: 0.9,
      metalness: 0.04,
    });
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2be57,
      roughness: 0.22,
      metalness: 0.92,
      clearcoat: 0.4,
    });
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x26543a,
      roughness: 0.78,
      metalness: 0.02,
    });
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: sandTex,
      roughness: 0.94,
      metalness: 0.02,
    });

    // Extended outdoor terrain fading seamlessly into horizon fog
    const ground = new THREE.Mesh(new THREE.CircleGeometry(72, 48), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Subtle sacred sandy avenue linking stupa & devalaya (offset >= 0.02 to prevent Z-fighting)
    const avenue = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 5.2),
      new THREE.MeshStandardMaterial({ color: 0x342c24, roughness: 0.92, metalness: 0.02 })
    );
    avenue.rotation.x = -Math.PI / 2;
    avenue.position.set(0.5, 0.03, 1.5);
    avenue.receiveShadow = true;
    scene.add(avenue);

    // Menik Ganga water ribbon curving far across the horizon into fog
    const riverMat = new THREE.MeshPhysicalMaterial({
      color: 0x132c35,
      roughness: 0.16,
      metalness: 0.42,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });
    const riverMesh = new THREE.Mesh(new THREE.PlaneGeometry(140, 6.8, 24, 1), riverMat);
    riverMesh.rotation.x = -Math.PI / 2;
    riverMesh.position.set(0, 0.06, 9.6);
    riverMesh.receiveShadow = true;
    scene.add(riverMesh);

    // Assemble composite multi-part landmarks with crisp spatial separation
    const stupa = buildKiriVeheraStupa(plasterMat, stoneMat, goldMat);
    stupa.position.set(-5.6, 0, -2.6);
    scene.add(stupa);

    const devalaya = buildDevalayaPavilion(stoneMat, woodMat, roofMat, draperyMat, goldMat);
    devalaya.position.set(6.8, 0, 1.4);
    devalaya.rotation.y = -0.32;
    scene.add(devalaya);

    const bodhi = buildBodhiTree(woodMat, leafMat);
    bodhi.position.set(2.4, 0, -6.2);
    scene.add(bodhi);

    // Subtle soft radial contact shadows beneath hero architecture
    const shadowTexCanvas = document.createElement('canvas');
    shadowTexCanvas.width = 128;
    shadowTexCanvas.height = 128;
    const sCtx = shadowTexCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 64, 10, 64, 64, 64);
      grad.addColorStop(0, 'rgba(0, 0, 0, 0.52)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 128, 128);
    }
    const contactTex = new THREE.CanvasTexture(shadowTexCanvas);
    const contactMat = new THREE.MeshBasicMaterial({
      map: contactTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const stupaShadow = new THREE.Mesh(new THREE.CircleGeometry(8.2, 32), contactMat);
    stupaShadow.rotation.x = -Math.PI / 2;
    stupaShadow.position.set(-5.6, 0.04, -2.6);
    const devShadow = new THREE.Mesh(new THREE.CircleGeometry(5.6, 32), contactMat);
    devShadow.rotation.x = -Math.PI / 2;
    devShadow.position.set(6.8, 0.04, 1.4);
    scene.add(stupaShadow, devShadow);

    // Distant natural hills/ridge perimeter so no world edge is exposed
    const ridgeGeo = new THREE.ConeGeometry(16, 8.5, 7);
    const ridgeMat = new THREE.MeshStandardMaterial({ color: 0x17201e, roughness: 0.95, metalness: 0 });
    const ridges: Array<[number, number, number, number]> = [
      [-28, -28, 1.6, 1.1],
      [-6, -34, 1.9, 1.35],
      [20, -30, 1.8, 1.0],
      [34, -14, 1.4, 0.95],
      [-34, -10, 1.5, 0.9],
    ];
    for (const [rx, rz, sx, sy] of ridges) {
      const hill = new THREE.Mesh(ridgeGeo, ridgeMat);
      hill.position.set(rx, sy * 3.2 - 1.5, rz);
      hill.scale.set(sx, sy, sx * 0.85);
      scene.add(hill);
    }

    // Instanced oil-lamp pedestals lining the sacred avenue
    const lampCount = 24;
    const pedGeo = new THREE.CylinderGeometry(0.11, 0.16, 0.72, 10);
    const pedMesh = new THREE.InstancedMesh(pedGeo, stoneMat, lampCount);
    const flameGeo = new THREE.SphereGeometry(0.095, 10, 8);
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xffc15a });
    const flameMesh = new THREE.InstancedMesh(flameGeo, flameMat, lampCount);

    for (let i = 0; i < lampCount; i += 1) {
      const row = i < lampCount / 2 ? -1 : 1;
      const idx = i % (lampCount / 2);
      const lx = -10 + idx * 1.9;
      const lz = 1.5 + row * 3.05;
      _tempPos.set(lx, 0.36, lz);
      _tempEuler.set(0, 0, 0);
      _tempQuat.setFromEuler(_tempEuler);
      _tempScale.set(1, 1, 1);
      _tempMatrix.compose(_tempPos, _tempQuat, _tempScale);
      pedMesh.setMatrixAt(i, _tempMatrix);

      _tempPos.set(lx, 0.82, lz);
      _tempScale.set(0.85, 1.35, 0.85);
      _tempMatrix.compose(_tempPos, _tempQuat, _tempScale);
      flameMesh.setMatrixAt(i, _tempMatrix);
    }
    pedMesh.instanceMatrix.needsUpdate = true;
    flameMesh.instanceMatrix.needsUpdate = true;
    pedMesh.computeBoundingSphere();
    flameMesh.computeBoundingSphere();
    scene.add(pedMesh, flameMesh);

    // Instanced boulders framing Menik Ganga
    const rockCount = 28;
    const rockGeo = new THREE.DodecahedronGeometry(0.55, 0);
    const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0.04 });
    const rockMesh = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
    for (let i = 0; i < rockCount; i += 1) {
      const side = i % 2 === 0 ? -1 : 1;
      const rx = -24 + i * 1.85;
      const rz = 9.2 + side * (2.6 + ((i * 7) % 10) * 0.14);
      const sc = 0.65 + ((i * 13) % 10) * 0.08;
      _tempPos.set(rx, sc * 0.22, rz);
      _tempEuler.set(i * 0.4, i * 1.1, i * 0.25);
      _tempQuat.setFromEuler(_tempEuler);
      _tempScale.set(sc * 1.3, sc * 0.65, sc);
      _tempMatrix.compose(_tempPos, _tempQuat, _tempScale);
      rockMesh.setMatrixAt(i, _tempMatrix);
      _tempColor.setHex(i % 3 === 0 ? 0x595146 : i % 3 === 1 ? 0x4b443b : 0x625a50);
      rockMesh.setColorAt(i, _tempColor);
    }
    rockMesh.instanceMatrix.needsUpdate = true;
    if (rockMesh.instanceColor) rockMesh.instanceColor.needsUpdate = true;
    rockMesh.computeBoundingSphere();
    scene.add(rockMesh);

    // Instanced palm/forest canopy silhouettes encircling outer grounds
    const treeCount = 26;
    const trunkGeo = new THREE.CylinderGeometry(0.14, 0.24, 5.2, 8);
    const crownGeo = new THREE.IcosahedronGeometry(1.5, 2);
    const trunkInst = new THREE.InstancedMesh(trunkGeo, woodMat, treeCount);
    const crownInst = new THREE.InstancedMesh(
      crownGeo,
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88, metalness: 0 }),
      treeCount
    );

    for (let i = 0; i < treeCount; i += 1) {
      const angle = Math.PI + (i / (treeCount - 1)) * Math.PI;
      const radius = 16.5 + ((i * 5) % 9);
      const tx = Math.cos(angle) * radius;
      const tz = Math.sin(angle) * radius - 1.5;
      const hScale = 0.85 + ((i * 11) % 7) * 0.08;
      _tempPos.set(tx, 2.6 * hScale, tz);
      _tempEuler.set(0, i * 0.8, 0);
      _tempQuat.setFromEuler(_tempEuler);
      _tempScale.set(1, hScale, 1);
      _tempMatrix.compose(_tempPos, _tempQuat, _tempScale);
      trunkInst.setMatrixAt(i, _tempMatrix);

      _tempPos.set(tx, 5.3 * hScale, tz);
      _tempScale.set(1.25 * hScale, 0.72 * hScale, 1.15 * hScale);
      _tempMatrix.compose(_tempPos, _tempQuat, _tempScale);
      crownInst.setMatrixAt(i, _tempMatrix);
      _tempColor.setHex(i % 2 === 0 ? 0x204731 : 0x2c5c40);
      crownInst.setColorAt(i, _tempColor);
    }
    trunkInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceMatrix.needsUpdate = true;
    if (crownInst.instanceColor) crownInst.instanceColor.needsUpdate = true;
    trunkInst.computeBoundingSphere();
    crownInst.computeBoundingSphere();
    scene.add(trunkInst, crownInst);

    // Subtle atmospheric golden dust particles above the sanctum
    const particleCount = 140;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      particlePositions[i * 3] = (Math.sin(i * 17.3) * 0.5) * 32;
      particlePositions[i * 3 + 1] = 0.9 + ((i * 23) % 100) * 0.095;
      particlePositions[i * 3 + 2] = (Math.cos(i * 31.7) * 0.5) * 26;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xf4cf72,
      size: 0.14,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Smooth camera transition & coalesced on-demand rendering
    let transitionActive = false;
    let activeAtmosphere = initialPreset;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        renderDirty = false;

        let keepAnimating = false;
        if (transitionActive) {
          const factor = isSoftwareGl ? 1 : 1 - Math.exp(-5.5 * dt);
          camera.position.lerp(_targetPos, factor);
          controls.target.lerp(_targetLook, factor);
          if (
            camera.position.distanceTo(_targetPos) < 0.06 &&
            controls.target.distanceTo(_targetLook) < 0.06
          ) {
            camera.position.copy(_targetPos);
            controls.target.copy(_targetLook);
            transitionActive = false;
          } else {
            keepAnimating = true;
          }
        }

        // Gentle atmospheric drift applied only during interaction transitions
        if (keepAnimating) {
          particles.rotation.y += dt * 0.05;
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (disposed) return;
          if (keepAnimating || renderDirty) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    const onControlStart = () => {
      transitionActive = false;
    };
    const onControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    const onResize = () => {
      if (disposed || !container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    controlsApiRef.current = {
      setCamera: (presetId: CameraPresetId) => {
        const p = CAMERA_PRESETS[presetId];
        _targetPos.set(...p.pos);
        _targetLook.set(...p.target);
        transitionActive = true;
        requestRender();
      },
      setAtmosphere: (id: LightingPresetId) => {
        activeAtmosphere = getLightingPreset(id);
        scene.background = new THREE.Color(activeAtmosphere.backgroundHex);
        scene.fog = new THREE.FogExp2(activeAtmosphere.fogHex, activeAtmosphere.fogDensity);
        keyLight.color.setHex(activeAtmosphere.keyColorHex);
        keyLight.intensity = activeAtmosphere.keyIntensity;
        keyLight.position.set(...activeAtmosphere.keyPosition);
        hemiLight.color.setHex(activeAtmosphere.hemiSkyHex);
        hemiLight.groundColor.setHex(activeAtmosphere.hemiGroundHex);
        hemiLight.intensity = activeAtmosphere.hemiIntensity;
        rimLight.color.setHex(activeAtmosphere.rimColorHex);
        rimLight.intensity = activeAtmosphere.rimIntensity;
        lampLight1.intensity = activeAtmosphere.lampIntensity * 6;
        lampLight2.intensity = activeAtmosphere.lampIntensity * 5;
        renderer.toneMappingExposure = activeAtmosphere.exposure;
        requestRender();
      },
    };

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      plasterTex.dispose();
      sandTex.dispose();
      contactTex.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      controlsApiRef.current = null;
    };
  }, []);

  const handleCameraPreset = (preset: CameraPresetId) => {
    setCameraPreset(preset);
    controlsApiRef.current?.setCamera(preset);
  };

  const handleAtmosphere = (id: LightingPresetId) => {
    setAtmosphere(id);
    controlsApiRef.current?.setAtmosphere(id);
  };

  return (
    <section
      id="sanctuary-3d"
      className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#d4af37] uppercase">
            {getLocalizedText(SECTION_COPY.experience3d.eyebrow, lang)}
          </p>
          <h2 className="font-display-lang text-balance text-3xl font-semibold tracking-tight text-[#f8f6f2] sm:text-4xl lg:text-5xl">
            {getLocalizedText(SECTION_COPY.experience3d.title, lang)}
          </h2>
        </div>
        <p className="max-w-lg text-sm leading-relaxed text-[#e7dfd2]/78 sm:text-base">
          {getLocalizedText(SECTION_COPY.experience3d.description, lang)}
        </p>
      </div>

      {/* Interactive 3D Viewport with Unified Collapsible Bottom Dock */}
      <div className="relative h-[460px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b12] shadow-[0_32px_80px_rgba(0,0,0,0.65)] sm:h-[560px]">
        <div
          ref={mountRef}
          data-testid="kataragama-3d-canvas"
          className="h-full w-full cursor-grab active:cursor-grabbing"
          aria-label={getLocalizedText(SECTION_COPY.experience3d.title, lang)}
        />

        {webglUnavailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#090b10] p-8 text-center">
            <p className="max-w-md text-sm text-[#e7dfd2]">
              {lang === 'si'
                ? 'මෙම උපාංගයේ 3D WebGL දර්ශනය ලබා ගත නොහැක.'
                : 'Interactive 3D WebGL rendering is unavailable on this browser.'}
            </p>
          </div>
        )}

        {/* Minimal corner hint (no side cards blocking center model) */}
        <div className="pointer-events-none absolute top-4 left-5 rounded-lg bg-[#090b10]/70 px-3 py-1.5 text-xs text-[#e7dfd2]/80">
          {getLocalizedText(SECTION_COPY.experience3d.hint, lang)}
        </div>

        {/* Collapsible Bottom Control Dock (no backdrop-filter over WebGL) */}
        <div className="pointer-events-none absolute right-0 bottom-4 left-0 flex flex-col items-center px-3">
          <button
            type="button"
            onClick={() => setHudOpen((open) => !open)}
            aria-expanded={hudOpen}
            className="pointer-events-auto mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#0a0c12]/90 px-4 py-1.5 text-xs font-medium text-[#e7dfd2] border border-white/15 transition-colors hover:border-[#d4af37]/50 hover:text-[#f8f6f2] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {hudOpen ? (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {hudOpen
                ? getLocalizedText(SECTION_COPY.experience3d.hideControls, lang)
                : getLocalizedText(SECTION_COPY.experience3d.showControls, lang)}
            </span>
          </button>

          {hudOpen && (
            <div className="webgl-dock-surface pointer-events-auto flex max-w-[94%] flex-wrap items-center justify-center gap-2 rounded-2xl px-3 py-2.5 sm:gap-3 sm:px-4">
              <div className="flex items-center gap-1 rounded-xl bg-white/[0.04] p-1">
                {SECTION_COPY.experience3d.cameras.map((cam) => {
                  const id = cam.id as CameraPresetId;
                  const active = cameraPreset === id;
                  return (
                    <button
                      key={cam.id}
                      type="button"
                      onClick={() => handleCameraPreset(id)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-3 ${
                        active
                          ? 'bg-[#d4af37] text-[#06070a]'
                          : 'text-[#e7dfd2]/80 hover:bg-white/10 hover:text-[#f8f6f2]'
                      }`}
                    >
                      {getLocalizedText(cam.label, lang)}
                    </button>
                  );
                })}
              </div>

              <span className="hidden h-5 w-px bg-white/15 sm:block" aria-hidden="true" />

              <div className="flex items-center gap-1 rounded-xl bg-white/[0.04] p-1">
                {SECTION_COPY.experience3d.atmospheres.map((atmo) => {
                  const active = atmosphere === atmo.id;
                  return (
                    <button
                      key={atmo.id}
                      type="button"
                      onClick={() => handleAtmosphere(atmo.id)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-3 ${
                        active
                          ? 'bg-[#d96b27] text-[#f8f6f2]'
                          : 'text-[#e7dfd2]/80 hover:bg-white/10 hover:text-[#f8f6f2]'
                      }`}
                    >
                      {getLocalizedText(atmo.label, lang)}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleCameraPreset('overview')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 px-3 py-1.5 text-xs font-medium text-[#e7dfd2] transition-colors hover:border-[#d4af37]/50 hover:text-[#f8f6f2] whitespace-nowrap shrink-0 cursor-pointer"
                aria-label={getLocalizedText(SECTION_COPY.experience3d.resetView, lang)}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {getLocalizedText(SECTION_COPY.experience3d.resetView, lang)}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
