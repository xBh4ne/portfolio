import {
  ACESFilmicToneMapping,
  BoxGeometry,
  DirectionalLight,
  DynamicDrawUsage,
  Euler,
  Group,
  HemisphereLight,
  InstancedMesh,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  Quaternion,
  Scene,
  Timer,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import {
  buildDust,
  buildRibbonCubes,
  CAMERA_BASE_Z,
  CAMERA_FOV,
  type DustSpec,
  RIBBON_CUBE_SIZE,
  RIBBON_HEIGHT,
  type RibbonCube,
  type RibbonPalette,
  ribbonPoint,
  ribbonSpine,
  ribbonTwist,
  type Vec3Out,
} from "./hero-ribbon";

export type HeroSceneHandle = {
  dispose: () => void;
  pulse: (normX: number, normY: number) => void;
};

type CubeRuntime = {
  spec: RibbonCube;
  mesh: InstancedMesh;
  index: number;
  disp: number;
  vel: number;
};

type DustRuntime = {
  spec: DustSpec;
  mesh: InstancedMesh;
  index: number;
};

const PIXEL_RATIO_MOBILE = 1.5;
const PIXEL_RATIO_DESKTOP = 1.75;
const GOLDEN_SPIN = 0.18;
const PULSE_SPREAD = 0.55;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function mountHeroScene(container: HTMLElement): HeroSceneHandle | null {
  let renderer: WebGLRenderer;

  try {
    renderer = new WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.96;

  const canvas = renderer.domElement;
  canvas.className = "hero-3d__canvas";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(
    CAMERA_FOV,
    Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
    0.1,
    40,
  );
  camera.position.set(0, 0, CAMERA_BASE_Z);

  scene.add(new HemisphereLight(0xfff3df, 0x1a1714, 0.6));

  const keyLight = new DirectionalLight(0xfff1d6, 2.6);
  keyLight.position.set(-3.4, 5.2, 4.8);
  scene.add(keyLight);

  const rimLight = new DirectionalLight(0xffc36b, 2.1);
  rimLight.position.set(4.2, -1.5, -3.2);
  scene.add(rimLight);

  const fillLight = new DirectionalLight(0xc7d7ff, 0.5);
  fillLight.position.set(3.6, 3.2, 4.4);
  scene.add(fillLight);

  const frontLight = new DirectionalLight(0xffffff, 0.75);
  frontLight.position.set(0, 1.2, 5.5);
  scene.add(frontLight);

  const cubeGeometry = new RoundedBoxGeometry(1, 1, 1, 1, 0.16);
  const dustGeometry = new BoxGeometry(1, 1, 1);

  const materials: Record<RibbonPalette, MeshStandardMaterial> = {
    ivory: new MeshStandardMaterial({
      color: 0xebe5d9,
      roughness: 0.5,
      metalness: 0.04,
    }),
    gold: new MeshStandardMaterial({
      color: 0xd9a441,
      roughness: 0.28,
      metalness: 0.58,
    }),
    charcoal: new MeshStandardMaterial({
      color: 0x37342f,
      roughness: 0.55,
      metalness: 0.2,
    }),
  };

  const sculpture = new Group();
  sculpture.rotation.set(-0.05, 0.35, 0);
  scene.add(sculpture);

  const cubeSpecs = buildRibbonCubes();
  const counts: Record<RibbonPalette, number> = {
    ivory: 0,
    gold: 0,
    charcoal: 0,
  };
  for (const spec of cubeSpecs) counts[spec.palette] += 1;

  const ribbonMeshes: Record<RibbonPalette, InstancedMesh> = {
    ivory: new InstancedMesh(cubeGeometry, materials.ivory, counts.ivory),
    gold: new InstancedMesh(cubeGeometry, materials.gold, counts.gold),
    charcoal: new InstancedMesh(
      cubeGeometry,
      materials.charcoal,
      counts.charcoal,
    ),
  };
  for (const palette of Object.keys(ribbonMeshes) as RibbonPalette[]) {
    const mesh = ribbonMeshes[palette];
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    mesh.frustumCulled = false;
    sculpture.add(mesh);
  }

  const cursors: Record<RibbonPalette, number> = {
    ivory: 0,
    gold: 0,
    charcoal: 0,
  };
  const cubes: CubeRuntime[] = cubeSpecs.map((spec) => {
    const index = cursors[spec.palette];
    cursors[spec.palette] += 1;
    return {
      spec,
      mesh: ribbonMeshes[spec.palette],
      index,
      disp: 0,
      vel: 0,
    };
  });

  const dustSpecs = buildDust();
  const dustPalette = (palette: RibbonPalette): RibbonPalette =>
    palette === "charcoal" ? "ivory" : palette;
  const dustCounts: Record<"ivory" | "gold", number> = { ivory: 0, gold: 0 };
  for (const spec of dustSpecs)
    dustCounts[dustPalette(spec.palette) as "ivory" | "gold"] += 1;

  const dustMeshes: Record<"ivory" | "gold", InstancedMesh> = {
    ivory: new InstancedMesh(dustGeometry, materials.ivory, dustCounts.ivory),
    gold: new InstancedMesh(dustGeometry, materials.gold, dustCounts.gold),
  };
  for (const key of ["ivory", "gold"] as const) {
    const mesh = dustMeshes[key];
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    mesh.frustumCulled = false;
    scene.add(mesh);
  }

  const dustCursors = { ivory: 0, gold: 0 };
  const dust: DustRuntime[] = dustSpecs.map((spec) => {
    const key = dustPalette(spec.palette) as "ivory" | "gold";
    const index = dustCursors[key];
    dustCursors[key] += 1;
    return { spec, mesh: dustMeshes[key], index };
  });

  const orbitTilt = new Group();
  orbitTilt.rotation.set(1.06, 0, 0.4);
  sculpture.add(orbitTilt);

  const ORBIT_RADIUS = 2.02;
  const ringGeometry = new TorusGeometry(ORBIT_RADIUS, 0.006, 6, 160);
  const ringMaterial = new MeshBasicMaterial({
    color: 0xf2eee6,
    transparent: true,
    opacity: 0.55,
    depthTest: false,
    depthWrite: false,
  });
  const ring = new Mesh(ringGeometry, ringMaterial);
  ring.rotation.x = Math.PI / 2;
  ring.renderOrder = 10;
  orbitTilt.add(ring);

  const satellite = new Mesh(cubeGeometry, materials.gold);
  satellite.scale.setScalar(RIBBON_CUBE_SIZE * 0.96);
  orbitTilt.add(satellite);

  const dummy = new Object3D();
  const quaternion = new Quaternion();
  const euler = new Euler();
  const outward = new Vector3();
  const spine: Vec3Out = { x: 0, y: 0, z: 0 };
  const point: Vec3Out = { x: 0, y: 0, z: 0 };
  const satellitePosition = new Vector3();

  const state = {
    dragging: false,
    moved: 0,
    downTime: 0,
    lastX: 0,
    lastY: 0,
    dragYaw: 0,
    dragPitch: 0,
    dragVelY: 0,
    dragVelX: 0,
    pointerYaw: 0,
    pointerPitch: 0,
    targetPointerYaw: 0,
    targetPointerPitch: 0,
    burst: 0,
    spin: 0.35,
    spinKick: 0,
  };

  const timer = new Timer();
  timer.connect(document);

  let running = false;
  let disposed = false;
  let visible = true;

  function renderRibbon(time: number, delta: number) {
    const damping = 6.2;
    const stiffness = 46;

    for (const cube of cubes) {
      cube.vel += (-stiffness * cube.disp - damping * cube.vel) * delta;
      cube.disp += cube.vel * delta;
      if (cube.disp > 0.58) {
        cube.disp = 0.58;
        cube.vel *= -0.3;
      } else if (cube.disp < -0.32) {
        cube.disp = -0.32;
        cube.vel *= -0.3;
      }

      const { u, v, size, phase, omega } = cube.spec;
      ribbonSpine(u, time, spine);
      ribbonPoint(u, v, time, spine, point);

      outward.set(point.x - spine.x, 0, point.z - spine.z);
      if (outward.lengthSq() < 1e-6) {
        outward.set(point.x, 0, point.z);
      }
      outward.normalize();

      const breath = Math.sin(time * 1.1 * omega + phase) * 0.016;
      const offset = cube.disp + breath;
      const twist = ribbonTwist(u, time);

      dummy.position.set(
        point.x + outward.x * offset,
        point.y + Math.sin(time * 0.9 + phase) * 0.018,
        point.z + outward.z * offset,
      );

      euler.set(
        Math.sin(phase + time * 0.42) * 0.26,
        twist * 0.92 + phase * 0.18,
        Math.cos(phase * 1.35 + time * 0.34) * 0.2,
      );
      quaternion.setFromEuler(euler);
      dummy.quaternion.copy(quaternion);

      const scale =
        RIBBON_CUBE_SIZE *
        size *
        (1 + Math.min(0.18, Math.abs(cube.vel) * 0.012));
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      cube.mesh.setMatrixAt(cube.index, dummy.matrix);
    }

    ribbonMeshes.ivory.instanceMatrix.needsUpdate = true;
    ribbonMeshes.gold.instanceMatrix.needsUpdate = true;
    ribbonMeshes.charcoal.instanceMatrix.needsUpdate = true;
  }

  function renderDust(time: number) {
    for (const particle of dust) {
      const { spec } = particle;
      const angle = spec.angle + time * spec.speed;
      const radius =
        spec.radius +
        Math.sin(time * 0.62 + spec.phase) * 0.11 +
        state.burst * 0.4;

      dummy.position.set(
        Math.cos(angle) * radius,
        spec.y + Math.sin(time * 0.82 + spec.phase) * 0.16,
        Math.sin(angle) * radius * 0.82,
      );
      euler.set(time * spec.spin, angle, time * spec.spin * 0.7);
      quaternion.setFromEuler(euler);
      dummy.quaternion.copy(quaternion);
      dummy.scale.setScalar(spec.size * (1 + state.burst * 0.28));
      dummy.updateMatrix();
      particle.mesh.setMatrixAt(particle.index, dummy.matrix);
    }

    dustMeshes.ivory.instanceMatrix.needsUpdate = true;
    dustMeshes.gold.instanceMatrix.needsUpdate = true;
  }

  function renderOrbit(time: number) {
    const angle = time * 0.5 + 0.9;
    satellitePosition.set(
      Math.cos(angle) * ORBIT_RADIUS,
      0,
      Math.sin(angle) * ORBIT_RADIUS,
    );
    satellite.position.copy(satellitePosition);
    satellite.rotation.set(time * 0.5, angle * 1.4, time * 0.35);
  }

  function applyRotations(time: number, delta: number) {
    state.spin += (GOLDEN_SPIN + state.spinKick) * delta;
    state.spinKick *= Math.exp(-delta * 1.8);

    if (!state.dragging) {
      state.dragYaw += state.dragVelY * delta;
      state.dragPitch = clamp(
        state.dragPitch + state.dragVelX * delta,
        -0.58,
        0.58,
      );
      const decay = Math.exp(-delta * 2.3);
      state.dragVelY *= decay;
      state.dragVelX *= decay;
    }

    const ease = 1 - Math.exp(-delta * 4.4);
    state.pointerYaw += (state.targetPointerYaw - state.pointerYaw) * ease;
    state.pointerPitch +=
      (state.targetPointerPitch - state.pointerPitch) * ease;

    sculpture.rotation.set(
      -0.05 + state.dragPitch + state.pointerPitch,
      state.spin + state.dragYaw + state.pointerYaw,
      Math.sin(time * 0.27) * 0.035 + state.dragPitch * 0.12,
    );
  }

  function frame(timestamp: number) {
    timer.update(timestamp);
    const delta = Math.min(timer.getDelta(), 0.05);
    const time = timer.getElapsed();

    state.burst *= Math.exp(-delta * 2.8);

    applyRotations(time, delta);
    renderRibbon(time, delta);
    renderDust(time);
    renderOrbit(time);

    renderer.render(scene, camera);
  }

  function start() {
    if (running || disposed || !visible || document.hidden) return;
    running = true;
    timer.update();
    renderer.setAnimationLoop(frame);
  }

  function stop() {
    running = false;
    renderer.setAnimationLoop(null);
  }

  function pulse(normX: number, normY: number) {
    const clickY = (0.5 - normY) * RIBBON_HEIGHT * 0.95;

    for (const cube of cubes) {
      const cubeY = cube.spec.u * RIBBON_HEIGHT;
      const distance = cubeY - clickY;
      const weight = Math.exp(
        -(distance * distance) / (2 * PULSE_SPREAD * PULSE_SPREAD),
      );
      cube.vel += 8.4 * weight + 1.4 * weight * cube.spec.size;
    }

    state.burst = 1;
    state.spinKick += (normX - 0.5) * 0.9;
  }

  function resize() {
    const baseW = container.clientWidth;
    const baseH = container.clientHeight;
    if (baseW < 2 || baseH < 2) return;

    const compact = baseW < 520;
    const halfTan = Math.tan((CAMERA_FOV * Math.PI) / 360);
    const baseAspect = baseW / baseH;
    const baseZ = Math.max(
      compact ? 7.5 : CAMERA_BASE_Z,
      3.6 / (2 * halfTan * baseAspect),
    );
    const pxPerUnit = baseH / (2 * baseZ * halfTan);

    // The canvas extends past the layout column so the full orbit, satellite
    // and dust never get clipped at any rotation angle or viewport width.
    const bleedX = Math.max(
      compact ? 30 : 48,
      Math.ceil(2.55 * pxPerUnit - baseW / 2 + 10),
    );
    const bleedY = Math.max(
      compact ? 20 : 36,
      Math.ceil(2.35 * pxPerUnit - baseH / 2 + 10),
    );
    const width = baseW + bleedX * 2;
    const height = baseH + bleedY * 2;

    const ratio = compact ? PIXEL_RATIO_MOBILE : PIXEL_RATIO_DESKTOP;
    const dpr = Math.min(window.devicePixelRatio || 1, ratio);

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    canvas.style.left = `${-bleedX}px`;
    canvas.style.top = `${-bleedY}px`;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    camera.aspect = width / height;
    camera.position.set(0, 0, baseZ * (height / baseH));
    camera.updateProjectionMatrix();

    if (!running) {
      renderer.render(scene, camera);
    }
  }

  function onWindowPointerMove(event: PointerEvent) {
    if (event.pointerType !== "mouse" || state.dragging) return;
    const rect = container.getBoundingClientRect();
    const relX = clamp(
      (event.clientX - rect.left - rect.width / 2) / (rect.width / 2),
      -1,
      1,
    );
    const relY = clamp(
      (event.clientY - rect.top - rect.height / 2) / (rect.height / 2),
      -1,
      1,
    );
    state.targetPointerYaw = relX * 0.38;
    state.targetPointerPitch = relY * 0.16;
  }

  function onPointerDown(event: PointerEvent) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    state.dragging = true;
    state.moved = 0;
    state.downTime = performance.now();
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    state.dragVelY = 0;
    state.dragVelX = 0;
    container.classList.add("is-dragging");
  }

  function onDragMove(event: PointerEvent) {
    if (!state.dragging) return;
    const deltaX = event.clientX - state.lastX;
    const deltaY = event.clientY - state.lastY;
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    state.moved += Math.abs(deltaX) + Math.abs(deltaY);

    state.dragYaw += deltaX * 0.0085;
    state.dragPitch = clamp(state.dragPitch + deltaY * 0.005, -0.58, 0.58);
    state.dragVelY = clamp(deltaX * 0.45, -5, 5);
    state.dragVelX = clamp(deltaY * 0.25, -2.4, 2.4);
  }

  function finishDrag(event: PointerEvent, allowPulse: boolean) {
    if (!state.dragging) return;
    state.dragging = false;
    container.classList.remove("is-dragging");

    if (
      allowPulse &&
      state.moved < 8 &&
      performance.now() - state.downTime < 420
    ) {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pulse(
          (event.clientX - rect.left) / rect.width,
          (event.clientY - rect.top) / rect.height,
        );
      }
    }
  }

  function onPointerUp(event: PointerEvent) {
    finishDrag(event, true);
  }

  function onPointerCancel(event: PointerEvent) {
    finishDrag(event, false);
  }

  function onVisibilityChange() {
    if (document.hidden) stop();
    else if (visible) start();
  }

  function onDragStart(event: DragEvent) {
    event.preventDefault();
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible) start();
      else stop();
    },
    { threshold: 0.02 },
  );
  intersectionObserver.observe(container);

  window.addEventListener("pointermove", onWindowPointerMove, {
    passive: true,
  });
  container.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onDragMove, { passive: true });
  window.addEventListener("pointerup", onPointerUp, { passive: true });
  window.addEventListener("pointercancel", onPointerCancel, { passive: true });
  container.addEventListener("dragstart", onDragStart);
  document.addEventListener("visibilitychange", onVisibilityChange);

  resize();
  renderOrbit(0);
  renderer.render(scene, camera);
  start();

  return {
    pulse,
    dispose() {
      if (disposed) return;
      disposed = true;
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onWindowPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onDragMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      container.removeEventListener("dragstart", onDragStart);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      timer.dispose();

      for (const mesh of [
        ribbonMeshes.ivory,
        ribbonMeshes.gold,
        ribbonMeshes.charcoal,
        dustMeshes.ivory,
        dustMeshes.gold,
      ]) {
        mesh.dispose();
      }

      cubeGeometry.dispose();
      dustGeometry.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      materials.ivory.dispose();
      materials.gold.dispose();
      materials.charcoal.dispose();

      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      container.classList.remove("is-dragging");
    },
  };
}
