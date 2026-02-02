"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useMemo, useEffect } from "react";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uCursor;
  uniform float uScroll;
  uniform float uOpacity;
  uniform vec3 uColor1;
  uniform vec3 uColor2;

  // Simple noise for organic movement
  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    p.x *= 1.5; // Aspect ratio adjustment

    // Focus point moves with cursor
    vec2 focus = uCursor * 0.5;
    float dist = length(p - focus);
    
    // Create a soft volumetric field
    float pulse = sin(uTime * 0.5) * 0.05 + 0.95;
    float field = smoothstep(1.5, 0.2, dist * pulse);
    
    // Add organic noise texture
    float n = noise(vUv * 2.0 + uTime * 0.1);
    field += n * 0.05;

    // Use a darker color for the field to make it visible against the background
    vec3 baseColor = uColor1; // Background white
    vec3 accentColor = vec3(0.85, 0.82, 0.78); // More defined warm stone for visibility
    
    // Mix based on scroll to shift presence
    float scrollEffect = uScroll * 0.5;
    vec3 finalColor = mix(baseColor, accentColor, field * (1.2 + scrollEffect));
    
    gl_FragColor = vec4(finalColor, field * 0.9);
  }
`;

export function PresenceField() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const { viewport } = useThree();

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uCursor: { value: new THREE.Vector2(0, 0) },
    uScroll: { value: 0 },
    uOpacity: { value: 0.8 },
    uColor1: { value: new THREE.Color("#fdfdfd") },
    uColor2: { value: new THREE.Color("#f5f5f5") },
  }), []);

  useFrame((state) => {
    const { clock, mouse } = state;
    uniforms.uTime.value = clock.getElapsedTime();

    // Smoothly follow cursor
    uniforms.uCursor.value.lerp(mouse, 0.05);

    // Update scroll
    const scrollPercent = typeof window !== 'undefined' ? window.scrollY / (document.body.scrollHeight - window.innerHeight) : 0;
    uniforms.uScroll.value = THREE.MathUtils.lerp(uniforms.uScroll.value, scrollPercent, 0.1);
  });

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}
