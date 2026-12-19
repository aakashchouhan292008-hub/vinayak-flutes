import * as THREE from 'three';

export interface BambooTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

/**
 * Generates procedural Assam bamboo albedo, bump, and roughness textures
 * with longitudinal vascular fibers, warm golden-beige variation, and subtle mottling.
 */
export function createBambooTextures(): BambooTextureSet {
  const width = 1024;
  const height = 512;

  // Color / Albedo Canvas
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const cCtx = colorCanvas.getContext('2d')!;

  // Bump / Fiber Relief Canvas
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Base warm golden-beige Assam bamboo tone
  const baseGrad = cCtx.createLinearGradient(0, 0, width, 0);
  baseGrad.addColorStop(0, '#c7a772');
  baseGrad.addColorStop(0.28, '#d8bc8e');
  baseGrad.addColorStop(0.55, '#cfb07c');
  baseGrad.addColorStop(0.82, '#dfc496');
  baseGrad.addColorStop(1, '#c3a16b');
  cCtx.fillStyle = baseGrad;
  cCtx.fillRect(0, 0, width, height);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, width, height);

  // Longitudinal bamboo vascular fibers
  for (let i = 0; i < 1400; i++) {
    const y = Math.random() * height;
    const x = Math.random() * width;
    const len = 60 + Math.random() * 260;
    const thickness = 0.5 + Math.random() * 1.4;
    const isDark = Math.random() > 0.45;

    cCtx.strokeStyle = isDark
      ? `rgba(125, 92, 46, ${0.05 + Math.random() * 0.12})`
      : `rgba(244, 232, 206, ${0.05 + Math.random() * 0.1})`;
    cCtx.lineWidth = thickness;
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    cCtx.lineTo(x + len, y + (Math.random() - 0.5) * 1.5);
    cCtx.stroke();

    bCtx.strokeStyle = isDark
      ? `rgba(60, 60, 60, ${0.12 + Math.random() * 0.18})`
      : `rgba(210, 210, 210, ${0.1 + Math.random() * 0.14})`;
    bCtx.lineWidth = thickness;
    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.lineTo(x + len, y);
    bCtx.stroke();
  }

  // Subtle organic seasoning mottling / flame-cured spots
  for (let i = 0; i < 42; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const rx = 12 + Math.random() * 38;
    const ry = 4 + Math.random() * 12;
    const grad = cCtx.createRadialGradient(x, y, 1, x, y, rx);
    grad.addColorStop(0, 'rgba(138, 96, 44, 0.13)');
    grad.addColorStop(1, 'rgba(138, 96, 44, 0)');
    cCtx.save();
    cCtx.translate(x, y);
    cCtx.scale(1, ry / rx);
    cCtx.fillStyle = grad;
    cCtx.beginPath();
    cCtx.arc(0, 0, rx, 0, Math.PI * 2);
    cCtx.fill();
    cCtx.restore();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(bumpCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap, roughnessMap };
}
