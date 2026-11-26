import * as THREE from 'three';
import type { MaterialFinish } from '../data/catalog';

export interface TextureBundle {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

const finishCache = new Map<string, TextureBundle>();

export function getFinishTextures(
  finish: MaterialFinish,
  maxAnisotropy: number
): TextureBundle {
  const key = `${finish}-${maxAnisotropy}`;
  const existing = finishCache.get(key);
  if (existing) return existing;

  const size = 256;
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  if (finish === 'leather') {
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = '#909090';
    rCtx.fillRect(0, 0, size, size);

    // Tumbled leather pebble cells
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 2400; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 1.5 + rand() * 3.5;
      const v = Math.floor(110 + rand() * 55);
      bCtx.fillStyle = `rgb(${v},${v},${v})`;
      bCtx.beginPath();
      bCtx.arc(x, y, r, 0, Math.PI * 2);
      bCtx.fill();

      const rv = Math.floor(115 + rand() * 40);
      rCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rCtx.beginPath();
      rCtx.arc(x, y, r, 0, Math.PI * 2);
      rCtx.fill();
    }
  } else if (finish === 'mesh') {
    bCtx.fillStyle = '#404040';
    bCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = '#c8c8c8';
    rCtx.fillRect(0, 0, size, size);

    const step = 12;
    for (let y = 0; y < size; y += step) {
      for (let x = 0; x < size; x += step) {
        const offset = (y / step) % 2 === 0 ? 0 : step * 0.5;
        bCtx.fillStyle = '#d4d4d4';
        bCtx.beginPath();
        bCtx.arc((x + offset) % size, y + step * 0.5, 3.2, 0, Math.PI * 2);
        bCtx.fill();

        bCtx.fillStyle = '#181818';
        bCtx.beginPath();
        bCtx.arc((x + offset) % size, y + step * 0.5, 1.5, 0, Math.PI * 2);
        bCtx.fill();
      }
    }
  } else if (finish === 'flyknit') {
    bCtx.fillStyle = '#686868';
    bCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = '#d8d8d8';
    rCtx.fillRect(0, 0, size, size);

    bCtx.lineWidth = 2;
    for (let y = 0; y < size; y += 8) {
      for (let x = 0; x < size; x += 10) {
        bCtx.strokeStyle = (x + y) % 16 === 0 ? '#cfcfcf' : '#949494';
        bCtx.beginPath();
        bCtx.moveTo(x, y);
        bCtx.lineTo(x + 5, y + 6);
        bCtx.lineTo(x + 10, y);
        bCtx.stroke();
      }
    }
  } else if (finish === 'suede') {
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = '#e5e5e5';
    rCtx.fillRect(0, 0, size, size);

    let seed = 4242;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 6500; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const v = Math.floor(95 + rand() * 75);
      bCtx.fillStyle = `rgb(${v},${v},${v})`;
      bCtx.fillRect(x, y, 1.6, 1.6);
    }
  } else {
    // Carbon tech diagonal twill weave
    bCtx.fillStyle = '#303030';
    bCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = '#555555';
    rCtx.fillRect(0, 0, size, size);

    const cell = 16;
    for (let y = 0; y < size; y += cell) {
      for (let x = 0; x < size; x += cell) {
        const odd = ((x / cell + y / cell) & 1) === 0;
        bCtx.fillStyle = odd ? '#b8b8b8' : '#585858';
        bCtx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
        rCtx.fillStyle = odd ? '#383838' : '#787878';
        rCtx.fillRect(x, y, cell, cell);
      }
    }
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 4);
  bumpMap.anisotropy = maxAnisotropy;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(4, 4);
  roughnessMap.anisotropy = maxAnisotropy;

  const bundle = { bumpMap, roughnessMap };
  finishCache.set(key, bundle);
  return bundle;
}

export function createEnvironmentFloorTexture(
  kind: 'studio' | 'basketball' | 'running' | 'football' | 'lab',
  maxAnisotropy: number
): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  if (kind === 'basketball') {
    // Lacquered maple hardwood planks + center court key lines
    ctx.fillStyle = '#8b5a2b';
    ctx.fillRect(0, 0, size, size);
    const plankH = 32;
    let seed = 88;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let y = 0; y < size; y += plankH) {
      for (let x = 0; x < size; x += 128) {
        const tone = 0.86 + rand() * 0.25;
        const r = Math.min(255, Math.floor(155 * tone));
        const g = Math.min(255, Math.floor(104 * tone));
        const b = Math.min(255, Math.floor(54 * tone));
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(x, y, 127, plankH - 1);
      }
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, 175, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, size / 2);
    ctx.lineTo(size, size / 2);
    ctx.stroke();
  } else if (kind === 'running') {
    // Crimson Mondo track lanes
    ctx.fillStyle = '#6f1d23';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 6500; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.14)' : 'rgba(255,255,255,0.06)';
      ctx.fillRect(
        ((i * 73) % size),
        ((i * 137) % size),
        2,
        2
      );
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 5;
    for (let x = 128; x < size; x += 150) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
  } else if (kind === 'football') {
    // Striped emerald pitch turf
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#144524' : '#18542c';
      ctx.fillRect(0, (size / 8) * i, size, size / 8);
    }
    ctx.strokeStyle = 'rgba(245,245,245,0.8)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, 180, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, size / 2);
    ctx.lineTo(size, size / 2);
    ctx.stroke();
  } else if (kind === 'lab') {
    // Technical diagnostic grid
    ctx.fillStyle = '#0e1116';
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = 'rgba(148,163,184,0.16)';
    ctx.lineWidth = 1;
    for (let p = 0; p <= size; p += 64) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(225,29,72,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, 220, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Architectural obsidian studio floor with subtle brushed sheen
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      40,
      size / 2,
      size / 2,
      size * 0.5
    );
    grad.addColorStop(0, '#1c1c22');
    grad.addColorStop(0.55, '#0d0d11');
    grad.addColorStop(1, '#070709');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, 210, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    12,
    size / 2,
    size / 2,
    size * 0.48
  );
  grad.addColorStop(0, 'rgba(0,0,0,0.82)');
  grad.addColorStop(0.45, 'rgba(0,0,0,0.42)');
  grad.addColorStop(1, 'rgba(0,0,0,0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
