/**
 * LEGO Physics Box — Componente Modular para Hero
 * Three.js + Rapier WASM Physics + Cursor Kinematic Push
 * Carga de 24 piezas de /models/lego_bricks.glb con soporte adaptativo mobile.
 */
import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import { setupLegoScene, loadLegoTemplates } from './lego-loader';

export interface LegoHeroOptions {
  canvas: HTMLCanvasElement;
  brickCount?: number;
}

export async function initLegoHeroPhysics({ canvas, brickCount = 55 }: LegoHeroOptions) {
  await RAPIER.init();

  let isDestroyed = false;
  let animId = 0;

  const { renderer, scene, camera } = setupLegoScene(canvas);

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

    const isMobile = canvas.clientWidth <= 768;
    const aspect = canvas.clientWidth / canvas.clientHeight;
    const vFov = (camera.fov * Math.PI) / 180;
    const h = 2 * Math.tan(vFov / 2) * camera.position.z * 0.88;
    const w = h * aspect;
    const d = 5;
    const t = 1;

    // En mobile, la caja se posiciona en la mitad inferior para que el texto arriba quede libre
    const boxW = w * 0.98;
    const boxH = isMobile ? h * 0.48 : h * 0.95;
    const centerY = isMobile ? -h * 0.24 : 0;

    const walls = [
      { pos: [0, centerY - boxH / 2, 0], size: [boxW / 2, t / 2, d / 2] },
      { pos: [0, centerY + boxH / 2, 0], size: [boxW / 2, t / 2, d / 2] },
      { pos: [-boxW / 2, centerY, 0], size: [t / 2, boxH / 2, d / 2] },
      { pos: [boxW / 2, centerY, 0], size: [t / 2, boxH / 2, d / 2] },
      { pos: [0, centerY, -d / 2], size: [boxW / 2, boxH / 2, t / 2] },
      { pos: [0, centerY, d / 2], size: [boxW / 2, boxH / 2, t / 2] },
    ];

    walls.forEach(({ pos, size }) => {
      const b = world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(pos[0], pos[1], pos[2]));
      world.createCollider(RAPIER.ColliderDesc.cuboid(size[0], size[1], size[2]), b);
      wallBodies.push(b);
    });
  }

  buildWalls();

  const templates = await loadLegoTemplates();

  const isMobile = canvas.clientWidth <= 768;
  const count = isMobile ? Math.floor(brickCount / 2) : brickCount;
  const aspect = canvas.clientWidth / canvas.clientHeight;
  const vFov = (camera.fov * Math.PI) / 180;
  const totalH = 2 * Math.tan(vFov / 2) * camera.position.z * 0.88;
  const boxW = totalH * aspect * 0.95;
  const centerY = isMobile ? -totalH * 0.24 : 0;
  const boxH = isMobile ? totalH * 0.48 : totalH * 0.95;

  for (let i = 0; i < count; i++) {
    const px = (Math.random() - 0.5) * (boxW * 0.85);
    const py = isMobile
      ? centerY + (Math.random() - 0.2) * (boxH * 0.5)
      : Math.random() * 8 - 1;
    const pz = (Math.random() - 0.5) * 3;
    const scale = (isMobile ? 0.55 : 0.65) + Math.random() * 0.2;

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
    if (mouseBody) {
      mouseBody.setNextKinematicTranslation({
        x: currentHandPos.x,
        y: currentHandPos.y,
        z: currentHandPos.z,
      });
    }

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
