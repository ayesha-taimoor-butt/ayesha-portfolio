"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040711, 0.045);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 11);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.65);
    scene.add(ambientLight);

    const goldLight = new THREE.PointLight(0xfbbf24, 38, 30);
    goldLight.position.set(5, 4, 6);
    scene.add(goldLight);

    const emeraldLight = new THREE.PointLight(0x10b981, 34, 30);
    emeraldLight.position.set(-5, -3, 5);
    scene.add(emeraldLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 1.4);
    rimLight.position.set(0, 6, -6);
    scene.add(rimLight);

    // Main 3D Sculpture Group (positioned slightly right on desktop)
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(width > 900 ? 2.8 : 0, 0.2, 0);
    scene.add(sculptureGroup);

    // 1. Central Metallic Torus Knot ("Infinite Ledger")
    const knotGeo = new THREE.TorusKnotGeometry(1.45, 0.38, 180, 32, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.88,
      roughness: 0.18,
      emissive: 0x451a03,
      emissiveIntensity: 0.25,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    sculptureGroup.add(knotMesh);

    // 2. Wireframe Emerald Aura Shell
    const auraGeo = new THREE.IcosahedronGeometry(2.45, 1);
    const auraMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const auraMesh = new THREE.Mesh(auraGeo, auraMat);
    sculptureGroup.add(auraMesh);

    // 3. Orbital Precision Rings
    const ringGeo1 = new THREE.TorusGeometry(3.15, 0.025, 16, 120);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      metalness: 0.9,
      roughness: 0.15,
      emissive: 0x064e3b,
      emissiveIntensity: 0.5,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    sculptureGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.55, 0.018, 16, 120);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      metalness: 0.9,
      roughness: 0.2,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 5;
    sculptureGroup.add(ring2);

    // 4. Floating 3D Financial Coins & Octahedrons
    const floaters: { mesh: THREE.Mesh; speed: number; offset: number; basePos: THREE.Vector3 }[] = [];
    const coinGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.08, 32);
    const coinMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      metalness: 0.92,
      roughness: 0.14,
    });
    const gemGeo = new THREE.OctahedronGeometry(0.24, 0);
    const gemMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      metalness: 0.75,
      roughness: 0.15,
      emissive: 0x065f46,
      emissiveIntensity: 0.35,
    });

    const floaterCoords = [
      [-4.8, 2.2, -1.5],
      [-3.5, -2.0, 0.5],
      [0.4, 3.1, -1.0],
      [5.4, 2.4, -0.8],
      [4.9, -2.1, 0.6],
      [-1.8, -2.8, -2.0],
      [1.2, -3.0, 1.2],
      [-5.6, 0.1, -2.4],
    ];

    floaterCoords.forEach(([x, y, z], idx) => {
      const isCoin = idx % 2 === 0;
      const mesh = new THREE.Mesh(isCoin ? coinGeo : gemGeo, isCoin ? coinMat : gemMat);
      mesh.position.set(x, y, z);
      mesh.rotation.set(idx * 0.7, idx * 0.4, 0);
      scene.add(mesh);
      floaters.push({
        mesh,
        speed: 0.6 + (idx % 4) * 0.22,
        offset: idx * 1.1,
        basePos: new THREE.Vector3(x, y, z),
      });
    });

    // 5. Rising 3D Financial Bar Pillars in Background
    const bars: { mesh: THREE.Mesh; baseScale: number; phase: number }[] = [];
    const barGeo = new THREE.BoxGeometry(0.28, 1, 0.28);
    for (let i = 0; i < 9; i++) {
      const barMat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x10b981 : 0xf59e0b,
        metalness: 0.8,
        roughness: 0.25,
        transparent: true,
        opacity: 0.38,
      });
      const mesh = new THREE.Mesh(barGeo, barMat);
      const x = -5.5 + i * 0.65;
      const baseScale = 0.8 + (i % 5) * 0.55;
      mesh.position.set(x, -3.5 + baseScale * 0.5, -4.5);
      mesh.scale.y = baseScale;
      scene.add(mesh);
      bars.push({ mesh, baseScale, phase: i * 0.65 });
    }

    // 6. 3D Particle Constellation Field
    const particleCount = 1100;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const colorEmerald = new THREE.Color(0x34d399);
    const colorGold = new THREE.Color(0xfbbf24);
    const colorWhite = new THREE.Color(0xe2e8f0);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 2;

      const pick = Math.random();
      const c = pick < 0.35 ? colorEmerald : pick < 0.6 ? colorGold : colorWhite;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse Parallax State
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // Resize Handler
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      sculptureGroup.position.x = w > 900 ? 2.8 : 0;
    };
    window.addEventListener("resize", onResize);

    // Animation Loop
    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Rotate main 3D sculpture
      knotMesh.rotation.x = t * 0.28 + mouse.y * 0.35;
      knotMesh.rotation.y = t * 0.42 + mouse.x * 0.45;

      auraMesh.rotation.y = -t * 0.18;
      auraMesh.rotation.z = t * 0.12;

      ring1.rotation.z = t * 0.35;
      ring2.rotation.z = -t * 0.25;

      sculptureGroup.position.y = 0.2 + Math.sin(t * 1.1) * 0.18;

      // Animate floating coins & gems
      floaters.forEach((f) => {
        f.mesh.rotation.x += 0.012 * f.speed;
        f.mesh.rotation.y += 0.018 * f.speed;
        f.mesh.position.y = f.basePos.y + Math.sin(t * f.speed + f.offset) * 0.28;
      });

      // Pulse background 3D financial bars
      bars.forEach((b) => {
        const s = b.baseScale + Math.sin(t * 1.6 + b.phase) * 0.32;
        b.mesh.scale.y = Math.max(0.3, s);
        b.mesh.position.y = -3.6 + b.mesh.scale.y * 0.5;
      });

      // Swirl particles & camera parallax
      particles.rotation.y = t * 0.03 + mouse.x * 0.08;
      particles.rotation.x = mouse.y * 0.05;

      camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.04;
      camera.position.y += (0.4 + mouse.y * 0.4 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
