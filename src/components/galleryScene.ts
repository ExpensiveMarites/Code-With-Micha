import * as THREE from 'three';

const PANELS = 8;
const STEP = (Math.PI * 2) / PANELS;
const RADIUS = 2.2;
const ARC = STEP * 0.88;
const WIDTH = RADIUS * ARC;
/** Width divided by height of every screen in the gallery. */
export const PANEL_RATIO = 1.55;
const HEIGHT = WIDTH / PANEL_RATIO;
const FOV = 30;

const vertexShader = `
  uniform float uSpeed;
  uniform float uFront;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    p.xz *= 1.0 + uFront * 0.07;
    p.y += (uv.x - 0.5) * uSpeed * 0.5 + sin(uv.x * 3.1416) * abs(uSpeed) * 0.12;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uMap;
  uniform vec3 uColor;
  uniform vec3 uPage;
  uniform float uImageRatio;
  uniform float uShift;
  uniform float uFade;
  varying vec2 vUv;
  const float RATIO = ${PANEL_RATIO.toFixed(2)};
  void main() {
    vec2 q = abs((vUv - 0.5) * vec2(RATIO, 1.0)) - vec2(RATIO, 1.0) * 0.5 + 0.05;
    float edge = length(max(q, 0.0)) - 0.05;
    float alpha = 1.0 - smoothstep(-fwidth(edge), 0.0, edge);
    if (alpha < 0.01) discard;

    vec3 color = uColor;
    if (gl_FrontFacing) {
      vec2 size = uImageRatio > RATIO ? vec2(RATIO / uImageRatio, 1.0) : vec2(1.0, uImageRatio / RATIO);
      size *= 0.94;
      vec2 start = vec2((1.0 - size.x) * 0.5, 1.0 - size.y);
      start.x += uShift * 0.03;
      color = texture2D(uMap, start + vUv * size).rgb;
      // A thin outline, so white screenshots stand out from the page.
      color = mix(color, vec3(0.05, 0.13, 0.1), 0.22 * smoothstep(-0.008, -0.004, edge));
    }
    gl_FragColor = vec4(mix(color, uPage, uFade), alpha);
  }
`;

export interface Screen {
  src: string;
  color: string;
}

interface Options {
  screens: Screen[];
  still: boolean;
  onChange: (index: number) => void;
  onOpen: () => void;
  onDrag: (dragging: boolean) => void;
}

