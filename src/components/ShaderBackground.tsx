import { useEffect, useRef } from "react";

export default function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const useStaticBackdrop = window.matchMedia(
      "(max-width: 767px), (hover: none), (prefers-reduced-motion: reduce)"
    ).matches;
    if (useStaticBackdrop) return;

    let gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl") as WebGLRenderingContext | null;
    if (!gl) return;

    const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

    const fs = `precision highp float;
varying vec2 v_texCoord;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;

void main() {
    vec2 uv = v_texCoord;
    float time = u_time * 0.15;

    // Slow, cinematic fluid motion
    vec2 p = uv * 2.0 - 1.0;
    p.x *= u_resolution.x / u_resolution.y;

    float len = length(p);
    float angle = atan(p.y, p.x);

    // Create dark, shifting smoke/nebula effect
    float noise = sin(len * 3.0 - time) * 0.5 + 0.5;
    noise += sin(angle * 5.0 + time * 0.5) * 0.2;

    // Deep luxury palette stops
    vec3 color1 = vec3(0.02, 0.02, 0.03); // Deepest space
    vec3 color2 = vec3(0.12, 0.04, 0.04); // Dark espresso/burgundy hints
    vec3 color3 = vec3(0.05, 0.05, 0.05); // Charcoal

    vec3 finalColor = mix(color1, color2, noise * 0.4);
    finalColor = mix(finalColor, color3, sin(time * 0.1) * 0.5 + 0.5);

    // Subtle glow at center
    float m = 0.02 / len;

    // Mouse interactivity
    vec2 normMouse = u_mouse / u_resolution;
    vec2 mouseP = uv * 2.0 - 1.0;
    mouseP.x *= u_resolution.x / u_resolution.y;
    vec2 targetMouseP = normMouse * 2.0 - 1.0;
    targetMouseP.x *= u_resolution.x / u_resolution.y;
    float mouseLen = length(mouseP - targetMouseP);
    float mouseGlow = 0.015 / (mouseLen + 0.05);

    finalColor += vec3(0.15, 0.02, 0.03) * m; // Crimson accent glow
    finalColor += vec3(0.03, 0.08, 0.15) * mouseGlow; // Interactive violet-blue cursor glow

    gl_FragColor = vec4(finalColor, 1.0);
}`;

    function compileShader(type: number, src: string): WebGLShader | null {
      const s = gl!.createShader(type);
      if (!s) return null;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS)) {
        console.error("Shader compilation error:", gl!.getShaderInfoLog(s));
        gl!.deleteShader(s);
        return null;
      }
      return s;
    }

    const vertexShader = compileShader(gl.VERTEX_SHADER, vs);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fs);
    if (!vertexShader || !fragmentShader) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vertexShader);
    gl.attachShader(prog, fragmentShader);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error("Program linking error:", gl.getProgramInfoLog(prog));
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const pos = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_resolution");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (event.clientX - rect.left) / rect.width;
        const ny = 1.0 - (event.clientY - rect.top) / rect.height;
        mouse.x = nx * canvas.width;
        mouse.y = ny * canvas.height;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    const syncSize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => syncSize());
      resizeObserver.observe(canvas);
    }
    syncSize();

    let animationId: number;
    const render = (t: number) => {
      if (!gl || !canvas) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) gl.uniform1f(uTime, t * 0.001);
      if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
      if (uMouse) gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", handleMouseMove);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (gl) {
        gl.deleteProgram(prog);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
        gl.deleteBuffer(buf);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-50 bg-[#050505] overflow-hidden pointer-events-none">
      <canvas
        ref={canvasRef}
        className="block w-full h-full opacity-60"
        style={{ mixBlendMode: "screen" }}
      />
    </div>
  );
}
