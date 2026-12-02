import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  DirectionalLight,
  DoubleSide,
  DynamicDrawUsage,
  Group,
  HemisphereLight,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  WebGLRenderer,
} from "three";

const paperWidth = 5.6;
const paperHeight = 2.6;

function makePaperMesh() {
  const columns = 26;
  const rows = 15;
  const stride = columns + 1;
  const folded: number[] = [];
  const opened: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let row = 0; row <= rows; row++) {
    for (let column = 0; column <= columns; column++) {
      const u = (column + 0.29 * Math.sin(row * 9 + column * 5) * Math.sin(Math.PI * column / columns)) / columns;
      const v = (row + 0.28 * Math.cos(row * 3 + column * 8) * Math.sin(Math.PI * row / rows)) / rows;
      const x = 2 * u - 1;
      const y = 2 * v - 1;
      const ridge = Math.abs(Math.sin(16 * u - 12 * v + 0.8 * Math.sin(9 * v)));

      folded.push(
        0.88 * x * Math.sqrt(1 - 0.49 * y * y) + 0.11 * Math.sin(16 * v + 8 * u),
        0.78 * y * Math.sqrt(1 - 0.46 * x * x) + 0.095 * Math.cos(18 * u - 9 * v),
        0.32 * (1 - 0.37 * (x * x + y * y)) + 0.33 * ridge
          + 0.34 * Math.sin(18 * u + 4 * v) * Math.cos(16 * v - 6 * u),
      );
      opened.push(
        x * paperWidth / 2 + 0.035 * x ** 7 * Math.sin(42 * v + u),
        y * paperHeight / 2 + 0.039 * y ** 7 * Math.cos(51 * u - v),
        0.027 * ridge + 0.065 * Math.sin(5 * u + 3.8 * v) + 0.1 * x ** 6 * Math.sin(5.5 * v),
      );
      uvs.push(u, v);

      if (row < rows && column < columns) {
        const corner = row * stride + column;
        indices.push(corner, corner + 1, corner + stride, corner + 1, corner + stride + 1, corner + stride);
      }
    }
  }

  const geometry = new BufferGeometry();
  const position = new BufferAttribute(new Float32Array(folded), 3).setUsage(DynamicDrawUsage);
  geometry.setAttribute("position", position);
  geometry.setAttribute("uv", new BufferAttribute(new Float32Array(uvs), 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return { geometry, position, folded, opened, uvs };
}

function makeTexture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function paintPaper(ctx: CanvasRenderingContext2D) {
  const { width, height } = ctx.canvas;
  const paper = ctx.createLinearGradient(0, 0, width, height);
  paper.addColorStop(0, "#fff9eb");
  paper.addColorStop(0.52, "#f8edda");
  paper.addColorStop(1, "#e9d8bc");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, width, height);

  const image = ctx.getImageData(0, 0, width, height);
  let grain = 20;
  for (let index = 0; index < image.data.length; index += 4) {
    grain = (Math.imul(grain, 1664525) + 1013904223) >>> 0;
    const speck = ((grain >>> 23) / 511 - 0.5) * 27;
    image.data[index] += speck;
    image.data[index + 1] += speck;
    image.data[index + 2] += speck;
  }
  ctx.putImageData(image, 0, 0);
}

function paintName(ctx: CanvasRenderingContext2D, name: string, typeface: string) {
  const { width, height } = ctx.canvas;
  const [firstName, ...rest] = name.split(" ");
  ctx.clearRect(0, 0, width, height);
  ctx.font = `800 118px ${typeface}`;
  ctx.letterSpacing = "-6px";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#211810";
  ctx.fillText(firstName, width / 2, height * 0.36, width * 0.86);
  ctx.fillText(rest.join(" "), width / 2, height * 0.6, width * 0.86);

  ctx.strokeStyle = "#ff5500";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(width * 0.452, height * 0.782);
  ctx.quadraticCurveTo(width * 0.5, height * 0.767, width * 0.548, height * 0.768);
  ctx.stroke();
}

