import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { TapeProduct } from '../data/tapes';

interface TapeRoll3DProps {
  tape: TapeProduct;
  size?: number;
  /** External rotation in radians (for scroll-scrubbed Hero roll or controlled orientation) */
  rotX?: number;
  rotY?: number;
  rotZ?: number;
  /** Enable interactive pointer drag-to-rotate with smooth inertia */
  draggable?: boolean;
  /** Optional click callback (fires only on click, not drag) */
  onClick?: () => void;
  className?: string;
}

function buildRetailLabelTexture(tape: TapeProduct): THREE.CanvasTexture {
  const dim = 512;
  const canvas = document.createElement('canvas');
  canvas.width = dim;
  canvas.height = dim;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const cx = dim / 2;
  const cy = dim / 2;
  const outerR = dim * 0.49;
  const innerR = dim * 0.295;

  ctx.clearRect(0, 0, dim, dim);

  // Outer tape coil ring
  const coilGrad = ctx.createRadialGradient(cx - 40, cy - 45, innerR, cx, cy, outerR);
  coilGrad.addColorStop(0, tape.colors.rollOuter);
  coilGrad.addColorStop(0.75, tape.colors.rollFace);
  coilGrad.addColorStop(1, tape.colors.rollOuter);

  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2, true);
  ctx.fillStyle = coilGrad;
  ctx.fill();

  // Subtle concentric wound-tape micro-lines
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.08)';
  ctx.lineWidth = 1.5;
  for (let r = innerR + 12; r < outerR - 4; r += 9) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Printed retail collar ring
  const labelOuterR = outerR - 14;
  const labelInnerR = innerR + 8;
  ctx.beginPath();
  ctx.arc(cx, cy, labelOuterR, 0, Math.PI * 2);
  ctx.arc(cx, cy, labelInnerR, 0, Math.PI * 2, true);
  ctx.fillStyle = tape.colors.rollFooterColor || '#FFFFFF';
  ctx.fill();

  // Inner bright color accent band
  ctx.beginPath();
  ctx.arc(cx, cy, labelOuterR - 22, 0, Math.PI * 2);
  ctx.arc(cx, cy, labelInnerR + 16, 0, Math.PI * 2, true);
  ctx.fillStyle = tape.colors.rollFace;
  ctx.fill();

  ctx.strokeStyle = 'rgba(0, 57, 0, 0.18)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, labelOuterR, 0, Math.PI * 2);
  ctx.stroke();

  const drawArcText = (
    text: string,
    radius: number,
    centerAngle: number,
    charStep: number,
    font: string,
    color: string,
    flip = false
  ) => {
    ctx.save();
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const startAngle = centerAngle - ((text.length - 1) * charStep) / 2;
    for (let i = 0; i < text.length; i++) {
      const a = startAngle + i * charStep;
      ctx.save();
      ctx.translate(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
      ctx.rotate(flip ? a - Math.PI / 2 : a + Math.PI / 2);
      ctx.fillText(text[i], 0, 0);
      ctx.restore();
    }
    ctx.restore();
  };

  drawArcText(
    'SWEETTAPE',
    (labelOuterR + labelInnerR) / 2,
    -Math.PI / 2,
    0.165,
    '900 30px "Barlow Condensed", sans-serif',
    tape.colors.rollInk
  );

  drawArcText(
    tape.shortLabel.toUpperCase(),
    (labelOuterR + labelInnerR) / 2,
    Math.PI / 2,
    -0.12,
    '800 22px "Barlow Condensed", sans-serif',
    tape.colors.rollInk,
    true
  );

  // Small barcode stamp on lower left of ring
  ctx.save();
  ctx.translate(cx - 122, cy + 124);
  ctx.rotate(0.75);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(-26, -12, 52, 24);
  ctx.fillStyle = '#141414';
  for (let bx = -22; bx <= 20; bx += 4) {
    ctx.fillRect(bx, -8, bx % 8 === 0 ? 2.5 : 1.3, 16);
  }
  ctx.restore();

  ctx.beginPath();
  ctx.arc(cx, cy, innerR + 4, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 6;
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function buildSideTapeTexture(tape: TapeProduct): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = tape.colors.rollOuter;
    ctx.fillRect(0, 0, 512, 128);

    const sheen = ctx.createLinearGradient(0, 0, 0, 128);
    sheen.addColorStop(0, 'rgba(255,255,255,0.24)');
    sheen.addColorStop(0.25, 'rgba(255,255,255,0.04)');
    sheen.addColorStop(0.55, 'rgba(0,0,0,0.06)');
    sheen.addColorStop(0.85, 'rgba(255,255,255,0.16)');
    sheen.addColorStop(1, 'rgba(0,0,0,0.14)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, 512, 128);

    if (tape.id === 'cloth') {
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 1;
      for (let x = 0; x < 512; x += 6) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 128);
        ctx.stroke();
      }
      for (let y = 0; y < 128; y += 6) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(512, y);
        ctx.stroke();
      }
    }

    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.fillRect(240, 0, 3, 128);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(243, 0, 2, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural PBR 3D SweetTape Roll rendered with a single persistent Three.js WebGLRenderer + RoomEnvironment.
 * Swaps textures/materials in-place when `tape` changes (zero WebGL context teardown or PMREM stalls).
 */
export const TapeRoll3D: React.FC<TapeRoll3DProps> = ({
  tape,
  size = 320,
  rotX = 0.28,
  rotY = -0.35,
  rotZ = 0,
  draggable = false,
  onClick,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const externalRotRef = useRef({ x: rotX, y: rotY, z: rotZ });
  const onClickRef = useRef(onClick);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const applyTapeRef = useRef<((nextTape: TapeProduct, animateSpin: boolean) => void) | null>(null);

  externalRotRef.current = { x: rotX, y: rotY, z: rotZ };
  onClickRef.current = onClick;

  // Update external scroll-driven rotation without touching WebGL resources
  useEffect(() => {
    requestRenderRef.current?.();
  }, [rotX, rotY, rotZ]);

  // Swap textures & PBR finish in-place when tape product changes
  useEffect(() => {
    applyTapeRef.current?.(tape, true);
  }, [tape]);

  // Initialize persistent WebGL scene once per size/draggable lifecycle
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(canvas);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const gl = renderer.getContext();
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = debugInfo ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)) : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|Software/i.test(rendererStr);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSoftwareGl ? 1 : 2));
    renderer.setSize(size, size, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0, 5.2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    scene.add(new THREE.HemisphereLight(0xffffff, 0x163816, 0.95));
    const keyLight = new THREE.DirectionalLight(0xfffcf2, 1.35);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xb6fe00, 0.55);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    const outerR = 1.42;
    const innerR = 0.84;
    const halfW = 0.44;
    const bevel = 0.035;
    const radialSegs = isSoftwareGl ? 36 : 56;

    const rollGroup = new THREE.Group();
    scene.add(rollGroup);

    const outerGeo = new THREE.CylinderGeometry(outerR, outerR, halfW * 2, radialSegs, 1, true);
    outerGeo.rotateX(Math.PI / 2);
    const outerMat = new THREE.MeshPhysicalMaterial({
      roughness: 0.4,
      metalness: 0.02,
      clearcoat: 0.4,
      clearcoatRoughness: 0.25,
    });
    rollGroup.add(new THREE.Mesh(outerGeo, outerMat));

    const coreGeo = new THREE.CylinderGeometry(innerR, innerR, halfW * 2 + 0.02, radialSegs, 1, true);
    coreGeo.rotateX(Math.PI / 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#C79F73'),
      roughness: 0.88,
      metalness: 0.0,
      side: THREE.DoubleSide,
    });
    rollGroup.add(new THREE.Mesh(coreGeo, coreMat));

    const makeFaceRing = (zPos: number, flipNormal: boolean) => {
      const ringGeo = new THREE.RingGeometry(innerR - 0.01, outerR + 0.004, radialSegs, 1);
      const pos = ringGeo.attributes.position;
      const uv = ringGeo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        uv.setXY(i, x / (outerR * 2) + 0.5, y / (outerR * 2) + 0.5);
      }
      uv.needsUpdate = true;

      const mat = new THREE.MeshStandardMaterial({
        transparent: true,
        roughness: 0.45,
        metalness: 0.03,
        side: THREE.FrontSide,
      });
      const mesh = new THREE.Mesh(ringGeo, mat);
      mesh.position.z = zPos;
      if (flipNormal) mesh.rotation.y = Math.PI;
      return { mesh, geo: ringGeo, mat };
    };

    const frontFace = makeFaceRing(halfW + 0.002, false);
    const backFace = makeFaceRing(-halfW - 0.002, true);
    rollGroup.add(frontFace.mesh, backFace.mesh);

    const bevelGeo = new THREE.TorusGeometry(outerR - bevel * 0.4, bevel, 10, radialSegs);
    const bevelMat = new THREE.MeshStandardMaterial({
      roughness: 0.4,
      metalness: 0.04,
    });
    const frontBevel = new THREE.Mesh(bevelGeo, bevelMat);
    frontBevel.position.z = halfW - bevel * 0.4;
    const backBevel = new THREE.Mesh(bevelGeo, bevelMat);
    backBevel.position.z = -halfW + bevel * 0.4;
    rollGroup.add(frontBevel, backBevel);

    let currentSideTex: THREE.CanvasTexture | null = null;
    let currentLabelTex: THREE.CanvasTexture | null = null;

    let dragRotX = 0;
    let dragRotY = 0;
    let velX = 0;
    let velY = 0;
    let isDragging = false;
    let pointerMovedDist = 0;
    let lastPX = 0;
    let lastPY = 0;
    let swapSpin = 0;

    let rafId = 0;
    let isDisposed = false;

    const renderLoop = () => {
      if (isDisposed) return;
      rafId = 0;

      if (Math.abs(swapSpin) > 0.01) {
        swapSpin *= isSoftwareGl ? 0.55 : 0.82;
      } else {
        swapSpin = 0;
      }

      if (!isDragging && (Math.abs(velX) > 0.001 || Math.abs(velY) > 0.001)) {
        dragRotY += velX;
        dragRotX = Math.max(-1.05, Math.min(1.05, dragRotX + velY));
        velX *= 0.9;
        velY *= 0.9;
      } else if (!isDragging) {
        velX = 0;
        velY = 0;
      }

      rollGroup.rotation.set(
        externalRotRef.current.x + dragRotX,
        externalRotRef.current.y + dragRotY + swapSpin,
        externalRotRef.current.z
      );

      renderer.render(scene, camera);

      const stillMoving =
        isDragging ||
        Math.abs(swapSpin) > 0.01 ||
        Math.abs(velX) > 0.001 ||
        Math.abs(velY) > 0.001;

      if (stillMoving) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    const requestRender = () => {
      if (isDisposed) return;
      if (!rafId) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };
    requestRenderRef.current = requestRender;

    const applyTape = (nextTape: TapeProduct, animateSpin: boolean) => {
      const isGlossy =
        nextTape.id === 'opp' || nextTape.id === 'opp-quiet' || nextTape.id === 'stationery';
      const isMatte = nextTape.id === 'masking' || nextTape.id === 'double';

      const nextSideTex = buildSideTapeTexture(nextTape);
      const nextLabelTex = buildRetailLabelTexture(nextTape);

      outerMat.map = nextSideTex;
      outerMat.roughness = isGlossy ? 0.18 : isMatte ? 0.72 : 0.48;
      outerMat.clearcoat = isGlossy ? 0.85 : 0.18;
      outerMat.clearcoatRoughness = isGlossy ? 0.14 : 0.45;
      outerMat.envMapIntensity = isGlossy ? 1.15 : 0.7;
      outerMat.needsUpdate = true;

      frontFace.mat.map = nextLabelTex;
      frontFace.mat.roughness = isGlossy ? 0.32 : 0.62;
      frontFace.mat.needsUpdate = true;

      backFace.mat.map = nextLabelTex;
      backFace.mat.roughness = isGlossy ? 0.32 : 0.62;
      backFace.mat.needsUpdate = true;

      bevelMat.color.set(nextTape.colors.rollOuter);
      bevelMat.roughness = isGlossy ? 0.2 : 0.65;
      bevelMat.needsUpdate = true;

      currentSideTex?.dispose();
      currentLabelTex?.dispose();
      currentSideTex = nextSideTex;
      currentLabelTex = nextLabelTex;

      if (animateSpin && draggable) {
        swapSpin = -0.85;
      }
      requestRender();
    };
    applyTapeRef.current = applyTape;

    // Apply initial tape synchronously on mount
    applyTape(tape, false);

    const onPointerDown = (e: PointerEvent) => {
      if (!draggable) return;
      isDragging = true;
      pointerMovedDist = 0;
      lastPX = e.clientX;
      lastPY = e.clientY;
      velX = 0;
      velY = 0;
      container.setPointerCapture?.(e.pointerId);
      requestRender();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!draggable || !isDragging) return;
      const dx = e.clientX - lastPX;
      const dy = e.clientY - lastPY;
      lastPX = e.clientX;
      lastPY = e.clientY;
      pointerMovedDist += Math.hypot(dx, dy);
      dragRotY += dx * 0.014;
      dragRotX = Math.max(-1.05, Math.min(1.05, dragRotX + dy * 0.011));
      velX = dx * 0.012;
      velY = dy * 0.008;
      requestRender();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!draggable || !isDragging) return;
      isDragging = false;
      container.releasePointerCapture?.(e.pointerId);
      if (pointerMovedDist < 7 && onClickRef.current) {
        onClickRef.current();
      }
      requestRender();
    };

    if (draggable) {
      container.addEventListener('pointerdown', onPointerDown);
      container.addEventListener('pointermove', onPointerMove);
      container.addEventListener('pointerup', onPointerUp);
      container.addEventListener('pointercancel', onPointerUp);
    }

    return () => {
      isDisposed = true;
      requestRenderRef.current = null;
      applyTapeRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      if (draggable) {
        container.removeEventListener('pointerdown', onPointerDown);
        container.removeEventListener('pointermove', onPointerMove);
        container.removeEventListener('pointerup', onPointerUp);
        container.removeEventListener('pointercancel', onPointerUp);
      }
      currentSideTex?.dispose();
      currentLabelTex?.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      frontFace.geo.dispose();
      frontFace.mat.dispose();
      backFace.geo.dispose();
      backFace.mat.dispose();
      bevelGeo.dispose();
      bevelMat.dispose();
      envRT.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size, draggable]);

  return (
    <div
      ref={containerRef}
      data-cursor={draggable ? 'grab' : undefined}
      style={{ width: size, height: size }}
      className={`relative select-none ${draggable ? 'cursor-grab active:cursor-grabbing touch-none' : ''} ${className}`}
    />
  );
};
