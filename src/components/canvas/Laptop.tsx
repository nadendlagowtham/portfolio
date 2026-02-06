import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, RoundedBox, Environment } from "@react-three/drei";
import * as THREE from "three";

const LaptopModel = () => {
  const laptopRef = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (laptopRef.current) {
      laptopRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      laptopRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
    }
    if (screenRef.current) {
      const material = screenRef.current.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = 0.6 + Math.sin(state.clock.elapsedTime * 1.5) * 0.2;
    }
  });

  return (
    <group ref={laptopRef} position={[0, 0, 0]} rotation={[0, -0.3, 0]}>
      {/* Laptop Base */}
      <RoundedBox args={[3.5, 0.15, 2.5]} radius={0.08} smoothness={4} position={[0, -0.075, 0]}>
        <meshStandardMaterial 
          color="#1a0f2e" 
          metalness={0.9} 
          roughness={0.1}
        />
      </RoundedBox>

      {/* Keyboard Area */}
      <RoundedBox args={[3.2, 0.04, 2.2]} radius={0.03} smoothness={4} position={[0, 0.02, 0]}>
        <meshStandardMaterial 
          color="#0d0620" 
          metalness={0.6} 
          roughness={0.4}
        />
      </RoundedBox>

      {/* Screen Assembly */}
      <group position={[0, 1, -1.2]} rotation={[-0.15, 0, 0]}>
        {/* Screen Frame */}
        <RoundedBox args={[3.5, 2.2, 0.08]} radius={0.08} smoothness={4}>
          <meshStandardMaterial 
            color="#0f0820" 
            metalness={0.95} 
            roughness={0.05}
          />
        </RoundedBox>

        {/* Screen Display */}
        <mesh ref={screenRef} position={[0, 0, 0.05]}>
          <planeGeometry args={[3.2, 2]} />
          <meshStandardMaterial
            color="#00D4FF"
            emissive="#00D4FF"
            emissiveIntensity={0.6}
            metalness={0.2}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Hinge */}
      <mesh position={[0, 0.05, -1.25]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 3.6, 32]} />
        <meshStandardMaterial 
          color="#1a1a2e" 
          metalness={1} 
          roughness={0.1}
          emissive="#00D4FF"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Touchpad */}
      <RoundedBox args={[1, 0.015, 0.6]} radius={0.02} smoothness={4} position={[0, 0.035, 0.5]}>
        <meshStandardMaterial 
          color="#00D4FF" 
          metalness={0.5} 
          roughness={0.3} 
          emissive="#00D4FF"
          emissiveIntensity={0.2}
        />
      </RoundedBox>
    </group>
  );
};

const Laptop = () => {
  return (
    <div className="w-full h-full">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[5, 2, 5]} fov={45} />
        <OrbitControls 
          enableZoom={false} 
          autoRotate 
          autoRotateSpeed={1}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={Math.PI / 6}
          enablePan={false}
        />
        
        <Environment preset="city" />
        
        <ambientLight intensity={0.4} />
        <directionalLight 
          position={[5, 8, 5]} 
          intensity={1.5} 
          castShadow
        />
        
        <pointLight 
          position={[0, 3, 2]} 
          intensity={2} 
          color="#00D4FF" 
          distance={10}
        />
        
        <pointLight 
          position={[-5, 2, -3]} 
          intensity={1} 
          color="#7B2CBF" 
        />

        <LaptopModel />
      </Canvas>
    </div>
  );
};

export default Laptop;
