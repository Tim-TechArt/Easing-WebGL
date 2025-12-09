// Easing function groups
const easingGroups = {
  'Sine': ['easeInSine', 'easeOutSine', 'easeInOutSine'],
  'Quad': ['easeInQuad', 'easeOutQuad', 'easeInOutQuad'],
  'Cubic': ['easeInCubic', 'easeOutCubic', 'easeInOutCubic'],
  'Quart': ['easeInQuart', 'easeOutQuart', 'easeInOutQuart'],
  'Quint': ['easeInQuint', 'easeOutQuint', 'easeInOutQuint'],
  'Expo': ['easeInExpo', 'easeOutExpo', 'easeInOutExpo'],
  'Circ': ['easeInCirc', 'easeOutCirc', 'easeInOutCirc'],
  'Back': ['easeInBack', 'easeOutBack', 'easeInOutBack'],
  'Elastic': ['easeInElastic', 'easeOutElastic', 'easeInOutElastic'],
  'Bounce': ['easeInBounce', 'easeOutBounce', 'easeInOutBounce']
};

// JavaScript easing functions for static canvas rendering
const easingFunctions = {
  easeInSine: t => 1 - Math.cos((t * Math.PI) / 2),
  easeOutSine: t => Math.sin((t * Math.PI) / 2),
  easeInOutSine: t => -(Math.cos(Math.PI * t) - 1) / 2,
  easeInQuad: t => t * t,
  easeOutQuad: t => 1 - (1 - t) * (1 - t),
  easeInOutQuad: t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
  easeInCubic: t => t * t * t,
  easeOutCubic: t => 1 - Math.pow(1 - t, 3),
  easeInOutCubic: t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  easeInQuart: t => t * t * t * t,
  easeOutQuart: t => 1 - Math.pow(1 - t, 4),
  easeInOutQuart: t => t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2,
  easeInQuint: t => t * t * t * t * t,
  easeOutQuint: t => 1 - Math.pow(1 - t, 5),
  easeInOutQuint: t => t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2,
  easeInExpo: t => t === 0 ? 0 : Math.pow(2, 10 * t - 10),
  easeOutExpo: t => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
  easeInOutExpo: t => t === 0 ? 0 : t === 1 ? 1 : t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2,
  easeInCirc: t => 1 - Math.sqrt(1 - Math.pow(t, 2)),
  easeOutCirc: t => Math.sqrt(1 - Math.pow(t - 1, 2)),
  easeInOutCirc: t => t < 0.5 ? (1 - Math.sqrt(1 - Math.pow(2 * t, 2))) / 2 : (Math.sqrt(1 - Math.pow(-2 * t + 2, 2)) + 1) / 2,
  easeInBack: t => { const c = 1.70158; return (c + 1) * t * t * t - c * t * t; },
  easeOutBack: t => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
  easeInOutBack: t => { const c = 1.70158 * 1.525; return t < 0.5 ? (Math.pow(2 * t, 2) * ((c + 1) * 2 * t - c)) / 2 : (Math.pow(2 * t - 2, 2) * ((c + 1) * (t * 2 - 2) + c) + 2) / 2; },
  easeInElastic: t => { if (t === 0 || t === 1) return t; return -Math.pow(2, 10 * t - 10) * Math.sin((t * 10 - 10.75) * ((2 * Math.PI) / 3)); },
  easeOutElastic: t => { if (t === 0 || t === 1) return t; return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1; },
  easeInOutElastic: t => { if (t === 0 || t === 1) return t; const c = (2 * Math.PI) / 4.5; return t < 0.5 ? -(Math.pow(2, 20 * t - 10) * Math.sin((20 * t - 11.125) * c)) / 2 : (Math.pow(2, -20 * t + 10) * Math.sin((20 * t - 11.125) * c)) / 2 + 1; },
  easeOutBounce: t => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; else if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75; else if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375; else return n * (t -= 2.625 / d) * t + 0.984375; },
  easeInBounce: t => 1 - easingFunctions.easeOutBounce(1 - t),
  easeInOutBounce: t => t < 0.5 ? (1 - easingFunctions.easeOutBounce(1 - 2 * t)) / 2 : (1 + easingFunctions.easeOutBounce(2 * t - 1)) / 2
};

