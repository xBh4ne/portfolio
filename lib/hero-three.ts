import {
  ACESFilmicToneMapping,
  Box3,
  CanvasTexture,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  type Material,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  Timer,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js";

export type HeroSceneHandle = {
  dispose: () => void;
  pulse: (normX: number, normY: number) => void;
};

const CAMERA_FOV = 30;
const CAMERA_BASE_Z = 8.4;
const PIXEL_RATIO_MOBILE = 1.5;
const PIXEL_RATIO_DESKTOP = 1.75;
const MODEL_URL = "/models/hero-laptop.glb";
const ORBIT_RADIUS = 2.08;
const BASE_TILT_X = 0.38;
const BASE_YAW = -0.52;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function createScreenTexture(): CanvasTexture | null {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const ivory = "#f2eee6";
  const accent = "#a78bfa";
  const muted = "#8c877e";
  const dim = "#4b4740";

  ctx.fillStyle = "#0b0b0c";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Title bar with window dots.
  ctx.fillStyle = "#121214";
  ctx.fillRect(0, 0, canvas.width, 58);
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(34, 29, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = ivory;
  ctx.beginPath();
  ctx.arc(62, 29, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = dim;
  ctx.beginPath();
  ctx.arc(90, 29, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = '500 22px "Geist Mono", ui-monospace, monospace';
  ctx.fillStyle = muted;
  ctx.fillText("developer.ts", 130, 37);

  type Segment = [text: string, color: string];
  const lines: Array<Segment[]> = [
    [
      ["const ", accent],
      ["stack", ivory],
      [" = ", muted],
      ["{", ivory],
    ],
    [
      ["  frontend", ivory],
      [": ", muted],
      ['"react + next"', accent],
      [",", ivory],
    ],
    [
      ["  backend", ivory],
      [": ", muted],
      ['"java + spring"', accent],
      [",", ivory],
    ],
    [
      ["  database", ivory],
      [": ", muted],
      ['"postgres + mysql"', accent],
      [",", ivory],
    ],
    [["};", ivory]],
    [],
    [
      ["function ", accent],
      ["build", ivory],
      ["(", muted],
      ["idea", ivory],
      [") {", muted],
    ],
    [
      ["  return ", accent],
      ["design", ivory],
      ["(", muted],
      ["idea", ivory],
      [") + ", muted],
    ],
    [
      ["    ", ivory],
      ["code", ivory],
      ["(", muted],
      ["idea", ivory],
      [");", muted],
    ],
    [["}", ivory]],
    [],
    [["// fullstack developer", muted]],
  ];

  ctx.font = '500 29px "Geist Mono", ui-monospace, monospace';
  ctx.textBaseline = "middle";
  let y = 106;
  lines.forEach((segments, index) => {
    ctx.fillStyle = dim;
    ctx.fillText(String(index + 1).padStart(2, "0"), 26, y);

    let x = 84;
    for (const [text, color] of segments) {
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
      x += ctx.measureText(text).width;
    }
    y += 41;
  });

  // Blinking-style accent cursor after the last line.
  ctx.fillStyle = accent;
  ctx.fillRect(84, y - 39, 16, 32);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export async function mountHeroScene(
  container: HTMLElement,
): Promise<HeroSceneHandle | null> {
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
  renderer.toneMappingExposure = 1.04;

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

  scene.add(new HemisphereLight(0xfff3df, 0x1a1714, 0.55));

  const keyLight = new DirectionalLight(0xfff1d6, 2.4);
  keyLight.position.set(-3.4, 5.2, 4.8);
  scene.add(keyLight);

  const rimLight = new DirectionalLight(0xb69cff, 2.6);
  rimLight.position.set(4.4, 0.6, -3.2);
  scene.add(rimLight);

  const fillLight = new DirectionalLight(0xc7d7ff, 0.45);
  fillLight.position.set(3.6, 3.2, 4.4);
  scene.add(fillLight);

  const frontLight = new DirectionalLight(0xffffff, 0.9);
  frontLight.position.set(0, 1.2, 5.5);
  scene.add(frontLight);

  let envTexture: ReturnType<PMREMGenerator["fromScene"]> | null = null;
  const pmrem = new PMREMGenerator(renderer);
  try {
    const room = new RoomEnvironment();
    envTexture = pmrem.fromScene(room, 0.04);
    scene.environment = envTexture.texture;
    scene.environmentIntensity = 0.85;
    room.dispose();
  } catch {
    // Environment lighting is optional; direct lights still keep the model lit.
  } finally {
    pmrem.dispose();
  }

  const ktx2 = new KTX2Loader()
    .setTranscoderPath("/basis/")
    .detectSupport(renderer);
  const loader = new GLTFLoader()
    .setKTX2Loader(ktx2)
    .setMeshoptDecoder(MeshoptDecoder);

  let gltf: Awaited<ReturnType<GLTFLoader["loadAsync"]>>;
  try {
    gltf = await loader.loadAsync(MODEL_URL);
  } catch {
    ktx2.dispose();
    envTexture?.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
    return null;
  }
  ktx2.dispose();

  const model = gltf.scene;
  const screenTexture = createScreenTexture();
  let screenMesh: Mesh | null = null;

  model.traverse((child) => {
    if (!(child instanceof Mesh)) return;
    const material = child.material;
    const name = child.name.toLowerCase();
    const materialName =
      !Array.isArray(material) && material?.name
        ? String(material.name).toLowerCase()
        : "";

    if (name === "screen" || materialName === "screen") {
      screenMesh = child;
    }

    if (Array.isArray(material)) {
      for (const item of material) {
        if (item instanceof MeshStandardMaterial) item.envMapIntensity = 0.9;
      }
    } else if (material instanceof MeshStandardMaterial) {
      material.envMapIntensity = 0.9;
    }
  });

  let screenOverlay: Mesh | null = null;
  let screenOverlayGeometry: PlaneGeometry | null = null;
  let screenOverlayMaterial: MeshBasicMaterial | null = null;
  const targetScreen = screenMesh as Mesh | null;
  if (targetScreen?.geometry && screenTexture) {
    const geometry = targetScreen.geometry;
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    const box = geometry.boundingBox;
    if (box) {
      const width = (box.max.x - box.min.x) * 0.94;
      const height = (box.max.z - box.min.z) * 0.92;
      const plane = new PlaneGeometry(width, height);
      plane.rotateX(Math.PI / 2);
      screenOverlayGeometry = plane;
      screenOverlayMaterial = new MeshBasicMaterial({
        map: screenTexture,
        toneMapped: false,
        side: DoubleSide,
      });
      screenOverlay = new Mesh(plane, screenOverlayMaterial);
      screenOverlay.position.set(
        (box.min.x + box.max.x) / 2,
        box.min.y - 0.035,
        (box.min.z + box.max.z) / 2,
      );
      screenOverlay.renderOrder = 2;
      targetScreen.add(screenOverlay);
    }
  }

  model.updateMatrixWorld(true);
  const bounds = new Box3().setFromObject(model);
  const size = bounds.getSize(new Vector3());
  const center = bounds.getCenter(new Vector3());
  const fitScale = 2.78 / Math.max(size.x, 0.001);
  model.scale.setScalar(fitScale);
  model.position.set(
    -center.x * fitScale,
    -center.y * fitScale,
    -center.z * fitScale,
  );

  const modelGroup = new Group();
  modelGroup.add(model);

  const sculpture = new Group();
  sculpture.position.set(-0.16, 0, 0);
  sculpture.rotation.set(BASE_TILT_X, BASE_YAW, 0);
  sculpture.add(modelGroup);
  scene.add(sculpture);

  const goldMaterial = new MeshStandardMaterial({
    color: 0xa78bfa,
    roughness: 0.26,
    metalness: 0.62,
  });

  const orbitTilt = new Group();
  orbitTilt.rotation.set(1.06, 0, 0.4);
  sculpture.add(orbitTilt);

  const ringGeometry = new TorusGeometry(ORBIT_RADIUS, 0.005, 6, 160);
  const ringMaterial = new MeshBasicMaterial({
    color: 0xf2eee6,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const ring = new Mesh(ringGeometry, ringMaterial);
  ring.rotation.x = Math.PI / 2;
  orbitTilt.add(ring);

  const satelliteGeometry = new RoundedBoxGeometry(1, 1, 1, 2, 0.16);
  const satellite = new Mesh(satelliteGeometry, goldMaterial);
  satellite.scale.setScalar(0.075);
  orbitTilt.add(satellite);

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
    rollKick: 0,
    pressDisp: 0,
    pressVel: 0,
  };

  const timer = new Timer();
  timer.connect(document);

  let running = false;
  let disposed = false;
  let visible = true;

  function renderAsset(time: number, delta: number) {
    state.pressVel += (-46 * state.pressDisp - 6.4 * state.pressVel) * delta;
    state.pressDisp += state.pressVel * delta;
    if (state.pressDisp > 0.5) {
      state.pressDisp = 0.5;
      state.pressVel *= -0.3;
    } else if (state.pressDisp < -0.3) {
      state.pressDisp = -0.3;
      state.pressVel *= -0.3;
    }

    const bob = Math.sin(time * 0.85) * 0.055;
    modelGroup.position.set(0, bob + state.pressDisp * 0.32, 0);
    modelGroup.rotation.z = Math.sin(time * 0.5) * 0.012;
    modelGroup.scale.setScalar(1 + state.pressDisp * 0.045);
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
        -0.5,
        0.5,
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
      BASE_TILT_X +
        state.dragPitch +
        state.pointerPitch +
        Math.cos(time * 0.3) * 0.035,
      BASE_YAW + state.dragYaw + state.pointerYaw + Math.sin(time * 0.36) * 0.1,
      Math.sin(time * 0.24) * 0.018 + state.dragPitch * 0.1 + state.rollKick,
    );
  }

  function frame(timestamp: number) {
    timer.update(timestamp);
    const delta = Math.min(timer.getDelta(), 0.05);
    const time = timer.getElapsed();

    applyRotations(time, delta);
    renderAsset(time, delta);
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

  function pulse(normX: number) {
    state.pressVel += 2.1;
    state.rollKick += (normX - 0.5) * 0.36;
  }

  function resize() {
    const baseW = container.clientWidth;
    const baseH = container.clientHeight;
    if (baseW < 2 || baseH < 2) return;

    const compact = baseW < 520;
    const halfTan = Math.tan((CAMERA_FOV * Math.PI) / 360);
    const baseAspect = baseW / baseH;
    const baseZ = Math.max(
      compact ? 8.6 : CAMERA_BASE_Z,
      3.2 / (2 * halfTan * baseAspect),
    );
    const pxPerUnit = baseH / (2 * baseZ * halfTan);

    const bleedX = Math.max(
      compact ? 30 : 48,
      Math.ceil(2.55 * pxPerUnit - baseW / 2 + 10),
    );
    const bleedY = Math.max(
      compact ? 20 : 36,
      Math.ceil(2.45 * pxPerUnit - baseH / 2 + 10),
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
    state.targetPointerYaw = relX * 0.26;
    state.targetPointerPitch = relY * 0.12;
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
    state.dragPitch = clamp(state.dragPitch + deltaY * 0.0045, -0.5, 0.5);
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
        pulse((event.clientX - rect.left) / rect.width);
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

  const handle: HeroSceneHandle = {
    pulse() {
      pulse(0.5);
    },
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

      const geometries = new Set<{ dispose: () => void }>();
      const materialsToDispose = new Set<Material>();
      model.traverse((child) => {
        if (!(child instanceof Mesh)) return;
        geometries.add(child.geometry);
        const material = child.material;
        if (Array.isArray(material)) {
          for (const item of material) materialsToDispose.add(item);
        } else if (material) {
          materialsToDispose.add(material);
        }
      });
      for (const geometry of geometries) geometry.dispose();
      for (const material of materialsToDispose) material.dispose();
      screenTexture?.dispose();
      screenOverlayMaterial?.dispose();
      screenOverlayGeometry?.dispose();
      screenOverlay?.removeFromParent();
      model.removeFromParent();
      modelGroup.removeFromParent();

      ringGeometry.dispose();
      ringMaterial.dispose();
      satelliteGeometry.dispose();
      goldMaterial.dispose();
      envTexture?.dispose();

      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      container.classList.remove("is-dragging");
    },
  };

  return handle;
}
