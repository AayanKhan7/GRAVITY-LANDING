import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import Earth from './Earth';
import Ship from './Ship';
import Stars from './Stars';

const Scene = () => {
  return (
    <Canvas 
      camera={{ position: [0, 0, 8], fov: 45 }} 
      gl={{ antialias: false }} 
      dpr={[1, 2]} 
    >
      <color attach="background" args={['#020202']} />
      
      {/* Cinematic Lighting: Warm Sun + Cool Fill */}
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 2, 5]} intensity={4} color="#ffecd1" />
      <Environment preset="city" /> 

      <Suspense fallback={null}>
        <Stars />
        <Earth />

        {/* ==================== LEFT SQUADRON (THE REBELS) ==================== */}
        
        {/* 1. HERO X-WING (Top Left - Leader) */}
        <Ship 
          modelPath="/models/textured_x-wing_low_poly.glb" 
          position={[-6, 3, -1]}      
          rotation={[0.5, -1, 0.2]}   // Nose down, banking right
          scale={0.12}                // Good visibility size
        />

        {/* 2. WINGMAN X-WING (Mid Left - Follower) */}
        {/* Reusing the X-Wing model creates a uniform fleet look */}
        <Ship 
          modelPath="/models/textured_x-wing_low_poly.glb" 
          position={[-7, 0.5, -2]}    // Slightly behind and lower
          rotation={[0.4, -0.9, 0.1]} // Following the leader
          scale={0.09}                // Slightly smaller (perspective)
        />

        {/* 3. NEBULON B FRIGATE (Deep Background Support) */}
        <Ship 
          modelPath="/models/frigata_nebulon_b_frigate_nebulon_b.glb" 
          position={[-4, 4.5, -8]}    // Far back in the distance
          rotation={[0.2, -0.5, 0]} 
          scale={0.015} 
        />


        {/* ==================== RIGHT SQUADRON (THE EMPIRE) ==================== */}

        {/* 4. HERO TIE FIGHTER (Top Right - Leader) */}
        <Ship 
          modelPath="/models/low_poly_tie_fighter.glb" 
          position={[6, 3, -1]}      
          rotation={[0.5, 1, -0.2]}   // Nose down, banking left
          scale={0.06}                // TIEs are compact
        />

        {/* 5. TIE BOMBER (Mid Right - Heavy Support) */}
        <Ship 
          modelPath="/models/star_wars_tie_bomber.glb" 
          position={[7, 0.5, -2]}      
          rotation={[0.4, 0.9, -0.1]} 
          scale={0.08} 
        />

        {/* 6. TIE PUNISHER (Low Right - Flanker) */}
        <Ship 
          modelPath="/models/star_wars_tieca_punisher.glb" 
          position={[5.5, -2, -1]}      
          rotation={[0, 0.8, 0]} 
          scale={0.04} 
        />

        {/* 7. STAR DESTROYER (Top Center - The Boss) */}
        <Ship 
          modelPath="/models/low_poly_star_destroyer_star_wars.glb" 
          position={[2, 5, -10]}      // Very far back
          rotation={[0.8, 0, 0]}      // Angled aggressively down
          scale={0.02}                // Keep small to look distant
        />

        {/* Post Processing: Sci-Fi Glow */}
        <EffectComposer disableNormalPass>
          <Bloom luminanceThreshold={1} mipmapBlur intensity={1.5} radius={0.6} />
        </EffectComposer>
        
        {/* Lock camera to preserve the "Poster" composition */}
        <OrbitControls enableZoom={false} enableRotate={false} enablePan={false} />
      </Suspense>
    </Canvas>
  );
};

export default Scene;