// GLSL code for copy functionality (matches GitHub repository)
const easingCode = {
  easeInSine: '#define pi 3.14159265359\n\nfloat easeInSine(float x) {\n    return 1.0 - cos((x * pi) / 2.0);\n}',
  easeOutSine: '#define pi 3.14159265359\n\nfloat easeOutSine(float x) {\n    return sin((x * pi) / 2.);\n}',
  easeInOutSine: '#define pi 3.14159265359\n\nfloat easeInOutSine(float x) {\n    return -(cos(pi * x) - 1.) / 2.;\n}',
  easeInQuad: 'float easeInQuad(float x) {\n    return x * x;\n}',
  easeOutQuad: 'float easeOutQuad(float x) {\n    return 1. - (1. - x) * (1. - x);\n}',
  easeInOutQuad: 'float easeInOutQuad(float x) {\n    return x < 0.5 ? 2. * x * x : 1. - pow(-2. * x + 2., 2.) / 2.;\n}',
  easeInCubic: 'float easeInCubic(float x) {\n    return x * x * x;\n}',
  easeOutCubic: 'float easeOutCubic(float x) {\n    return 1. - pow(1. - x, 3.);\n}',
  easeInOutCubic: 'float easeInOutCubic(float x) {\n    return x < 0.5 ? 4. * x * x * x : 1. - pow(-2. * x + 2., 3.) / 2.;\n}',
  easeInQuart: 'float easeInQuart(float x) {\n    return x * x * x * x;\n}',
  easeOutQuart: 'float easeOutQuart(float x) {\n    return 1. - pow(1. - x, 4.);\n}',
  easeInOutQuart: 'float easeInOutQuart(float x) {\n    return x < 0.5 ? 8. * x * x * x * x : 1. - pow(-2. * x + 2., 4.) / 2.;\n}',
  easeInQuint: 'float easeInQuint(float x) {\n    return x * x * x * x * x;\n}',
  easeOutQuint: 'float easeOutQuint(float x) {\n    return 1. - pow(1. - x, 5.);\n}',
  easeInOutQuint: 'float easeInOutQuint(float x) {\n    return x < 0.5 ? 16. * x * x * x * x * x : 1. - pow(-2. * x + 2., 5.) / 2.;\n}',
  easeInExpo: 'float easeInExpo(float x) {\n    return x == 0. ? 0. : pow(2., 10. * x - 10.);\n}',
  easeOutExpo: 'float easeOutExpo(float x) {\n    return x == 1. ? 1. : 1. - pow(2., -10. * x);\n}',
  easeInOutExpo: 'float easeInOutExpo(float x) {\n    return x == 0.\n           ? 0.\n           : x == 1.\n           ? 1.\n           : x < 0.5 ? pow(2., 20. * x - 10.) / 2.\n           : (2. - pow(2., -20. * x + 10.)) / 2.;\n}',
  easeInCirc: 'float easeInCirc(float x) {\n    return 1. - sqrt(1. - x * x);\n}',
  easeOutCirc: 'float easeOutCirc(float x) {\n    return sqrt(1. - pow(x - 1., 2.));\n}',
  easeInOutCirc: 'float easeInOutCirc(float x) {\n    return x < 0.5\n           ? (1. - sqrt(1. - pow(2. * x, 2.))) / 2.\n           : (sqrt(1. - pow(-2. * x + 2., 2.)) + 1.) / 2.;\n}',
  easeInBack: 'float easeInBack(float x) {\n    const float c1 = 1.70158;\n    const float c3 = c1 + 1.;\n\n    return c3 * x * x * x - c1 * x * x;\n}',
  easeOutBack: 'float easeOutBack(float x) {\n    const float c1 = 1.70158;\n    const float c3 = c1 + 1.;\n\n    return 1. + c3 * pow(x - 1., 3.) + c1 * pow(x - 1., 2.);\n}',
  easeInOutBack: 'float easeInOutBack(float x) {\n    const float c1 = 1.70158;\n    const float c2 = c1 * 1.525;\n\n    return x < 0.5\n           ? (pow(2. * x, 2.) * ((c2 + 1.) * 2. * x - c2)) / 2.\n           : (pow(2. * x - 2., 2.) * ((c2 + 1.) * (x * 2. - 2.) + c2) + 2.) / 2.;\n}',
  easeInElastic: '#define pi 3.14159265359\n\nfloat easeInElastic(float x) {\n    const float c4 = (2. * pi) / 3.;\n\n    return x == 0.\n           ? 0.\n           : x == 1.\n           ? 1.\n           : -pow(2., 10. * x - 10.) * sin((x * 10. - 10.75) * c4);\n}',
  easeOutElastic: '#define pi 3.14159265359\n\nfloat easeOutElastic(float x) {\n    const float c4 = (2. * pi) / 3.;\n\n    return x == 0.\n           ? 0.\n           : x == 1.\n           ? 1.\n           : pow(2., -10. * x) * sin((x * 10. - 0.75) * c4) + 1.;\n}',
  easeInOutElastic: '#define pi 3.14159265359\n\nfloat easeInOutElastic(float x) {\n    const float c5 = (2. * pi) / 4.5;\n\n    return x == 0.\n           ? 0.\n           : x == 1.\n           ? 1.\n           : x < 0.5\n           ? -(pow(2., 20. * x - 10.) * sin((20. * x - 11.125) * c5)) / 2.\n           : (pow(2., -20. * x + 10.) * sin((20. * x - 11.125) * c5)) / 2. + 1.;\n}',
  easeOutBounce: 'float easeOutBounce(float x) {\n    const float n1 = 7.5625;\n    const float d1 = 2.75;\n\n    if (x < 1. / d1) {\n        return n1 * x * x;\n    } else if (x < 2. / d1) {\n        return n1 * (x -= 1.5 / d1) * x + 0.75;\n    } else if (x < 2.5 / d1) {\n        return n1 * (x -= 2.25 / d1) * x + 0.9375;\n    } else {\n        return n1 * (x -= 2.625 / d1) * x + 0.984375;\n    }\n}',
  easeInBounce: 'float easeOutBounce(float x) {\n    const float n1 = 7.5625;\n    const float d1 = 2.75;\n\n    if (x < 1. / d1) {\n        return n1 * x * x;\n    } else if (x < 2. / d1) {\n        return n1 * (x -= 1.5 / d1) * x + 0.75;\n    } else if (x < 2.5 / d1) {\n        return n1 * (x -= 2.25 / d1) * x + 0.9375;\n    } else {\n        return n1 * (x -= 2.625 / d1) * x + 0.984375;\n    }\n}\n\nfloat easeInBounce(float x) {\n    return 1. - easeOutBounce(1. - x);\n}',
  easeInOutBounce: 'float easeOutBounce(float x) {\n    const float n1 = 7.5625;\n    const float d1 = 2.75;\n\n    if (x < 1. / d1) {\n        return n1 * x * x;\n    } else if (x < 2. / d1) {\n        return n1 * (x -= 1.5 / d1) * x + 0.75;\n    } else if (x < 2.5 / d1) {\n        return n1 * (x -= 2.25 / d1) * x + 0.9375;\n    } else {\n        return n1 * (x -= 2.625 / d1) * x + 0.984375;\n    }\n}\n\nfloat easeInOutBounce(float x) {\n    return x < 0.5\n           ? (1. - easeOutBounce(1. - 2. * x)) / 2.\n           : (1. + easeOutBounce(2. * x - 1.)) / 2.;\n}'
};

