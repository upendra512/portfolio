import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Text } from "@react-three/drei";
import {
  siDocker,
  siEthereum,
  siGithub,
  siJavascript,
  siNodedotjs,
  siPython,
  siPytorch,
  siQiskit,
  siReact,
  siScikitlearn,
  siSolidity,
  siTailwindcss,
  siTypescript,
} from "simple-icons";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { techStack } from "@/data/journey";

const LOGOS = {
  Python: siPython,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  React: siReact,
  "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs,
  GitHub: siGithub,
  Docker: siDocker,
  PyTorch: siPytorch,
  "Scikit-learn": siScikitlearn,
  Qiskit: siQiskit,
  Solidity: siSolidity,
  "Ethereum / EVM": siEthereum,
};

const TEXT_MARKS = {
  "AWS Bedrock": { label: "AWS", sub: "BEDROCK", hex: "FF9900" },
};

const IMAGES = { MetaMask: `${process.env.PUBLIC_URL || ""}/media/metamask-fox.svg` };

export const SKILL_ICONS = techStack.map((item) => ({
  ...item,
  slug: item.title,
  hex: (LOGOS[item.title] || TEXT_MARKS[item.title])?.hex,
  image: IMAGES[item.title],
  path: LOGOS[item.title]?.path,
  mark: TEXT_MARKS[item.title],
}));

const SKILLS = [SKILL_ICONS.slice(0, 5), SKILL_ICONS.slice(5, 10), SKILL_ICONS.slice(10, 15)];

const COLS = 5;
const ROWS = 3;
const KEYCAP_SIZE = 0.4;
const KEYCAP_HEIGHT = 0.28;
const KEYCAP_TOP_SCALE = 0.78;
const COL_SPACING = 0.42;
const ROW_SPACING = 0.42;
const BASE_WIDTH = 2.4;
const BASE_DEPTH = 1.4;
const BASE_HEIGHT = 0.26;
const ICON_PLANE_SIZE = KEYCAP_SIZE * KEYCAP_TOP_SCALE * 0.78;
const PRESS_DEPTH = 0.15;

function roundedBox(width, depth, height, radius, bevelSize, topScale = 1) {
  const shape = new THREE.Shape();
  const w = width / 2;
  const d = depth / 2;
  const r = Math.min(radius, w, d);
  shape.moveTo(-w + r, -d);
  shape.lineTo(w - r, -d);
  shape.quadraticCurveTo(w, -d, w, -d + r);
  shape.lineTo(w, d - r);
  shape.quadraticCurveTo(w, d, w - r, d);
  shape.lineTo(-w + r, d);
  shape.quadraticCurveTo(-w, d, -w, d - r);
  shape.lineTo(-w, -d + r);
  shape.quadraticCurveTo(-w, -d, -w + r, -d);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.001, height - 2 * bevelSize),
    bevelEnabled: bevelSize > 0,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 2,
    curveSegments: 12,
  });

  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, -height / 2 + bevelSize, 0);

  if (topScale !== 1) {
    const position = geometry.attributes.position;
    for (let i = 0; i < position.count; i += 1) {
      const factor = THREE.MathUtils.lerp(
        1,
        topScale,
        (position.getY(i) + height / 2) / height
      );
      position.setX(i, position.getX(i) * factor);
      position.setZ(i, position.getZ(i) * factor);
    }
    position.needsUpdate = true;
    geometry.computeVertexNormals();
  }

  return geometry;
}

