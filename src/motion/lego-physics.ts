/**
 * LEGO Physics Box — Componente Modular para Hero
 * Three.js + Rapier WASM Physics + Cursor Kinematic Push
 * Contención robusta con paredes sólidas, sub-stepping 4x y anti-tunneling.
 */
import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import { setupLegoScene, loadLegoTemplates } from './lego-loader';

export interface LegoHeroOptions {
  canvas: HTMLCanvasElement;
  brickCount?: number;
}

const WALL_T = 10;

export async function initLegoHeroPhysics({ canvas, brickCount = 55 }: LegoHeroOptions) {
  await RAPIER.init();

  let isDestroyed = false;
  let animId = 0;

  const { renderer, scene, camera } = setupLegoScene(canvas);
  const world = new RAPIER.World({ x: 0.0, y: -10.0, z: 0.0 });
  world.timestep = 1 / 240;
  world.numSolverIterations = 8;
  world.numInternalPgsIterations = 4;

  const mouseBody = world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased());
  world.createCollider(RAPIER.ColliderDesc.ball(2.2).setRestitution(0.1).setFriction(0.5), mouseBody);

  let wallBodies: RAPIER.RigidBody[] = [];
  const brickBodies: { mesh: THREE.Mesh; rigidBody: RAPIER.RigidBody }[] = [];
  const mousePos3D = new THREE.Vector3(), currentHandPos = new THREE.Vector3();
  let boxW = 10, boxH = 10, centerY = 0, boxD = 8;

  function buildWalls() {
    wallBodies.forEach((b) => world.removeRigidBody(b));
    wallBodies = [];

    const isMobile = canvas.clientWidth <= 768;
    const aspect = canvas.clientWidth / canvas.clientHeight;
    const totalH = 2 * Math.tan(((camera.fov * Math.PI) / 180) / 2) * camera.position.z * 0.88;
    boxW = totalH * aspect * 0.96;
    boxH = isMobile ? totalH * 0.50 : totalH * 0.94;
    centerY = isMobile ? -totalH * 0.25 : 0;
    boxD = 8.0;

    const hw = boxW / 2, hh = boxH / 2, hd = boxD / 2, ht = WALL_T / 2;
    const walls = [
      { pos: [0, centerY - hh - ht, 0], size: [hw + ht, ht, hd + ht] },
      { pos: [0, centerY + hh + ht, 0], size: [hw + ht, ht, hd + ht] },
      { pos: [-hw - ht, centerY, 0], size: [ht, hh + ht, hd + ht] },
      { pos: [hw + ht, centerY, 0], size: [ht, hh + ht, hd + ht] },
      { pos: [0, centerY, -hd - ht], size: [hw + ht, hh + ht, ht] },
      { pos: [0, centerY, hd + ht], size: [hw + ht, hh + ht, ht] },
    ];

    walls.forEach(({ pos, size }) => {
      const b = world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(pos[0], pos[1], pos[2]));
      world.createCollider(RAPIER.ColliderDesc.cuboid(size[0], size[1], size[2]).setRestitution(0.15).setFriction(0.8), b);
      wallBodies.push(b);
    });
  }

  buildWalls();

  const templates = await loadLegoTemplates();
  const isMobile = canvas.clientWidth <= 768;
  const count = isMobile ? Math.floor(brickCount / 2) : brickCount;

  for (let i = 0; i < count; i++) {
    const scale = (isMobile ? 0.55 : 0.65) + Math.random() * 0.2;
    let mesh: THREE.Mesh;
    let hx = 0.5 * scale, hy = 0.3 * scale, hz = 0.5 * scale;

    if (templates.length > 0) {
      const t = templates[i % templates.length];
      mesh = new THREE.Mesh(t.geometry, t.material);
      mesh.scale.setScalar(scale);
      hx = Math.max(0.08, Math.abs((t.bbox.max.x - t.bbox.min.x) / 2) * scale);
      hy = Math.max(0.06, Math.abs((t.bbox.max.y - t.bbox.min.y) / 2) * scale);
      hz = Math.max(0.08, Math.abs((t.bbox.max.z - t.bbox.min.z) / 2) * scale);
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

    const px = (Math.random() - 0.5) * (boxW * 0.85);
    const py = isMobile
      ? centerY + (Math.random() - 0.4) * (boxH * 0.45)
      : centerY - boxH * 0.15 + Math.random() * (boxH * 0.45);
    const pz = (Math.random() - 0.5) * (boxD * 0.6);

    const quat = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(Math.random() * Math.PI * 2, Math.random() * Math.PI * 2, Math.random() * Math.PI * 2)
    );

    const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(px, py, pz)
      .setRotation({ x: quat.x, y: quat.y, z: quat.z, w: quat.w })
      .setLinearDamping(0.5)
      .setAngularDamping(0.5)
      .setCcdEnabled(true)
      .setCanSleep(true);

    const body = world.createRigidBody(bodyDesc);
    const colDesc = RAPIER.ColliderDesc.cuboid(hx, hy, hz).setRestitution(0.15).setFriction(0.8).setDensity(1.2);
    world.createCollider(colDesc, body);
    brickBodies.push({ mesh, rigidBody: body });
  }

  const onPointerMove = (e: MouseEvent | TouchEvent) => {
    const cx = 'touches' in e && e.touches.length > 0 ? e.touches[0].clientX : (e as MouseEvent).clientX;
    const cy = 'touches' in e && e.touches.length > 0 ? e.touches[0].clientY : (e as MouseEvent).clientY;
    const rect = canvas.getBoundingClientRect();
    const nx = ((cx - rect.left) / rect.width) * 2 - 1;
    const ny = -((cy - rect.top) / rect.height) * 2 + 1;

    const vec = new THREE.Vector3(nx, ny, 0.5).unproject(camera);
    const dir = vec.sub(camera.position).normalize();
    const dist = -camera.position.z / dir.z;
    mousePos3D.copy(camera.position.clone().add(dir.multiplyScalar(dist)));
  };

  window.addEventListener('mousemove', onPointerMove, { passive: true });
  window.addEventListener('touchmove', onPointerMove, { passive: true });

  const onResize = () => {
    if (!canvas || isDestroyed) return;
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    buildWalls();
  };
  window.addEventListener('resize', onResize);

  function loop() {
    if (isDestroyed) return;
    currentHandPos.lerp(mousePos3D, 0.05);
    if (mouseBody) {
      mouseBody.setNextKinematicTranslation({
        x: currentHandPos.x,
        y: currentHandPos.y,
        z: currentHandPos.z,
      });
    }

    for (let i = 0; i < 4; i++) world.step();

    for (const { mesh, rigidBody } of brickBodies) {
      const p = rigidBody.translation();
      const r = rigidBody.rotation();

      if (Math.abs(p.x) > boxW || Math.abs(p.y - centerY) > boxH || Math.abs(p.z) > boxD) {
        rigidBody.setTranslation({ x: 0, y: centerY, z: 0 }, true);
        rigidBody.setLinvel({ x: 0, y: 0, z: 0 }, true);
      }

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