// Build flat array of all easing names
let allEasings = [];
Object.values(easingGroups).forEach(g => allEasings = allEasings.concat(g));

// Global state
let speed = 1.5;
let currentHovered = null;
let animFrame = null;
let fadeOutFrame = null;
let glCanvas, gl, prog, startTime;
let ballOpacity = 0.0;
let fadeStartTime = 0;

/**
 * Draw static easing curve on 2D canvas
 */
function drawStatic(name) {
  const c = document.createElement('canvas');
  c.width = 400;
  c.height = 300;
  const ctx = c.getContext('2d');
  const fn = easingFunctions[name];

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 300);
  grad.addColorStop(0, 'rgb(15, 17, 20)');
  grad.addColorStop(1, 'rgb(11, 13, 16)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 400, 300);

  // Coordinate mapping
  const mapX = x => ((x + 0.5) / 2) * 400;
  const mapY = y => 300 - ((y + 0.5) / 2) * 300;

  // Draw curve
  ctx.strokeStyle = '#2f7f7a';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let i = 0; i <= 512; i++) {
    const t = i / 512;
    const y = fn(t);
    (i === 0 ? ctx.moveTo : ctx.lineTo).call(ctx, mapX(t), mapY(y));
  }
  ctx.stroke();

  return c.toDataURL();
}

