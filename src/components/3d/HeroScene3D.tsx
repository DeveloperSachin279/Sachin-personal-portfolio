import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function HeroScene3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7.5;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.position.x = window.innerWidth >= 1024 ? 1.4 : 0;
    scene.add(group);

    // 1. Outer Gold Wireframe Icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const icosahedron = new THREE.Mesh(icoGeo, icoMat);
    group.add(icosahedron);

    // 2. Inner Electric Cyan Torus Knot
    const knotGeo = new THREE.TorusKnotGeometry(1.15, 0.24, 96, 16);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      roughness: 0.25,
      metalness: 0.85,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const torusKnot = new THREE.Mesh(knotGeo, knotMat);
    group.add(torusKnot);

    // 3. Orbital Gyro Ring
    const ringGeo = new THREE.TorusGeometry(3.05, 0.015, 12, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.22,
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.rotation.x = Math.PI / 3;
    orbitalRing.rotation.y = Math.PI / 6;
    group.add(orbitalRing);

    // 4. Dual-Tone Particle Field (Cyan & Gold)
    const particlesCount = 240;
    const posArray = new Float32Array(particlesCount * 3);
    const colorArray = new Float32Array(particlesCount * 3);
    const cyan = new THREE.Color(0x22d3ee);
    const gold = new THREE.Color(0xf59e0b);

    for (let i = 0; i < particlesCount; i++) {
      const idx = i * 3;
      posArray[idx] = (Math.random() - 0.5) * 16;
      posArray[idx + 1] = (Math.random() - 0.5) * 12;
      posArray[idx + 2] = (Math.random() - 0.5) * 10;

      const c = i % 3 === 0 ? gold : cyan;
      colorArray[idx] = c.r;
      colorArray[idx + 1] = c.g;
      colorArray[idx + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
    });
    const particleMesh = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleMesh);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x22d3ee, 4, 24);
    cyanLight.position.set(5, 4, 5);
    scene.add(cyanLight);

    const goldLight = new THREE.PointLight(0xd4af37, 3, 20);
    goldLight.position.set(-5, -3, 4);
    scene.add(goldLight);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let isVisible = true;
    let animationFrameId = 0;
    const clock = new THREE.Clock();

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 1.4;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 1.4;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      group.position.x = window.innerWidth >= 1024 ? 1.4 : 0;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        if (!isVisible) return;

        const elapsed = clock.getElapsedTime();
        icosahedron.rotation.x = elapsed * 0.1;
        icosahedron.rotation.y = elapsed * 0.14;

        torusKnot.rotation.x = -elapsed * 0.16;
        torusKnot.rotation.y = elapsed * 0.2;

        orbitalRing.rotation.z = elapsed * 0.12;
        particleMesh.rotation.y = elapsed * 0.025;

        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;

        group.rotation.y = targetX * 0.7;
        group.rotation.x = -targetY * 0.7;

        renderer.render(scene, camera);
      };
      animate();
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      icoGeo.dispose();
      icoMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-65 sm:opacity-85"
      aria-hidden="true"
    />
  );
}
