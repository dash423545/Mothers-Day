(() => {
  const canvases = Array.from(document.querySelectorAll('canvas[data-glsl-shader]'));
  if (!canvases.length) return;

  const VERTEX = `
    attribute vec2 a_position;
    varying vec2 v_uv;
    void main() {
      v_uv = a_position * 0.5 + 0.5;
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  const FALLBACK_FRAGMENT = `
    precision highp float;
    uniform vec2 u_resolution;
    uniform vec2 u_mouse;
    uniform float u_time;
    uniform float u_scroll;
    uniform float u_mode;
    varying vec2 v_uv;
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+1.0),f.x),f.y);}
    float fbm(vec2 p){float v=0.0,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.03;a*=.5;}return v;}
    void main(){vec2 uv=gl_FragCoord.xy/u_resolution.xy;vec2 p=uv*2.0-1.0;p.x*=u_resolution.x/u_resolution.y;float r=length(p);float a=atan(p.y,p.x);float t=u_time*.35;float n=fbm(p*3.0+vec2(t,-t*.3));float ring=exp(-pow((r-.5)/.06,2.0));vec3 c=mix(vec3(.10,.025,.055),vec3(1.0,.25,.55),n);c+=ring*vec3(1.0,.68,.36)*(1.0+.35*sin(a*9.0-t*5.0));c+=smoothstep(.9,.2,r)*vec3(.24,.06,.16);gl_FragColor=vec4(c,1.0);}
  `;

  const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const dpr = () => Math.min(window.devicePixelRatio || 1, 1.5);

  window.addEventListener('pointermove', event => {
    pointer.x = event.clientX;
    pointer.y = window.innerHeight - event.clientY;
  }, { passive: true });

  window.addEventListener('touchmove', event => {
    const touch = event.touches && event.touches[0];
    if (!touch) return;
    pointer.x = touch.clientX;
    pointer.y = window.innerHeight - touch.clientY;
  }, { passive: true });

  const compile = (gl, type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const info = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(info || 'Shader compile failed');
    }
    return shader;
  };

  const createProgram = (gl, fragmentSource) => {
    const program = gl.createProgram();
    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const info = gl.getProgramInfoLog(program);
      throw new Error(info || 'Program link failed');
    }
    return program;
  };

  const loadFragment = async () => {
    try {
      const response = await fetch('shader.frag', { cache: 'no-store' });
      if (!response.ok) throw new Error('Cannot load shader.frag');
      return await response.text();
    } catch (error) {
      console.warn('Using built-in fallback shader:', error);
      return FALLBACK_FRAGMENT;
    }
  };

  const createInstance = (canvas, fragmentSource) => {
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) {
      canvas.classList.add('glsl-failed');
      return null;
    }

    const program = createProgram(gl, fragmentSource);
    const position = gl.getAttribLocation(program, 'a_position');
    const uniforms = {
      resolution: gl.getUniformLocation(program, 'u_resolution'),
      mouse: gl.getUniformLocation(program, 'u_mouse'),
      time: gl.getUniformLocation(program, 'u_time'),
      scroll: gl.getUniformLocation(program, 'u_scroll'),
      mode: gl.getUniformLocation(program, 'u_mode'),
      variant: gl.getUniformLocation(program, 'u_variant'),
      burst: gl.getUniformLocation(program, 'u_burst')
    };

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1
    ]), gl.STATIC_DRAW);

    return {
      canvas,
      gl,
      program,
      position,
      uniforms,
      buffer,
      mode: Number(canvas.dataset.glslMode || 0),
      variant: Number(canvas.dataset.glslVariant || 0),
      burst: 0,
      width: 0,
      height: 0
    };
  };

  loadFragment().then(fragmentSource => {
    const instances = canvases.map(canvas => {
      try {
        return createInstance(canvas, fragmentSource);
      } catch (error) {
        console.error('GLSL setup failed:', error);
        canvas.classList.add('glsl-failed');
        return null;
      }
    }).filter(Boolean);


    const portalInstances = instances.filter(item => item.canvas.closest('#shader-realm'));
    const effectNotes = [
      'Heart Glow makes the portal pulse like a warm glowing heart.',
      'Pink Aura turns the shader into a soft rose-and-gold glow field.',
      'Petal Dust releases tiny floating petal sparks through the portal.',
      'Memory Glow adds golden memory waves, like warm light moving through the scene.'
    ];
    const effectClasses = ['shader-mode-heart', 'shader-mode-aura', 'shader-mode-petals', 'shader-mode-memory'];
    const card = document.querySelector('.shader-realm-card');
    const note = document.querySelector('#shaderEffectNote');
    const burstLayer = document.querySelector('#shaderBurstLayer');
    const buttons = Array.from(document.querySelectorAll('.shader-effect-btn'));

    const spawnBurst = (button, variant) => {
      if (!burstLayer || !button) return;
      const rect = button.getBoundingClientRect();
      const cardRect = burstLayer.getBoundingClientRect();
      const originX = rect.left + rect.width / 2 - cardRect.left;
      const originY = rect.top + rect.height / 2 - cardRect.top;
      const symbols = variant === 2 ? ['✦','❀','✧','✿','✦'] : variant === 3 ? ['✦','♡','✧','✦','♡'] : ['♡','✦','✧','♡','✦'];
      for (let i = 0; i < 22; i++) {
        const particle = document.createElement('span');
        particle.className = 'shader-sparkle';
        particle.textContent = symbols[i % symbols.length];
        const angle = (Math.PI * 2 * i) / 22;
        const distance = 45 + Math.random() * 125;
        particle.style.left = `${originX}px`;
        particle.style.top = `${originY}px`;
        particle.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
        particle.style.setProperty('--y', `${Math.sin(angle) * distance}px`);
        particle.style.setProperty('--r', `${(Math.random() * 90 - 45).toFixed(1)}deg`);
        particle.style.animationDelay = `${Math.random() * 0.08}s`;
        burstLayer.appendChild(particle);
        window.setTimeout(() => particle.remove(), 1150);
      }
    };

    const activateEffect = (variant, button) => {
      portalInstances.forEach(item => {
        item.variant = variant;
        item.burst = 1.0;
      });
      buttons.forEach(btn => {
        const active = Number(btn.dataset.shaderEffect || 0) === variant;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (card) {
        card.classList.remove(...effectClasses);
        card.classList.add(effectClasses[variant] || effectClasses[0]);
      }
      if (note) {
        note.textContent = effectNotes[variant] || effectNotes[0];
        note.animate([
          { opacity: 0, transform: 'translateY(8px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
      spawnBurst(button, variant);
    };

    buttons.forEach(button => {
      button.addEventListener('click', () => activateEffect(Number(button.dataset.shaderEffect || 0), button));
    });
    if (card) card.classList.add('shader-mode-heart');

    const start = performance.now();

    const render = now => {
      const paused = document.body.classList.contains('motion-paused') || document.documentElement.classList.contains('motion-paused');
      const time = paused ? 0 : (now - start) / 1000;
      const scroll = window.scrollY || document.documentElement.scrollTop || 0;
      const ratio = dpr();

      for (const item of instances) {
        const rect = item.canvas.getBoundingClientRect();
        const targetW = Math.max(1, Math.floor(rect.width * ratio));
        const targetH = Math.max(1, Math.floor(rect.height * ratio));

        if (targetW !== item.width || targetH !== item.height) {
          item.width = targetW;
          item.height = targetH;
          item.canvas.width = targetW;
          item.canvas.height = targetH;
          item.gl.viewport(0, 0, targetW, targetH);
        }

        const localX = (pointer.x - rect.left) * ratio;
        const localY = (pointer.y - (window.innerHeight - rect.bottom)) * ratio;

        item.gl.useProgram(item.program);
        item.gl.bindBuffer(item.gl.ARRAY_BUFFER, item.buffer);
        item.gl.enableVertexAttribArray(item.position);
        item.gl.vertexAttribPointer(item.position, 2, item.gl.FLOAT, false, 0, 0);
        item.gl.uniform2f(item.uniforms.resolution, targetW, targetH);
        item.gl.uniform2f(item.uniforms.mouse, localX, localY);
        item.gl.uniform1f(item.uniforms.time, time);
        item.gl.uniform1f(item.uniforms.scroll, scroll);
        item.burst *= 0.925;
        item.gl.uniform1f(item.uniforms.mode, item.mode);
        item.gl.uniform1f(item.uniforms.variant, item.variant);
        item.gl.uniform1f(item.uniforms.burst, item.burst);
        item.gl.drawArrays(item.gl.TRIANGLES, 0, 6);
      }

      requestAnimationFrame(render);
    };

    requestAnimationFrame(render);
  });
})();