/**
 * Initialize WebGL context and shaders
 */
function initGL() {
  glCanvas = document.createElement('canvas');
  glCanvas.width = 400;
  glCanvas.height = 300;
  gl = glCanvas.getContext('webgl2') || glCanvas.getContext('webgl') || glCanvas.getContext('experimental-webgl');
  if (!gl) return false;

  // Vertex shader
  const vs = `
    attribute vec2 a_position;
    void main() {
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  // Fragment shader with all easing functions
  const fs = `
    precision highp float;
    uniform vec2 u_resolution;
    uniform float u_time;
    uniform int u_easingType;
    uniform float u_ballOpacity;

    float easeInSine(float t) { return 1.0 - cos(t * 1.5708); }
    float easeOutSine(float t) { return sin(t * 1.5708); }
    float easeInOutSine(float t) { return -(cos(3.14159 * t) - 1.0) / 2.0; }
    float easeInQuad(float t) { return t * t; }
    float easeOutQuad(float t) { return 1.0 - (1.0 - t) * (1.0 - t); }
    float easeInOutQuad(float t) { return t < 0.5 ? 2.0 * t * t : 1.0 - pow(-2.0 * t + 2.0, 2.0) / 2.0; }
    float easeInCubic(float t) { return t * t * t; }
    float easeOutCubic(float t) { return 1.0 - pow(1.0 - t, 3.0); }
    float easeInOutCubic(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0; }
    float easeInQuart(float t) { return t * t * t * t; }
    float easeOutQuart(float t) { return 1.0 - pow(1.0 - t, 4.0); }
    float easeInOutQuart(float t) { return t < 0.5 ? 8.0 * t * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 4.0) / 2.0; }
    float easeInQuint(float t) { return t * t * t * t * t; }
    float easeOutQuint(float t) { return 1.0 - pow(1.0 - t, 5.0); }
    float easeInOutQuint(float t) { return t < 0.5 ? 16.0 * t * t * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 5.0) / 2.0; }
    float easeInExpo(float t) { return t == 0.0 ? 0.0 : pow(2.0, 10.0 * t - 10.0); }
    float easeOutExpo(float t) { return t == 1.0 ? 1.0 : 1.0 - pow(2.0, -10.0 * t); }
    float easeInOutExpo(float t) { if (t == 0.0 || t == 1.0) return t; return t < 0.5 ? pow(2.0, 20.0 * t - 10.0) / 2.0 : (2.0 - pow(2.0, -20.0 * t + 10.0)) / 2.0; }
    float easeInCirc(float t) { return 1.0 - sqrt(1.0 - t * t); }
    float easeOutCirc(float t) { return sqrt(1.0 - pow(t - 1.0, 2.0)); }
    float easeInOutCirc(float t) { return t < 0.5 ? (1.0 - sqrt(1.0 - pow(2.0 * t, 2.0))) / 2.0 : (sqrt(1.0 - pow(-2.0 * t + 2.0, 2.0)) + 1.0) / 2.0; }
    float easeInBack(float t) { float c = 1.70158; return (c + 1.0) * t * t * t - c * t * t; }
    float easeOutBack(float t) { float c = 1.70158; return 1.0 + (c + 1.0) * pow(t - 1.0, 3.0) + c * pow(t - 1.0, 2.0); }
    float easeInOutBack(float t) { float c = 2.5949095; return t < 0.5 ? (pow(2.0 * t, 2.0) * ((c + 1.0) * 2.0 * t - c)) / 2.0 : (pow(2.0 * t - 2.0, 2.0) * ((c + 1.0) * (t * 2.0 - 2.0) + c) + 2.0) / 2.0; }
    float easeInElastic(float t) { if (t == 0.0 || t == 1.0) return t; return -pow(2.0, 10.0 * t - 10.0) * sin((t * 10.0 - 10.75) * 2.09439); }
    float easeOutElastic(float t) { if (t == 0.0 || t == 1.0) return t; return pow(2.0, -10.0 * t) * sin((t * 10.0 - 0.75) * 2.09439) + 1.0; }
    float easeInOutElastic(float t) { if (t == 0.0 || t == 1.0) return t; float c = 1.39626; return t < 0.5 ? -(pow(2.0, 20.0 * t - 10.0) * sin((20.0 * t - 11.125) * c)) / 2.0 : (pow(2.0, -20.0 * t + 10.0) * sin((20.0 * t - 11.125) * c)) / 2.0 + 1.0; }
    float easeOutBounce(float t) { float n = 7.5625, d = 2.75; if (t < 1.0 / d) return n * t * t; else if (t < 2.0 / d) { t -= 1.5 / d; return n * t * t + 0.75; } else if (t < 2.5 / d) { t -= 2.25 / d; return n * t * t + 0.9375; } else { t -= 2.625 / d; return n * t * t + 0.984375; } }
    float easeInBounce(float t) { return 1.0 - easeOutBounce(1.0 - t); }
    float easeInOutBounce(float t) { return t < 0.5 ? (1.0 - easeOutBounce(1.0 - 2.0 * t)) / 2.0 : (1.0 + easeOutBounce(2.0 * t - 1.0)) / 2.0; }

    float applyEasing(float t, int type) {
      if (type == 0) return easeInSine(t);
      if (type == 1) return easeOutSine(t);
      if (type == 2) return easeInOutSine(t);
      if (type == 3) return easeInQuad(t);
      if (type == 4) return easeOutQuad(t);
      if (type == 5) return easeInOutQuad(t);
      if (type == 6) return easeInCubic(t);
      if (type == 7) return easeOutCubic(t);
      if (type == 8) return easeInOutCubic(t);
      if (type == 9) return easeInQuart(t);
      if (type == 10) return easeOutQuart(t);
      if (type == 11) return easeInOutQuart(t);
      if (type == 12) return easeInQuint(t);
      if (type == 13) return easeOutQuint(t);
      if (type == 14) return easeInOutQuint(t);
      if (type == 15) return easeInExpo(t);
      if (type == 16) return easeOutExpo(t);
      if (type == 17) return easeInOutExpo(t);
      if (type == 18) return easeInCirc(t);
      if (type == 19) return easeOutCirc(t);
      if (type == 20) return easeInOutCirc(t);
      if (type == 21) return easeInBack(t);
      if (type == 22) return easeOutBack(t);
      if (type == 23) return easeInOutBack(t);
      if (type == 24) return easeInElastic(t);
      if (type == 25) return easeOutElastic(t);
      if (type == 26) return easeInOutElastic(t);
      if (type == 27) return easeInBounce(t);
      if (type == 28) return easeOutBounce(t);
      if (type == 29) return easeInOutBounce(t);
      return t;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / u_resolution;
      vec2 dUV = (uv - 0.25) * 2.0;
      float t = mod(u_time, 1.0);
      float eT = applyEasing(t, u_easingType);
      float curve = 0.0, line = 0.0;
      
      if (dUV.x >= 0.0 && dUV.x <= 1.0) {
        curve = applyEasing(dUV.x, u_easingType);
        line = smoothstep(0.025, 0.0, abs(dUV.y - curve));
      }
      
      float ball = smoothstep(0.06, 0.04, distance(dUV, vec2(t, eT)));
      vec3 bg = mix(vec3(0.043, 0.051, 0.063), vec3(0.059, 0.067, 0.078), uv.y);
      vec3 col = bg;
      
      float axisT = 0.0;
      if (dUV.x >= 0.0 && dUV.x <= 1.0) {
        axisT = smoothstep(0.005, 0.0, abs(dUV.y));
      }
      
      float axisX = 0.0;
      if (dUV.y >= 0.0 && dUV.y <= 1.0) {
        axisX = smoothstep(0.005, 0.0, abs(dUV.x));
      }
      
      col = mix(col, vec3(0.604, 0.627, 0.651), max(axisT, axisX) * u_ballOpacity);
      col = mix(col, vec3(0.184, 0.498, 0.478) * 1.2, line);
      col = mix(col, vec3(0.820, 0.545, 0.290), ball * u_ballOpacity);
      
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compileShader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }

  const vShader = compileShader(gl.VERTEX_SHADER, vs);
  const fShader = compileShader(gl.FRAGMENT_SHADER, fs);
  if (!vShader || !fShader) return false;

  prog = gl.createProgram();
  gl.attachShader(prog, vShader);
  gl.attachShader(prog, fShader);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(prog));
    return false;
  }

  const posLoc = gl.getAttribLocation(prog, 'a_position');
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  return true;
}

