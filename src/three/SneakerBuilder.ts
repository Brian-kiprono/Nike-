import * as THREE from 'three';
import type {
  MaterialFinish,
  SneakerPalette,
  SneakerSilhouette,
} from '../data/catalog';
import { getFinishTextures } from './ProceduralTextures';

export interface SilhouetteSpec {
  collarHeight: number;
  midsoleThickness: number;
  toeSpring: number;
  heelExtend: number;
  hasAirWindow: boolean;
  hasForefootPods: boolean;
  hasCarbonPlate: boolean;
  hasCleats: boolean;
  swooshScale: number;
  highTop: boolean;
}

export const SILHOUETTE_SPECS: Record<SneakerSilhouette, SilhouetteSpec> = {
  jordan1: {
    collarHeight: 1.24,
    midsoleThickness: 0.22,
    toeSpring: 0.08,
    heelExtend: 0.04,
    hasAirWindow: false,
    hasForefootPods: false,
    hasCarbonPlate: false,
    hasCleats: false,
    swooshScale: 1.0,
    highTop: true,
  },
  airmax1: {
    collarHeight: 0.88,
    midsoleThickness: 0.30,
    toeSpring: 0.11,
    heelExtend: 0.08,
    hasAirWindow: true,
    hasForefootPods: false,
    hasCarbonPlate: false,
    hasCleats: false,
    swooshScale: 0.92,
    highTop: false,
  },
  af1: {
    collarHeight: 0.90,
    midsoleThickness: 0.29,
    toeSpring: 0.07,
    heelExtend: 0.03,
    hasAirWindow: false,
    hasForefootPods: false,
    hasCarbonPlate: false,
    hasCleats: false,
    swooshScale: 1.0,
    highTop: false,
  },
  dunk: {
    collarHeight: 0.86,
    midsoleThickness: 0.23,
    toeSpring: 0.08,
    heelExtend: 0.03,
    hasAirWindow: false,
    hasForefootPods: false,
    hasCarbonPlate: false,
    hasCleats: false,
    swooshScale: 0.96,
    highTop: false,
  },
  pegasus: {
    collarHeight: 0.84,
    midsoleThickness: 0.32,
    toeSpring: 0.15,
    heelExtend: 0.15,
    hasAirWindow: false,
    hasForefootPods: true,
    hasCarbonPlate: false,
    hasCleats: false,
    swooshScale: 1.05,
    highTop: false,
  },
  alphafly: {
    collarHeight: 0.80,
    midsoleThickness: 0.38,
    toeSpring: 0.19,
    heelExtend: 0.18,
    hasAirWindow: true,
    hasForefootPods: true,
    hasCarbonPlate: true,
    hasCleats: false,
    swooshScale: 1.12,
    highTop: false,
  },
  metcon: {
    collarHeight: 0.85,
    midsoleThickness: 0.26,
    toeSpring: 0.09,
    heelExtend: 0.07,
    hasAirWindow: false,
    hasForefootPods: false,
    hasCarbonPlate: true,
    hasCleats: false,
    swooshScale: 0.94,
    highTop: false,
  },
  mercurial: {
    collarHeight: 0.78,
    midsoleThickness: 0.14,
    toeSpring: 0.12,
    heelExtend: 0.04,
    hasAirWindow: false,
    hasForefootPods: true,
    hasCarbonPlate: true,
    hasCleats: true,
    swooshScale: 1.15,
    highTop: false,
  },
};

export interface SneakerHandle {
  root: THREE.Group;
  updatePalette: (palette: SneakerPalette) => void;
  setExplodeAmount: (amount: number) => void;
  highlightLayer: (layer: string | null) => void;
  dispose: () => void;
}

// Foot longitudinal profile helpers
function soleBaseY(u: number, spec: SilhouetteSpec): number {
  const heelLift = u < 0.12 ? Math.pow((0.12 - u) / 0.12, 2) * 0.05 : 0;
  const toeLift = u > 0.65 ? Math.pow((u - 0.65) / 0.35, 1.85) * spec.toeSpring : 0;
  return spec.midsoleThickness + heelLift + toeLift;
}