export function createPaperScene(canvas: HTMLCanvasElement, name: string, showCanvas: (visible: boolean) => void) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!context) return;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearAlpha(0);
  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, 0.1, 150);
  const { geometry, position, folded, opened, uvs } = makePaperMesh();

  const paperTexture = makeTexture(1024, 512, paintPaper);
  const typeface = getComputedStyle(canvas).fontFamily;
  const inkTexture = makeTexture(1024, 512, (ctx) => paintName(ctx, name, typeface));
  const shadowTexture = makeTexture(128, 128, (ctx) => {
    const shade = ctx.createRadialGradient(64, 64, 1, 64, 64, 63);
    shade.addColorStop(0, "#120c08b8");
    shade.addColorStop(0.48, "#120c085e");
    shade.addColorStop(1, "#120c0800");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, 128, 128);
  });

  const surface = new MeshStandardMaterial({ map: paperTexture, roughness: 0.94, side: DoubleSide, flatShading: true });
  const ink = new MeshBasicMaterial({
    map: inkTexture, transparent: true, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  const paper = new Group();
  const sheet = new Mesh(geometry, surface);
  const lettering = new Mesh(geometry, ink);
  sheet.frustumCulled = lettering.frustumCulled = false;
  paper.add(sheet, lettering);

  const shadowMaterial = new SpriteMaterial({ map: shadowTexture, transparent: true, depthWrite: false });
  const shadow = new Sprite(shadowMaterial);
  shadow.position.z = -1.2;
  const key = new DirectionalLight("#fff4e4", 2.75);
  key.position.set(-3.5, 4.8, 7);
  const rim = new DirectionalLight("#c2d2ff", 0.5);
  rim.position.set(4, -1, 1.4);
  scene.add(paper, shadow, key, rim, new HemisphereLight("#fff6e8", "#635147", 1.55));

  let viewHeight = 0;
  let timeline: Animation | undefined;
  let duration = 0;
  let disposed = false;
  let firstFrame = false;
  const { lerp, smoothstep } = MathUtils;

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const displayedWidth = Math.min(width * 0.85, 640, height * 1.8);
    viewHeight = (paperWidth * height) / displayedWidth;
    camera.aspect = width / height;
    camera.position.z = viewHeight / (2 * Math.tan(camera.fov * Math.PI / 360));
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
  }

  function draw() {
    const time = timeline?.currentTime;
    if (typeof time !== "number" || time >= duration || context?.isContextLost()) {
      stop();
      return;
    }

    const progress = Math.max(0, time / duration);
    const impact = smoothstep(progress, 0, 0.16);
    const flatten = smoothstep(progress, 0.16, 0.5);
    const lift = smoothstep(progress, 0.7, 1);
    const crush = Math.sin(Math.PI * smoothstep(progress, 0.1, 0.22));
    const bounce = Math.sin(Math.PI * smoothstep(progress, 0.16, 0.3));

    for (let vertex = 0; vertex < position.count; vertex++) {
      const index = vertex * 3;
      const u = uvs[vertex * 2];
      const delay = u * 0.05;
      const opening = smoothstep(progress, 0.15 + delay, 0.46 + delay);
      const flutter = Math.sin(Math.PI * opening) * (0.16 + 0.25 * u) * Math.sin(u * 11 - progress * 18);
      position.setXYZ(vertex,
        lerp(folded[index], opened[index], opening) * (1 + 0.08 * crush),
        lerp(folded[index + 1], opened[index + 1], opening) * (1 - 0.12 * crush),
        lerp(folded[index + 2], opened[index + 2], opening) * (1 + 0.22 * crush) + flutter,
      );
    }
    position.needsUpdate = true;

    paper.position.set(-0.26 * (1 - impact) + 0.24 * lift, 0.5 * (1 - impact) + 0.14 * bounce + 0.55 * viewHeight * lift, 0.36 * (1 - impact));
    paper.rotation.set(0.045 + (0.49 - 0.73 * impact) * (1 - flatten) - 0.65 * lift,
      0.035 + (-0.78 + 1.05 * impact) * (1 - flatten) + 0.28 * lift,
      -0.028 + (-0.42 + 0.64 * impact - 0.28 * bounce) * (1 - flatten) - 0.15 * lift);
    paper.scale.setScalar(lerp(0.88, 1, impact) - 0.06 * lift);
    ink.opacity = smoothstep(progress, 0.34, 0.51);
    lettering.visible = ink.opacity > 0;

    shadow.position.x = paper.position.x + 0.12;
    shadow.position.y = paper.position.y - lerp(0.34, 0.52, flatten);
    shadow.scale.set(lerp(2.3, 7.4, flatten), lerp(1.6, 3.8, flatten), 1);
    shadowMaterial.opacity = lerp(0.65, 1, impact) * (1 - lift);
    canvas.style.opacity = String(1 - smoothstep(progress, 0.8, 0.995));
    renderer.render(scene, camera);
    if (firstFrame) {
      firstFrame = false;
      showCanvas(true);
    }
  }

  function stop() {
    renderer.setAnimationLoop(null);
    window.removeEventListener("resize", resize);
    showCanvas(false);
  }

  canvas.addEventListener("webglcontextlost", stop);
  void document.fonts.ready.then(() => {
    const ctx = inkTexture.image.getContext("2d");
    if (!disposed && ctx) {
      paintName(ctx, name, getComputedStyle(canvas).fontFamily);
      inkTexture.needsUpdate = true;
    }
  });

  return {
    play(animation: Animation) {
      if (context.isContextLost()) return;
      const endTime = animation.effect?.getComputedTiming().endTime;
      if (typeof endTime !== "number" || endTime <= 0) return;
      timeline = animation;
      duration = endTime;
      firstFrame = true;
      resize();
      renderer.setAnimationLoop(draw);
      window.addEventListener("resize", resize);
    },
    stop,
    dispose() {
      disposed = true;
      stop();
      canvas.removeEventListener("webglcontextlost", stop);
      geometry.dispose();
      surface.dispose();
      ink.dispose();
      shadowMaterial.dispose();
      paperTexture.dispose();
      inkTexture.dispose();
      shadowTexture.dispose();
      renderer.dispose();
    },
  };
}
