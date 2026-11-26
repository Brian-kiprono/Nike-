import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type {
  SneakerPalette,
  SneakerSilhouette,
  StudioEnvironment,
} from '../data/catalog';
import { createEnvironmentRig, type EnvironmentRig } from './Environments';
import { buildSneakerModel, type SneakerHandle } from './SneakerBuilder';

export type CameraPreset = 'threeQuarter' | 'profile' | 'heel' | 'top' | 'sole';

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  threeQuarter: { pos: [2.45, 1.35, 2.55], target: [0, 0.45, 0] },
  profile: { pos: [0.05, 0.65, 3.15], target: [0, 0.45, 0] },
  heel: { pos: [-2.65, 0.95, 1.45], target: [-0.35, 0.42, 0] },
  top: { pos: [0.25, 3.1, 0.85], target: [0, 0.35, 0] },
  sole: { pos: [0.35, -0.55, 2.75], target: [0, 0.25, 0] },
};

const _camDest = new THREE.Vector3();
const _targetDest = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export interface SneakerViewportRef {
  captureSnapshot: () => string | null;
  setCameraPreset: (preset: CameraPreset) => void;
}

interface SneakerViewportProps {
  silhouette: SneakerSilhouette;
  palette: SneakerPalette;
  environment?: StudioEnvironment;
  explodeAmount?: number;
  highlightLayer?: string | null;
  autoRotate?: boolean;
  cameraPreset?: CameraPreset;
  fallbackImage?: string;
  className?: string;
  ariaLabel?: string;
}

export const SneakerViewport = React.forwardRef<
  SneakerViewportRef,
  SneakerViewportProps
