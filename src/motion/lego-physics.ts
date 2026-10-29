/**
 * LEGO Physics Box — Componente Modular para Hero
 * Three.js + Rapier WASM Physics + Cursor Kinematic Push
 * Gobernado por /models/lego_bricks.glb con fallback geométrico.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import RAPIER from '@dimforge/rapier3d-compat';

const BRICK_NAMES = [
  'Brick_1x2_Dark_Pink', 'Brick_1x2_Transparent', 'Brick_1x2_Violet', 'Brick_1x2_Yellow',
  'Brick_2x2_Brown', 'Brick_2x2_Dark_Red', 'Brick_2x2_Dark_Yellow', 'Brick_2x2_Purple',
  'Brick_2x4_Black', 'Brick_2x4_Dark_Blue', 'Brick_2x4_Orange', 'Brick_2x4_Red',
  'Plane_1x2_Baby_Pink', 'Plane_1x2_Blue', 'Plane_1x2_Grey', 'Plane_1x2_Olive_Green',
  'Plane_2x2_Baby_Grey', 'Plane_2x2_Baby_Violet', 'Plane_2x2_Dark_Turquoise', 'Plane_2x2_Green',
  'Plane_2x4_Baby_Blue', 'Plane_2x4_Baby_Turquoise', 'Plane_2x4_Lime', 'Plane_2x4_White',
];

export interface LegoHeroOptions {
  canvas: HTMLCanvasElement;
  brickCount?: number;
}

export async function initLegoHeroPhysics({ canvas, brickCount = 38 }: LegoHeroOptions) {
  await RAPIER.init();

  let isDestroyed = false;
  let animId = 0;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, canvas.clientWidth / canvas.clientHeight, 0.1, 200);
  camera.position.set(0, 0, 18);

  const ambient = new THREE.AmbientLight(0xffffff, 1.8);
  scene.add(ambient);

  const dirLight = new THREE.DirectionalLight(0xfff8ee, 3.2);
  dirLight.position.set(6, 14, 8);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(1024, 1024);
  scene.add(dirLight);

  const world = new RAPIER.World({ x: 0.0, y: -14.0, z: 0.0 });
  world.timestep = 1 / 180;

  const mouseBody = world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased());
  world.createCollider(RAPIER.ColliderDesc.ball(1.8).setRestitution(0.2).setFriction(0.4), mouseBody);

  let wallBodies: RAPIER.RigidBody[] = [];
  const brickBodies: { mesh: THREE.Mesh; rigidBody: RAPIER.RigidBody }[] = [];
  const mousePos3D = new THREE.Vector3();
  const currentHandPos = new THREE.Vector3();

  function buildWalls() {
    wallBodies.forEach((b) => world.removeRigidBody(b));
    wallBodies = [];

    const aspect = canvas.clientWidth / canvas.clientHeight;
    const vFov = (camera.fov * Math.PI) / 180;
    const h = 2 * Math.tan(vFov / 2) * camera.position.z * 0.85;
    const w = h * aspect;
    const d = 5;
    const t = 1;

    // Caja orientada hacia la mitad derecha de la pantalla en desktop
    const isDesktop = canvas.clientWidth > 768;
    const centerX = isDesktop ? w * 0.18 : 0;
    const boxW = isDesktop ? w * 0.58 : w * 0.85;

    const walls = [
      { pos: [centerX, -h / 2, 0], size: [boxW / 2, t / 2, d / 2] },
      { pos: [centerX, h / 2, 0], size: [boxW / 2, t / 2, d / 2] },
      { pos: [centerX - boxW / 2, 0, 0], size: [t / 2, h / 2, d / 2] },
      { pos: [centerX + boxW / 2, 0, 0], size: [t / 2, h / 2, d / 2] },
      { pos: [centerX, 0, -d / 2], size: [boxW / 2, h / 2, t / 2] },
      { pos: [centerX, 0, d / 2], size: [boxW / 2, h / 2, t / 2] },
    ];

    walls.forEach(({ pos, size }) => {
      const b = world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(pos[0], pos[1], pos[2]));
      world.createCollider(RAPIER.ColliderDesc.cuboid(size[0], size[1], size[2]), b);
      wallBodies.push(b);
    });
  }

  buildWalls();

  // Carga de modelos GLB
  const templates: Record<string, { geometry: THREE.BufferGeometry; material: THREE.Material; bbox: THREE.Box3 }> = {};
  const loader = new GLTFLoader();

  try {
    const gltf = await loader.loadAsync('/models/lego_bricks.glb');
    gltf.scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const name = BRICK_NAMES.find((n) => mesh.name === n || (mesh.parent && mesh.parent.name === n));
        if (name && !templates[name]) {
          const geom = mesh.geometry.clone();
          geom.computeBoundingBox();
          const mat = Array.isArray(mesh.material) ? mesh.material[0].clone() : mesh.material.clone();
          templates[name] = { geometry: geom, material: mat, bbox: geom.boundingBox! };
        }
      }
    });
  } catch (err) {
    console.warn('[LegoHero] Usando fallback de piezas geométricas:', err);
  }

  const templateKeys = Object.keys(templates);
  const count = canvas.clientWidth < 768 ? Math.floor(brickCount / 2) : brickCount;

  for (let i = 0; i < count; i++) {
    const isDesktop = canvas.clientWidth > 768;
    const px = (isDesktop ? 2.5 : 0) + (Math.random() - 0.5) * 5;
    const py = Math.random() * 8 - 1;
    const pz = (Math.random() - 0.5) * 3;
    const scale = 0.55 + Math.random() * 0.25;

    let mesh: THREE.Mesh;
    let hx = 0.5 * scale, hy = 0.3 * scale, hz = 0.5 * scale;

    if (templateKeys.length > 0) {
      const t = templates[templateKeys[i % templateKeys.length]];
      mesh = new THREE.Mesh(t.geometry, t.material);
      mesh.scale.setScalar(scale);
      hx = Math.max(0.1, Math.abs((t.bbox.max.x - t.bbox.min.x) / 2) * scale);
      hy = Math.max(0.1, Math.abs((t.bbox.max.y - t.bbox.min.y) / 2) * scale);
      hz = Math.max(0.1, Math.abs((t.bbox.max.z - t.bbox.min.z) / 2) * scale);
    } else {
      const colors = [0xffd700, 0xff4d6d, 0x4cc9f0, 0x7bed9f, 0xa29bfe, 0xff6b35];
      mesh = new THREE.Mesh(
        new THREE.BoxGeometry(hx * 2, hy * 2, hz * 2),
        new THREE.MeshStandardMaterial({ color: colors[i % colors.length], roughness: 0.3 })
      );
    }

    mesh.castShadow = true;
    scene.add(mesh);

    const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(px, py, pz)
      .setLinearDamping(0.4)
      .setAngularDamping(0.4)
      .setCcdEnabled(true);
    const body = world.createRigidBody(bodyDesc);
    world.createCollider(RAPIER.ColliderDesc.cuboid(hx, hy, hz).setRestitution(0.15).setFriction(0.7), body);
    brickBodies.push({ mesh, rigidBody: body });
  }

  // Pointer tracking
  const onPointerMove = (e: MouseEvent | TouchEvent) => {
    const clientX = 'touches' in e && e.touches.length > 0 ? e.touches[0].clientX : (e as MouseEvent).clientX;
    const clientY = 'touches' in e && e.touches.length > 0 ? e.touches[0].clientY : (e as MouseEvent).clientY;
    const rect = canvas.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((clientY - rect.top) / rect.height) * 2 + 1;

    const vec = new THREE.Vector3(nx, ny, 0.5);
    vec.unproject(camera);
    const dir = vec.sub(camera.position).normalize();
    const dist = -camera.position.z / dir.z;
    mousePos3D.copy(camera.position.clone().add(dir.multiplyScalar(dist)));
  };

  window.addEventListener('mousemove', onPointerMove, { passive: true });
  window.addEventListener('touchmove', onPointerMove, { passive: true });

  const onResize = () => {
    if (!canvas || isDestroyed) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    buildWalls();
  };
  window.addEventListener('resize', onResize);

  function loop() {
    if (isDestroyed) return;
    currentHandPos.lerp(mousePos3D, 0.08);
    mouseBody.setNextKinematicTranslation(currentHandPos);

    for (let i = 0; i < 3; i++) world.step();

    for (const { mesh, rigidBody } of brickBodies) {
      const p = rigidBody.translation();
      const r = rigidBody.rotation();
      mesh.position.set(p.x, p.y, p.z);
      mesh.quaternion.set(r.x, r.y, r.z, r.w);
    }

    renderer.render(scene, camera);
    animId = requestAnimationFrame(loop);
  }

  loop();

  return {
    destroy: () => {
      isDestroyed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      world.free();
    },
  };
}
