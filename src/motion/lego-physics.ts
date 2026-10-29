/**
 * LEGO Physics Box — Componente Modular para Hero
 * Three.js + Rapier WASM Physics + Cursor Kinematic Push
 * Carga completa de las 24 piezas de /models/lego_bricks.glb a ancho completo.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import RAPIER from '@dimforge/rapier3d-compat';

export interface LegoHeroOptions {
  canvas: HTMLCanvasElement;
  brickCount?: number;
}

export async function initLegoHeroPhysics({ canvas, brickCount = 55 }: LegoHeroOptions) {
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
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, canvas.clientWidth / canvas.clientHeight, 0.1, 200);
  camera.position.set(0, 0, 18);

  const ambient = new THREE.AmbientLight(0xffffff, 2.2);
  scene.add(ambient);

  const dirLight = new THREE.DirectionalLight(0xfff8ee, 3.6);
  dirLight.position.set(6, 14, 8);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(1024, 1024);
  scene.add(dirLight);

  const rimLight = new THREE.DirectionalLight(0x4cc9f0, 1.2);
  rimLight.position.set(-8, 4, -8);
  scene.add(rimLight);

  const world = new RAPIER.World({ x: 0.0, y: -14.0, z: 0.0 });
  world.timestep = 1 / 180;

  const mouseBody = world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased());
  world.createCollider(RAPIER.ColliderDesc.ball(2.2).setRestitution(0.2).setFriction(0.6), mouseBody);

  let wallBodies: RAPIER.RigidBody[] = [];
  const brickBodies: { mesh: THREE.Mesh; rigidBody: RAPIER.RigidBody }[] = [];
  const mousePos3D = new THREE.Vector3();
  const currentHandPos = new THREE.Vector3();

  function buildWalls() {
    wallBodies.forEach((b) => world.removeRigidBody(b));
    wallBodies = [];

    const aspect = canvas.clientWidth / canvas.clientHeight;
    const vFov = (camera.fov * Math.PI) / 180;
    const h = 2 * Math.tan(vFov / 2) * camera.position.z * 0.88;
    const w = h * aspect;
    const d = 5;
    const t = 1;

    // Caja a pantalla completa
    const boxW = w * 0.98;
    const boxH = h * 0.95;

    const walls = [
      { pos: [0, -boxH / 2, 0], size: [boxW / 2, t / 2, d / 2] },
      { pos: [0, boxH / 2, 0], size: [boxW / 2, t / 2, d / 2] },
      { pos: [-boxW / 2, 0, 0], size: [t / 2, boxH / 2, d / 2] },
      { pos: [boxW / 2, 0, 0], size: [t / 2, boxH / 2, d / 2] },
      { pos: [0, 0, -d / 2], size: [boxW / 2, boxH / 2, t / 2] },
      { pos: [0, 0, d / 2], size: [boxW / 2, boxH / 2, t / 2] },
    ];

    walls.forEach(({ pos, size }) => {
      const b = world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(pos[0], pos[1], pos[2]));
      world.createCollider(RAPIER.ColliderDesc.cuboid(size[0], size[1], size[2]), b);
      wallBodies.push(b);
    });
  }

  buildWalls();

  // Extracción de las 24 piezas de LEGO auténticas del modelo GLB
  const templates: { geometry: THREE.BufferGeometry; material: THREE.Material; bbox: THREE.Box3 }[] = [];
  const loader = new GLTFLoader();

  try {
    const gltf = await loader.loadAsync('/models/lego_bricks.glb');
    gltf.scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const geom = mesh.geometry.clone();
        geom.center(); // Centra el centro de masa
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

  const count = canvas.clientWidth < 768 ? Math.floor(brickCount / 2) : brickCount;
  const aspect = canvas.clientWidth / canvas.clientHeight;
  const vFov = (camera.fov * Math.PI) / 180;
  const boxW = 2 * Math.tan(vFov / 2) * camera.position.z * 0.88 * aspect * 0.95;

  for (let i = 0; i < count; i++) {
    const px = (Math.random() - 0.5) * (boxW * 0.85);
    const py = Math.random() * 8 - 1;
    const pz = (Math.random() - 0.5) * 3;
    const scale = 0.65 + Math.random() * 0.25;

    let mesh: THREE.Mesh;
    let hx = 0.5 * scale, hy = 0.3 * scale, hz = 0.5 * scale;

    if (templates.length > 0) {
      const t = templates[i % templates.length];
      mesh = new THREE.Mesh(t.geometry, t.material);
      mesh.scale.setScalar(scale);
      hx = Math.max(0.15, Math.abs((t.bbox.max.x - t.bbox.min.x) / 2) * scale);
      hy = Math.max(0.15, Math.abs((t.bbox.max.y - t.bbox.min.y) / 2) * scale);
      hz = Math.max(0.15, Math.abs((t.bbox.max.z - t.bbox.min.z) / 2) * scale);
    } else {
      const colors = [0xffd700, 0xff4d6d, 0x4cc9f0, 0x7bed9f, 0xa29bfe, 0xff6b35];
      mesh = new THREE.Mesh(
        new THREE.BoxGeometry(hx * 2, hy * 2, hz * 2),
        new THREE.MeshStandardMaterial({ color: colors[i % colors.length], roughness: 0.25 })
      );
    }

    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);

    const quat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(Math.random() * Math.PI * 2, Math.random() * Math.PI * 2, Math.random() * Math.PI * 2)
    );

    const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(px, py, pz)
      .setRotation({ x: quat.x, y: quat.y, z: quat.z, w: quat.w })
      .setLinearDamping(0.35)
      .setAngularDamping(0.35)
      .setCcdEnabled(true);
    const body = world.createRigidBody(bodyDesc);
    world.createCollider(RAPIER.ColliderDesc.cuboid(hx, hy, hz).setRestitution(0.15).setFriction(0.7), body);
    brickBodies.push({ mesh, rigidBody: body });
  }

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
