"use client";

import { useEffect, useRef } from "react";

export function HeroThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;

    import("three").then((THREE) => {
      if (cancelled || !container) return;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.z = 28;
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      const geometry = new THREE.BufferGeometry();
      const count = 80;
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count * 3; i += 3) {
        pos[i] = (Math.random() - 0.5) * 50;
        pos[i + 1] = (Math.random() - 0.5) * 50;
        pos[i + 2] = (Math.random() - 0.5) * 30;
      }
      geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const material = new THREE.PointsMaterial({
        color: 0xf5c542,
        size: 0.12,
        transparent: true,
        opacity: 0.35,
      });
      const particles = new THREE.Points(geometry, material);
      scene.add(particles);

      let frameId = 0;
      function animate() {
        if (cancelled) return;
        frameId = requestAnimationFrame(animate);
        const t = performance.now() * 0.001;
        particles.rotation.y = t * 0.015;
        particles.rotation.x = t * 0.008;
        renderer.render(scene, camera);
      }
      animate();

      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", onResize);

      cleanupRef.current = () => {
        window.removeEventListener("resize", onResize);
        cancelAnimationFrame(frameId);
        renderer.dispose();
        geometry.dispose();
        material.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    });

    return () => {
      cancelled = true;
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden
    />
  );
}