function footHalfWidth(u: number): { lateral: number; medial: number } {
  // u=0 heel, u=0.45 arch, u=0.72 ball, u=1.0 toe tip
  let base = 0.33;
  if (u < 0.15) {
    const t = u / 0.15;
    base = 0.08 + 0.26 * Math.sin((t * Math.PI) / 2);
  } else if (u < 0.45) {
    base = 0.34 - 0.02 * Math.sin(((u - 0.15) / 0.3) * Math.PI);
  } else if (u < 0.75) {
    const t = (u - 0.45) / 0.3;
    base = 0.34 + 0.11 * Math.sin((t * Math.PI) / 2);
  } else {
    const t = (u - 0.75) / 0.25;
    base = 0.45 * Math.cos((t * Math.PI) / 2.08) + 0.02;
  }
  // Slight anatomical asymmetry: lateral side slightly fuller through forefoot
  const latFactor = u > 0.45 ? 1.06 : 1.0;
  const medFactor = u > 0.35 && u < 0.65 ? 0.92 : 0.98;
  return {
    lateral: Math.max(0.02, base * latFactor),
    medial: Math.max(0.02, base * medFactor),
  };
}

function upperTopY(u: number, spec: SilhouetteSpec): number {
  const base = soleBaseY(u, spec);
  if (u < 0.24) {
    // Heel & ankle collar
    const dip = Math.sin((u / 0.24) * Math.PI) * 0.04;
    return spec.collarHeight - dip;
  }
  if (u < 0.56) {
    // Instep slope from collar to vamp
    const t = (u - 0.24) / 0.32;
    const smooth = t * t * (3 - 2 * t);
    const vampHeight = base + 0.34;
    return THREE.MathUtils.lerp(spec.collarHeight, vampHeight, smooth);
  }
  if (u < 0.85) {
    // Forefoot toe box
    const t = (u - 0.56) / 0.29;
    return base + 0.34 - t * 0.12;
  }
  // Toe tip dome down to mudguard
  const t = (u - 0.85) / 0.15;
  return base + 0.22 * (1 - t * 0.78);
}

