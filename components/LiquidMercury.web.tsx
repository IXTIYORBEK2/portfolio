
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export default function LiquidMercury() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 7);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = new RoomEnvironment(renderer);
    scene.environment = pmrem.fromScene(environment).texture;
    environment.dispose();

    const material = new THREE.MeshPhysicalMaterial({
      color: 0xdce4ec,
      metalness: 1,
      roughness: 0.09,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 2.2,
    });

    const liquidGroup = new THREE.Group();
    scene.add(liquidGroup);

    // Ochiq, egri va notekis suyuq metall oqimi
  
const points = [
  new THREE.Vector3(-1.25, -0.25, 0.1),
  new THREE.Vector3(-1.1, 0.55, 0.25),
  new THREE.Vector3(-0.55, 1.0, -0.1),
  new THREE.Vector3(0.25, 0.95, 0.25),
  new THREE.Vector3(1.0, 0.45, -0.15),
  new THREE.Vector3(1.2, -0.35, 0.2),
  new THREE.Vector3(0.65, -0.95, -0.2),
  new THREE.Vector3(-0.2, -0.9, 0.25),
  new THREE.Vector3(-0.9, -0.55, -0.1),
];

const curve = new THREE.CatmullRomCurve3(
  points,
  true,
  'catmullrom',
  0.5
);
  
function createFluidTube(
  path: THREE.CatmullRomCurve3,
  radius: number,
  segments: number,
  radialSegments: number
) {
  const frames = path.computeFrenetFrames(segments, true);

  const positions: number[] = [];
  const indices: number[] = [];
  const uvs: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const point = path.getPointAt(t);

    // Oqim bo'ylab boshlang'ich qalinlik
    const swell =
      0.78 +
      0.24 * Math.sin(t * Math.PI * 4) +
      0.12 * Math.sin(t * Math.PI * 9);

    for (let j = 0; j <= radialSegments; j++) {
      const angle = (j / radialSegments) * Math.PI * 2;

      const normal = frames.normals[i].clone()
        .multiplyScalar(Math.cos(angle));

      const binormal = frames.binormals[i].clone()
        .multiplyScalar(Math.sin(angle));

      const vertex = point.clone().add(
        normal.add(binormal).multiplyScalar(radius * swell)
      );

      positions.push(vertex.x, vertex.y, vertex.z);
      uvs.push(t, j / radialSegments);

      if (i < segments && j < radialSegments) {
        const a = i * (radialSegments + 1) + j;
        const b = a + radialSegments + 1;

        indices.push(a, b, a + 1);
        indices.push(b, b + 1, a + 1);
      }
    }
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute(uvs, 2)
  );

  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

const mainFluid = new THREE.Mesh(
  createFluidTube(curve, 0.34, 240, 40),
  material
);

liquidGroup.add(mainFluid);

    // Qo‘shimcha oqayotgan ingichka metall oqimi
    const sideCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.0, 0.3, 0.1),
      new THREE.Vector3(-0.55, 1.0, 0.35),
      new THREE.Vector3(0.15, 1.1, 0.1),
      new THREE.Vector3(0.65, 0.75, -0.1),
    ]);

    const sideFluid = new THREE.Mesh(
      createFluidTube(sideCurve, 0.105, 100, 24),
      material
    );
    liquidGroup.add(sideFluid);

    // Suyuqlik tomchilari
    const droplets: THREE.Mesh[] = [];

    const dropletGeometry = new THREE.SphereGeometry(1, 32, 24);

    for (let i = 0; i < 5; i++) {
      const drop = new THREE.Mesh(dropletGeometry, material);
      drop.scale.set(
        0.07 + Math.random() * 0.06,
        0.1 + Math.random() * 0.08,
        0.07 + Math.random() * 0.05
      );

      liquidGroup.add(drop);
      droplets.push(drop);
    }

    const clock = new THREE.Clock();
    let frame = 0;

    const resize = () => {
      const width = canvas.clientWidth || 320;
      const height = canvas.clientHeight || 320;

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();


const animate = () => {
  frame = requestAnimationFrame(animate);


  const time = clock.getElapsedTime();

  // Butun suyuqlik orbitasi
  liquidGroup.rotation.y = time * 0.32;
  liquidGroup.rotation.x = Math.sin(time * 0.4) * 0.25;
  liquidGroup.rotation.z = time * 0.12;

  // Orbitadagi tebranish
  liquidGroup.position.y = Math.sin(time * 0.8) * 0.1;

  // Suyuqlik hajmining o'zgarishi
  liquidGroup.scale.set(
    1 + Math.sin(time * 0.7) * 0.025,
    1 + Math.cos(time * 0.6) * 0.035,
    1
  );

  // Tomchilar orbitada harakatlanadi
  droplets.forEach((drop, i) => {
    const angle = time * 0.8 + i * (Math.PI * 2 / droplets.length);
    const radius = 1.45 + Math.sin(time + i) * 0.12;

    drop.position.set(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius * 0.72,
      Math.sin(angle * 1.5) * 0.35
    );

    drop.rotation.x = angle;
    drop.rotation.y = angle * 0.8;
  });

  renderer.render(scene, camera);
};

animate();


    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();

      liquidGroup.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
        }
      });

      material.dispose();
      dropletGeometry.dispose();
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        background: 'transparent',
        touchAction: 'pan-y',
      }}
    />
  );
}