>(function SneakerViewport(
  {
    silhouette,
    palette,
    environment = 'studio',
    explodeAmount = 0,
    highlightLayer = null,
    autoRotate = true,
    cameraPreset = 'threeQuarter',
    fallbackImage,
    className = '',
    ariaLabel = 'Interactive 3D Nike Sneaker Viewport',
  },
  ref
) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);

  // Mutable state refs so React updates never tear down the WebGL context
  const stateRef = useRef({
    silhouette,
    palette,
    environment,
    explodeAmount,
    highlightLayer,
    autoRotate,
  });
  stateRef.current = {
    silhouette,
    palette,
    environment,
    explodeAmount,
    highlightLayer,
    autoRotate,
  };

  const sceneRefs = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    sneaker: SneakerHandle;
    envRig: EnvironmentRig;
    isSoftwareGl: boolean;
    maxAnisotropy: number;
    currentExplode: number;
    cameraTweenActive: boolean;
    activePreset: CameraPreset;
    requestRender: () => void;
    pointerX: number;
    pointerY: number;
  } | null>(null);

  useImperativeHandle(ref, () => ({
    captureSnapshot() {
      const ctx = sceneRefs.current;
      if (!ctx) return null;
      ctx.renderer.render(ctx.scene, ctx.camera);
      try {
        return ctx.renderer.domElement.toDataURL('image/png');
      } catch {
        return null;
      }
    },
    setCameraPreset(preset: CameraPreset) {
      const ctx = sceneRefs.current;
      if (!ctx) return;
      ctx.activePreset = preset;
      ctx.cameraTweenActive = true;
      ctx.requestRender();
    },
  }));

  // Initialize WebGL once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 240);
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-label', ariaLabel);

    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const onContextRestored = () => {
      setWebglError(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    const initialPreset = CAMERA_PRESETS[cameraPreset];
    camera.position.set(...initialPreset.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialPreset.target);
    controls.enablePan = false;
    controls.minDistance = 1.65;
    controls.maxDistance = 5.4;
    controls.minPolarAngle = 0.2;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.autoRotate = !isSoftwareGl && stateRef.current.autoRotate;
    controls.autoRotateSpeed = 1.05;

    const maxAnisotropy = Math.min(
      renderer.capabilities.getMaxAnisotropy() || 1,
      8
    );

    const envRig = createEnvironmentRig(scene, { isSoftwareGl, maxAnisotropy });
    envRig.applyEnvironment(stateRef.current.environment);

    let sneaker = buildSneakerModel(
      stateRef.current.silhouette,
      stateRef.current.palette,
      { isSoftwareGl, maxAnisotropy }
    );
    sneaker.setExplodeAmount(stateRef.current.explodeAmount);
    sneaker.highlightLayer(stateRef.current.highlightLayer);
    scene.add(sneaker.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    const clock = new THREE.Clock();

    const afterDraw = (cb: () => void) => {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const delta = Math.min(clock.getDelta(), 0.05);
        const ctx = sceneRefs.current;
        if (ctx) {
          // Smoothly damp explode layers
          if (Math.abs(ctx.currentExplode - stateRef.current.explodeAmount) > 0.001) {
            ctx.currentExplode = THREE.MathUtils.damp(
              ctx.currentExplode,
              stateRef.current.explodeAmount,
              7,
              delta
            );
            ctx.sneaker.setExplodeAmount(ctx.currentExplode);
            renderDirty = true;
          }

          // Smooth camera preset transition
          if (ctx.cameraTweenActive) {
            const p = CAMERA_PRESETS[ctx.activePreset];
            _camDest.set(p.pos[0], p.pos[1], p.pos[2]);
            _targetDest.set(p.target[0], p.target[1], p.target[2]);
            const alpha = 1 - Math.exp(-6 * delta);
            camera.position.lerp(_camDest, alpha);
            controls.target.lerp(_targetDest, alpha);
            if (
              camera.position.distanceTo(_camDest) < 0.015 &&
              controls.target.distanceTo(_targetDest) < 0.015
            ) {
              ctx.cameraTweenActive = false;
            } else {
              renderDirty = true;
            }
          }

          // Subtle cursor parallax on sneaker root
          ctx.sneaker.root.rotation.x = THREE.MathUtils.damp(
            ctx.sneaker.root.rotation.x,
            ctx.pointerY * 0.04,
            5,
            delta
          );
          ctx.sneaker.root.rotation.z = THREE.MathUtils.damp(
            ctx.sneaker.root.rotation.z,
            -ctx.pointerX * 0.03,
            5,
            delta
          );
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    };

    let isVisible = true;
    let tickActive = false;

    // Continuous smooth loop on GPU when autoRotate is active and visible
    const tick = () => {
      if (disposed || !isVisible) {
        tickActive = false;
        return;
      }
      const ctx = sceneRefs.current;
      if (!ctx) {
        tickActive = false;
        return;
      }

      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (!isSoftwareGl && stateRef.current.autoRotate && !prefersReduced) {
        tickActive = true;
        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;
        ctx.sneaker.root.position.y =
          (stateRef.current.silhouette === 'mercurial' ? 0.12 : 0.04) +
          Math.sin(elapsed * 1.4) * 0.025;

        if (Math.abs(ctx.currentExplode - stateRef.current.explodeAmount) > 0.001) {
          ctx.currentExplode = THREE.MathUtils.damp(
            ctx.currentExplode,
            stateRef.current.explodeAmount,
            7,
            delta
          );
          ctx.sneaker.setExplodeAmount(ctx.currentExplode);
        }

        if (ctx.cameraTweenActive) {
          const p = CAMERA_PRESETS[ctx.activePreset];
          _camDest.set(p.pos[0], p.pos[1], p.pos[2]);
          _targetDest.set(p.target[0], p.target[1], p.target[2]);
          const alpha = 1 - Math.exp(-6 * delta);
          camera.position.lerp(_camDest, alpha);
          controls.target.lerp(_targetDest, alpha);
          if (camera.position.distanceTo(_camDest) < 0.015) {
            ctx.cameraTweenActive = false;
          }
        }

        ctx.sneaker.root.rotation.x = THREE.MathUtils.damp(
          ctx.sneaker.root.rotation.x,
          ctx.pointerY * 0.045,
          5,
          delta
        );
        ctx.sneaker.root.rotation.z = THREE.MathUtils.damp(
          ctx.sneaker.root.rotation.z,
          -ctx.pointerX * 0.035,
          5,
          delta
        );

        controls.autoRotate = true;
        controls.update();
        renderer.render(scene, camera);
        frameId = requestAnimationFrame(tick);
      } else {
        tickActive = false;
        controls.autoRotate = false;
        requestRender();
      }
    };

    const ensureLoop = () => {
      if (!tickActive && !disposed && isVisible) {
        tick();
      }
    };

    sceneRefs.current = {
      renderer,
      scene,
      camera,
      controls,
      sneaker,
      envRig,
      isSoftwareGl,
      maxAnisotropy,
      currentExplode: stateRef.current.explodeAmount,
      cameraTweenActive: false,
      activePreset: cameraPreset,
      requestRender: () => {
        if (!isVisible) return;
        requestRender();
        if (!isSoftwareGl && stateRef.current.autoRotate) {
          ensureLoop();
        }
      },
      pointerX: 0,
      pointerY: 0,
    };

    const onControlStart = () => {
      if (sceneRefs.current) {
        sceneRefs.current.cameraTweenActive = false;
      }
    };
    const onControlChange = () => {
      if (isSoftwareGl || !stateRef.current.autoRotate) {
        requestRender();
      }
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!sceneRefs.current || rect.width === 0 || rect.height === 0) return;
      sceneRefs.current.pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      sceneRefs.current.pointerY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      if (isSoftwareGl || !stateRef.current.autoRotate) {
        requestRender();
      }
    };
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          clock.getDelta();
          tick();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    // Start render loop
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      sceneRefs.current?.sneaker.dispose();
      envRig.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneRefs.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // React to silhouette change (rebuild sneaker group cleanly)
  useEffect(() => {
    const ctx = sceneRefs.current;
    if (!ctx) return;
    ctx.scene.remove(ctx.sneaker.root);
    ctx.sneaker.dispose();

    const nextSneaker = buildSneakerModel(silhouette, palette, {
      isSoftwareGl: ctx.isSoftwareGl,
      maxAnisotropy: ctx.maxAnisotropy,
    });
    nextSneaker.setExplodeAmount(ctx.currentExplode);
    nextSneaker.highlightLayer(highlightLayer);
    ctx.scene.add(nextSneaker.root);
    ctx.sneaker = nextSneaker;
    ctx.requestRender();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [silhouette]);

  // React to palette/material changes instantaneously without geometry rebuild
  useEffect(() => {
    const ctx = sceneRefs.current;
    if (!ctx) return;
    ctx.sneaker.updatePalette(palette);
    ctx.requestRender();
  }, [palette]);

  // React to environment changes
  useEffect(() => {
    const ctx = sceneRefs.current;
    if (!ctx) return;
    ctx.envRig.applyEnvironment(environment);
    ctx.requestRender();
  }, [environment]);

  // React to explode slider or highlighted innovation layer
  useEffect(() => {
    const ctx = sceneRefs.current;
    if (!ctx) return;
    ctx.sneaker.highlightLayer(highlightLayer);
    ctx.requestRender();
  }, [explodeAmount, highlightLayer]);

  // React to camera preset changes
  useEffect(() => {
    const ctx = sceneRefs.current;
    if (!ctx) return;
    ctx.activePreset = cameraPreset;
    ctx.cameraTweenActive = true;
    ctx.requestRender();
  }, [cameraPreset]);

  // React to autoRotate changes
  useEffect(() => {
    const ctx = sceneRefs.current;
    if (!ctx) return;
    ctx.controls.autoRotate = !ctx.isSoftwareGl && autoRotate;
    ctx.requestRender();
  }, [autoRotate]);

  if (webglError) {
    return (
      <div
        className={`relative flex items-center justify-center bg-zinc-950 text-zinc-300 overflow-hidden ${className}`}
      >
        {fallbackImage ? (
          <img
            src={fallbackImage}
            alt={ariaLabel}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-80"
          />
        ) : (
          <div className="p-8 text-center">
            <p className="font-display text-2xl tracking-wide text-white">
              3D Studio Preview Unavailable
            </p>
            <p className="mt-2 text-sm text-zinc-400">
              Hardware WebGL context is unavailable on this display.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className={`relative w-full h-full touch-pan-y cursor-grab active:cursor-grabbing ${className}`}
    />
  );
});