/**
 * Render WebGL animation frame
 */
function renderGL(name) {
  if (!gl || !prog) return;
  const idx = allEasings.indexOf(name);

  // Update ball opacity for fade effect (300ms fade in, 150ms fade out)
  const fadeTime = (Date.now() - fadeStartTime) / (currentHovered ? 300 : 150);
  if (currentHovered) {
    ballOpacity = Math.min(1.0, fadeTime);
  } else {
    ballOpacity = Math.max(0.0, 1.0 - fadeTime);
  }

  gl.viewport(0, 0, glCanvas.width, glCanvas.height);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.useProgram(prog);

  gl.uniform2f(gl.getUniformLocation(prog, 'u_resolution'), glCanvas.width, glCanvas.height);
  gl.uniform1f(gl.getUniformLocation(prog, 'u_time'), ((Date.now() - startTime) / 1000) * speed);
  gl.uniform1i(gl.getUniformLocation(prog, 'u_easingType'), idx);
  gl.uniform1f(gl.getUniformLocation(prog, 'u_ballOpacity'), ballOpacity);

  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  animFrame = requestAnimationFrame(() => renderGL(name));
}

/**
 * Create a card element for an easing function
 */
function createCard(name) {
  const card = document.createElement('div');
  card.className = 'card';

  // Header
  const header = document.createElement('div');
  header.className = 'card-header';
  const title = document.createElement('h3');
  title.className = 'card-title';
  title.textContent = name;
  header.appendChild(title);

  // Canvas container with static image
  const container = document.createElement('div');
  container.className = 'canvas-container';
  const img = document.createElement('img');
  const staticDataUrl = drawStatic(name);
  img.src = staticDataUrl;
  container.appendChild(img);

  // Mouse enter handler - start WebGL animation
  card.addEventListener('mouseenter', () => {
    if (currentHovered === name) return;

    // Cancel any ongoing animations
    if (animFrame) cancelAnimationFrame(animFrame);
    if (fadeOutFrame) cancelAnimationFrame(fadeOutFrame);

    currentHovered = name;
    startTime = Date.now();
    fadeStartTime = Date.now();
    ballOpacity = 0.0;

    // Remove canvas from any previous container and remove active class
    if (glCanvas.parentNode) {
      glCanvas.classList.remove('active');
      glCanvas.parentNode.removeChild(glCanvas);
    }

    container.appendChild(glCanvas);
    glCanvas.classList.add('active');
    renderGL(name);
  });

  // Mouse leave handler - fade out animation
  card.addEventListener('mouseleave', () => {
    fadeStartTime = Date.now();
    const leavingName = currentHovered;
    currentHovered = null;

    // Continue animation until fade out completes (150ms)
    const fadeOut = () => {
      const fadeTime = (Date.now() - fadeStartTime) / 150;
      ballOpacity = Math.max(0.0, 1.0 - fadeTime);

      if (ballOpacity > 0.0 && !currentHovered) {
        if (gl && prog) {
          const idx = allEasings.indexOf(leavingName);
          gl.viewport(0, 0, glCanvas.width, glCanvas.height);
          gl.clearColor(0, 0, 0, 1);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.useProgram(prog);
          gl.uniform2f(gl.getUniformLocation(prog, 'u_resolution'), glCanvas.width, glCanvas.height);
          gl.uniform1f(gl.getUniformLocation(prog, 'u_time'), ((Date.now() - startTime) / 1000) * speed);
          gl.uniform1i(gl.getUniformLocation(prog, 'u_easingType'), idx);
          gl.uniform1f(gl.getUniformLocation(prog, 'u_ballOpacity'), ballOpacity);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }
        fadeOutFrame = requestAnimationFrame(fadeOut);
      } else {
        if (animFrame) {
          cancelAnimationFrame(animFrame);
          animFrame = null;
        }
        fadeOutFrame = null;
        glCanvas.classList.remove('active');
        if (glCanvas.parentNode === container) {
          container.removeChild(glCanvas);
        }
      }
    };
    fadeOut();
  });

  // Code panel
  const panel = document.createElement('div');
  panel.className = 'code-panel';
  
  const panelHdr = document.createElement('div');
  panelHdr.className = 'code-header';
  
  const label = document.createElement('span');
  label.className = 'code-label';
  label.textContent = 'GLSL Function';
  
  const copy = document.createElement('button');
  copy.className = 'copy-btn';
  copy.textContent = 'Copy';
  copy.addEventListener('click', () => {
    navigator.clipboard.writeText(easingCode[name]);
    copy.textContent = 'Copied!';
    setTimeout(() => copy.textContent = 'Copy', 2000);
  });
  
  panelHdr.appendChild(label);
  panelHdr.appendChild(copy);
  
  const pre = document.createElement('pre');
  const code = document.createElement('code');
  code.textContent = easingCode[name];
  pre.appendChild(code);
  
  panel.appendChild(panelHdr);
  panel.appendChild(pre);

  // Assemble card
  card.appendChild(header);
  card.appendChild(container);
  card.appendChild(panel);
  
  return card;
}

