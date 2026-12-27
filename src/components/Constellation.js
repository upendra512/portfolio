import { Canvas, useFrame } from "@react-three/fiber";
import { Billboard } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const NODE_COUNT = 22;
const PARTICLE_COUNT = 28;
const PALETTE = ["#f5f4f0", "#c8c8cc", "#9a9aa0", "#ff3b42", "#e2e2e6"];

function rand(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function buildNetwork() {
  const r = rand(42);
  const nodes = [new THREE.Vector3(0, 0, 0)];
  while (nodes.length < NODE_COUNT) {
    const v = new THREE.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1);
    if (v.length() > 1 || v.length() < 0.3) continue;
    nodes.push(v.multiplyScalar(2.3));
  }
  const edges = [];
  const seen = new Set();
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => ({ j, d: a.distanceTo(b) }))
      .filter(({ j }) => j !== i)
      .sort((x, y) => x.d - y.d)
      .slice(0, i === 0 ? 6 : 2)
      .forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!seen.has(key)) {
          seen.add(key);
          edges.push([i, j]);
        }
      });
  });
  return { nodes, edges };
}

function Network({ pointer, still }) {
  const group = useRef(null);
  const nodeMats = useRef([]);
  const haloMats = useRef([]);
  const particles = useRef(null);
  const pulse = useRef(null);
  const { nodes, edges } = useMemo(buildNetwork, []);

  const lineGeometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(edges.flatMap(([a, b]) => [...nodes[a].toArray(), ...nodes[b].toArray()]), 3));
    return g;
  }, [nodes, edges]);

  const travellers = useMemo(() => {
    const r = rand(7);
    return Array.from({ length: PARTICLE_COUNT }, () => ({ edge: edges[Math.floor(r() * edges.length)], t: r(), speed: 0.12 + r() * 0.25 }));
  }, [edges]);

  const particleGeometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(PARTICLE_COUNT * 3), 3));
    return g;
  }, []);

  useEffect(() => () => { lineGeometry.dispose(); particleGeometry.dispose(); }, [lineGeometry, particleGeometry]);

  useFrame((state, delta) => {
    const t = still ? 2 : state.clock.elapsedTime;
    const g = group.current;
    if (g) {
      g.rotation.y = t * 0.08 + pointer.current.x * 0.25;
      g.rotation.x = 0.25 + pointer.current.y * 0.15;
      g.position.y = Math.sin(t * 0.5) * 0.08;
    }
    const wave = (t * 1.1) % 4;
    nodes.forEach((n, i) => {
      const hit = Math.exp(-((wave - n.length()) ** 2) * 6);
      if (nodeMats.current[i]) nodeMats.current[i].opacity = 0.65 + hit * 0.35;
      if (haloMats.current[i]) haloMats.current[i].opacity = 0.08 + hit * 0.3;
    });
    if (pulse.current) {
      const p = (t * 0.35) % 1;
      pulse.current.scale.setScalar(0.3 + p * 4.5);
      pulse.current.material.opacity = 0.35 * (1 - p);
    }
    const pos = particleGeometry.attributes.position;
    travellers.forEach((tr, i) => {
      if (!still) tr.t = (tr.t + delta * tr.speed) % 1;
      const a = nodes[tr.edge[0]];
      const b = nodes[tr.edge[1]];
      pos.setXYZ(i, a.x + (b.x - a.x) * tr.t, a.y + (b.y - a.y) * tr.t, a.z + (b.z - a.z) * tr.t);
    });
    pos.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#b9b9be" transparent opacity={0.28} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
      <points geometry={particleGeometry}>
        <pointsMaterial color="#ffffff" size={0.06} transparent opacity={0.9} blending={THREE.AdditiveBlending} depthWrite={false} />
      </points>
      {nodes.map((n, i) => {
        const size = i === 0 ? 0.16 : 0.045 + (i % 4) * 0.012;
        const color = i === 0 ? "#ff3b42" : PALETTE[i % PALETTE.length];
        return (
          <group key={i} position={n}>
            <mesh>
              <sphereGeometry args={[size, 16, 16]} />
              <meshBasicMaterial ref={(m) => (nodeMats.current[i] = m)} color={color} transparent />
            </mesh>
            <mesh>
              <sphereGeometry args={[size * 3.2, 16, 16]} />
              <meshBasicMaterial ref={(m) => (haloMats.current[i] = m)} color={color} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
            </mesh>
          </group>
        );
      })}
      <Billboard>
        <mesh ref={pulse}>
          <ringGeometry args={[0.48, 0.5, 64]} />
          <meshBasicMaterial color="#ff3b42" transparent blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </Billboard>
    </group>
  );
}

export default function Constellation() {
  const wrap = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [onScreen, setOnScreen] = useState(false);
  const still = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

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
    <div ref={wrap} className="constellation" data-testid="community-constellation" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7.2], fov: 45 }}
        dpr={[1, 1.5]}
        frameloop={onScreen && !still ? "always" : "demand"}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <Network pointer={pointer} still={still} />
      </Canvas>
    </div>
  );
}
