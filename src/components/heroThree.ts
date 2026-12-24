// The live 3D hero. Loaded only by RouteMachine when the device can afford it.
import {
  AmbientLight,
  BoxGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  Scene,
  WebGLRenderer,
  type BufferGeometry,
} from "three";
import { GATE_X, ROUTES, TOKENS_PER_ROUTE, TRACK_FROM, TRACK_TO } from "./routeModel";

export function mountHero(host: HTMLElement): () => void {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.append(renderer.domElement);

  const scene = new Scene();
  const camera = new OrthographicCamera(-8, 8, 5, -5, 0.1, 100);
  camera.position.set(10, 9, 12);
  camera.lookAt(0, 0, 0);

  scene.add(new AmbientLight("#ffffff", 1.4));
  const sun = new DirectionalLight("#ffffff", 2);
  sun.position.set(4, 10, 6);
  scene.add(sun);

  const disposables: Array<{ dispose(): void }> = [];
  function mesh(geometry: BufferGeometry, color: string, glow = 0) {
    const material = new MeshStandardMaterial({ color, roughness: 0.45, emissive: new Color(color), emissiveIntensity: glow });
    disposables.push(geometry, material);
    return new Mesh(geometry, material);
  }

  const world = new Group();
  scene.add(world);

  const length = TRACK_TO - TRACK_FROM;
  const tokens: Array<{ node: Mesh; offset: number; kind: string }> = [];
  for (const route of ROUTES) {
    const bed = mesh(new BoxGeometry(length, 0.16, 1.3), "#263041");
    bed.position.set(0, -0.3, route.z);
    const rail = mesh(new BoxGeometry(length, 0.08, 0.12), route.color, 0.6);
    rail.position.set(0, -0.18, route.z);
    world.add(bed, rail);

    for (let index = 0; index < TOKENS_PER_ROUTE; index += 1) {
      // Money travels as coins, data as cubes, messages as envelopes.
      const geometry =
        route.id === "money"
          ? new CylinderGeometry(0.46, 0.46, 0.18, 28)
          : route.id === "data"
            ? new BoxGeometry(0.66, 0.66, 0.66)
            : new BoxGeometry(0.95, 0.2, 0.64);
      const node = mesh(geometry, route.color, 0.12);
      node.position.z = route.z;
      world.add(node);
      tokens.push({ node, offset: (index + route.z * 0.11 + 1) / TOKENS_PER_ROUTE, kind: route.id });
    }
  }

  // The gate every request has to pass: two posts and a beam.
  for (const z of [-3.2, 3.2]) {
    const post = mesh(new BoxGeometry(0.4, 2.6, 0.4), "#e8ecf4");
    post.position.set(GATE_X, 0.9, z);
    world.add(post);
  }
  const beam = mesh(new BoxGeometry(0.5, 0.36, 6.8), "#e8ecf4");
  beam.position.set(GATE_X, 2.35, 0);
  const lamp = mesh(new BoxGeometry(0.56, 0.16, 1.4), "#3fd39b", 1);
  lamp.position.set(GATE_X, 2.6, 0);
  world.add(beam, lamp);

  function resize() {
    const { clientWidth, clientHeight } = host;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    const half = 7.4;
    camera.left = -half;
    camera.right = half;
    camera.top = (half * clientHeight) / clientWidth;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
  }

  let tilt = 0;
  function onPointer(event: PointerEvent) {
    const rect = host.getBoundingClientRect();
    tilt = ((event.clientX - rect.left) / rect.width - 0.5) * 0.35;
  }

  function frame(time: number) {
    for (const token of tokens) {
      const t = (time / 7000 + token.offset) % 1;
      const x = TRACK_FROM + t * length;
      token.node.position.x = x;
      token.node.position.y = 0.2 + Math.max(0, 1 - Math.abs(x - GATE_X) / 1.4) * 0.45;
      if (token.kind === "data") token.node.rotation.y = time / 900;
      if (token.kind === "money") token.node.rotation.x = time / 500 + token.offset * 6;
    }
    world.rotation.y += (tilt - world.rotation.y) * 0.05;
    renderer.render(scene, camera);
  }

  // Render only while the hero is on screen; the browser already pauses hidden tabs.
  const visibility = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
  });
  visibility.observe(host);
  const sizing = new ResizeObserver(resize);
  sizing.observe(host);
  host.addEventListener("pointermove", onPointer, { passive: true });
  resize();
  frame(0);

  return () => {
    visibility.disconnect();
    sizing.disconnect();
    host.removeEventListener("pointermove", onPointer);
    renderer.setAnimationLoop(null);
    disposables.forEach((item) => item.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
}
