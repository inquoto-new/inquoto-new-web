"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { onTheme } from "./theme";

const NODES = 620, PULSES = 160;
type Signal = { from: number; to: number; t: number; hops: number; speed: number };

/** Two folded hemispheres of nodes, each wired to its nearest neighbours. */
function buildBrain() {
  const nodes: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  const CEREBELLUM = 90, STEM = 36, CORTEX = NODES - CEREBELLUM - STEM;
  // cortex: flat underside, temporal lobes, a deep centre fissure and surface folds
  for (let i = 0; i < CORTEX; i++) {
    const y = 1 - (2 * (i + 0.5)) / CORTEX, r = Math.sqrt(1 - y * y), a = i * golden;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const fold = 1 + 0.08 * Math.sin(9 * x + 4 * z) * Math.sin(8 * y + 3 * x) + 0.05 * Math.sin(13 * z + 6 * y);
    const s = (i % 7 === 0 ? 0.4 + 0.4 * Math.random() : 1) * fold;
    const temporal = Math.exp(-((z - 0.15) ** 2) * 7) * Math.abs(x);
    const py = y > -0.25 ? y * 1.08 : -0.27 + (y + 0.25) * 0.35 - temporal * 0.45;
    const fissure = y > 0 ? 0.13 : 0.05;
    nodes.push(new THREE.Vector3(x * 1.08 * s + (x >= 0 ? fissure : -fissure), py * s + 0.15, z * 1.55 * s * (y < -0.25 ? 0.92 : 1)));
  }
  for (let i = 0; i < CEREBELLUM; i++) {
    const y = 1 - (2 * (i + 0.5)) / CEREBELLUM, r = Math.sqrt(1 - y * y), a = i * golden;
    nodes.push(new THREE.Vector3(Math.cos(a) * r * 0.75, y * 0.34 - 0.68, Math.sin(a) * r * 0.52 - 0.92));
  }
  for (let i = 0; i < STEM; i++) {
    const t = i / STEM, a = i * golden, w = 0.2 - t * 0.08;
    nodes.push(new THREE.Vector3(Math.cos(a) * w, -0.45 - t * 1.05, -0.3 - t * 0.18 + Math.sin(a) * w));
  }
  const links: number[][] = nodes.map(() => []);
  const edges: [number, number][] = [];
  nodes.forEach((n, i) => {
    nodes.map((m, j) => [n.distanceToSquared(m), j]).sort((p, q) => p[0] - q[0]).slice(1, 5).forEach(([, j]) => {
      if (!links[i].includes(j)) { links[i].push(j); links[j].push(i); edges.push([i, j]); }
    });
  });
  return { nodes, links, edges };
}

const dotVertex = /* glsl */ `
  attribute float act; uniform float uDpr; varying float vA, vMix, vHot;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float depth = smoothstep(-7.2, -3.6, mv.z);
    vA = mix(0.35, 0.95, depth) + act;
    vMix = clamp(position.z*0.32 + position.y*0.2 + 0.5, 0.0, 1.0); vHot = clamp(act*1.6, 0.0, 1.0);
    gl_PointSize = (2.6 + depth*2.0 + act*7.0) * uDpr;
    gl_Position = projectionMatrix * mv;
  }`;
const lineVertex = /* glsl */ `
  attribute float act; varying float vA, vMix, vHot;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vMix = clamp(position.z*0.32 + position.y*0.2 + 0.5, 0.0, 1.0); vHot = clamp(act*1.6, 0.0, 1.0);
    vA = mix(0.1, 0.36, smoothstep(-7.2, -3.6, mv.z)) + act*0.75;
    gl_Position = projectionMatrix * mv;
  }`;
const dotFragment = /* glsl */ `
  uniform vec3 uColor, uColor2, uHot; varying float vA, vMix, vHot;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(mix(mix(uColor, uColor2, vMix), uHot, vHot), clamp(vA,0.0,1.0) * smoothstep(0.5,0.36,d));
  }`;