/** A ring of curved screens. `position` counts screens, so 3.0 means the fourth screen faces the visitor. */
export class GalleryScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 50);
  private ring = new THREE.Group();
  private tilt = new THREE.Group();
  private screens: THREE.Mesh<THREE.CylinderGeometry, THREE.ShaderMaterial>[] = [];
  private observers: { disconnect: () => void }[] = [];
  private raycaster = new THREE.Raycaster();

  private position = 0;
  private target = 0;
  private speed = 0;
  private intro = 0;
  private introStart = 0;
  private current = 0;
  private screenPx = 400;
  private pointer = { x: 0, y: 0 };
  private drag: { x: number; y: number; from: number; moved: boolean; lastX: number; lastTime: number; velocity: number } | null = null;
  private frame = 0;
  private lastTime = 0;
  private visible = true;
  private disposed = false;
  private scroll = 0;

  private host: HTMLElement;
  private options: Options;

  constructor(host: HTMLElement, options: Options) {
    this.host = host;
    this.options = options;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
    host.appendChild(this.renderer.domElement);
    this.tilt.add(this.ring);
    this.tilt.position.y = 0.27;
    this.scene.add(this.tilt);

    host.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);
    window.addEventListener('pointercancel', this.onCancel);

    const resize = new ResizeObserver(() => this.resize());
    resize.observe(host);
    const seen = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      this.run();
    });
    seen.observe(host);
    this.observers = [resize, seen];
  }

  async load() {
    const loader = new THREE.TextureLoader();
    const cache = new Map<string, Promise<THREE.Texture>>();
    const textures = await Promise.all(
      this.options.screens.map(({ src }) => {
        if (!cache.has(src)) cache.set(src, loader.loadAsync(src));
        return cache.get(src)!;
      }),
    );
    if (this.disposed) {
      textures.forEach((texture) => texture.dispose());
      return;
    }
    const page = new THREE.Color().setStyle('#eff5f2', THREE.LinearSRGBColorSpace);
    textures.forEach((texture, i) => {
      texture.colorSpace = THREE.NoColorSpace;
      texture.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
      const image = texture.image as HTMLImageElement;
      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        side: THREE.DoubleSide,
        uniforms: {
          uMap: { value: texture },
          uColor: { value: new THREE.Color().setStyle(this.options.screens[i].color, THREE.LinearSRGBColorSpace) },
          uPage: { value: page },
          uImageRatio: { value: image.width / image.height },
          uShift: { value: 0 },
          uFade: { value: 0 },
          uSpeed: { value: 0 },
          uFront: { value: 0 },
        },
      });
      const geometry = new THREE.CylinderGeometry(RADIUS, RADIUS, HEIGHT, 32, 1, true, -ARC / 2, ARC);
      const screen = new THREE.Mesh(geometry, material);
      this.screens.push(screen);
      this.ring.add(screen);
    });
    this.introStart = performance.now();
    if (this.options.still) this.intro = 1;
    this.resize();
    this.run();
  }

  /** Turns to a project by the shortest way round. */
  goTo(index: number, count: number) {
    const now = Math.round(this.target);
    let delta = (((index - now) % count) + count) % count;
    if (delta > count / 2) delta -= count;
    this.turn(delta);
  }

  turn(by: number) {
    this.target = Math.round(this.target) + by;
    if (this.options.still) this.position = this.target;
    this.run();
  }

  setScroll(progress: number) {
    this.scroll = this.options.still ? 0 : progress;
    this.run();
  }

  /** Where the front screen is on the page, so the project can open from it. */
  frontRect(): DOMRect {
    const box = this.host.getBoundingClientRect();
    this.tilt.updateMatrixWorld(true);
    const at = (x: number, y: number) => {
      const p = new THREE.Vector3(x, y, RADIUS * 1.07).applyMatrix4(this.tilt.matrixWorld).project(this.camera);
      return { x: box.left + ((p.x + 1) / 2) * box.width, y: box.top + ((1 - p.y) / 2) * box.height };
    };
    const a = at(-WIDTH / 2, HEIGHT / 2);
    const b = at(WIDTH / 2, -HEIGHT / 2);
    return new DOMRect(a.x, a.y, b.x - a.x, b.y - a.y);
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.observers.forEach((observer) => observer.disconnect());
    this.host.removeEventListener('pointerdown', this.onDown);
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    window.removeEventListener('pointercancel', this.onCancel);
    this.screens.forEach((screen) => {
      screen.geometry.dispose();
      (screen.material.uniforms.uMap.value as THREE.Texture).dispose();
      screen.material.dispose();
    });
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  private resize() {
    const { clientWidth: width, clientHeight: height } = this.host;
    if (!width || !height) return;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.screenPx = Math.min(width * 0.74, height * 0.56 * PANEL_RATIO, 680);
    const visibleHeight = (WIDTH * height) / this.screenPx;
    this.camera.position.z = RADIUS + visibleHeight / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)));
    this.camera.updateProjectionMatrix();
    this.render();
    this.run();
  }

  private run() {
    if (this.frame || this.disposed || !this.visible || !this.screens.length) return;
    this.lastTime = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    this.frame = 0;
    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;
    if (this.intro < 1) this.intro = Math.min(1, (now - this.introStart) / 2000);

    const before = this.position;
    this.position += (this.target - this.position) * (1 - Math.exp(-dt * (this.drag ? 22 : 5)));
    const speed = dt ? (this.position - before) / dt : 0;
    this.speed += (THREE.MathUtils.clamp(speed, -5, 5) - this.speed) * (1 - Math.exp(-dt * 9));

    const tiltX = 0.2 + this.pointer.y * 0.05 + this.scroll * 0.35;
    const tiltY = this.pointer.x * 0.09;
    this.tilt.rotation.x += (tiltX - this.tilt.rotation.x) * (1 - Math.exp(-dt * 4));
    this.tilt.rotation.y += (tiltY - this.tilt.rotation.y) * (1 - Math.exp(-dt * 4));

    const front = Math.round(this.target);
    if (front !== this.current) {
      this.current = front;
      this.options.onChange(((front % PANELS) + PANELS) % PANELS);
    }
    this.render();

    const moving =
      this.intro < 1 ||
      this.drag !== null ||
      Math.abs(this.target - this.position) > 0.0005 ||
      Math.abs(this.speed) > 0.002 ||
      Math.abs(tiltX - this.tilt.rotation.x) > 0.0005 ||
      Math.abs(tiltY - this.tilt.rotation.y) > 0.0005;
    if (moving && this.visible) this.frame = requestAnimationFrame(this.tick);
  };

  private render() {
    if (!this.screens.length) return;
    const ease = 1 - Math.pow(1 - this.intro, 4);
    if (this.options.still) this.tilt.rotation.x = 0.2;
    this.tilt.scale.setScalar(1 - this.scroll * 0.25);

    this.screens.forEach((screen, i) => {
      // Screens start in one pile and deal themselves out around the ring.
      const angle = (i - this.position) * STEP * ease - (1 - ease) * Math.PI * 1.5;
      screen.rotation.y = angle;
      const appear = THREE.MathUtils.clamp(this.intro * 3 - i * 0.12, 0, 1);
      screen.scale.setScalar(0.4 + 0.6 * ease);
      screen.visible = appear > 0;
      const facing = Math.cos(angle);
      const offset = Math.atan2(Math.sin(angle), Math.cos(angle)) / STEP;
      const { uniforms } = screen.material;
      uniforms.uFront.value = Math.max(0, 1 - Math.abs(offset)) * ease;
      uniforms.uShift.value = THREE.MathUtils.clamp(offset, -1, 1);
      uniforms.uFade.value = Math.max(THREE.MathUtils.clamp((1 - facing) * 0.5, 0, 0.72), 1 - appear);
      uniforms.uSpeed.value = this.options.still ? 0 : this.speed * 0.16;
      screen.renderOrder = facing;
    });
    this.renderer.render(this.scene, this.camera);
  }

  private onDown = (e: PointerEvent) => {
    if (e.button !== 0 || this.intro < 1) return;
    this.drag = { x: e.clientX, y: e.clientY, from: this.target, moved: false, lastX: e.clientX, lastTime: e.timeStamp, velocity: 0 };
  };

  private onMove = (e: PointerEvent) => {
    if (!this.options.still && e.pointerType === 'mouse') {
      this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    const { drag } = this;
    if (drag) {
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 6) {
        drag.moved = true;
        this.options.onDrag(true);
      }
      if (drag.moved) {
        this.target = drag.from - dx / (this.screenPx * 0.9);
        const elapsed = e.timeStamp - drag.lastTime;
        if (elapsed > 0) drag.velocity = (e.clientX - drag.lastX) / elapsed;
        drag.lastX = e.clientX;
        drag.lastTime = e.timeStamp;
      }
    }
    this.run();
  };

  private onUp = (e: PointerEvent) => {
    const { drag } = this;
    if (!drag) return;
    this.drag = null;
    if (drag.moved) {
      const flick = e.timeStamp - drag.lastTime < 80 ? THREE.MathUtils.clamp(drag.velocity * 0.9, -1.5, 1.5) : 0;
      this.target = Math.round(this.target - flick);
      if (this.options.still) this.position = this.target;
      this.options.onDrag(false);
      this.run();
      return;
    }
    const hit = this.pick(e);
    if (hit === null) return;
    const offset = Math.round(Math.atan2(Math.sin(this.screens[hit].rotation.y), Math.cos(this.screens[hit].rotation.y)) / STEP);
    if (offset === 0) this.options.onOpen();
    else this.turn(offset);
  };

  /** The browser took the gesture over, for example to scroll the page. */
  private onCancel = () => {
    if (!this.drag) return;
    if (this.drag.moved) this.options.onDrag(false);
    this.drag = null;
    this.target = Math.round(this.target);
    this.run();
  };

  private pick(e: PointerEvent) {
    const box = this.host.getBoundingClientRect();
    const point = new THREE.Vector2(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2);
    this.raycaster.setFromCamera(point, this.camera);
    const [first] = this.raycaster.intersectObjects(this.screens);
    return first ? this.screens.indexOf(first.object as (typeof this.screens)[number]) : null;
  }
}