/**
 * Initialize the application
 */
function init() {
  if (!initGL()) {
    console.error('WebGL failed');
    return;
  }

  const cont = document.getElementById('easingGroups');
  
  for (const [gName, easings] of Object.entries(easingGroups)) {
    const group = document.createElement('div');
    group.className = 'group';
    
    const gTitle = document.createElement('h2');
    gTitle.className = 'group-title';
    
    const bar = document.createElement('span');
    bar.className = 'group-title-bar';
    gTitle.appendChild(bar);
    gTitle.appendChild(document.createTextNode(gName));
    
    const grid = document.createElement('div');
    grid.className = 'grid';
    easings.forEach(e => grid.appendChild(createCard(e)));
    
    group.appendChild(gTitle);
    group.appendChild(grid);
    cont.appendChild(group);
  }

  // Speed slider
  const slider = document.getElementById('speedSlider');
  const val = document.getElementById('speedValue');
  slider.addEventListener('input', e => {
    speed = parseFloat(e.target.value);
    val.textContent = speed.toFixed(1) + 'x';
  });
}

// Start when DOM is ready
window.addEventListener('DOMContentLoaded', init);

// Shrink header on scroll - dynamic sizing on mobile, fixed on desktop
window.onscroll = function() {
  var header = document.querySelector('.header');
  var title = document.querySelector('.title');
  var subtitle = document.querySelector('.subtitle');
  var screenWidth = window.innerWidth;
  var isMobile = screenWidth <= 768;
  
  if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
    // Scrolled state
    header.style.padding = "10px 10px";
    if (isMobile) {
      var baseTitleSize = screenWidth / 180;
      title.style.fontSize = (baseTitleSize * 0.4) + "rem";
      subtitle.style.fontSize = (baseTitleSize * 0.3 * 0.6) + "rem";
    } else {
      title.style.fontSize = "1.5rem";
      subtitle.style.fontSize = "0.75rem";
    }
  } else {
    // At top state
    if (isMobile) {
      var baseTitleSize = screenWidth / 180;
      var basePadding = Math.min(Math.max(screenWidth / 30, 15), 40);
      header.style.padding = basePadding + "px 10px";
      title.style.fontSize = baseTitleSize + "rem";
      subtitle.style.fontSize = (baseTitleSize * 0.3) + "rem";
    } else {
      header.style.padding = "40px 10px";
      title.style.fontSize = "4rem";
      subtitle.style.fontSize = "1.25rem";
    }
  }
};