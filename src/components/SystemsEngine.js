import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Text } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const CYCLE = 14;
const BLUE = "#3d9bff";
const SILVER = "#c3c8d0";
const TITANIUM = "#4a4f58";

function gearGeometry(radius, teeth, depth, hole) {
  const shape = new THREE.Shape();
  const inner = radius * 0.86;
  const steps = teeth * 4;
  for (let i = 0; i <= steps; i += 1) {
    const a = (i / steps) * Math.PI * 2;
    const r = i % 4 === 1 || i % 4 === 2 ? radius : inner;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  const holePath = new THREE.Path();
  holePath.absarc(0, 0, hole, 0, Math.PI * 2, true);
  shape.holes.push(holePath);
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 1, curveSegments: 6 });
  g.translate(0, 0, -depth / 2);
  g.rotateY(Math.PI / 2);
  return g;
}

function cylinderX(r, len, seg = 24) {
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  g.rotateZ(Math.PI / 2);
  return g;
}

function torusX(r, tube) {
  const g = new THREE.TorusGeometry(r, tube, 12, 32);
  g.rotateY(Math.PI / 2);
  return g;
}

const v = (x, y, z) => new THREE.Vector3(x, y, z);

function buildParts(simple) {
  const parts = [
    { id: "shaft", geo: cylinderX(0.09, 4.2), color: SILVER, at: v(0, 0, 0), out: v(-0.3, 0.15, -0.9), spin: 0.6 },
    { id: "gearA", geo: gearGeometry(0.95, 20, 0.24, 0.1), color: SILVER, at: v(0.2, 0, 0), out: v(0.7, 1.55, 0.9), spin: 0.6 },
    { id: "gearC", geo: gearGeometry(0.55, 12, 0.2, 0.1), color: TITANIUM, at: v(-1.15, 0, 0), out: v(-2.0, 1.25, 0.6), spin: 0.6 },
    { id: "bearingL", geo: torusX(0.24, 0.07), color: TITANIUM, at: v(-1.85, 0, 0), out: v(-2.9, -0.7, 0.5), spin: 0.6 },
    { id: "bearingR", geo: torusX(0.24, 0.07), color: TITANIUM, at: v(1.85, 0, 0), out: v(2.9, 0.55, -0.4), spin: 0.6 },
    { id: "collar", geo: cylinderX(0.2, 0.28), color: SILVER, at: v(0.95, 0, 0), out: v(1.7, -0.95, 1.2), spin: 0.6 },
    { id: "gearB", geo: gearGeometry(0.6, 13, 0.24, 0.08), color: SILVER, at: v(0.2, -1.5, 0), out: v(1.25, -2.55, 0.9), spin: -0.6 * (20 / 13), phase: Math.PI / 13 },
    { id: "shaft2", geo: cylinderX(0.07, 2.0), color: TITANIUM, at: v(0.2, -1.5, 0), out: v(-0.6, -2.4, -0.9), spin: -0.6 * (20 / 13) },
  ];
  if (!simple) {
    [0, 1, 2, 3].forEach((k) => {
      const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
      parts.push({
        id: `bolt${k}`,
        geo: cylinderX(0.045, 0.34, 10),
        color: SILVER,
        at: v(0.2, Math.cos(a) * 0.5, Math.sin(a) * 0.5),
        out: v(0.9 + k * 0.25, 0.9 + Math.cos(a) * 1.1, 1.4 + Math.sin(a) * 0.6),
        orbit: a,
        spin: 0.6,
      });
    });
  }
  parts.forEach((p, i) => {
    p.tilt = v(Math.sin(i * 2.1) * 0.9, Math.cos(i * 1.7) * 0.7, Math.sin(i * 3.3) * 0.6);
  });
  return parts;
}

const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const clamp01 = (x) => Math.min(1, Math.max(0, x));

function assembly(t, i) {
  const c = t % CYCLE;
  const d = i * 0.12;
  if (c < 2.5) return 0;
  if (c < 6) return ease(clamp01((c - 2.5 - d) / (3.5 - 1.2)));
  if (c < 10) return 1;
  if (c < 12.5) return 1 - ease(clamp01((c - 10 - d * 0.6) / (2.5 - 0.8)));
  return 0;
}