function iconTexture(icon) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  const scale = (size * 0.62) / 24;

  context.clearRect(0, 0, size, size);
  if (icon.image) {
    const img = new Image();
    img.onload = () => {
      const s = size * 0.66;
      context.drawImage(img, (size - s) / 2, (size - s) / 2, s, s);
      texture.needsUpdate = true;
    };
    img.src = icon.image;
  } else if (icon.mark) {
    context.fillStyle = `#${icon.hex}`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "800 92px 'Space Grotesk', sans-serif";
    context.fillText(icon.mark.label, size / 2, size * 0.44);
    context.font = "700 34px 'Space Grotesk', sans-serif";
    context.fillText(icon.mark.sub, size / 2, size * 0.74);
  } else {
  context.save();
  context.translate(size / 2, size / 2);
  context.scale(scale, scale);
  context.translate(-12, -12);
  context.fillStyle = `#${icon.hex}`;
  context.fill(new Path2D(icon.path));
  context.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function Keycap({ icon, geometry, position, index, onSelect, selected }) {
  const groupRef = useRef(null);
  const materialRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const texture = useMemo(() => iconTexture(icon), [icon]);

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const target = hovered ? -PRESS_DEPTH : 0;
    const idle = Math.sin(state.clock.elapsedTime * 1.5 + index * 0.42) * 0.025;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      target + idle + (selected ? Math.sin(state.clock.elapsedTime * 2 + index) * 0.035 : 0),
      0.16
    );

    if (materialRef.current) {
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        materialRef.current.emissiveIntensity,
        hovered || selected ? 0.6 : 0.3,
        0.12
      );
    }
  });

  const keyY = KEYCAP_HEIGHT / 2 + 0.0015;

  return (
    <group position={position}>
      <group ref={groupRef}>
        <mesh
          geometry={geometry}
          onPointerOver={(event) => {
            event.stopPropagation();
            setHovered(true);
            onSelect(icon);
          }}
          onPointerOut={() => setHovered(false)}
          onPointerDown={(event) => {
            event.stopPropagation();
            onSelect(icon);
            setHovered(true);
          }}
          onPointerUp={() => setHovered(false)}
        >
          <meshPhysicalMaterial
            ref={materialRef}
            color="#ffffff"
            roughness={0.32}
            clearcoat={0.5}
            clearcoatRoughness={0.18}
            emissive="#ffffff"
            emissiveIntensity={0.3}
          />
        </mesh>
        <mesh
          position={[0, keyY, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          raycast={() => null}
        >
          <planeGeometry args={[ICON_PLANE_SIZE, ICON_PLANE_SIZE]} />
          <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function Keyboard({ selected, onSelect }) {
  const groupRef = useRef(null);
  const currentRotation = useRef({
    x: Math.PI * 0.14,
    y: Math.PI * 0.4,
    z: Math.PI * 0.13,
  });
  const keycapGeometry = useMemo(
    () => roundedBox(KEYCAP_SIZE, KEYCAP_SIZE, KEYCAP_HEIGHT, 0.05, 0.012, KEYCAP_TOP_SCALE),
    []
  );
  const baseGeometry = useMemo(
    () => roundedBox(BASE_WIDTH, BASE_DEPTH, BASE_HEIGHT, 0.12, 0.02),
    []
  );

  useEffect(
    () => () => {
      keycapGeometry.dispose();
      baseGeometry.dispose();
    },
    [baseGeometry, keycapGeometry]
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const target = currentRotation.current;
    groupRef.current.rotation.set(target.x, target.y, target.z);
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.04;
  });

  return (
    <>
      <group ref={groupRef} scale={2}>
        <mesh geometry={baseGeometry}>
          <meshStandardMaterial color="#6cadef" roughness={0.6} metalness={0} />
        </mesh>
        {SKILLS.map((row, rowIndex) =>
          row.map((icon, colIndex) => {
            const x = (colIndex - (COLS - 1) / 2) * COL_SPACING;
            const z = (rowIndex - (ROWS - 1) / 2) * ROW_SPACING;
            const keyY = BASE_HEIGHT / 2 + KEYCAP_HEIGHT / 2 + 0.005;
            return (
              <Keycap
                key={icon.slug}
                icon={icon}
                geometry={keycapGeometry}
                position={[x, keyY, z]}
                index={rowIndex * COLS + colIndex}
                onSelect={onSelect}
                selected={selected?.slug === icon.slug}
              />
            );
          })
        )}
      </group>
      {selected && (
        <group position={[-3.4, 0.2, 1.8]} rotation={[-1, 0.2, 1.03]} scale={1.05}>
        <Text
          anchorX="left"
          anchorY="middle"
          color="#dbe8f5"
          fontSize={0.32}
          outlineColor="#0d1728"
          outlineWidth={0.012}
        >
          {selected.title}
        </Text>
        <Text
          position={[0, -0.22, 0]}
          anchorX="left"
          anchorY="top"
          color="#a6c5e4"
          fontSize={0.15}
          maxWidth={1.8}
          lineHeight={1.2}
        >
          {selected.description}
        </Text>
        </group>
      )}
    </>
  );
}

export default function FrozenKeyboard({ selected, onSelect }) {
  return (
    <Canvas
      camera={{ position: [1.5, 3.6, 12], fov: 24 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
      onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
    >
      <Environment resolution={128} environmentIntensity={0.25}>
        <Lightformer intensity={1.1} color="#ffffff" position={[0, 6, -4]} scale={[12, 6, 1]} />
        <Lightformer intensity={0.7} color="#ffffff" position={[-6, 2, 2]} rotation={[0, Math.PI / 2, 0]} scale={[6, 4, 1]} />
        <Lightformer intensity={0.5} color="#ffffff" position={[6, 3, 1]} rotation={[0, -Math.PI / 2, 0]} scale={[6, 4, 1]} />
        <Lightformer intensity={0.35} color="#ffffff" position={[0, -4, 3]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 8, 1]} />
      </Environment>
      <ambientLight intensity={0.15} />
      <directionalLight position={[-5, 8, 3]} intensity={2.2} />
      <hemisphereLight intensity={0.25} color="#eaf2fb" groundColor="#0a1428" />
      <Keyboard selected={selected} onSelect={onSelect} />
    </Canvas>
  );
}
