(function () {
  const vertexShaderSource = `#version 300 es
in vec2 position;

void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

  const fragmentShaderSource = `#version 300 es
precision highp float;

uniform float uTime;
uniform float uAmplitude;
uniform vec3 uColorStops[3];
uniform vec2 uResolution;
uniform float uBlend;

out vec4 fragColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
    -0.577350269189626,
    0.024390243902439
  );

  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);

  vec3 p = permute(
    permute(i.y + vec3(0.0, i1.y, 1.0)) +
    i.x + vec3(0.0, i1.x, 1.0)
  );

  vec3 m = max(
    0.5 - vec3(
      dot(x0, x0),
      dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)
    ),
    0.0
  );
  m = m * m;
  m = m * m;

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);

  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

struct ColorStop {
  vec3 color;
  float position;
};

#define COLOR_RAMP(colors, factor, finalColor) {\
  int index = 0;\
  for (int i = 0; i < 2; i++) {\
    ColorStop currentColor = colors[i];\
    bool isInBetween = currentColor.position <= factor;\
    index = int(mix(float(index), float(i), float(isInBetween)));\
  }\
  ColorStop currentColor = colors[index];\
  ColorStop nextColor = colors[index + 1];\
  float range = nextColor.position - currentColor.position;\
  float lerpFactor = (factor - currentColor.position) / range;\
  finalColor = mix(currentColor.color, nextColor.color, lerpFactor);\
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;

  ColorStop colors[3];
  colors[0] = ColorStop(uColorStops[0], 0.0);
  colors[1] = ColorStop(uColorStops[1], 0.5);
  colors[2] = ColorStop(uColorStops[2], 1.0);

  vec3 rampColor;
  COLOR_RAMP(colors, uv.x, rampColor);

  float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25)) * 0.5 * uAmplitude;
  height = exp(height);
  height = (uv.y * 2.0 - height + 0.2);
  float intensity = 0.6 * height;

  float midPoint = 0.20;
  float auroraAlpha = smoothstep(
    midPoint - uBlend * 0.5,
    midPoint + uBlend * 0.5,
    intensity
  );

  vec3 auroraColor = intensity * rampColor;
  fragColor = vec4(auroraColor * auroraAlpha, auroraAlpha);
}
`;

  function hexToRgb(hex) {
    const value = hex.replace("#", "");
    const normalized =
      value.length === 3
        ? value
            .split("")
            .map((char) => char + char)
            .join("")
        : value;

    return [
      parseInt(normalized.slice(0, 2), 16) / 255,
      parseInt(normalized.slice(2, 4), 16) / 255,
      parseInt(normalized.slice(4, 6), 16) / 255,
    ];
  }

  function createShader(gl, type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader) || "Unknown shader compile error.";
      gl.deleteShader(shader);
      throw new Error(log);
    }

    return shader;
  }

  function createProgram(gl, vertexSource, fragmentSource) {
    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexSource);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(program) || "Unknown program link error.";
      gl.deleteProgram(program);
      throw new Error(log);
    }

    return program;
  }

  class AuroraBackground {
    constructor(container, options) {
      this.container = container;
      this.options = {
        colorStops: ["#475569", "#64748b", "#475569"],
        amplitude: 1.2,
        blend: 0.6,
        speed: 0.8,
        ...options,
      };

      this.canvas = document.createElement("canvas");
      this.gl = this.canvas.getContext("webgl2", {
        alpha: true,
        antialias: true,
        premultipliedAlpha: true,
      });

      if (!this.gl) {
        this.container.classList.add("aurora-fallback");
        return;
      }

      this.frameId = 0;
      this.handleResize = this.resize.bind(this);
      this.renderFrame = this.render.bind(this);

      try {
        this.program = createProgram(this.gl, vertexShaderSource, fragmentShaderSource);
        this.positionLocation = this.gl.getAttribLocation(this.program, "position");

        this.uniforms = {
          time: this.gl.getUniformLocation(this.program, "uTime"),
          amplitude: this.gl.getUniformLocation(this.program, "uAmplitude"),
          colorStops: this.gl.getUniformLocation(this.program, "uColorStops"),
          resolution: this.gl.getUniformLocation(this.program, "uResolution"),
          blend: this.gl.getUniformLocation(this.program, "uBlend"),
        };

        this.buffer = this.gl.createBuffer();
        this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.buffer);
        this.gl.bufferData(
          this.gl.ARRAY_BUFFER,
          new Float32Array([
            -1, -1,
             1, -1,
            -1,  1,
            -1,  1,
             1, -1,
             1,  1,
          ]),
          this.gl.STATIC_DRAW
        );

        this.canvas.style.backgroundColor = "transparent";
        this.container.appendChild(this.canvas);

        this.gl.clearColor(0, 0, 0, 0);
        this.gl.enable(this.gl.BLEND);
        this.gl.blendFunc(this.gl.ONE, this.gl.ONE_MINUS_SRC_ALPHA);

        this.resize();
        window.addEventListener("resize", this.handleResize, { passive: true });
        this.frameId = window.requestAnimationFrame(this.renderFrame);
      } catch (error) {
        console.error("Aurora init failed:", error);
        this.destroy();
        this.container.classList.add("aurora-fallback");
      }
    }

    resize() {
      if (!this.gl) {
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = this.container.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));

      if (this.canvas.width !== width || this.canvas.height !== height) {
        this.canvas.width = width;
        this.canvas.height = height;
        this.gl.viewport(0, 0, width, height);
      }
    }

    render(timestamp) {
      if (!this.gl) {
        return;
      }

      const { amplitude, blend, colorStops, speed } = this.options;
      const rgbStops = colorStops.flatMap(hexToRgb);

      this.gl.clear(this.gl.COLOR_BUFFER_BIT);
      this.gl.useProgram(this.program);
      this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.buffer);
      this.gl.enableVertexAttribArray(this.positionLocation);
      this.gl.vertexAttribPointer(this.positionLocation, 2, this.gl.FLOAT, false, 0, 0);

      this.gl.uniform1f(this.uniforms.time, timestamp * 0.001 * speed);
      this.gl.uniform1f(this.uniforms.amplitude, amplitude);
      this.gl.uniform1f(this.uniforms.blend, blend);
      this.gl.uniform2f(this.uniforms.resolution, this.canvas.width, this.canvas.height);
      this.gl.uniform3fv(this.uniforms.colorStops, new Float32Array(rgbStops));

      this.gl.drawArrays(this.gl.TRIANGLES, 0, 6);
      this.frameId = window.requestAnimationFrame(this.renderFrame);
    }

    destroy() {
      if (this.frameId) {
        window.cancelAnimationFrame(this.frameId);
        this.frameId = 0;
      }

      window.removeEventListener("resize", this.handleResize);

      if (this.gl) {
        const loseContext = this.gl.getExtension("WEBGL_lose_context");
        if (loseContext) {
          loseContext.loseContext();
        }
      }

      if (this.canvas.parentNode === this.container) {
        this.container.removeChild(this.canvas);
      }
    }
  }

  window.AuroraBackground = AuroraBackground;

  window.addEventListener("DOMContentLoaded", function () {
    const root = document.getElementById("aurora-root");

    if (!root) {
      return;
    }

    new AuroraBackground(root, {
      colorStops: ["#475569", "#64748b", "#475569"],
      amplitude: 1.2,
      blend: 0.6,
      speed: 0.8,
    });
  });
})();
