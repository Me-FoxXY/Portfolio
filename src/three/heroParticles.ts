import * as THREE from "three";

/**
 * Three.js field of 500 "R"/"M" letter sprites with cursor repulsion and a
 * click-to-implode toward the origin. Ported from the original vanilla build.
 *
 * @param container the host element (sized to fill the hero)
 * @param isActive  getter — render pauses when the hero is off-screen / tab hidden
 * @returns cleanup function
 */
export function initHeroParticles(
  container: HTMLElement,
  isActive: () => boolean,
): () => void {
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const count = 500;
  const particles: {
    obj: THREE.Sprite;
    basePos: THREE.Vector3;
    velocity: THREE.Vector3;
  }[] = [];
  const group = new THREE.Group();
  scene.add(group);

  const createLetterTexture = (text: string) => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#FFFFFF";
    ctx.font = 'bold 100px "Playfair Display", Georgia, serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 64, 64);
    return new THREE.CanvasTexture(canvas);
  };

  const texR = createLetterTexture("R");
  const texM = createLetterTexture("M");

  for (let i = 0; i < count; i++) {
    const mat = new THREE.SpriteMaterial({
      map: Math.random() > 0.5 ? texR : texM,
      transparent: true,
      opacity: 0.4,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(
      (Math.random() - 0.5) * 15,
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 5,
    );
    sprite.scale.set(0.15, 0.15, 1);
    particles.push({
      obj: sprite,
      basePos: sprite.position.clone(),
      velocity: new THREE.Vector3(),
    });
    group.add(sprite);
  }

  const mouse = new THREE.Vector2(-999, -999);
  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const mousePoint = new THREE.Vector3();

  const onMove = (e: MouseEvent) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  };
  let isClicked = false;
  const onDown = () => (isClicked = true);
  const onUp = () => (isClicked = false);
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mousedown", onDown);
  window.addEventListener("mouseup", onUp);

  const onResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener("resize", onResize);

  let raf = 0;
  const animate = () => {
    raf = requestAnimationFrame(animate);
    if (!isActive() || document.hidden) return;

    raycaster.setFromCamera(mouse, camera);
    raycaster.ray.intersectPlane(plane, mousePoint);

    for (const p of particles) {
      const dist = p.obj.position.distanceTo(mousePoint);
      const force = Math.max(0, 3 - dist) * 0.02;
      const dir = new THREE.Vector3()
        .subVectors(p.obj.position, mousePoint)
        .normalize();
      if (dist < 3) p.velocity.add(dir.multiplyScalar(force));

      const target = isClicked ? new THREE.Vector3(0, 0, 0) : p.basePos;
      const spring = new THREE.Vector3()
        .subVectors(target, p.obj.position)
        .multiplyScalar(0.02);
      p.velocity.add(spring);
      p.velocity.multiplyScalar(0.95);
      p.obj.position.add(p.velocity);
      p.obj.material.opacity = Math.max(0.2, 0.6 - dist * 0.1);
    }

    renderer.render(scene, camera);
  };
  animate();

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("mousedown", onDown);
    window.removeEventListener("mouseup", onUp);
    window.removeEventListener("resize", onResize);
    texR.dispose();
    texM.dispose();
    particles.forEach((p) => p.obj.material.dispose());
    renderer.dispose();
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement);
    }
  };
}
