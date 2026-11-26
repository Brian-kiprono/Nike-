import * as THREE from 'three';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import type { StudioEnvironment } from '../data/catalog';
import {
  createContactShadowTexture,
  createEnvironmentFloorTexture,
} from './ProceduralTextures';

export interface EnvironmentRig {
  group: THREE.Group;
  applyEnvironment: (env: StudioEnvironment) => void;
  dispose: () => void;
}

const ENV_PALETTES: Record<
  StudioEnvironment,
  {
    bg: string;
    fogDensity: number;
    keyColor: string;
    keyIntensity: number;
    hemiSky: string;
    hemiGround: string;
    hemiIntensity: number;
    rimColor: string;
    rimIntensity: number;
    plinthVisible: boolean;
    floorRoughness: number;
    floorMetalness: number;
  }
> = {
  studio: {
    bg: '#070709',
    fogDensity: 0.045,
    keyColor: '#fff5eb',
    keyIntensity: 2.5,
    hemiSky: '#a5b4fc',
    hemiGround: '#18181b',
    hemiIntensity: 0.75,
    rimColor: '#e4e4e7',
    rimIntensity: 2.2,
    plinthVisible: true,
    floorRoughness: 0.32,
    floorMetalness: 0.45,
  },
  basketball: {
    bg: '#120b06',
    fogDensity: 0.052,
    keyColor: '#ffd9a8',
    keyIntensity: 2.9,
    hemiSky: '#fed7aa',
    hemiGround: '#451a03',
    hemiIntensity: 0.85,
    rimColor: '#f97316',
    rimIntensity: 1.8,
    plinthVisible: false,
    floorRoughness: 0.2,
    floorMetalness: 0.12,
  },
  running: {
    bg: '#0b101b',
    fogDensity: 0.048,
    keyColor: '#f8fafc',
    keyIntensity: 2.6,
    hemiSky: '#60a5fa',
    hemiGround: '#450a0a',
    hemiIntensity: 0.8,
    rimColor: '#e11d48',
    rimIntensity: 2.4,
    plinthVisible: false,
    floorRoughness: 0.82,
    floorMetalness: 0.04,
  },
  football: {
    bg: '#06120b',
    fogDensity: 0.05,
    keyColor: '#f0fdf4',
    keyIntensity: 2.8,
    hemiSky: '#93c5fd',
    hemiGround: '#052e16',
    hemiIntensity: 0.85,
    rimColor: '#22c55e',
    rimIntensity: 1.9,
    plinthVisible: false,
    floorRoughness: 0.88,
    floorMetalness: 0.02,
  },
  lab: {
    bg: '#0d1016',
    fogDensity: 0.036,
    keyColor: '#ffffff',
    keyIntensity: 2.4,
    hemiSky: '#cbd5e1',
    hemiGround: '#0f172a',
    hemiIntensity: 0.95,
    rimColor: '#38bdf8',
    rimIntensity: 2.1,
    plinthVisible: true,
    floorRoughness: 0.45,
    floorMetalness: 0.35,
  },
};

