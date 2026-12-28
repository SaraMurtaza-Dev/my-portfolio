'use client';

import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const emptySubscribe = () => () => { };

export default function HeroVisual() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const anchorRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement | null>(null);

  // Scene & Group references
  const targetRotation = useRef({ x: 0.18, y: 0.22 });
  const currentRotation = useRef({ x: 0.18, y: 0.22 });
  const autoRotateSpeed = useRef(0.005);
  const progressRef = useRef(0);

  useEffect(() => {
    if (!mounted) return;

    const anchor = anchorRef.current;
    const container = canvasContainerRef.current;
    if (!anchor || !container) return;

    // Respect reduced motion preference: skip heavy canvas and ensure portrait is visible
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      const portraitImg = document.getElementById('about-portrait-image');
      if (portraitImg) portraitImg.style.opacity = '1';
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;

    // Scene
    const scene = new THREE.Scene();

    // Perspective Camera
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 9.6);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.0;
    container.appendChild(renderer.domElement);

    // Studio Environment for realistic metallic clearcoat reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const roomEnvironment = new RoomEnvironment();
    const envMap = pmremGenerator.fromScene(roomEnvironment, 0.04).texture;
    scene.environment = envMap;
    scene.environmentIntensity = 0.2;

    // Outer group to handle knot mesh rotation and hero anchor position
    const knotGroup = new THREE.Group();
    scene.add(knotGroup);

    // ─── 1. Solid Knot Mesh (Hero Section) ──────────────────────────
    const knotGeometry = new THREE.TorusKnotGeometry(1.48, 0.52, 260, 68, 2, 3);

    const solidMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F9A66C'),
      emissive: new THREE.Color('#F17A7E'),
      emissiveIntensity: 0.18,
      roughness: 0.20,
      metalness: 0.0,
      clearcoat: 0.7,
      clearcoatRoughness: 0.08,
      reflectivity: 0.65,
      sheen: 0.4,
      sheenColor: new THREE.Color('#FFC94B'),
      sheenRoughness: 0.25,
      ior: 1.48,
      transparent: true,
      opacity: 1.0,
    });

    const solidMesh = new THREE.Mesh(knotGeometry, solidMaterial);
    solidMesh.rotation.z = Math.PI / 2;
    knotGroup.add(solidMesh);

    // ─── 2. Particle Cloud Setup (Grid sampled for Portrait Morph) ──
    const GRID_W = 112;
    const GRID_H = 140;
    const particleCount = GRID_W * GRID_H; // 15,680 particles

    // Sample knot surface vertices for start positions
    const sampleKnotGeom = new THREE.TorusKnotGeometry(1.48, 0.52, 240, 65, 2, 3);
    sampleKnotGeom.rotateZ(Math.PI / 2);
    const knotPosAttr = sampleKnotGeom.attributes.position;
    const knotVertCount = knotPosAttr.count;

    const knotBasePositions = new Float32Array(particleCount * 3);
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const startColors = new Float32Array(particleCount * 3);
    const portraitColors = new Float32Array(particleCount * 3);

    const uCoords = new Float32Array(particleCount);
    const vCoords = new Float32Array(particleCount);
    const staggers = new Float32Array(particleCount);
    const curlPhases = new Float32Array(particleCount);
    const curlAmps = new Float32Array(particleCount);

    // Harmonized palette for hero knot particles matching user branding
    const brandPalette = [
      new THREE.Color('#F9A66C'),
      new THREE.Color('#FFC94B'),
      new THREE.Color('#F17A7E'),
      new THREE.Color('#4A6163'),
      new THREE.Color('#F9A66C'),
      new THREE.Color('#FFC94B'),
    ];

    // Initialize arrays
    for (let r = 0; r < GRID_H; r++) {
      for (let c = 0; c < GRID_W; c++) {
        const i = r * GRID_W + c;
        const i3 = i * 3;

        // Normalized UV on portrait card
        let u = (c + 0.5) / GRID_W;
        let v = (r + 0.5) / GRID_H;

        // Soft corner rounding for card rounded-2xl
        const Ru = 0.045;
        const Rv = 0.036;
        let cornerDx = 0;
        let cornerDy = 0;
        let inCorner = false;

        if (u < Ru && v < Rv) {
          cornerDx = (Ru - u) / Ru;
          cornerDy = (Rv - v) / Rv;
          inCorner = true;
        } else if (u > 1 - Ru && v < Rv) {
          cornerDx = (u - (1 - Ru)) / Ru;
          cornerDy = (Rv - v) / Rv;
          inCorner = true;
        } else if (u < Ru && v > 1 - Rv) {
          cornerDx = (Ru - u) / Ru;
          cornerDy = (v - (1 - Rv)) / Rv;
          inCorner = true;
        } else if (u > 1 - Ru && v > 1 - Rv) {
          cornerDx = (u - (1 - Ru)) / Ru;
          cornerDy = (v - (1 - Rv)) / Rv;
          inCorner = true;
        }

        if (inCorner) {
          const distSq = cornerDx * cornerDx + cornerDy * cornerDy;
          if (distSq > 1.0) {
            const scale = 1.0 / Math.sqrt(distSq);
            cornerDx *= scale;
            cornerDy *= scale;
            if (u < Ru) u = Ru - cornerDx * Ru;
            else if (u > 1 - Ru) u = 1 - Ru + cornerDx * Ru;
            if (v < Rv) v = Rv - cornerDy * Rv;
            else if (v > 1 - Rv) v = 1 - Rv + cornerDy * Rv;
          }
        }

        uCoords[i] = u;
        vCoords[i] = v;

        // Knot vertex index
        const vIdx = Math.floor((i / particleCount) * knotVertCount);
        const bx = knotPosAttr.getX(vIdx);
        const by = knotPosAttr.getY(vIdx);
        const bz = knotPosAttr.getZ(vIdx);

        knotBasePositions[i3] = bx;
        knotBasePositions[i3 + 1] = by;
        knotBasePositions[i3 + 2] = bz;

        particlePositions[i3] = bx;
        particlePositions[i3 + 1] = by;
        particlePositions[i3 + 2] = bz;

        // Initial brand palette color
        const col = brandPalette[i % brandPalette.length];
        startColors[i3] = col.r;
        startColors[i3 + 1] = col.g;
        startColors[i3 + 2] = col.b;

        particleColors[i3] = col.r;
        particleColors[i3 + 1] = col.g;
        particleColors[i3 + 2] = col.b;

        // Default neutral portrait color (overwritten on image load)
        portraitColors[i3] = 0.2;
        portraitColors[i3 + 1] = 0.15;
        portraitColors[i3 + 2] = 0.25;

        // Stagger wave: tightly calibrated so particles arrive together cleanly
        staggers[i] = (u * 0.07 + v * 0.07) + (((i * 1337) % 100) / 100) * 0.08;
        curlPhases[i] = (((i * 49157) % 1000) / 1000) * Math.PI * 2;
        curlAmps[i] = 0.5 + (((i * 28933) % 1000) / 1000) * 1.3;
      }
    }

    // ─── 3. Extract RGB Pixels from /portrait.jpg ───────────────────
    const loadPortraitPixels = () => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = '/portrait.jpg';

      const process = () => {
        try {
          const offCanvas = document.createElement('canvas');
          offCanvas.width = GRID_W;
          offCanvas.height = GRID_H;
          const ctx = offCanvas.getContext('2d', { willReadFrequently: true });
          if (!ctx) return;
          ctx.drawImage(img, 0, 0, GRID_W, GRID_H);
          const imgData = ctx.getImageData(0, 0, GRID_W, GRID_H);
          const data = imgData.data;

          for (let r = 0; r < GRID_H; r++) {
            for (let c = 0; c < GRID_W; c++) {
              const idx = r * GRID_W + c;
              const pIdx = idx * 4;

              // Normalized RGB
              portraitColors[idx * 3] = data[pIdx] / 255;
              portraitColors[idx * 3 + 1] = data[pIdx + 1] / 255;
              portraitColors[idx * 3 + 2] = data[pIdx + 2] / 255;
            }
          }
        } catch (e) {
          console.warn('Could not read portrait pixel buffer', e);
        }
      };

      if (img.complete && img.naturalWidth > 0) {
        process();
      } else {
        img.onload = process;
      }
    };

    loadPortraitPixels();

    // ─── 4. Particle Geometry & Material ────────────────────────────
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const createParticleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (!ctx) return new THREE.Texture();

      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.65, 'rgba(255, 255, 255, 0.95)');
      grad.addColorStop(0.9, 'rgba(255, 255, 255, 0.3)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(32, 32, 32, 0, Math.PI * 2);
      ctx.fill();

      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      return texture;
    };

    const particleTexture = createParticleTexture();

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.11,
      map: particleTexture,
      transparent: true,
      opacity: 0,
      vertexColors: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    // Particle system added to scene in world coordinates
    const particlePoints = new THREE.Points(particleGeometry, particleMaterial);
    particlePoints.visible = false;
    scene.add(particlePoints);

    // ─── 5. Lighting Setup ──────────────────────────────────────────
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x84cc16, 0.65);
    scene.add(hemiLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.85);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xf4fce3, 0.5);
    fillLight.position.set(-6, -2, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.6);
    rimLight.position.set(0, 6, -6);
    scene.add(rimLight);

    const frontPoint = new THREE.PointLight(0xffffff, 0.2, 25);
    frontPoint.position.set(0, 2, 6);
    scene.add(frontPoint);

    // ─── 6. Drag Interactions on Hero Anchor ────────────────────────
    let isDragging = false;
    let previousPointerPosition = { x: 0, y: 0 };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      previousPointerPosition = { x: e.clientX, y: e.clientY };
      anchor.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousPointerPosition.x;
      const deltaY = e.clientY - previousPointerPosition.y;

      targetRotation.current.y += deltaX * 0.007;
      targetRotation.current.x += deltaY * 0.007;

      previousPointerPosition = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      isDragging = false;
      try {
        anchor.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    };

    anchor.addEventListener('pointerdown', handlePointerDown);
    anchor.addEventListener('pointermove', handlePointerMove);
    anchor.addEventListener('pointerup', handlePointerUp);
    anchor.addEventListener('pointercancel', handlePointerUp);

    // ─── 7. Resize Handler ──────────────────────────────────────────
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      if (width === 0 || height === 0) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // ─── 8. Animation & Particle Morph Loop ─────────────────────────
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Scroll Progress Calculation
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const targetCardEl = document.getElementById('about-portrait-target');

      // Calibrated travel distance: 1 full comfortable scroll (approx 440px)
      const travelDist = Math.max(360, Math.min(500, window.innerHeight * 0.62));
      const targetProgress = Math.min(1.0, Math.max(0, scrollY / travelDist));

      // Asymptotic spring smoothing for liquid fluidity
      progressRef.current += (targetProgress - progressRef.current) * 0.09;
      const p = progressRef.current;

      // Rotation updates (continuous ambient spinning of knot)
      targetRotation.current.y += autoRotateSpeed.current;
      currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.07;
      currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.07;

      knotGroup.rotation.x = currentRotation.current.x;
      knotGroup.rotation.y = currentRotation.current.y;

      // Analytic Viewport Size at z = 0
      const vFovRad = (camera.fov * Math.PI) / 180;
      const visibleHeight = 2 * Math.tan(vFovRad / 2) * camera.position.z;
      const visibleWidth = visibleHeight * (width / height);

      // ── Calculate Hero Anchor Position in 3D Space ─────────────────
      let heroWorldX = 0;
      let heroWorldY = 0;
      let knotScale = 1.0;

      if (anchor) {
        const rect = anchor.getBoundingClientRect();
        const screenCenterX = rect.left + rect.width / 2;
        const screenCenterY = rect.top + rect.height / 2;

        const ndcX = (screenCenterX / width) * 2 - 1;
        const ndcY = -(screenCenterY / height) * 2 + 1;

        heroWorldX = ndcX * (visibleWidth / 2);
        heroWorldY = ndcY * (visibleHeight / 2);

        const anchorBoxHeightWorld = (rect.height / height) * visibleHeight;
        knotScale = (anchorBoxHeightWorld * 0.74) / 4.0;
        knotGroup.scale.setScalar(knotScale);
        knotGroup.position.set(heroWorldX, heroWorldY, 0);
      }

      // ── Calculate About Portrait Card Bounds in 3D Space ───────────
      let pWorldLeft = heroWorldX - 1.5;
      let pWorldTop = heroWorldY - 3.5;
      let pWorldW = 3.0;
      let pWorldH = -3.75;
      let isCardOffscreen = false;

      if (targetCardEl) {
        const tRect = targetCardEl.getBoundingClientRect();
        if (tRect.bottom < -60) {
          isCardOffscreen = true;
        }

        if (tRect.width > 0 && tRect.height > 0) {
          const leftNDC = (tRect.left / width) * 2 - 1;
          const rightNDC = (tRect.right / width) * 2 - 1;
          const topNDC = -(tRect.top / height) * 2 + 1;
          const bottomNDC = -(tRect.bottom / height) * 2 + 1;

          pWorldLeft = leftNDC * (visibleWidth / 2);
          const pWorldRight = rightNDC * (visibleWidth / 2);
          pWorldTop = topNDC * (visibleHeight / 2);
          const pWorldBottom = bottomNDC * (visibleHeight / 2);

          pWorldW = pWorldRight - pWorldLeft;
          pWorldH = pWorldBottom - pWorldTop; // negative since top > bottom in 3D Y
        }
      }

      // ── Crossfade Solid Knot & Particle Morph State ────────────────
      if (p < 0.015) {
        // Hero top: Solid 3D glossy knot fully opaque, particles idle
        solidMesh.visible = true;
        solidMaterial.opacity = 1.0;
        particlePoints.visible = false;
        particleMaterial.opacity = 0;
      } else if (p < 0.28) {
        // Disintegration phase: Solid knot dissolves, particle stream activates
        solidMesh.visible = true;
        const fade = 1.0 - (p - 0.015) / 0.265;
        solidMaterial.opacity = Math.max(0, fade);

        particlePoints.visible = true;
        particleMaterial.opacity = Math.min(0.95, (p - 0.015) / 0.12);
      } else {
        // Fully transitioned to particles
        solidMesh.visible = false;
        particlePoints.visible = !isCardOffscreen;

        if (isCardOffscreen) {
          particleMaterial.opacity = 0;
        } else if (p > 0.90) {
          // When portrait is assembled, crossfade high-res image while softening particles
          // to let the sharp photo shine through, leaving a subtle high-tech particle shimmer
          const fadeOut = (p - 0.90) / 0.10;
          particleMaterial.opacity = Math.max(0.22, 0.95 - fadeOut * 0.73);
        } else {
          particleMaterial.opacity = 0.95;
        }
      }

      // Dynamic particle size: broader stardust at knot (0.135), tight sharp dots on portrait (0.092)
      particleMaterial.size = Math.max(0.092, 0.135 - p * 0.043);

      // ── Crossfade High-Res Image in About Section ──────────────────
      const portraitImg = document.getElementById('about-portrait-image');
      if (portraitImg) {
        // As p approaches 1.0, seamlessly fade in crisp Next.js Image beneath the shimmering particles
        const imgOpacity = Math.max(0, Math.min(1, (p - 0.85) / 0.14));
        portraitImg.style.opacity = `${imgOpacity}`;
      }

      // ── Particle Morphing Calculation ──────────────────────────────
      if (particlePoints.visible) {
        const positions = particleGeometry.attributes.position.array as Float32Array;
        const colors = particleGeometry.attributes.color.array as Float32Array;
        const time = performance.now() * 0.0016;

        // Trigonometric values for knot 3D rotation
        const cosY = Math.cos(currentRotation.current.y);
        const sinY = Math.sin(currentRotation.current.y);
        const cosX = Math.cos(currentRotation.current.x);
        const sinX = Math.sin(currentRotation.current.x);

        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;

          // 1. Target World Coordinates on the Portrait Card
          const targetWorldX = pWorldLeft + uCoords[i] * pWorldW;
          const targetWorldY = pWorldTop + vCoords[i] * pWorldH;
          const targetWorldZ = 0;

          if (p >= 0.985) {
            // Once fully settled on the portrait card, lock cleanly onto pixel grid
            // with a microscopic living shimmer
            const settleJitter = Math.sin(time * 2.5 + curlPhases[i]) * 0.003;
            positions[i3] = targetWorldX + settleJitter;
            positions[i3 + 1] = targetWorldY + settleJitter;
            positions[i3 + 2] = targetWorldZ;

            colors[i3] = portraitColors[i3];
            colors[i3 + 1] = portraitColors[i3 + 1];
            colors[i3 + 2] = portraitColors[i3 + 2];
          } else {
            // Knot World Coordinates (rotating with hero group)
            const kX = knotBasePositions[i3];
            const kY = knotBasePositions[i3 + 1];
            const kZ = knotBasePositions[i3 + 2];

            const y1 = kY * cosX - kZ * sinX;
            const z1 = kY * sinX + kZ * cosX;
            const x2 = kX * cosY + z1 * sinY;
            const z2 = -kX * sinY + z1 * cosY;

            const startWorldX = heroWorldX + x2 * knotScale;
            const startWorldY = heroWorldY + y1 * knotScale;
            const startWorldZ = z2 * knotScale;

            // Staggered Interpolation Progress
            const stag = staggers[i];
            const localP = Math.min(1, Math.max(0, (p - stag) / (1 - stag)));
            const easedP = localP * localP * (3 - 2 * localP);

            // Vortex Spiral Curl Dynamics mid-flight (peaks at easedP = 0.5, zero at ends)
            const arc = Math.sin(localP * Math.PI);
            const angle = curlPhases[i] + easedP * 4.2 + time * 0.7;
            const curlR = arc * curlAmps[i] * 1.5;

            const swirlX = Math.cos(angle) * curlR;
            const swirlY = Math.sin(angle) * curlR * 0.5;
            const swirlZ = Math.sin(angle * 1.4 + curlPhases[i]) * curlR * 1.2;

            // Final Position
            positions[i3] = (1 - easedP) * startWorldX + easedP * targetWorldX + swirlX;
            positions[i3 + 1] = (1 - easedP) * startWorldY + easedP * targetWorldY + swirlY;
            positions[i3 + 2] = (1 - easedP) * startWorldZ + easedP * targetWorldZ + swirlZ;

            // Color Morphing (Violet/Lilac -> Sampled Portrait Pixel RGB)
            const sR = startColors[i3];
            const sG = startColors[i3 + 1];
            const sB = startColors[i3 + 2];

            const tR = portraitColors[i3];
            const tG = portraitColors[i3 + 1];
            const tB = portraitColors[i3 + 2];

            colors[i3] = (1 - easedP) * sR + easedP * tR;
            colors[i3 + 1] = (1 - easedP) * sG + easedP * tG;
            colors[i3 + 2] = (1 - easedP) * sB + easedP * tB;
          }
        }

        particleGeometry.attributes.position.needsUpdate = true;
        particleGeometry.attributes.color.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      anchor.removeEventListener('pointerdown', handlePointerDown);
      anchor.removeEventListener('pointermove', handlePointerMove);
      anchor.removeEventListener('pointerup', handlePointerUp);
      anchor.removeEventListener('pointercancel', handlePointerUp);

      pmremGenerator.dispose();
      roomEnvironment.dispose();
      envMap.dispose();
      knotGeometry.dispose();
      solidMaterial.dispose();
      sampleKnotGeom.dispose();
      particleGeometry.dispose();
      particleTexture.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mounted]);

  return (
    <>
      {/* Full-Screen WebGL Canvas mounted via Portal to document.body */}
      {mounted &&
        createPortal(
          <div
            ref={canvasContainerRef}
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none z-10 overflow-hidden"
          />,
          document.body
        )}

      {/* Hero Section Anchor & Interactive Drag Container */}
      <div className="relative w-full max-w-[500px] mx-auto select-none">
        {/* Anchor Card Area (Tracks screen position for 3D knot and captures drag gestures) */}
        <div
          ref={anchorRef}
          className="relative aspect-square w-full rounded-3xl flex flex-col items-center justify-center cursor-grab active:cursor-grabbing pointer-events-auto"
        >
          {/* Soft floor contact shadow beneath the 3D knot */}
          <div
            aria-hidden="true"
            className="absolute bottom-10 left-1/2 -translate-x-1/2 w-52 h-8 rounded-full bg-[#F9A66C]/25 blur-xl pointer-events-none z-0"
          />
        </div>
      </div>
    </>
  );
}
