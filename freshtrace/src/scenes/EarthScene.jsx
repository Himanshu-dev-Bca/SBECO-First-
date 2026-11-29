import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three/webgpu';
import { createEarthMaterialNodes } from './earthShaderNodes';
import { createProceduralEarthTextures } from './earthTextures';
import { TRACE_NODES, latLonToVector3, createArcCurve } from './traceCoordinates';

/**
 * EarthScene - Cinematic 3D Earth using Three.js WebGPU & TSL.
 * Features:
 * - WebGPURenderer with automatic WebGL2 fallback
 * - TSL atmosphere & day/night lighting
 * - Emissive trace nodes & traveling pulse arcs
 * - Synchronized step focus driven by GSAP / props
 * - IntersectionObserver render pausing & clean resource disposal
 */
export default function EarthScene({ activeStep = 0, isMobile = false }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [webGpuReady, setWebGpuReady] = useState(false);
  const [initError, setInitError] = useState(false);

  // References for animation state
  const stateRef = useRef({
    activeStep: 0,
    targetRotationY: 0.6,
    targetRotationX: 0.2,
    mouseX: 0,
    mouseY: 0,
    isIntersecting: true,
  });

  // Keep stateRef in sync with props
  useEffect(() => {
    stateRef.current.activeStep = activeStep;

    // Calculate rotation to face the active node
    if (activeStep >= 1 && activeStep <= TRACE_NODES.length) {
      const node = TRACE_NODES[activeStep - 1];
      // Convert lon to Y-rotation and lat to X-rotation
      const targetY = -((node.lon + 180) * (Math.PI / 180)) + Math.PI * 0.75;
      const targetX = ((node.lat) * (Math.PI / 180)) * 0.5;

      stateRef.current.targetRotationY = targetY;
      stateRef.current.targetRotationX = targetX;
    } else {
      // Hero default overview view showing the Americas and Atlantic
      stateRef.current.targetRotationY = 0.85;
      stateRef.current.targetRotationX = 0.25;
    }
  }, [activeStep]);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    let renderer, scene, camera, earthGroup, cloudsMesh, animId;
    let disposables = [];
    let isDisposed = false;

    async function init() {
      try {
        const width = containerRef.current.clientWidth || window.innerWidth;
        const height = containerRef.current.clientHeight || window.innerHeight;

        // 1. WebGPURenderer initialization (with WebGL2 fallback)
        renderer = new THREE.WebGPURenderer({
          canvas: canvasRef.current,
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;

        await renderer.init();
        if (isDisposed) {
          renderer.dispose();
          return;
        }

        // 2. Scene & Camera setup
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
        camera.position.set(0, 0, 5.8);

        // 3. Earth Group for rotation & positioning
        earthGroup = new THREE.Group();
        // Position slightly down and to the right in desktop hero
        if (window.innerWidth > 1024) {
          earthGroup.position.set(1.15, -0.4, 0);
        } else {
          earthGroup.position.set(0, -0.6, 0);
        }
        scene.add(earthGroup);

        // 4. Lighting & Sun Direction
        const sunDirection = new THREE.Vector3(1.2, 0.4, 0.8).normalize();
        const dirLight = new THREE.DirectionalLight('#ffffff', 2.0);
        dirLight.position.copy(sunDirection.clone().multiplyScalar(10));
        scene.add(dirLight);

        const ambientLight = new THREE.AmbientLight('#141d2f', 0.6);
        scene.add(ambientLight);

        // 5. Procedural Textures & TSL Shaders
        const { dayTex, nightTex, cloudTex, specTex } = createProceduralEarthTextures();
        disposables.push(dayTex, nightTex, cloudTex, specTex);

        const { earthMaterial, atmosMaterial } = createEarthMaterialNodes({
          dayTexture: dayTex,
          nightTexture: nightTex,
          specularTexture: specTex,
          sunDirection,
        });
        disposables.push(earthMaterial, atmosMaterial);

        // 6. Earth Mesh (Radius 2.0)
        const earthGeo = new THREE.SphereGeometry(2.0, 64, 64);
        const earthMesh = new THREE.Mesh(earthGeo, earthMaterial);
        earthGroup.add(earthMesh);
        disposables.push(earthGeo);

        // 7. Clouds Layer (Radius 2.02)
        const cloudGeo = new THREE.SphereGeometry(2.02, 48, 48);
        const cloudMat = new THREE.MeshStandardMaterial({
          map: cloudTex,
          transparent: true,
          opacity: 0.4,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        cloudsMesh = new THREE.Mesh(cloudGeo, cloudMat);
        earthGroup.add(cloudsMesh);
        disposables.push(cloudGeo, cloudMat);

        // 8. Outer Atmosphere Shell (Radius 2.08)
        const atmosGeo = new THREE.SphereGeometry(2.08, 48, 48);
        const atmosMesh = new THREE.Mesh(atmosGeo, atmosMaterial);
        earthGroup.add(atmosMesh);
        disposables.push(atmosGeo);

        // 9. Trace Nodes & Animated Bezier Arcs
        const nodeBeacons = [];
        const pulseParticles = [];

        // Build glowing trace nodes
        TRACE_NODES.forEach((node, idx) => {
          const pos = latLonToVector3(node.lat, node.lon, 2.025);

          // Glowing dot
          const dotGeo = new THREE.SphereGeometry(0.042, 16, 16);
          const dotMat = new THREE.MeshBasicMaterial({
            color: node.color,
            transparent: true,
            opacity: 0.95,
          });
          const dotMesh = new THREE.Mesh(dotGeo, dotMat);
          dotMesh.position.copy(pos);
          earthGroup.add(dotMesh);
          disposables.push(dotGeo, dotMat);

          // Pulsating beacon ring around node
          const ringGeo = new THREE.RingGeometry(0.05, 0.08, 24);
          const ringMat = new THREE.MeshBasicMaterial({
            color: node.color,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.75,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          });
          const ringMesh = new THREE.Mesh(ringGeo, ringMat);
          ringMesh.position.copy(pos.clone().multiplyScalar(1.002));
          ringMesh.lookAt(pos.clone().multiplyScalar(2)); // orient tangent to sphere surface
          earthGroup.add(ringMesh);
          disposables.push(ringGeo, ringMat);

          nodeBeacons.push({ ringMesh, baseScale: 1, pulseSpeed: 2 + idx * 0.4 });
        });

        // Build animated arcs between consecutive trace nodes
        for (let i = 0; i < TRACE_NODES.length - 1; i++) {
          const startPos = latLonToVector3(TRACE_NODES[i].lat, TRACE_NODES[i].lon, 2.02);
          const endPos = latLonToVector3(TRACE_NODES[i + 1].lat, TRACE_NODES[i + 1].lon, 2.02);

          const curve = createArcCurve(startPos, endPos, 0.35);
          const points = curve.getPoints(50);
          const curveGeo = new THREE.BufferGeometry().setFromPoints(points);
          const curveMat = new THREE.LineBasicMaterial({
            color: '#4db2ff',
            transparent: true,
            opacity: 0.35,
            linewidth: 1,
            blending: THREE.AdditiveBlending,
          });
          const arcLine = new THREE.Line(curveGeo, curveMat);
          earthGroup.add(arcLine);
          disposables.push(curveGeo, curveMat);

          // Traveling pulse particle
          const pulseGeo = new THREE.SphereGeometry(0.03, 12, 12);
          const pulseMat = new THREE.MeshBasicMaterial({
            color: i === 0 ? '#d4b483' : '#4db2ff',
            blending: THREE.AdditiveBlending,
          });
          const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
          earthGroup.add(pulseMesh);
          disposables.push(pulseGeo, pulseMat);

          pulseParticles.push({
            mesh: pulseMesh,
            curve,
            progress: (i * 0.22) % 1,
            speed: 0.0045,
          });
        }

        // 10. Mouse Parallax Listeners
        const handleMouseMove = (e) => {
          const normX = (e.clientX / window.innerWidth) * 2 - 1;
          const normY = -(e.clientY / window.innerHeight) * 2 + 1;
          stateRef.current.mouseX = normX * 0.15;
          stateRef.current.mouseY = normY * 0.12;
        };
        window.addEventListener('mousemove', handleMouseMove, { passive: true });

        // 11. Responsive Resize
        const handleResize = () => {
          if (!containerRef.current || !renderer || !camera) return;
          const w = containerRef.current.clientWidth || window.innerWidth;
          const h = containerRef.current.clientHeight || window.innerHeight;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);

          if (w > 1024) {
            earthGroup.position.set(1.15, -0.4, 0);
          } else {
            earthGroup.position.set(0, -0.6, 0);
          }
        };
        window.addEventListener('resize', handleResize);

        // 12. IntersectionObserver to pause rendering when off-screen
        const observer = new IntersectionObserver(
          ([entry]) => {
            stateRef.current.isIntersecting = entry.isIntersecting;
          },
          { threshold: 0.05 }
        );
        observer.observe(containerRef.current);

        setWebGpuReady(true);

        // 13. Animation Loop
        let clock = new THREE.Clock();

        const animate = () => {
          animId = requestAnimationFrame(animate);

          // Pause loop when scrolled away
          if (!stateRef.current.isIntersecting) return;

          const elapsedTime = clock.getElapsedTime();

          // Subtle auto-rotation when at hero, or smooth scrub to active step
          if (stateRef.current.activeStep === 0) {
            stateRef.current.targetRotationY += 0.0012;
          }

          // Smooth lerp toward target rotation
          earthGroup.rotation.y += (stateRef.current.targetRotationY - earthGroup.rotation.y) * 0.05;
          earthGroup.rotation.x += (stateRef.current.targetRotationX + stateRef.current.mouseY - earthGroup.rotation.x) * 0.05;

          // Parallax camera lerp
          camera.position.x += (stateRef.current.mouseX - camera.position.x) * 0.05;

          // Cloud drift
          if (cloudsMesh) {
            cloudsMesh.rotation.y += 0.0007;
          }

          // Pulse beacon animations
          nodeBeacons.forEach((b) => {
            const scale = 1 + Math.sin(elapsedTime * b.pulseSpeed) * 0.45;
            b.ringMesh.scale.set(scale, scale, scale);
            b.ringMesh.material.opacity = Math.max(0.15, 0.85 - (scale - 1) * 1.5);
          });

          // Move traveling pulses along supply chain arcs
          pulseParticles.forEach((p) => {
            p.progress = (p.progress + p.speed) % 1;
            const pt = p.curve.getPointAt(p.progress);
            p.mesh.position.copy(pt);
          });

          renderer.render(scene, camera);
        };

        animate();

        // Cleanup handler
        return () => {
          isDisposed = true;
          window.removeEventListener('mousemove', handleMouseMove);
          window.removeEventListener('resize', handleResize);
          if (observer) observer.disconnect();
          if (animId) cancelAnimationFrame(animId);

          disposables.forEach((item) => {
            if (item && typeof item.dispose === 'function') {
              item.dispose();
            }
          });

          if (renderer) {
            renderer.dispose();
          }
        };
      } catch (err) {
        console.warn('WebGPU Earth initialization failed, falling back:', err);
        setInitError(true);
      }
    }

    const cleanupPromise = init();

    return () => {
      isDisposed = true;
      cleanupPromise.then((cleanupFn) => {
        if (typeof cleanupFn === 'function') cleanupFn();
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* 3D WebGPU Canvas */}
      <canvas
        ref={canvasRef}
        className={`w-full h-full block transition-opacity duration-1000 ${
          webGpuReady ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Static Fallback for low-power or mobile devices or if WebGPU is unavailable */}
      {(!webGpuReady || initError || isMobile) && (
        <div
          className={`absolute right-[-10%] bottom-[-15%] w-[680px] h-[680px] rounded-full pointer-events-none transition-opacity duration-1000 ${
            webGpuReady ? 'opacity-0' : 'opacity-70'
          }`}
          style={{
            background: 'radial-gradient(circle at 35% 35%, #4db2ff 0%, #0a2540 45%, #05070d 75%)',
            boxShadow: '0 0 120px 20px rgba(77, 178, 255, 0.25), inset -30px -30px 80px rgba(0, 0, 0, 0.9)',
          }}
        >
          {/* Decorative atmospheric halo */}
          <div className="absolute inset-[-4%] rounded-full border border-[#4db2ff]/30 blur-md" />
          <div className="absolute inset-[-8%] rounded-full border border-[#bc490b]/20 blur-xl" />
        </div>
      )}
    </div>
  );
}