function Assembly({ pointer, simple, still }) {
  const root = useRef(null);
  const refs = useRef([]);
  const mats = useRef([]);
  const signal = useRef(null);
  const signalLight = useRef(null);
  const guideMat = useRef(null);
  const parts = useMemo(() => buildParts(simple), [simple]);
  const guideGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(parts.length * 6), 3));
    return g;
  }, [parts]);

  useEffect(() => () => { parts.forEach((p) => p.geo.dispose()); guideGeo.dispose(); }, [parts, guideGeo]);

  useFrame((state) => {
    const t = still ? 8 : state.clock.elapsedTime;
    const pos = guideGeo.attributes.position;
    let avg = 0;
    parts.forEach((p, i) => {
      const e = assembly(t, i);
      avg += e;
      const m = refs.current[i];
      if (!m) return;
      const free = 1 - e;
      m.position.lerpVectors(p.out, p.at, e);
      m.position.y += Math.sin(t * 0.8 + i) * 0.07 * free;
      const ang = t * p.spin + (p.phase || 0);
      if (p.orbit !== undefined) {
        const a = p.orbit + t * p.spin;
        const bolt = v(0.2, Math.cos(a) * 0.5, Math.sin(a) * 0.5);
        m.position.lerpVectors(p.out, bolt, e);
      }
      m.rotation.set(ang + p.tilt.x * free * 2, p.tilt.y * free, p.tilt.z * free);
      pos.setXYZ(i * 2, m.position.x, m.position.y, m.position.z);
      pos.setXYZ(i * 2 + 1, p.at.x, p.at.y, p.at.z);
    });
    pos.needsUpdate = true;
    avg /= parts.length;
    if (guideMat.current) guideMat.current.opacity = 0.08 + (1 - avg) * 0.3;

    const c = t % CYCLE;
    const s = clamp01((c - 6.4) / 3);
    const sx = -2.1 + s * 4.2;
    const live = s > 0 && s < 1 && !still;
    if (signal.current) {
      signal.current.visible = live;
      signal.current.position.set(sx, 0, 0);
    }
    if (signalLight.current) signalLight.current.intensity = live ? 6 : 0;
    parts.forEach((p, i) => {
      const mat = mats.current[i];
      if (!mat) return;
      const near = live ? Math.exp(-((sx - p.at.x) ** 2) * 3) * (p.at.y < -1 ? 0.5 : 1) : 0;
      mat.emissiveIntensity = (still ? 0.15 : 0) + near * 0.9;
    });

    if (root.current) {
      root.current.rotation.y = -0.55 + Math.sin(t * 0.15) * 0.12 + pointer.current.x * 0.18;
      root.current.rotation.x = 0.28 + pointer.current.y * 0.1;
      root.current.position.y = 0.25 + Math.sin(t * 0.4) * 0.06;
    }
  });

  return (
    <group ref={root}>
      {parts.map((p, i) => (
        <mesh key={p.id} ref={(m) => (refs.current[i] = m)} geometry={p.geo}>
          <meshStandardMaterial
            ref={(m) => (mats.current[i] = m)}
            color={p.color}
            metalness={0.92}
            roughness={p.color === SILVER ? 0.32 : 0.45}
            emissive={BLUE}
            emissiveIntensity={0}
          />
        </mesh>
      ))}
      <lineSegments geometry={guideGeo}>
        <lineBasicMaterial ref={guideMat} color="#8fc4ff" transparent opacity={0.3} depthWrite={false} />
      </lineSegments>
      <mesh ref={signal} visible={false}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#cfe6ff" toneMapped={false} />
        <pointLight ref={signalLight} color={BLUE} distance={2.2} intensity={0} />
      </mesh>
      {!simple && <Measurements />}
    </group>
  );
}

function DimLine({ from, to, label, offset = [0, 0.14, 0] }) {
  const geo = useMemo(() => {
    const a = v(...from);
    const b = v(...to);
    const tick = 0.08;
    const g = new THREE.BufferGeometry().setFromPoints([a, b, v(a.x, a.y - tick, a.z), v(a.x, a.y + tick, a.z), v(b.x, b.y - tick, b.z), v(b.x, b.y + tick, b.z)]);
    return g;
  }, [from, to]);
  const mid = [(from[0] + to[0]) / 2 + offset[0], (from[1] + to[1]) / 2 + offset[1], (from[2] + to[2]) / 2 + offset[2]];
  return (
    <group>
      <lineSegments geometry={geo}>
        <lineBasicMaterial color="#6fb3ff" transparent opacity={0.35} />
      </lineSegments>
      <Text position={mid} fontSize={0.1} color="#9fcbff" fillOpacity={0.7} anchorX="center" anchorY="bottom">
        {label}
      </Text>
    </group>
  );
}

function Measurements() {
  return (
    <group>
      <DimLine from={[-2.1, 1.35, 0]} to={[2.1, 1.35, 0]} label="L 4.20" />
      <DimLine from={[0.2, -0.95, 1.15]} to={[0.2, 0.95, 1.15]} label="Ø 1.90" offset={[0, 0, 0.1]} />
      <DimLine from={[-1.85, -2.35, 0]} to={[1.85, -2.35, 0]} label="C—C 3.70" />
    </group>
  );
}

export default function SystemsEngine() {
  const wrap = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [onScreen, setOnScreen] = useState(false);
  const still = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const simple = useMemo(() => window.matchMedia("(max-width: 768px)").matches, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { rootMargin: "100px" });
    io.observe(wrap.current);
    const fine = window.matchMedia("(pointer: fine)").matches;
    const move = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (fine && !still) window.addEventListener("pointermove", move);
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [still]);

  return (
    <div ref={wrap} className="systems-engine__canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.6, 8.4], fov: 40 }}
        dpr={simple ? [1, 1.25] : [1, 1.6]}
        frameloop={onScreen && !still ? "always" : "demand"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Environment resolution={64} environmentIntensity={0.55}>
          <Lightformer intensity={1.2} color="#ffffff" position={[0, 5, -3]} scale={[10, 4, 1]} />
          <Lightformer intensity={1.4} color={BLUE} position={[-5, 1, 2]} rotation={[0, Math.PI / 2, 0]} scale={[5, 3, 1]} />
          <Lightformer intensity={0.5} color="#ff3b42" position={[5, -1, 1]} rotation={[0, -Math.PI / 2, 0]} scale={[4, 2, 1]} />
        </Environment>
        <ambientLight intensity={0.12} />
        <directionalLight position={[3, 5, 4]} intensity={1.6} color="#eef4ff" />
        <pointLight position={[-4, 1, 3]} intensity={18} color={BLUE} distance={12} />
        <pointLight position={[4, -2, -2]} intensity={6} color="#ff3b42" distance={9} />
        <Assembly pointer={pointer} simple={simple} still={still} />
      </Canvas>
    </div>
  );
}