function createLoftedGeometry(
  uSteps: number,
  vSteps: number,
  samplePoint: (u: number, vAngle: number, target: THREE.Vector3) => void
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const pt = new THREE.Vector3();
  for (let i = 0; i <= uSteps; i++) {
    const u = i / uSteps;
    for (let j = 0; j <= vSteps; j++) {
      const v = j / vSteps;
      const angle = v * Math.PI * 2;
      samplePoint(u, angle, pt);
      positions.push(pt.x, pt.y, pt.z);
      uvs.push(u * 2.4, v);
    }
  }

  const stride = vSteps + 1;
  for (let i = 0; i < uSteps; i++) {
    for (let j = 0; j < vSteps; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function createSwooshShape(scale: number): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.56 * scale, 0.22 * scale);
  s.bezierCurveTo(
    -0.36 * scale,
    -0.02 * scale,
    -0.08 * scale,
    -0.09 * scale,
    0.72 * scale,
    0.26 * scale
  );
  s.bezierCurveTo(
    0.05 * scale,
    -0.24 * scale,
    -0.44 * scale,
    -0.22 * scale,
    -0.64 * scale,
    0.06 * scale
  );
  s.bezierCurveTo(
    -0.69 * scale,
    0.13 * scale,
    -0.63 * scale,
    0.26 * scale,
    -0.56 * scale,
    0.22 * scale
  );
  return s;
}

function applyMaterialFinish(
  mat: THREE.MeshPhysicalMaterial,
  finish: MaterialFinish,
  maxAnisotropy: number,
  colorHex: string
) {
  const { bumpMap, roughnessMap } = getFinishTextures(finish, maxAnisotropy);
  mat.color.set(colorHex);
  mat.bumpMap = bumpMap;
  mat.roughnessMap = roughnessMap;

  if (finish === 'leather') {
    mat.roughness = 0.42;
    mat.metalness = 0.04;
    mat.bumpScale = 0.012;
    mat.sheen = 0.15;
    mat.clearcoat = 0.22;
    mat.clearcoatRoughness = 0.35;
  } else if (finish === 'mesh') {
    mat.roughness = 0.78;
    mat.metalness = 0.02;
    mat.bumpScale = 0.025;
    mat.sheen = 0.35;
    mat.clearcoat = 0.0;
  } else if (finish === 'flyknit') {
    mat.roughness = 0.85;
    mat.metalness = 0.02;
    mat.bumpScale = 0.028;
    mat.sheen = 0.65;
    mat.sheenRoughness = 0.75;
    mat.clearcoat = 0.0;
  } else if (finish === 'suede') {
    mat.roughness = 0.94;
    mat.metalness = 0.0;
    mat.bumpScale = 0.022;
    mat.sheen = 0.9;
    mat.sheenRoughness = 0.8;
    mat.clearcoat = 0.0;
  } else {
    // Carbon tech
    mat.roughness = 0.28;
    mat.metalness = 0.38;
    mat.bumpScale = 0.018;
    mat.sheen = 0.1;
    mat.clearcoat = 0.75;
    mat.clearcoatRoughness = 0.18;
  }
  mat.needsUpdate = true;
}

export function buildSneakerModel(
  silhouette: SneakerSilhouette,
  palette: SneakerPalette,
  options: { isSoftwareGl: boolean; maxAnisotropy: number }
): SneakerHandle {
  const spec = SILHOUETTE_SPECS[silhouette];
  const root = new THREE.Group();
  root.name = `sneaker-${silhouette}`;

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const trackGeom = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Materials
  const upperMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: palette.upper,
      roughness: 0.5,
      metalness: 0.04,
      side: THREE.DoubleSide,
    })
  );
  applyMaterialFinish(upperMat, palette.material, options.maxAnisotropy, palette.upper);

  const overlayMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: palette.overlay,
      roughness: 0.48,
      metalness: 0.05,
    })
  );
  applyMaterialFinish(
    overlayMat,
    palette.material === 'mesh' ? 'leather' : palette.material,
    options.maxAnisotropy,
    palette.overlay
  );

  const swooshMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: palette.swoosh,
      roughness: 0.32,
      metalness: 0.18,
      clearcoat: 0.45,
      clearcoatRoughness: 0.22,
    })
  );

  const midsoleMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: palette.midsole,
      roughness: 0.62,
      metalness: 0.02,
      bumpMap: getFinishTextures('suede', options.maxAnisotropy).bumpMap,
      bumpScale: 0.006,
    })
  );

  const outsoleMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: palette.outsole,
      roughness: 0.72,
      metalness: 0.06,
    })
  );

  const lacesMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: palette.laces,
      roughness: 0.85,
      metalness: 0.02,
      sheen: 0.5,
      bumpMap: getFinishTextures('flyknit', options.maxAnisotropy).bumpMap,
      bumpScale: 0.015,
    })
  );

  const collarInteriorMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#141418',
      roughness: 0.9,
      sheen: 0.85,
      sheenRoughness: 0.75,
    })
  );

  const eyeletMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#d4d4d8',
      roughness: 0.25,
      metalness: 0.88,
    })
  );

  const carbonMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#18181b',
      roughness: 0.26,
      metalness: 0.45,
      clearcoat: 0.85,
      clearcoatRoughness: 0.15,
      bumpMap: getFinishTextures('carbon', options.maxAnisotropy).bumpMap,
      bumpScale: 0.018,
    })
  );

  const airPodMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: palette.airPod,
      roughness: 0.08,
      metalness: 0.08,
      transmission: options.isSoftwareGl ? 0 : 0.78,
      transparent: true,
      opacity: options.isSoftwareGl ? 0.68 : 0.92,
      ior: 1.5,
      thickness: 0.35,
      clearcoat: 1.0,
      emissive: new THREE.Color(palette.airPod),
      emissiveIntensity: 0.16,
    })
  );

  // Sub-groups for exploded-view kinematics
  const upperGroup = new THREE.Group();
  const cageGroup = new THREE.Group();
  const cushioningGroup = new THREE.Group();
  const midsoleGroup = new THREE.Group();
  const outsoleGroup = new THREE.Group();

  upperGroup.userData.baseY = 0;
  cageGroup.userData.baseY = 0;
  cushioningGroup.userData.baseY = 0;
  midsoleGroup.userData.baseY = 0;
  outsoleGroup.userData.baseY = 0;

  root.add(outsoleGroup, midsoleGroup, cushioningGroup, upperGroup, cageGroup);

  // ------------------------------------------------------------------
  // 1. LOFTED ANATOMICAL UPPER LAST
  // ------------------------------------------------------------------
  const xStart = -1.16;
  const xEnd = 1.24;

  const upperGeom = trackGeom(
    createLoftedGeometry(42, 28, (u, angle, target) => {
      const x = THREE.MathUtils.lerp(xStart, xEnd, u);
      const base = soleBaseY(u, spec);
      const top = upperTopY(u, spec);
      const midY = (base + top) * 0.5;
      const halfH = (top - base) * 0.5;
      const { lateral, medial } = footHalfWidth(u);

      const sinA = Math.sin(angle);
      const cosA = Math.cos(angle);
      const halfZ = cosA >= 0 ? lateral : medial;

      // Sculpted sneaker cross-section: flat bottom, crisp sidewall, domed top
      let yNorm = sinA;
      if (sinA < 0) {
        yNorm = -Math.pow(Math.abs(sinA), 0.52);
      } else {
        yNorm = Math.pow(sinA, 0.85);
      }

      const zNorm = Math.sign(cosA) * Math.pow(Math.abs(cosA), 0.78);

      // Slight ankle collar pinch at top back
      const pinch = u < 0.25 && sinA > 0.3 ? 0.82 : 1.0;

      target.set(x, midY + yNorm * halfH, zNorm * halfZ * pinch);
    })
  );
  const upperMesh = new THREE.Mesh(upperGeom, upperMat);
  upperMesh.castShadow = true;
  upperMesh.receiveShadow = true;
  upperGroup.add(upperMesh);

  // ------------------------------------------------------------------
  // 2. ANKLE COLLAR PAD, INTERIOR SOCKLINER & TONGUE
  // ------------------------------------------------------------------
  const collarPoints: THREE.Vector3[] = [];
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    const theta = THREE.MathUtils.lerp(-Math.PI * 0.65, Math.PI * 0.65, t);
    const u = 0.04 + (1 - Math.abs(Math.sin(theta))) * 0.26;
    const x = THREE.MathUtils.lerp(xStart, xEnd, u);
    const y = upperTopY(u, spec) + 0.02;
    const { lateral, medial } = footHalfWidth(u);
    const z = Math.sin(theta) * ((theta >= 0 ? lateral : medial) * 0.78);
    collarPoints.push(new THREE.Vector3(x, y, z));
  }
  const collarCurve = new THREE.CatmullRomCurve3(collarPoints);
  const collarGeo = trackGeom(new THREE.TubeGeometry(collarCurve, 32, 0.055, 12, false));
  const collarMesh = new THREE.Mesh(collarGeo, collarInteriorMat);
  collarMesh.castShadow = true;
  upperGroup.add(collarMesh);

  // Interior sockliner disc recessed inside collar opening
  const linerGeo = trackGeom(new THREE.CylinderGeometry(0.24, 0.22, 0.14, 24));
  const linerMesh = new THREE.Mesh(linerGeo, collarInteriorMat);
  linerMesh.position.set(-0.74, spec.collarHeight - 0.1, 0);
  linerMesh.scale.set(1.55, 1, 0.92);
  upperGroup.add(linerMesh);

  // Sculpted Tongue emerging over instep
  const tongueShape = new THREE.Shape();
  tongueShape.moveTo(-0.22, 0);
  tongueShape.lineTo(0.22, 0);
  tongueShape.quadraticCurveTo(0.24, 0.42, 0.18, 0.56);
  tongueShape.quadraticCurveTo(0, 0.62, -0.18, 0.56);
  tongueShape.quadraticCurveTo(-0.24, 0.42, -0.22, 0);
  const tongueGeo = trackGeom(
    new THREE.ExtrudeGeometry(tongueShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.018,
      bevelSegments: 3,
    })
  );
  tongueGeo.center();
  const tongueMesh = new THREE.Mesh(tongueGeo, upperMat);
  tongueMesh.rotation.y = Math.PI / 2;
  tongueMesh.rotation.x = -0.68;
  tongueMesh.position.set(-0.34, spec.collarHeight - (spec.highTop ? 0.08 : 0.02), 0);
  tongueMesh.scale.set(0.92, spec.highTop ? 1.05 : 0.85, 1);
  tongueMesh.castShadow = true;
  upperGroup.add(tongueMesh);

  // Woven tongue brand patch
  const tagGeo = trackGeom(new THREE.BoxGeometry(0.03, 0.13, 0.18));
  const tagMesh = new THREE.Mesh(tagGeo, swooshMat);
  tagMesh.position.set(-0.24, spec.collarHeight + (spec.highTop ? 0.16 : 0.14), 0);
  tagMesh.rotation.z = 0.68;
  upperGroup.add(tagMesh);

  // ------------------------------------------------------------------
  // 3. MUDGUARD / TOE WRAP & MOLDED HEEL COUNTER (OVERLAY GROUP)
  // ------------------------------------------------------------------
  const mudguardGeom = trackGeom(
    createLoftedGeometry(34, 18, (u, angle, target) => {
      const mappedU = THREE.MathUtils.lerp(0.55, 1.0, u);
      const x = THREE.MathUtils.lerp(xStart, xEnd, mappedU);
      const base = soleBaseY(mappedU, spec) - 0.01;
      const top = base + 0.18 * (1 - u * 0.28);
      const midY = (base + top) * 0.5;
      const halfH = (top - base) * 0.5;
      const { lateral, medial } = footHalfWidth(mappedU);
      const sinA = Math.sin(angle);
      const cosA = Math.cos(angle);
      const halfZ = (cosA >= 0 ? lateral : medial) * 1.045;
      target.set(
        x,
        midY + sinA * halfH,
        Math.sign(cosA) * Math.pow(Math.abs(cosA), 0.78) * halfZ
      );
    })
  );
  const mudguardMesh = new THREE.Mesh(mudguardGeom, overlayMat);
  mudguardMesh.castShadow = true;
  mudguardMesh.receiveShadow = true;
  cageGroup.add(mudguardMesh);

  // Molded Heel Counter
  const heelGeom = trackGeom(
    createLoftedGeometry(16, 18, (u, angle, target) => {
      const mappedU = THREE.MathUtils.lerp(0.0, 0.25, u);
      const x = THREE.MathUtils.lerp(xStart - 0.02, xEnd, mappedU);
      const base = soleBaseY(mappedU, spec) - 0.01;
      const top = upperTopY(mappedU, spec) * (spec.highTop ? 0.76 : 0.88);
      const midY = (base + top) * 0.5;
      const halfH = (top - base) * 0.5;
      const { lateral, medial } = footHalfWidth(mappedU);
      const sinA = Math.sin(angle);
      const cosA = Math.cos(angle);
      const halfZ = (cosA >= 0 ? lateral : medial) * 1.055;
      target.set(
        x,
        midY + sinA * halfH,
        Math.sign(cosA) * Math.pow(Math.abs(cosA), 0.8) * halfZ
      );
    })
  );
  const heelMesh = new THREE.Mesh(heelGeom, overlayMat);
  heelMesh.castShadow = true;
  cageGroup.add(heelMesh);

  // High-top ankle strap overlay for Jordan 1
  if (spec.highTop) {
    const collarWrapGeo = trackGeom(new THREE.TorusGeometry(0.32, 0.055, 12, 28));
    const collarWrap = new THREE.Mesh(collarWrapGeo, overlayMat);
    collarWrap.rotation.x = Math.PI / 2;
    collarWrap.scale.set(1.22, 0.92, 1.15);
    collarWrap.position.set(-0.76, spec.collarHeight - 0.14, 0);
    collarWrap.castShadow = true;
    cageGroup.add(collarWrap);
  }

  // ------------------------------------------------------------------
  // 4. SIGNATURE SWOOSHES (LATERAL & MEDIAL) + METALLIC EYELETS + LACES
  // ------------------------------------------------------------------
  const swooshShape = createSwooshShape(spec.swooshScale);
  const swooshGeo = trackGeom(
    new THREE.ExtrudeGeometry(swooshShape, {
      depth: 0.025,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 3,
    })
  );
  swooshGeo.center();

  const latSwoosh = new THREE.Mesh(swooshGeo, swooshMat);
  latSwoosh.position.set(-0.08, soleBaseY(0.45, spec) + 0.25, 0.38);
  latSwoosh.rotation.set(0.06, -0.14, 0.04);
  latSwoosh.castShadow = true;
  cageGroup.add(latSwoosh);

  const medSwoosh = new THREE.Mesh(swooshGeo, swooshMat);
  medSwoosh.position.set(-0.08, soleBaseY(0.45, spec) + 0.25, -0.36);
  medSwoosh.rotation.set(-0.06, Math.PI + 0.14, -0.04);
  medSwoosh.scale.set(-1, 1, 1);
  medSwoosh.castShadow = true;
  cageGroup.add(medSwoosh);

  // Metallic Eyelets & Crisscross Woven Laces
  const eyeletCount = 6;
  const eyeletGeo = trackGeom(new THREE.TorusGeometry(0.022, 0.007, 8, 16));
  const eyeletInst = new THREE.InstancedMesh(eyeletGeo, eyeletMat, eyeletCount * 2);
  const dummy = new THREE.Object3D();
  const leftEyelets: THREE.Vector3[] = [];
  const rightEyelets: THREE.Vector3[] = [];

  for (let i = 0; i < eyeletCount; i++) {
    const t = i / (eyeletCount - 1);
    const u = THREE.MathUtils.lerp(0.28, 0.62, t);
    const x = THREE.MathUtils.lerp(xStart, xEnd, u);
    const y = upperTopY(u, spec) - 0.015;
    const zOffset = THREE.MathUtils.lerp(0.21, 0.16, t);

    const pL = new THREE.Vector3(x, y, zOffset);
    const pR = new THREE.Vector3(x, y, -zOffset);
    leftEyelets.push(pL);
    rightEyelets.push(pR);

    dummy.position.copy(pL);
    dummy.rotation.set(Math.PI / 2 - 0.55, 0, 0);
    dummy.updateMatrix();
    eyeletInst.setMatrixAt(i * 2, dummy.matrix);

    dummy.position.copy(pR);
    dummy.rotation.set(-(Math.PI / 2 - 0.55), 0, 0);
    dummy.updateMatrix();
    eyeletInst.setMatrixAt(i * 2 + 1, dummy.matrix);
  }
  eyeletInst.instanceMatrix.needsUpdate = true;
  eyeletInst.computeBoundingSphere();
  cageGroup.add(eyeletInst);

  // Crisscross laces via TubeGeometry
  for (let i = 0; i < eyeletCount - 1; i++) {
    const p1 = leftEyelets[i];
    const p2 = rightEyelets[i + 1];
    const mid1 = p1.clone().lerp(p2, 0.5).add(new THREE.Vector3(0, 0.032, 0));
    const curve1 = new THREE.CatmullRomCurve3([p1, mid1, p2]);
    const laceGeo1 = trackGeom(new THREE.TubeGeometry(curve1, 10, 0.014, 7, false));
    const lace1 = new THREE.Mesh(laceGeo1, lacesMat);
    lace1.castShadow = true;
    cageGroup.add(lace1);

    const q1 = rightEyelets[i];
    const q2 = leftEyelets[i + 1];
    const mid2 = q1.clone().lerp(q2, 0.5).add(new THREE.Vector3(0, 0.022, 0));
    const curve2 = new THREE.CatmullRomCurve3([q1, mid2, q2]);
    const laceGeo2 = trackGeom(new THREE.TubeGeometry(curve2, 10, 0.014, 7, false));
    const lace2 = new THREE.Mesh(laceGeo2, lacesMat);
    lace2.castShadow = true;
    cageGroup.add(lace2);
  }

  // Top lace knot & dual loops
  const knotAnchor = leftEyelets[0].clone().lerp(rightEyelets[0], 0.5).add(new THREE.Vector3(-0.04, 0.04, 0));
  const bowLoopL = new THREE.CatmullRomCurve3([
    knotAnchor,
    knotAnchor.clone().add(new THREE.Vector3(-0.12, 0.07, 0.14)),
    knotAnchor.clone().add(new THREE.Vector3(-0.04, 0.01, 0.19)),
    knotAnchor,
  ]);
  const bowLoopR = new THREE.CatmullRomCurve3([
    knotAnchor,
    knotAnchor.clone().add(new THREE.Vector3(-0.12, 0.07, -0.14)),
    knotAnchor.clone().add(new THREE.Vector3(-0.04, 0.01, -0.19)),
    knotAnchor,
  ]);
  cageGroup.add(
    new THREE.Mesh(trackGeom(new THREE.TubeGeometry(bowLoopL, 14, 0.014, 7, true)), lacesMat),
    new THREE.Mesh(trackGeom(new THREE.TubeGeometry(bowLoopR, 14, 0.014, 7, true)), lacesMat)
  );

  // ------------------------------------------------------------------
  // 5. CUSHIONING & CARBON FLYPLATE CORE (EXPLODED VIEW HERO LAYER)
  // ------------------------------------------------------------------
  if (spec.hasCarbonPlate || silhouette === 'alphafly' || silhouette === 'pegasus') {
    const platePts: THREE.Vector3[] = [];
    for (let i = 0; i <= 14; i++) {
      const u = THREE.MathUtils.lerp(0.08, 0.94, i / 14);
      const x = THREE.MathUtils.lerp(xStart, xEnd, u);
      const y = soleBaseY(u, spec) - spec.midsoleThickness * 0.38;
      platePts.push(new THREE.Vector3(x, y, 0));
    }
    const plateCurve = new THREE.CatmullRomCurve3(platePts);
    const plateGeo = trackGeom(new THREE.TubeGeometry(plateCurve, 28, 0.025, 8, false));
    const plateMesh = new THREE.Mesh(plateGeo, carbonMat);
    plateMesh.scale.set(1, 0.35, 11.5);
    plateMesh.castShadow = true;
    cushioningGroup.add(plateMesh);
  }

  // Heel Air / Visible Air Chamber
  const heelAirGeo = trackGeom(new THREE.CapsuleGeometry(0.11, 0.34, 8, 18));
  const heelAir = new THREE.Mesh(heelAirGeo, airPodMat);
  heelAir.rotation.z = Math.PI / 2;
  heelAir.position.set(-0.74, spec.midsoleThickness * 0.56, 0);
  heelAir.scale.set(0.85, 1.15, 2.5);
  cushioningGroup.add(heelAir);

  // Internal Air tensile pillars visible inside Air window
  const pillarGeo = trackGeom(new THREE.CylinderGeometry(0.016, 0.016, 0.14, 8));
  const pillarInst = new THREE.InstancedMesh(pillarGeo, eyeletMat, 6);
  for (let i = 0; i < 6; i++) {
    const px = -0.88 + i * 0.06;
    dummy.position.set(px, spec.midsoleThickness * 0.56, i % 2 === 0 ? 0.14 : -0.14);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    pillarInst.setMatrixAt(i, dummy.matrix);
  }
  pillarInst.instanceMatrix.needsUpdate = true;
  pillarInst.computeBoundingSphere();
  cushioningGroup.add(pillarInst);

  // Dual Forefoot Air Zoom Pods (for Alphafly / Pegasus / Mercurial)
  if (spec.hasForefootPods) {
    const podGeo = trackGeom(new THREE.CylinderGeometry(0.14, 0.14, 0.11, 20));
    const podL = new THREE.Mesh(podGeo, airPodMat);
    podL.position.set(0.56, spec.midsoleThickness * 0.58, 0.18);
    const podR = new THREE.Mesh(podGeo, airPodMat);
    podR.position.set(0.56, spec.midsoleThickness * 0.58, -0.18);
    cushioningGroup.add(podL, podR);
  }

  // ------------------------------------------------------------------
  // 6. SCULPTED FOAM MIDSOLE
  // ------------------------------------------------------------------
  const midsoleGeom = trackGeom(
    createLoftedGeometry(40, 22, (u, angle, target) => {
      const x = THREE.MathUtils.lerp(xStart - spec.heelExtend, xEnd + 0.03, u);
      const topY = soleBaseY(u, spec) + 0.015;
      const bottomY = Math.max(0.035, topY - spec.midsoleThickness);
      const midY = (topY + bottomY) * 0.5;
      const halfH = (topY - bottomY) * 0.5;
      const { lateral, medial } = footHalfWidth(u);
      const sinA = Math.sin(angle);
      const cosA = Math.cos(angle);
      // Slight sculpted flare on modern runners
      const flare = spec.midsoleThickness > 0.28 ? 1.12 : 1.07;
      const halfZ = (cosA >= 0 ? lateral : medial) * flare;

      // Carve subtle lateral Air window recess on Air Max 1 / Alphafly
      let zScale = 1.0;
      if (spec.hasAirWindow && u > 0.1 && u < 0.34 && Math.abs(sinA) < 0.55) {
        zScale = 0.72;
      }

      target.set(
        x,
        midY + Math.sign(sinA) * Math.pow(Math.abs(sinA), 0.55) * halfH,
        Math.sign(cosA) * Math.pow(Math.abs(cosA), 0.72) * halfZ * zScale
      );
    })
  );
  const midsoleMesh = new THREE.Mesh(midsoleGeom, midsoleMat);
  midsoleMesh.castShadow = true;
  midsoleMesh.receiveShadow = true;
  midsoleGroup.add(midsoleMesh);

  // ------------------------------------------------------------------
  // 7. RUBBER OUTSOLE & INSTANCED TREAD LUGS / CLEATS
  // ------------------------------------------------------------------
  const outsoleGeom = trackGeom(
    createLoftedGeometry(38, 18, (u, angle, target) => {
      const x = THREE.MathUtils.lerp(xStart - spec.heelExtend * 0.85, xEnd + 0.03, u);
      const topY = Math.max(0.05, soleBaseY(u, spec) - spec.midsoleThickness + 0.025);
      const bottomY = Math.max(0.0, topY - 0.065);
      const midY = (topY + bottomY) * 0.5;
      const halfH = (topY - bottomY) * 0.5;
      const { lateral, medial } = footHalfWidth(u);
      const sinA = Math.sin(angle);
      const cosA = Math.cos(angle);
      const halfZ = (cosA >= 0 ? lateral : medial) * 1.09;
      target.set(
        x,
        midY + Math.sign(sinA) * Math.pow(Math.abs(sinA), 0.55) * halfH,
        Math.sign(cosA) * Math.pow(Math.abs(cosA), 0.72) * halfZ
      );
    })
  );
  const outsoleMesh = new THREE.Mesh(outsoleGeom, outsoleMat);
  outsoleMesh.castShadow = true;
  outsoleMesh.receiveShadow = true;
  outsoleGroup.add(outsoleMesh);

  // Waffle lugs or Mercurial Pitch Cleats
  const lugCount = spec.hasCleats ? 12 : 32;
  const lugGeo = trackGeom(
    spec.hasCleats
      ? new THREE.ConeGeometry(0.042, 0.13, 6)
      : new THREE.BoxGeometry(0.09, 0.035, 0.09)
  );
  const lugInst = new THREE.InstancedMesh(
    lugGeo,
    spec.hasCleats ? swooshMat : outsoleMat,
    lugCount
  );

  for (let i = 0; i < lugCount; i++) {
    const row = Math.floor(i / (spec.hasCleats ? 2 : 4));
    const col = i % (spec.hasCleats ? 2 : 4);
    const u = THREE.MathUtils.lerp(0.12, 0.9, row / (lugCount / (spec.hasCleats ? 2 : 4) - 1));
    const x = THREE.MathUtils.lerp(xStart, xEnd, u);
    const { lateral, medial } = footHalfWidth(u);
    const colNorm = spec.hasCleats ? (col === 0 ? -0.65 : 0.65) : (col - 1.5) / 1.8;
    const z = colNorm * (colNorm >= 0 ? lateral : medial) * 0.85;
    const y = Math.max(0.0, soleBaseY(u, spec) - spec.midsoleThickness - (spec.hasCleats ? 0.05 : 0.02));

    dummy.position.set(x, y, z);
    dummy.rotation.set(spec.hasCleats ? Math.PI : 0, 0, 0);
    dummy.updateMatrix();
    lugInst.setMatrixAt(i, dummy.matrix);
  }
  lugInst.instanceMatrix.needsUpdate = true;
  lugInst.computeBoundingSphere();
  outsoleGroup.add(lugInst);

  // Center pivot nicely above ground y=0
  root.position.y = spec.hasCleats ? 0.12 : 0.02;

  return {
    root,
    updatePalette(newPalette: SneakerPalette) {
      applyMaterialFinish(
        upperMat,
        newPalette.material,
        options.maxAnisotropy,
        newPalette.upper
      );
      applyMaterialFinish(
        overlayMat,
        newPalette.material === 'mesh' ? 'leather' : newPalette.material,
        options.maxAnisotropy,
        newPalette.overlay
      );
      swooshMat.color.set(newPalette.swoosh);
      midsoleMat.color.set(newPalette.midsole);
      outsoleMat.color.set(newPalette.outsole);
      lacesMat.color.set(newPalette.laces);
      airPodMat.color.set(newPalette.airPod);
      airPodMat.emissive.set(newPalette.airPod);
    },
    setExplodeAmount(amount: number) {
      const t = THREE.MathUtils.clamp(amount, 0, 1);
      cageGroup.position.y = t * 0.85;
      upperGroup.position.y = t * 0.42;
      cushioningGroup.position.y = t * 0.08;
      midsoleGroup.position.y = -t * 0.24;
      outsoleGroup.position.y = -t * 0.56;
    },
    highlightLayer(layer: string | null) {
      const resetEmissive = (mat: THREE.MeshPhysicalMaterial | THREE.MeshStandardMaterial, baseHex = 0x000000, baseInt = 0) => {
        mat.emissive.setHex(baseHex);
        mat.emissiveIntensity = baseInt;
      };
      resetEmissive(upperMat);
      resetEmissive(overlayMat);
      resetEmissive(midsoleMat);
      resetEmissive(outsoleMat);
      airPodMat.emissive.set(palette.airPod);
      airPodMat.emissiveIntensity = 0.16;

      if (layer === 'upper') {
        upperMat.emissive.set('#e11d48');
        upperMat.emissiveIntensity = 0.22;
      } else if (layer === 'cushioning') {
        airPodMat.emissive.set('#fb7185');
        airPodMat.emissiveIntensity = 0.55;
        carbonMat.emissive.set('#e11d48');
        carbonMat.emissiveIntensity = 0.25;
      } else if (layer === 'midsole') {
        midsoleMat.emissive.set('#e11d48');
        midsoleMat.emissiveIntensity = 0.22;
      } else if (layer === 'outsole') {
        outsoleMat.emissive.set('#e11d48');
        outsoleMat.emissiveIntensity = 0.22;
      }
    },
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
