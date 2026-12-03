import { heroColors } from "../theme/themes";
import { prefersReducedMotion } from "../lib/motion";

/**
 * Full-screen animated value-noise background (raw WebGL, no library).
 * Colours are read from the shared `heroColors` object each frame so the
 * background recolours live with the theme switcher.
 *
 * @param canvas   the target <canvas>
 * @param isActive getter — render pauses when the hero is off-screen / tab hidden
 * @returns cleanup function
 */
export function initHeroWebGL(
  canvas: HTMLCanvasElement,
  isActive: () => boolean,
): () => void {
  const resize = () => {
    canvas.width = canvas.clientWidth || window.innerWidth;
    canvas.height = canvas.clientHeight || window.innerHeight;
  };
  window.addEventListener("resize", resize);
  resize();

  const gl =
    canvas.getContext("webgl") ||
    (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
  if (!gl) {
    window.removeEventListener("resize", resize);
    return () => {};
  }

  const vsSrc = `
    attribute vec2 p;
    varying vec2 uv;
    void main() { uv = p*.5+.5; gl_Position = vec4(p,0,1); }
  `;
  const fsSrc = `
    precision highp float;
    varying vec2 uv;
    uniform float t;
    uniform vec2 res;
    uniform vec3 uBg;
    uniform vec3 uBlob;

    float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); }
    float n(vec2 p){
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);
    }

    void main(){
      vec2 p = uv*2.-1.;
      p.x *= res.x/res.y;
      float s = t*.22;
      float v = n(p*1.4 + vec2(cos(s),sin(s)));
      v += .5*n(p*2.8 - vec2(sin(s*.9),cos(s*1.1)));
      float mask = smoothstep(0.4, 0.6, v);

      vec3 col = mix(uBg, uBlob, mask);
      float grain = (h(uv*res.xy + t) - .5) * 0.05;
      col += grain;

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const mkShader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn("[heroWebGL] shader compile failed:", gl.getShaderInfoLog(s));
    }
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, mkShader(gl.VERTEX_SHADER, vsSrc));
  gl.attachShader(prog, mkShader(gl.FRAGMENT_SHADER, fsSrc));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn("[heroWebGL] program link failed:", gl.getProgramInfoLog(prog));
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const aP = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(aP);
  gl.vertexAttribPointer(aP, 2, gl.FLOAT, false, 0, 0);

  const uT = gl.getUniformLocation(prog, "t");
  const uR = gl.getUniformLocation(prog, "res");
  const uBgLoc = gl.getUniformLocation(prog, "uBg");
  const uBlobLoc = gl.getUniformLocation(prog, "uBlob");

  let raf = 0;
  // Draw a single frame at time `ts`. Used both by the animation loop and, under
  // reduced-motion, once on its own so the hero shows a static noise field.
  const renderFrame = (ts: number) => {
    if (
      canvas.width !== (canvas.clientWidth || window.innerWidth) ||
      canvas.height !== (canvas.clientHeight || window.innerHeight)
    )
      resize();
    gl.viewport(0, 0, canvas.width, canvas.height);
    // Clear to the theme background first so the canvas is never white,
    // even if the draw call is a no-op on some drivers.
    gl.clearColor(heroColors.bg[0], heroColors.bg[1], heroColors.bg[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uT, ts * 0.001);
    gl.uniform2f(uR, canvas.width, canvas.height);
    gl.uniform3fv(uBgLoc, heroColors.bg);
    gl.uniform3fv(uBlobLoc, heroColors.blob);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const draw = (ts: number) => {
    raf = requestAnimationFrame(draw);
    if (!isActive() || document.hidden) return;
    renderFrame(ts);
  };

  if (prefersReducedMotion()) {
    // Honour "reduce motion": paint one static frame, never start the rAF loop.
    renderFrame(0);
  } else {
    raf = requestAnimationFrame(draw);
  }

  // NOTE: cleanup intentionally does NOT call loseContext(). This canvas is a
  // persistent DOM node; under React StrictMode the effect runs mount → cleanup
  // → mount, and losing the context here would poison the reused canvas (its
  // getContext returns the same, now-dead context) — leaving the hero blank.
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
  };
}
