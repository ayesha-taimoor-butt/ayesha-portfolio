"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function FinanceOrbit3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.5, 7.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0x10b981, 28, 25);
    keyLight.position.set(4, 4, 5);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xfbbf24, 24, 25);
    fillLight.position.set(-4, -2, 4);
    scene.add(fillLight);

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Central faceted emerald crystal
    const crystalGeo = new THREE.OctahedronGeometry(1.15, 0);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      metalness: 0.78,
      roughness: 0.15,
      emissive: 0x064e3b,
      emissiveIntensity: 0.45,
    });
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    coreGroup.add(crystal);

    // Outer gold wireframe cage
    const cageGeo = new THREE.DodecahedronGeometry(1.75, 0);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const cage = new THREE.Mesh(cageGeo, cageMat);
    coreGroup.add(cage);

    // 6 Orbiting ERP / Skill Nodes
    const nodes: { mesh: THREE.Mesh; angle: number; radius: number; yOff: number }[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.18, 24, 24);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xfbbf24 : 0x34d399,
        metalness: 0.9,
        roughness: 0.15,
        emissive: i % 2 === 0 ? 0x78350f : 0x065f46,
        emissiveIntensity: 0.4,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      coreGroup.add(mesh);
      nodes.push({
        mesh,
        angle: (i / 6) * Math.PI * 2,
        radius: 2.35,
        yOff: (i % 2 === 0 ? 1 : -1) * 0.45,
      });
    }

    // Orbit ring
    const ringGeo = new THREE.TorusGeometry(2.35, 0.015, 12, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.28,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.2;
    coreGroup.add(ring);

    // Drag-to-rotate interaction
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotVelX = 0.004;
    let rotVelY = 0.008;

    const dom = renderer.domElement;
    const onDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      coreGroup.rotation.y += dx * 0.01;
      coreGroup.rotation.x += dy * 0.01;
      rotVelY = dx * 0.002;
      rotVelX = dy * 0.002;
    };
    const onUp = () => {
      isDragging = false;
    };

    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        coreGroup.rotation.y += rotVelY;
        coreGroup.rotation.x += (0.15 * Math.sin(t * 0.7) - coreGroup.rotation.x) * 0.02 + rotVelX * 0.1;
        rotVelY += (0.007 - rotVelY) * 0.03;
        rotVelX *= 0.94;
      }

      crystal.rotation.y = -t * 0.6;
      cage.rotation.z = t * 0.25;

      nodes.forEach((n, idx) => {
        const a = n.angle + t * 0.7;
        n.mesh.position.set(
          Math.cos(a) * n.radius,
          Math.sin(t * 1.4 + idx) * 0.35 + n.yOff * 0.2,
          Math.sin(a) * n.radius
        );
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div className="relative h-[340px] w-full cursor-grab active:cursor-grabbing sm:h-[380px]">
      <div ref={containerRef} className="h-full w-full" />
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-[11px] font-medium tracking-wide text-slate-300 backdrop-blur-md">
        Drag to rotate 3D ERP Core
      </div>
    </div>
  );
}