export function createEnvironmentRig(
  scene: THREE.Scene,
  options: { isSoftwareGl: boolean; maxAnisotropy: number }
): EnvironmentRig {
  const group = new THREE.Group();
  scene.add(group);

  // 3-Point Studio Lighting Rig (1 shadow caster <= 3)
  const keyLight = new THREE.DirectionalLight(0xfff5eb, 2.5);
  keyLight.position.set(3.5, 5.5, 3.8);
  keyLight.castShadow = !options.isSoftwareGl;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 16;
  const d = 2.6;
  keyLight.shadow.camera.left = -d;
  keyLight.shadow.camera.right = d;
  keyLight.shadow.camera.top = d;
  keyLight.shadow.camera.bottom = -d;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  group.add(keyLight);

  const hemiLight = new THREE.HemisphereLight(0xa5b4fc, 0x18181b, 0.75);
  group.add(hemiLight);

  const rimLight = new THREE.DirectionalLight(0xe4e4e7, 2.2);
  rimLight.position.set(-3.8, 3.0, -3.5);
  group.add(rimLight);

  // Studio Softboxes (RectAreaLight skipped on Software WebGL per skill guideline)
  let softboxLeft: THREE.RectAreaLight | null = null;
  let softboxRight: THREE.RectAreaLight | null = null;
  if (!options.isSoftwareGl) {
    RectAreaLightUniformsLib.init();
    softboxLeft = new THREE.RectAreaLight(0xffffff, 2.4, 4.0, 2.2);
    softboxLeft.position.set(-3.2, 2.5, 2.2);
    softboxLeft.lookAt(0, 0.45, 0);
    group.add(softboxLeft);

    softboxRight = new THREE.RectAreaLight(0xffe4e6, 1.8, 3.5, 1.8);
    softboxRight.position.set(3.4, 2.0, -2.0);
    softboxRight.lookAt(0, 0.45, 0);
    group.add(softboxRight);
  }

  // Ground Plane
  const floorGeo = new THREE.CircleGeometry(18, 64);
  const floorMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.35,
    metalness: 0.4,
  });
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.y = -0.02;
  floorMesh.receiveShadow = true;
  group.add(floorMesh);

  // Grounded Architectural Plinth (visible in Studio & Lab)
  const plinthGeo = new THREE.CylinderGeometry(1.55, 1.65, 0.14, 48);
  const plinthMat = new THREE.MeshStandardMaterial({
    color: '#121216',
    roughness: 0.25,
    metalness: 0.65,
  });
  const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
  plinthMesh.position.y = -0.07;
  plinthMesh.receiveShadow = true;
  group.add(plinthMesh);

  // Subtle rim ring around plinth
  const ringGeo = new THREE.RingGeometry(1.56, 1.59, 64);
  const ringMat = new THREE.MeshBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.rotation.x = -Math.PI / 2;
  ringMesh.position.y = 0.002;
  group.add(ringMesh);

  // Contact Shadow Plane directly beneath sneaker (y >= 0.004 to avoid Z-fighting)
  const contactTex = createContactShadowTexture();
  const contactGeo = new THREE.PlaneGeometry(3.1, 1.85);
  const contactMat = new THREE.MeshBasicMaterial({
    map: contactTex,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const contactMesh = new THREE.Mesh(contactGeo, contactMat);
  contactMesh.rotation.x = -Math.PI / 2;
  contactMesh.position.y = 0.005;
  group.add(contactMesh);

  const floorTexCache = new Map<StudioEnvironment, THREE.CanvasTexture>();

  function applyEnvironment(env: StudioEnvironment) {
    const cfg = ENV_PALETTES[env];
    const bgColor = new THREE.Color(cfg.bg);
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2(bgColor.getHex(), cfg.fogDensity);

    keyLight.color.set(cfg.keyColor);
    keyLight.intensity = cfg.keyIntensity;
    hemiLight.color.set(cfg.hemiSky);
    hemiLight.groundColor.set(cfg.hemiGround);
    hemiLight.intensity = cfg.hemiIntensity;
    rimLight.color.set(cfg.rimColor);
    rimLight.intensity = cfg.rimIntensity;

    let tex = floorTexCache.get(env);
    if (!tex) {
      tex = createEnvironmentFloorTexture(env, options.maxAnisotropy);
      floorTexCache.set(env, tex);
    }
    floorMat.map = tex;
    floorMat.roughness = cfg.floorRoughness;
    floorMat.metalness = cfg.floorMetalness;
    floorMat.needsUpdate = true;

    plinthMesh.visible = cfg.plinthVisible;
    ringMesh.visible = cfg.plinthVisible;
  }

  applyEnvironment('studio');

  return {
    group,
    applyEnvironment,
    dispose() {
      floorGeo.dispose();
      floorMat.dispose();
      plinthGeo.dispose();
      plinthMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      contactGeo.dispose();
      contactMat.dispose();
      contactTex.dispose();
      floorTexCache.forEach((t) => t.dispose());
    },
  };
}
