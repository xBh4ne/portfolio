import {
  ACESFilmicToneMapping,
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
  buildFloaters,
  CAMERA_BASE_Z,
  CAMERA_FOV,
  type CubePalette,
  type FloaterSpec,
  ORBIT_RADIUS,
  ORBIT_TILE_SIZE,
  SYMBOL_SHAPES,
  type SymbolShape,
} from "./hero-code";

export type HeroSceneHandle = {
  dispose: () => void;
  pulse: (normX: number, normY: number) => void;
};

type GlyphRuntime = {
  spec: SymbolShape;
  group: Group;
  disp: number;
  vel: number;
};

type FloaterRuntime = {
  spec: FloaterSpec;
  mesh: InstancedMesh;
  index: number;
};

const PIXEL_RATIO_MOBILE = 1.5;
const PIXEL_RATIO_DESKTOP = 1.75;
const BASE_YAW = 0.34;
const BASE_PITCH = -0.04;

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

  scene.add(new HemisphereLight(0xfff3df, 0x1a1714, 0.62));

  const keyLight = new DirectionalLight(0xfff1d6, 2.7);
  keyLight.position.set(-3.4, 5.2, 4.8);
  scene.add(keyLight);

  const rimLight = new DirectionalLight(0xffc36b, 2.3);
  rimLight.position.set(4.2, -1.5, -3.2);
  scene.add(rimLight);

  const fillLight = new DirectionalLight(0xc7d7ff, 0.5);
  fillLight.position.set(3.6, 3.2, 4.4);
  scene.add(fillLight);

  const frontLight = new DirectionalLight(0xffffff, 0.8);
  frontLight.position.set(0, 1.2, 5.5);
  scene.add(frontLight);

  const materials: Record<CubePalette, MeshStandardMaterial> = {
    ivory: new MeshStandardMaterial({
      color: 0xebe5d9,
      roughness: 0.46,
      metalness: 0.04,
    }),
    gold: new MeshStandardMaterial({
      color: 0xd9a441,
      roughness: 0.26,
      metalness: 0.62,
    }),
    charcoal: new MeshStandardMaterial({
      color: 0x514c44,
      roughness: 0.56,
      metalness: 0.18,
    }),
  };

  const geometries = new Set<RoundedBoxGeometry>();
  const geometryCache = new Map<string, RoundedBoxGeometry>();
  const getBoxGeometry = (
    width: number,
    height: number,
    depth: number,
    radius: number,
  ) => {
    const key = [width, height, depth, radius]
      .map((value) => value.toFixed(3))
      .join("|");
    let geometry = geometryCache.get(key);
    if (!geometry) {
      geometry = new RoundedBoxGeometry(
        width,
        height,
        depth,
        3,
        Math.min(radius, Math.min(width, height, depth) * 0.46),
      );
      geometryCache.set(key, geometry);
      geometries.add(geometry);
    }
    return geometry;
  };

  const sculpture = new Group();
  sculpture.rotation.set(BASE_PITCH, BASE_YAW, 0);
  scene.add(sculpture);

  const glyphs: GlyphRuntime[] = SYMBOL_SHAPES.map((spec) => {
    const group = new Group();
    group.position.set(spec.x, spec.y, spec.z);
    group.rotation.z = spec.rotZ;
    sculpture.add(group);

    for (const stroke of spec.strokes) {
      const dx = stroke.x2 - stroke.x1;
      const dy = stroke.y2 - stroke.y1;
      const length = Math.hypot(dx, dy);
      const geometry = getBoxGeometry(
        length,
        stroke.thickness,
        stroke.depth,
        stroke.thickness * 0.44,
      );
      const mesh = new Mesh(geometry, materials[stroke.palette]);
      mesh.position.set(
        (stroke.x1 + stroke.x2) / 2,
        (stroke.y1 + stroke.y2) / 2,
        stroke.z,
      );
      mesh.rotation.z = Math.atan2(dy, dx);
      group.add(mesh);
    }

    for (const joint of spec.joints) {
      const geometry = getBoxGeometry(
        joint.size,
        joint.size,
        joint.depth,
        joint.size * 0.34,
      );
      const mesh = new Mesh(geometry, materials[joint.palette]);
      mesh.position.set(joint.x, joint.y, joint.z);
      group.add(mesh);
    }

    return { spec, group, disp: 0, vel: 0 };
  });

  const floaterGeometry = new RoundedBoxGeometry(1, 1, 1, 1, 0.16);
  geometries.add(floaterGeometry);
  const floaterSpecs = buildFloaters();
  const floaterCounts: Record<CubePalette, number> = {
    ivory: 0,
    gold: 0,
    charcoal: 0,
  };
  for (const spec of floaterSpecs) floaterCounts[spec.palette] += 1;

  const floaterMeshes: Record<CubePalette, InstancedMesh> = {
    ivory: new InstancedMesh(
      floaterGeometry,
      materials.ivory,
      floaterCounts.ivory,
    ),
    gold: new InstancedMesh(
      floaterGeometry,
      materials.gold,
      floaterCounts.gold,
    ),
    charcoal: new InstancedMesh(
      floaterGeometry,
      materials.charcoal,
      floaterCounts.charcoal,
    ),
  };
  for (const palette of Object.keys(floaterMeshes) as CubePalette[]) {
    const mesh = floaterMeshes[palette];
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    mesh.frustumCulled = false;
    scene.add(mesh);
  }

  const floaterCursors: Record<CubePalette, number> = {
    ivory: 0,
    gold: 0,
    charcoal: 0,
  };
  const floaters: FloaterRuntime[] = floaterSpecs.map((spec) => {
    const index = floaterCursors[spec.palette];
    floaterCursors[spec.palette] += 1;
    return { spec, mesh: floaterMeshes[spec.palette], index };
  });

  const orbitTilt = new Group();
  orbitTilt.rotation.set(1.06, 0, 0.4);
  sculpture.add(orbitTilt);

  const ringGeometry = new TorusGeometry(ORBIT_RADIUS, 0.006, 6, 160);
  const ringMaterial = new MeshBasicMaterial({
    color: 0xf2eee6,
    transparent: true,
    opacity: 0.5,
    depthTest: false,
    depthWrite: false,
  });
  const ring = new Mesh(ringGeometry, ringMaterial);
  ring.rotation.x = Math.PI / 2;
  ring.renderOrder = 10;
  orbitTilt.add(ring);

  const satellite = new Mesh(floaterGeometry, materials.gold);
  satellite.scale.setScalar(ORBIT_TILE_SIZE);
  orbitTilt.add(satellite);

  const dummy = new Object3D();
  const quaternion = new Quaternion();
  const euler = new Euler();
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
    rollKick: 0,
  };

  const timer = new Timer();
  timer.connect(document);

  let running = false;
  let disposed = false;
  let visible = true;

  function renderGlyphs(time: number, delta: number) {
    const damping = 6.2;
    const stiffness = 38;

    for (const glyph of glyphs) {
      glyph.vel += (-stiffness * glyph.disp - damping * glyph.vel) * delta;
      glyph.disp += glyph.vel * delta;
      if (glyph.disp > 0.34) {
        glyph.disp = 0.34;
        glyph.vel *= -0.3;
      } else if (glyph.disp < -0.2) {
        glyph.disp = -0.2;
        glyph.vel *= -0.3;
      }

      const { spec, group } = glyph;
      const floatY =
        Math.sin(time * spec.floatSpeed + spec.phase) * spec.floatAmp;
      const floatZ =
        Math.cos(time * spec.floatSpeed * 0.83 + spec.phase) *
        spec.floatAmp *
        0.9;
      const pulseScale = 1 + Math.min(0.07, Math.abs(glyph.vel) * 0.008);

      group.position.set(
        spec.x,
        spec.y + floatY,
        spec.z + glyph.disp * 0.85 + floatZ,
      );
      group.rotation.set(
        Math.sin(time * 0.33 + spec.phase) * 0.035,
        Math.sin(time * 0.3 + spec.phase) * 0.05,
        spec.rotZ + Math.sin(time * 0.42 + spec.phase) * 0.018,
      );
      group.scale.setScalar(pulseScale);
    }
  }

  function renderFloaters(time: number) {
    for (const floater of floaters) {
      const { spec } = floater;
      const angle = spec.angle + time * spec.speed;
      const radius =
        spec.radius +
        Math.sin(time * 0.62 + spec.phase) * 0.1 +
        state.burst * 0.35;

      dummy.position.set(
        Math.cos(angle) * radius,
        spec.y + Math.sin(time * 0.8 + spec.phase) * 0.14 + state.burst * 0.04,
        Math.sin(angle) * radius * spec.flatten,
      );
      euler.set(time * spec.spin, angle, time * spec.spin * 0.7);
      quaternion.setFromEuler(euler);
      dummy.quaternion.copy(quaternion);
      dummy.scale.setScalar(spec.size * (1 + state.burst * 0.28));
      dummy.updateMatrix();
      floater.mesh.setMatrixAt(floater.index, dummy.matrix);
    }

    floaterMeshes.ivory.instanceMatrix.needsUpdate = true;
    floaterMeshes.gold.instanceMatrix.needsUpdate = true;
    floaterMeshes.charcoal.instanceMatrix.needsUpdate = true;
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
    if (!state.dragging) {
      state.dragYaw += state.dragVelY * delta;
      state.dragPitch = clamp(
        state.dragPitch + state.dragVelX * delta,
        -0.52,
        0.52,
      );
      const decay = Math.exp(-delta * 2.3);
      state.dragVelY *= decay;
      state.dragVelX *= decay;
    }
    state.rollKick *= Math.exp(-delta * 2.4);

    const ease = 1 - Math.exp(-delta * 4.4);
    state.pointerYaw += (state.targetPointerYaw - state.pointerYaw) * ease;
    state.pointerPitch +=
      (state.targetPointerPitch - state.pointerPitch) * ease;

    sculpture.rotation.set(
      BASE_PITCH +
        state.dragPitch +
        state.pointerPitch +
        Math.cos(time * 0.3) * 0.035,
      BASE_YAW +
        state.dragYaw +
        state.pointerYaw +
        Math.sin(time * 0.36) * 0.11,
      Math.sin(time * 0.24) * 0.018 + state.dragPitch * 0.1 + state.rollKick,
    );
  }

  function frame(timestamp: number) {
    timer.update(timestamp);
    const delta = Math.min(timer.getDelta(), 0.05);
    const time = timer.getElapsed();

    state.burst *= Math.exp(-delta * 2.8);

    applyRotations(time, delta);
    renderGlyphs(time, delta);
    renderFloaters(time);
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
    const clickX = (normX - 0.5) * 4.8;
    const clickY = (0.5 - normY) * 3.2;
    const sigma = 1.15;

    for (const glyph of glyphs) {
      const dx = glyph.spec.x - clickX;
      const dy = glyph.spec.y - clickY;
      const weight = Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma));
      glyph.vel += 7.6 * weight + 0.6;
    }

    state.burst = 1;
    state.rollKick += (normX - 0.5) * 0.32;
  }

  function resize() {
    const baseW = container.clientWidth;
    const baseH = container.clientHeight;
    if (baseW < 2 || baseH < 2) return;

    const compact = baseW < 520;
    const halfTan = Math.tan((CAMERA_FOV * Math.PI) / 360);
    const baseAspect = baseW / baseH;
    const baseZ = Math.max(
      compact ? 7.8 : CAMERA_BASE_Z,
      3.6 / (2 * halfTan * baseAspect),
    );
    const pxPerUnit = baseH / (2 * baseZ * halfTan);

    const bleedX = Math.max(
      compact ? 30 : 48,
      Math.ceil(2.7 * pxPerUnit - baseW / 2 + 10),
    );
    const bleedY = Math.max(
      compact ? 20 : 36,
      Math.ceil(2.5 * pxPerUnit - baseH / 2 + 10),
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
    state.targetPointerYaw = relX * 0.28;
    state.targetPointerPitch = relY * 0.13;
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

    state.dragYaw += deltaX * 0.0075;
    state.dragPitch = clamp(state.dragPitch + deltaY * 0.0045, -0.52, 0.52);
    state.dragVelY = clamp(deltaX * 0.4, -5, 5);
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

      for (const mesh of Object.values(floaterMeshes)) mesh.dispose();
      for (const geometry of geometries) geometry.dispose();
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