const lineFragment = /* glsl */ `
  uniform vec3 uColor, uColor2, uHot; varying float vA, vMix, vHot;
  void main(){ gl_FragColor = vec4(mix(mix(uColor, uColor2, vMix), uHot, vHot), clamp(vA,0.0,1.0)); }`;

/** interactive: hover lights nodes, click or tap fires a chain reaction, drag rotates. */
export default function NeuralBrain({ interactive = false }: { interactive?: boolean }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 30);
    const group = new THREE.Group(); scene.add(group);
    const { nodes, links, edges } = buildBrain();

    const uniforms = { uColor: { value: new THREE.Color() }, uColor2: { value: new THREE.Color() }, uHot: { value: new THREE.Color() }, uDpr: { value: renderer.getPixelRatio() } };
    const material = (vertexShader: string, fragmentShader: string) =>
      new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false });
    const geometry = (positions: Float32Array) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      g.setAttribute("act", new THREE.BufferAttribute(new Float32Array(positions.length / 3), 1));
      return g;
    };
    const dots = geometry(new Float32Array(nodes.flatMap((n) => n.toArray())));
    const wires = geometry(new Float32Array(edges.flatMap(([a, b]) => [...nodes[a].toArray(), ...nodes[b].toArray()])));
    const sparks = geometry(new Float32Array(PULSES * 3));
    const dotMat = material(dotVertex, dotFragment), lineMat = material(lineVertex, lineFragment);
    for (const obj of [new THREE.LineSegments(wires, lineMat), new THREE.Points(dots, dotMat), new THREE.Points(sparks, dotMat)]) {
      obj.frustumCulled = false; group.add(obj);
    }

    const act = dots.attributes.act.array as Float32Array;
    const rested = new Float32Array(NODES);
    let signals: Signal[] = [];
    let clock = 0, next = 0, yaw = -1.35, pitch = 0.1, spin = 0, raf = 0, last = 0;

    const fire = (i: number, hops: number) => {
      act[i] = 1; rested[i] = clock + 0.9;
      if (!hops) return;
      const free = links[i].filter((j) => rested[j] < clock).sort(() => Math.random() - 0.5).slice(0, hops > 4 ? 4 : 2);
      for (const j of free) if (signals.length < PULSES) signals.push({ from: i, to: j, t: 0, hops: hops - 1, speed: 3.5 + Math.random() * 2 });
    };

    const pointer = { x: 9, y: 9 };
    let down: { x: number; y: number; moved: number } | null = null;
    const projected = new THREE.Vector3();
    const near = (radius: number, each: (i: number, d: number) => void) => {
      nodes.forEach((n, i) => {
        projected.copy(n).applyMatrix4(group.matrixWorld).project(camera);
        const d = Math.hypot((projected.x - pointer.x) * camera.aspect, projected.y - pointer.y);
        if (d < radius) each(i, d);
      });
    };
    const locate = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      pointer.x = ((e.clientX - b.left) / b.width) * 2 - 1;
      pointer.y = 1 - ((e.clientY - b.top) / b.height) * 2;
    };
    const burst = (i: number) => { rested.fill(0); fire(i, 9); };

    const frame = (dt: number) => {
      clock += dt;
      if (!down) yaw += Math.cos(clock * 0.3) * dt * 0.16 + spin;
      spin *= 0.93;
      group.rotation.set(pitch, yaw, 0);
      group.updateMatrixWorld();
      if (clock > next) { fire(Math.floor(Math.random() * NODES), 4); next = clock + 0.45; }
      for (let i = 0; i < NODES; i++) act[i] *= Math.pow(0.12, dt);
      if (interactive && pointer.x < 2) near(0.2, (i, d) => { act[i] = Math.max(act[i], 0.8 * (1 - d / 0.2)); });

      const spark = sparks.attributes.position.array as Float32Array;
      const sparkAct = sparks.attributes.act.array as Float32Array;
      const moving = signals; signals = [];
      for (const s of moving) {
        s.t += dt * s.speed;
        if (s.t >= 1) fire(s.to, s.hops); else signals.push(s);
      }
      for (let i = 0; i < PULSES; i++) {
        const s = signals[i];
        if (s) { projected.lerpVectors(nodes[s.from], nodes[s.to], s.t); spark.set(projected.toArray(), i * 3); sparkAct[i] = 0.35; }
        else { spark.set([99, 99, 99], i * 3); sparkAct[i] = 0; }
      }
      const wire = wires.attributes.act.array as Float32Array;
      edges.forEach(([a, b], k) => { wire[k * 2] = act[a] * 0.8; wire[k * 2 + 1] = act[b] * 0.8; });
      dots.attributes.act.needsUpdate = wires.attributes.act.needsUpdate = true;
      sparks.attributes.act.needsUpdate = sparks.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };
    const still = () => { group.rotation.set(pitch, yaw, 0); group.updateMatrixWorld(); renderer.render(scene, camera); };
    const loop = (ms: number) => {
      frame(Math.min((ms - last) / 1000, 0.05)); last = ms;
      raf = requestAnimationFrame(loop);
    };

    const onDown = (e: PointerEvent) => { locate(e); down = { x: e.clientX, y: e.clientY, moved: 0 }; el.setPointerCapture(e.pointerId); };
    const onMove = (e: PointerEvent) => {
      locate(e);
      if (!down) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      yaw += dx * 0.008; spin = dx * 0.001;
      pitch = Math.max(-0.7, Math.min(0.9, pitch + dy * 0.005));
      down = { x: e.clientX, y: e.clientY, moved: down.moved + Math.abs(dx) + Math.abs(dy) };
      if (reduced) still();
    };
    const onUp = () => {
      if (down && down.moved < 8) {
        let best = -1, bd = 9;
        near(0.5, (i, d) => { if (d < bd) { bd = d; best = i; } });
        if (best >= 0) { burst(best); if (reduced) frame(0); }
      }
      down = null;
    };
    const onLeave = () => { pointer.x = pointer.y = 9; };
    const onCancel = () => { down = null; onLeave(); };
    const onFire = () => { burst(Math.floor(Math.random() * NODES)); if (reduced) frame(0); };
    const events = { pointerdown: onDown, pointermove: onMove, pointerup: onUp, pointerleave: onLeave, pointercancel: onCancel, fire: onFire } as Record<string, EventListener | ((e: PointerEvent) => void)>;
    if (interactive) Object.entries(events).forEach(([k, f]) => el.addEventListener(k, f as EventListener));

    const ro = new ResizeObserver(() => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.position.z = 5.1 / Math.min(1, camera.aspect * 0.95);
      camera.updateProjectionMatrix(); still();
    });
    ro.observe(el);
    const offTheme = onTheme((dark) => { uniforms.uColor.value.set(dark ? "#4d8dff" : "#054ba8");
      uniforms.uColor2.value.set(dark ? "#35cfc0" : "#078c96");
      uniforms.uHot.value.set(dark ? "#d5fff6" : "#00a7c4"); renderer.render(scene, camera); });
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (!reduced && e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(loop); } else still();
    });
    io.observe(el);

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); offTheme();
      if (interactive) Object.entries(events).forEach(([k, f]) => el.removeEventListener(k, f as EventListener));
      [dots, wires, sparks].forEach((g) => g.dispose()); dotMat.dispose(); lineMat.dispose();
      renderer.dispose(); renderer.domElement.remove();
    };
  }, [interactive]);

  return <div ref={host} className={`brain ${interactive ? "morph" : ""}`} {...(interactive ? { role: "img", "aria-label": "Interactive 3D neural network shaped like a brain" } : { "aria-hidden": true })} />;
}
