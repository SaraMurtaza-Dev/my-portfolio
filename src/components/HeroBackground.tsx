'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let width = container.clientWidth;
    let height = container.clientHeight;
    if (width === 0 || height === 0) return;

    let isVisible = true;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ─── 1. Scene & Camera Setup ──────────────────────────────────────────
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xF9FAF4, 0.045);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);
    camera.lookAt(0, 0, 0);

    // ─── 2. WebGL Renderer ───────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

    // ─── 3. Dynamic Ambient & Proximity Lighting ──────────────────────────
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambientLight);

    // Interactive Cursor Light (Warm Apricot)
    const cursorLight = new THREE.PointLight(0xF9A66C, 2.8, 10);
    cursorLight.position.set(0, 0, 3);
    scene.add(cursorLight);

    // Complementary Accent Light near the 3D Torus knot position (Golden Amber)
    const knotGlowLight = new THREE.PointLight(0xFFC94B, 2.2, 11);
    knotGlowLight.position.set(4.8, 0.5, 2.5);
    scene.add(knotGlowLight);

    // ─── 4. Particle Texture Generator ────────────────────────────────────
    const createNodeTexture = () => {
      const pCanvas = document.createElement('canvas');
      pCanvas.width = 64;
      pCanvas.height = 64;
      const ctx = pCanvas.getContext('2d');
      if (!ctx) return new THREE.Texture();

      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.9)');
      grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.25)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(32, 32, 32, 0, Math.PI * 2);
      ctx.fill();

      const texture = new THREE.CanvasTexture(pCanvas);
      texture.needsUpdate = true;
      return texture;
    };

    const nodeTexture = createNodeTexture();

    // ─── 5. Constellation Nodes Setup ─────────────────────────────────────
    const NODE_COUNT = 85;
    const BOUNDS_X = 14;
    const BOUNDS_Y = 8;
    const BOUNDS_Z = 5;

    interface NodeData {
      pos: THREE.Vector3;
      vel: THREE.Vector3;
      origin: THREE.Vector3;
      phase: number;
      baseColor: THREE.Color;
      size: number;
    }

    const paletteColors = [
      new THREE.Color('#4A6163'), // Slate Teal
      new THREE.Color('#4A6163'), // Slate Teal
      new THREE.Color('#F9A66C'), // Warm Apricot
      new THREE.Color('#FFC94B'), // Golden Amber
      new THREE.Color('#F17A7E'), // Soft Coral
    ];

    const nodes: NodeData[] = [];
    const nodePositions = new Float32Array(NODE_COUNT * 3);
    const nodeColors = new Float32Array(NODE_COUNT * 3);

    for (let i = 0; i < NODE_COUNT; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * BOUNDS_X * 2;
      const y = (Math.random() - 0.5) * BOUNDS_Y * 2;
      const z = (Math.random() - 0.5) * BOUNDS_Z;

      const pos = new THREE.Vector3(x, y, z);
      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 0.006,
        (Math.random() - 0.5) * 0.006,
        (Math.random() - 0.5) * 0.003
      );

      const color = paletteColors[Math.floor(Math.random() * paletteColors.length)];

      nodes.push({
        pos,
        vel,
        origin: pos.clone(),
        phase: Math.random() * Math.PI * 2,
        baseColor: color,
        size: Math.random() * 0.25 + 0.15,
      });

      nodePositions[i3] = x;
      nodePositions[i3 + 1] = y;
      nodePositions[i3 + 2] = z;

      nodeColors[i3] = color.r;
      nodeColors[i3 + 1] = color.g;
      nodeColors[i3 + 2] = color.b;
    }

    const nodesGeometry = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(nodePositions, 3);
    const colAttr = new THREE.BufferAttribute(nodeColors, 3);
    nodesGeometry.setAttribute('position', posAttr);
    nodesGeometry.setAttribute('color', colAttr);

    const nodesMaterial = new THREE.PointsMaterial({
      size: 0.28,
      map: nodeTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.NormalBlending,
      depthWrite: false,
    });

    const nodesMesh = new THREE.Points(nodesGeometry, nodesMaterial);
    scene.add(nodesMesh);

    // ─── 6. Dynamic Connective Filaments ──────────────────────────────────
    const MAX_CONNECTIONS = 280;
    const CONNECTION_DIST = 3.2;
    const linePositions = new Float32Array(MAX_CONNECTIONS * 6);
    const lineColors = new Float32Array(MAX_CONNECTIONS * 6);

    const linesGeometry = new THREE.BufferGeometry();
    const linePosAttr = new THREE.BufferAttribute(linePositions, 3);
    const lineColAttr = new THREE.BufferAttribute(lineColors, 3);
    linesGeometry.setAttribute('position', linePosAttr);
    linesGeometry.setAttribute('color', lineColAttr);

    const linesMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.NormalBlending,
      depthWrite: false,
    });

    const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    scene.add(linesMesh);

    // ─── 7. Subtle Ambient Floating Dust ──────────────────────────────────
    const DUST_COUNT = 60;
    const dustPositions = new Float32Array(DUST_COUNT * 3);
    for (let i = 0; i < DUST_COUNT; i++) {
      const i3 = i * 3;
      dustPositions[i3] = (Math.random() - 0.5) * BOUNDS_X * 2.2;
      dustPositions[i3 + 1] = (Math.random() - 0.5) * BOUNDS_Y * 2.2;
      dustPositions[i3 + 2] = Math.random() * 5 - 2;
    }

    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));

    const dustMaterial = new THREE.PointsMaterial({
      size: 0.12,
      map: nodeTexture,
      color: 0x4A6163,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });

    const dustMesh = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustMesh);

    // ─── 8. Shockwave Impulses (Triggered on Click) ───────────────────────
    interface Shockwave {
      origin: THREE.Vector3;
      radius: number;
      maxRadius: number;
      strength: number;
    }
    const shockwaves: Shockwave[] = [];

    // ─── 9. Interactive Mouse Tracking ────────────────────────────────────
    const raycaster = new THREE.Raycaster();
    const mouseNorm = new THREE.Vector2(-1000, -1000);
    const mouseTarget3D = new THREE.Vector3(0, 0, 0);
    const mouseCurrent3D = new THREE.Vector3(0, 0, 0);
    let isMouseActive = false;

    const virtualPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      mouseNorm.x = (clientX / rect.width) * 2 - 1;
      mouseNorm.y = -(clientY / rect.height) * 2 + 1;
      isMouseActive = true;

      raycaster.setFromCamera(mouseNorm, camera);
      const target = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(virtualPlane, target)) {
        mouseTarget3D.copy(target);
      }
    };

    const handlePointerLeave = () => {
      isMouseActive = false;
      mouseNorm.set(-1000, -1000);
    };

    const handlePointerDown = () => {
      shockwaves.push({
        origin: mouseCurrent3D.clone(),
        radius: 0.2,
        maxRadius: 10.0,
        strength: 0.8,
      });
      if (shockwaves.length > 4) shockwaves.shift();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('pointerdown', handlePointerDown);

    // ─── 10. Resize Handler ───────────────────────────────────────────────
    const handleResize = () => {
      if (!container || !canvas) return;
      width = container.clientWidth;
      height = container.clientHeight;
      if (width === 0 || height === 0) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // ─── 11. Render & Kinetic Animation Loop ──────────────────────────────
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const mouseLineColor = new THREE.Color('#F9A66C'); // Warm Apricot for cursor filaments
    const baseLineColor = new THREE.Color('#4A6163');  // Slate Teal for structural filaments
    const amberColor = new THREE.Color('#FFC94B');

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const delta = clock.getDelta();
      const time = clock.getElapsedTime() * (prefersReducedMotion ? 0.2 : 0.7);

      // Smooth cursor 3D position
      if (isMouseActive) {
        mouseCurrent3D.lerp(mouseTarget3D, 0.08);
        cursorLight.position.set(mouseCurrent3D.x, mouseCurrent3D.y, 2.5);
        cursorLight.intensity = THREE.MathUtils.lerp(cursorLight.intensity, 2.8, 0.08);
      } else {
        cursorLight.position.x = Math.sin(time * 0.4) * 3;
        cursorLight.position.y = Math.cos(time * 0.3) * 1.5;
        cursorLight.intensity = THREE.MathUtils.lerp(cursorLight.intensity, 1.2, 0.04);
      }

      // Update Shockwaves
      for (let s = shockwaves.length - 1; s >= 0; s--) {
        const sw = shockwaves[s];
        sw.radius += delta * 6.5;
        sw.strength *= 0.94;
        if (sw.radius > sw.maxRadius || sw.strength < 0.01) {
          shockwaves.splice(s, 1);
        }
      }

      // Update Node Positions & Drift
      const posArray = posAttr.array as Float32Array;
      const colArray = colAttr.array as Float32Array;

      for (let i = 0; i < NODE_COUNT; i++) {
        const node = nodes[i];
        const i3 = i * 3;

        // Base harmonic drift
        node.pos.x += node.vel.x + Math.sin(time + node.phase) * 0.003;
        node.pos.y += node.vel.y + Math.cos(time * 0.8 + node.phase) * 0.003;
        node.pos.z += node.vel.z;

        // Boundary containment with soft bounce
        if (Math.abs(node.pos.x) > BOUNDS_X) node.vel.x *= -1;
        if (Math.abs(node.pos.y) > BOUNDS_Y) node.vel.y *= -1;
        if (Math.abs(node.pos.z) > BOUNDS_Z * 0.6) node.vel.z *= -1;

        // Interactive Mouse Gravitation / Deflection
        if (isMouseActive) {
          const dx = node.pos.x - mouseCurrent3D.x;
          const dy = node.pos.y - mouseCurrent3D.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxInfluence = 3.5;

          if (dist < maxInfluence && dist > 0.01) {
            const factor = (1 - dist / maxInfluence);
            // Subtle orbital deflection
            node.pos.x += (dx / dist) * factor * 0.015;
            node.pos.y += (dy / dist) * factor * 0.015;
          }
        }

        // Shockwave deflection
        for (let s = 0; s < shockwaves.length; s++) {
          const sw = shockwaves[s];
          const dist = node.pos.distanceTo(sw.origin);
          const diff = Math.abs(dist - sw.radius);
          if (diff < 1.0) {
            const push = (1 - diff / 1.0) * sw.strength * 0.08;
            const dir = node.pos.clone().sub(sw.origin).normalize();
            node.pos.addScaledVector(dir, push);
          }
        }

        posArray[i3] = node.pos.x;
        posArray[i3 + 1] = node.pos.y;
        posArray[i3 + 2] = node.pos.z;

        // Subtle glow modulation near cursor
        if (isMouseActive) {
          const dToCursor = node.pos.distanceTo(mouseCurrent3D);
          if (dToCursor < 3.0) {
            const t = 1 - dToCursor / 3.0;
            colArray[i3] = THREE.MathUtils.lerp(node.baseColor.r, amberColor.r, t * 0.7);
            colArray[i3 + 1] = THREE.MathUtils.lerp(node.baseColor.g, amberColor.g, t * 0.7);
            colArray[i3 + 2] = THREE.MathUtils.lerp(node.baseColor.b, amberColor.b, t * 0.7);
          } else {
            colArray[i3] = node.baseColor.r;
            colArray[i3 + 1] = node.baseColor.g;
            colArray[i3 + 2] = node.baseColor.b;
          }
        }
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      // Update Connective Filaments
      let lineIndex = 0;
      const lineP = linePosAttr.array as Float32Array;
      const lineC = lineColAttr.array as Float32Array;

      // Connect nodes to nearby nodes
      for (let i = 0; i < NODE_COUNT; i++) {
        const nodeA = nodes[i];

        for (let j = i + 1; j < NODE_COUNT; j++) {
          if (lineIndex >= MAX_CONNECTIONS - 10) break;

          const nodeB = nodes[j];
          const dx = nodeA.pos.x - nodeB.pos.x;
          const dy = nodeA.pos.y - nodeB.pos.y;
          const dz = nodeA.pos.z - nodeB.pos.z;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < CONNECTION_DIST * CONNECTION_DIST) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / CONNECTION_DIST) * 0.45;

            const pIdx = lineIndex * 6;
            lineP[pIdx] = nodeA.pos.x;
            lineP[pIdx + 1] = nodeA.pos.y;
            lineP[pIdx + 2] = nodeA.pos.z;

            lineP[pIdx + 3] = nodeB.pos.x;
            lineP[pIdx + 4] = nodeB.pos.y;
            lineP[pIdx + 5] = nodeB.pos.z;

            // Line color interpolation
            lineC[pIdx] = baseLineColor.r * alpha;
            lineC[pIdx + 1] = baseLineColor.g * alpha;
            lineC[pIdx + 2] = baseLineColor.b * alpha;

            lineC[pIdx + 3] = baseLineColor.r * alpha;
            lineC[pIdx + 4] = baseLineColor.g * alpha;
            lineC[pIdx + 5] = baseLineColor.b * alpha;

            lineIndex++;
          }
        }
      }

      // Connect active cursor to closest 5 nodes
      if (isMouseActive && lineIndex < MAX_CONNECTIONS - 6) {
        // Find nearest nodes
        const sorted = nodes
          .map((n) => ({ node: n, dist: n.pos.distanceTo(mouseCurrent3D) }))
          .filter((item) => item.dist < 4.5)
          .sort((a, b) => a.dist - b.dist)
          .slice(0, 5);

        for (const item of sorted) {
          const alpha = (1 - item.dist / 4.5) * 0.7;
          const pIdx = lineIndex * 6;

          lineP[pIdx] = mouseCurrent3D.x;
          lineP[pIdx + 1] = mouseCurrent3D.y;
          lineP[pIdx + 2] = mouseCurrent3D.z;

          lineP[pIdx + 3] = item.node.pos.x;
          lineP[pIdx + 4] = item.node.pos.y;
          lineP[pIdx + 5] = item.node.pos.z;

          lineC[pIdx] = mouseLineColor.r * alpha;
          lineC[pIdx + 1] = mouseLineColor.g * alpha;
          lineC[pIdx + 2] = mouseLineColor.b * alpha;

          lineC[pIdx + 3] = item.node.baseColor.r * alpha;
          lineC[pIdx + 4] = item.node.baseColor.g * alpha;
          lineC[pIdx + 5] = item.node.baseColor.b * alpha;

          lineIndex++;
        }
      }

      linePosAttr.needsUpdate = true;
      lineColAttr.needsUpdate = true;
      linesGeometry.setDrawRange(0, lineIndex * 2);

      // Dust floating animation
      const dustP = dustGeometry.attributes.position.array as Float32Array;
      for (let i = 0; i < DUST_COUNT; i++) {
        const i3 = i * 3;
        dustP[i3 + 1] += 0.002;
        if (dustP[i3 + 1] > BOUNDS_Y) dustP[i3 + 1] = -BOUNDS_Y;
      }
      dustGeometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerleave', handlePointerLeave);
      observer.disconnect();

      nodesGeometry.dispose();
      nodesMaterial.dispose();
      linesGeometry.dispose();
      linesMaterial.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
      nodeTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
    >
      {/* ── Architectural Engineering Dot Grid Layer ── */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#4A6163 1.2px, transparent 1.2px)`,
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 90% 80% at 50% 45%, black 40%, transparent 95%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 45%, black 40%, transparent 95%)',
        }}
      />

      {/* ── 3D WebGL Canvas ── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{
          maskImage: 'radial-gradient(ellipse 95% 90% at 50% 50%, black 65%, transparent 98%)',
          WebkitMaskImage: 'radial-gradient(ellipse 95% 90% at 50% 50%, black 65%, transparent 98%)',
        }}
      />

      {/* ── Ambient Luminous Flares (Warm Apricot & Golden Amber) ── */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[380px] rounded-full bg-gradient-to-r from-[#F9A66C]/12 via-[#FFC94B]/10 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[460px] h-[400px] rounded-full bg-gradient-to-l from-[#FFC94B]/14 via-[#F9A66C]/10 to-transparent blur-[130px] pointer-events-none" />

    </div>
  );
}
