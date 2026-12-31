"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { onTheme } from "./theme";
import type { Shape } from "@/content/services";

const N = 2600;
type V = [number, number, number];
const R = Math.random;
const line = (a: V, b: V): V => { const t = R(); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
const frame = (w: number, h: number, z: number): V => {
  const c: V[] = [[-w, -h, z], [w, -h, z], [w, h, z], [-w, h, z]];
  const i = Math.floor(R() * 4); return line(c[i], c[(i + 1) % 4]);
};
const sphere = (r: number, cx = 0, cy = 0): V => {
  const u = R() * 2 - 1, a = R() * Math.PI * 2, s = Math.sqrt(1 - u * u);
  return [cx + r * s * Math.cos(a), cy + r * u, r * s * Math.sin(a)];
};

const shapes: Record<Shape, () => V> = {
  web: () => { const k = R();
    if (k < 0.35) return frame(1.7, 1.15, 0);
    if (k < 0.45) return line([-1.7, 0.82, 0], [1.7, 0.82, 0]);
    if (k < 0.6) return [-1.45 + R() * 0.7, -0.9 + R() * 1.5, 0.15];
    return [-0.45 + R() * 1.9, [0.45, 0.12, -0.21][Math.floor(R() * 3)] + R() * 0.12, 0.3]; },
  mobile: () => { const k = R();
    if (k < 0.55) return frame(0.8, 1.55, R() < 0.5 ? 0.12 : -0.12);
    if (k < 0.62) return line([-0.25, 1.38, 0.12], [0.25, 1.38, 0.12]);
    return [-0.6 + R() * 1.2, [0.65, 0.05, -0.55, -1.15][Math.floor(R() * 4)] + R() * 0.35, 0.2]; },
  cloud: () => { const c = [[0, 0.25, 0.9], [-0.95, -0.2, 0.62], [0.95, -0.15, 0.68]][Math.floor(R() * 3)]; return sphere(c[2], c[0], c[1]); },
  ai: () => { const layers = [4, 6, 6, 3];
    const node = (l: number, i: number): V => [-1.65 + l * 1.1, (i - (layers[l] - 1) / 2) * 0.52, Math.sin(l * 2 + i) * 0.4];
    const l = Math.floor(R() * 3), a = node(l, Math.floor(R() * layers[l])), b = node(l + 1, Math.floor(R() * layers[l + 1]));
    if (R() < 0.4) { const p = R() < 0.5 ? a : b, s = sphere(0.1); return [p[0] + s[0], p[1] + s[1], p[2] + s[2]]; }
    return line(a, b); },
  design: () => { const t = R() * Math.PI * 2, r = 1 + 0.42 * Math.cos(3 * t), j = sphere(0.14);
    return [r * Math.cos(2 * t) + j[0], r * Math.sin(2 * t) + j[1], 0.55 * Math.sin(3 * t) + j[2]]; },
  security: () => { // shield outline, layered
    const d = 1 - Math.floor(R() * 3) * 0.24, t = R();
    const side = R() < 0.5 ? -1 : 1;
    let x: number, y: number;
    if (t < 0.3) { x = (R() * 2 - 1) * 1.3; y = 1.3; }
    else if (t < 0.5) { x = side * 1.3; y = 1.3 - R() * 1.2; }
    else { const u = R(); x = side * 1.3 * Math.cos(u * Math.PI / 2); y = 0.1 - 1.65 * Math.sin(u * Math.PI / 2); }
    return [x * d, y * d, (1 - d) * 1.2]; },
};

export default function MorphCloud({ shape }: { shape: Shape }) {
  const host = useRef<HTMLDivElement>(null);
  const goal = useRef<Float32Array>(new Float32Array(N * 3));

  useEffect(() => {
    for (let i = 0; i < N; i++) goal.current.set(shapes[shape](), i * 3);
    host.current?.dispatchEvent(new Event("morph"));
  }, [shape]);

  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.z = 5.6;
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) { pos.set(sphere(2.4), i * 3); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({ size: 0.026, vertexColors: true, transparent: true, opacity: 0.9 });
    const points = new THREE.Points(geo, mat); scene.add(points);
    const offTheme = onTheme((dark) => {
      const a = new THREE.Color(dark ? "#3ad6c4" : "#067a86"), b = new THREE.Color(dark ? "#62a0ff" : "#054ba8");
      for (let i = 0; i < N; i++) { c.lerpColors(a, b, i / N); col.set([c.r, c.g, c.b], i * 3); }
      geo.attributes.color.needsUpdate = true;
      renderer.render(scene, camera);
    });

    let dragX = 0, dragY = 0, down: { x: number; y: number } | null = null, raf = 0, t = 0;
    const draw = () => renderer.render(scene, camera);
    const step = (ease: number) => { for (let i = 0; i < N * 3; i++) pos[i] += (goal.current[i] - pos[i]) * ease; geo.attributes.position.needsUpdate = true; };
    const loop = () => {
      t += 0.008; step(0.06);
      points.rotation.y = Math.sin(t) * 0.45 + dragX;
      points.rotation.x = dragY;
      draw(); raf = requestAnimationFrame(loop);
    };
    const onMorph = () => { if (reduced) { step(1); draw(); } };
    const onDown = (e: PointerEvent) => { down = { x: e.clientX, y: e.clientY }; el.setPointerCapture(e.pointerId); };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      dragX += (e.clientX - down.x) * 0.01; dragY += (e.clientY - down.y) * 0.006;
      down = { x: e.clientX, y: e.clientY }; if (reduced) { points.rotation.set(dragY, dragX, 0); draw(); }
    };
    const onUp = () => (down = null);
    el.addEventListener("morph", onMorph); el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove); el.addEventListener("pointerup", onUp); el.addEventListener("pointercancel", onUp);
    const ro = new ResizeObserver(() => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.position.z = camera.aspect < 1 ? 5.6 / camera.aspect : 5.6;
      camera.updateProjectionMatrix(); draw();
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (reduced) { step(1); draw(); } else if (e.isIntersecting) loop();
    });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf); offTheme(); ro.disconnect(); io.disconnect();
      el.removeEventListener("morph", onMorph); el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerup", onUp); el.removeEventListener("pointercancel", onUp);
      geo.dispose(); mat.dispose(); renderer.dispose(); renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="morph" role="img" aria-label={`3D dot model representing ${shape}. Drag to rotate.`} />;
}
