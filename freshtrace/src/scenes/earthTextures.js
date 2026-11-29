import * as THREE from 'three';

/**
 * Procedural Earth textures generator using HTML5 Canvas.
 * Provides instant, zero-CORS, offline-ready high-fidelity textures
 * for Earth day, night city lights, clouds, and specular maps.
 */

export function createProceduralEarthTextures() {
  const width = 2048;
  const height = 1024;

  // 1. Day Texture (Continents & Oceans with rich landmass contours)
  const dayCanvas = document.createElement('canvas');
  dayCanvas.width = width;
  dayCanvas.height = height;
  const ctx = dayCanvas.getContext('2d');

  // Deep ocean background
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#0c1b33');
  oceanGrad.addColorStop(0.5, '#0a2540');
  oceanGrad.addColorStop(1, '#0c1b33');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Draw procedural continental shapes
  // Approximations of North America, South America, Eurasia, Africa, Australia
  ctx.fillStyle = '#1c2d27'; // Dark fertile land
  ctx.strokeStyle = '#2b4736';
  ctx.lineWidth = 3;

  function drawContinent(points) {
    ctx.beginPath();
    points.forEach(([xPct, yPct], i) => {
      const x = (xPct / 100) * width;
      const y = (yPct / 100) * height;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // North America
  drawContinent([
    [10, 15], [18, 12], [28, 15], [32, 28], [24, 38], [20, 36], [16, 42], [14, 35], [10, 24]
  ]);
  // Central & South America
  drawContinent([
    [22, 42], [27, 44], [34, 52], [32, 68], [28, 80], [25, 68], [21, 50]
  ]);
  // Europe
  drawContinent([
    [46, 18], [54, 16], [58, 22], [54, 30], [47, 32], [44, 25]
  ]);
  // Africa
  drawContinent([
    [46, 35], [58, 34], [62, 45], [56, 68], [50, 72], [46, 55], [42, 42]
  ]);
  // Asia
  drawContinent([
    [58, 15], [82, 14], [88, 28], [80, 42], [70, 48], [62, 34]
  ]);
  // Australia
  drawContinent([
    [78, 62], [86, 60], [88, 72], [82, 78], [76, 72]
  ]);

  // Subtle mountain terrain & vegetation highlights
  ctx.fillStyle = '#3a523a';
  for (let i = 0; i < 400; i++) {
    const rx = Math.random() * width;
    const ry = Math.random() * height;
    ctx.beginPath();
    ctx.arc(rx, ry, Math.random() * 4 + 1, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Night Lights Texture (Gold glowing city clusters)
  const nightCanvas = document.createElement('canvas');
  nightCanvas.width = width;
  nightCanvas.height = height;
  const nctx = nightCanvas.getContext('2d');
  nctx.fillStyle = '#020308';
  nctx.fillRect(0, 0, width, height);

  // Clusters of golden city lights concentrated along continental coords
  const clusters = [
    [18, 26, 120], [24, 32, 100], [50, 24, 150], [54, 28, 140],
    [72, 36, 160], [80, 32, 130], [78, 66, 60], [30, 60, 70]
  ];

  clusters.forEach(([cxPct, cyPct, count]) => {
    const cx = (cxPct / 100) * width;
    const cy = (cyPct / 100) * height;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * 55;
      const x = cx + Math.cos(angle) * dist;
      const y = cy + Math.sin(angle) * dist;
      const rad = Math.random() * 2 + 0.5;

      const glow = nctx.createRadialGradient(x, y, 0, x, y, rad * 3);
      glow.addColorStop(0, '#f9db9b');
      glow.addColorStop(0.4, '#d48d28');
      glow.addColorStop(1, 'rgba(212, 141, 40, 0)');
      nctx.fillStyle = glow;
      nctx.beginPath();
      nctx.arc(x, y, rad * 3, 0, Math.PI * 2);
      nctx.fill();
    }
  });

  // 3. Clouds Texture (Soft wispy organic cloud bands)
  const cloudCanvas = document.createElement('canvas');
  cloudCanvas.width = width;
  cloudCanvas.height = height;
  const cctx = cloudCanvas.getContext('2d');
  cctx.fillStyle = 'rgba(0, 0, 0, 0)';
  cctx.clearRect(0, 0, width, height);

  for (let i = 0; i < 300; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const radius = Math.random() * 60 + 20;
    const alpha = Math.random() * 0.28 + 0.05;

    const cloudGrad = cctx.createRadialGradient(x, y, 0, x, y, radius);
    cloudGrad.addColorStop(0, `rgba(240, 248, 255, ${alpha})`);
    cloudGrad.addColorStop(0.6, `rgba(220, 235, 250, ${alpha * 0.4})`);
    cloudGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    cctx.fillStyle = cloudGrad;
    cctx.beginPath();
    cctx.arc(x, y, radius, 0, Math.PI * 2);
    cctx.fill();
  }

  // 4. Specular Map (White for reflective oceans, black for land)
  const specCanvas = document.createElement('canvas');
  specCanvas.width = width;
  specCanvas.height = height;
  const sctx = specCanvas.getContext('2d');
  sctx.fillStyle = '#ffffff'; // oceans are shiny
  sctx.fillRect(0, 0, width, height);

  function maskLand(points) {
    sctx.fillStyle = '#0a0a0a'; // land absorbs specular
    sctx.beginPath();
    points.forEach(([xPct, yPct], i) => {
      const x = (xPct / 100) * width;
      const y = (yPct / 100) * height;
      if (i === 0) sctx.moveTo(x, y);
      else sctx.lineTo(x, y);
    });
    sctx.closePath();
    sctx.fill();
  }

  maskLand([[10, 15], [18, 12], [28, 15], [32, 28], [24, 38], [20, 36], [16, 42], [14, 35], [10, 24]]);
  maskLand([[22, 42], [27, 44], [34, 52], [32, 68], [28, 80], [25, 68], [21, 50]]);
  maskLand([[46, 18], [54, 16], [58, 22], [54, 30], [47, 32], [44, 25]]);
  maskLand([[46, 35], [58, 34], [62, 45], [56, 68], [50, 72], [46, 55], [42, 42]]);
  maskLand([[58, 15], [82, 14], [88, 28], [80, 42], [70, 48], [62, 34]]);
  maskLand([[78, 62], [86, 60], [88, 72], [82, 78], [76, 72]]);

  // Convert to Three.js CanvasTextures
  const dayTex = new THREE.CanvasTexture(dayCanvas);
  const nightTex = new THREE.CanvasTexture(nightCanvas);
  const cloudTex = new THREE.CanvasTexture(cloudCanvas);
  const specTex = new THREE.CanvasTexture(specCanvas);

  [dayTex, nightTex, cloudTex, specTex].forEach(t => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.ClampToEdgeWrapping;
  });

  return { dayTex, nightTex, cloudTex, specTex };
}
