import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export interface LegoTemplate {
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
  bbox: THREE.Box3;
}

/**
 * Configura renderer, cámara y luces para la escena de LEGOs.
 */
export function setupLegoScene(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, canvas.clientWidth / canvas.clientHeight, 0.1, 200);
  camera.position.set(0, 0, 18);

  scene.add(new THREE.AmbientLight(0xffffff, 2.2));

  const dirLight = new THREE.DirectionalLight(0xfff8ee, 3.6);
  dirLight.position.set(6, 14, 8);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(1024, 1024);
  scene.add(dirLight);

  const rimLight = new THREE.DirectionalLight(0x4cc9f0, 1.2);
  rimLight.position.set(-8, 4, -8);
  scene.add(rimLight);

  return { renderer, scene, camera };
}

/**
 * Carga y procesa las piezas del modelo GLB de LEGOs centrando sus geometrías.
 */
export async function loadLegoTemplates(url = '/models/lego_bricks.glb'): Promise<LegoTemplate[]> {
  const templates: LegoTemplate[] = [];
  const loader = new GLTFLoader();

  try {
    const gltf = await loader.loadAsync(url);
    gltf.scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const geom = mesh.geometry.clone();
        geom.center();
        geom.computeBoundingBox();
        const bbox = geom.boundingBox!;

        let mat: THREE.Material;
        if (Array.isArray(mesh.material)) {
          mat = mesh.material[0].clone();
        } else {
          mat = mesh.material.clone();
        }
        (mat as any).roughness = Math.max(0.12, ((mat as any).roughness ?? 0.4) - 0.1);
        (mat as any).metalness = ((mat as any).metalness ?? 0) + 0.05;

        templates.push({ geometry: geom, material: mat, bbox });
      }
    });
  } catch (err) {
    console.warn('[LegoHero] Error cargando modelo de LEGOs:', err);
  }

  return templates;
}
