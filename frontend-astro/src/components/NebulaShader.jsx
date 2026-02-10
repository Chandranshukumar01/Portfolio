/* eslint-disable react/no-unknown-property */
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Color, ShaderMaterial } from 'three';

/**
 * NebulaShader - Advanced shader-based nebula/plasma background effect
 * 
 * Creates a dynamic, animated nebula effect using custom GLSL shaders.
 * This provides a cutting-edge visual effect without requiring external shader libraries.
 * 
 * Features:
 * - Animated plasma/nebula patterns
 * - Color gradients (teal/indigo theme)
 * - Performance optimized (single quad, GPU-accelerated)
 * - Configurable intensity and speed
 * 
 * @param {Object} props
 * @param {number} props.intensity - Effect intensity (0-1, default: 0.5)
 * @param {number} props.speed - Animation speed multiplier (default: 1)
 * @param {string} props.color1 - Primary color (default: '#14b8a6' - teal)
 * @param {string} props.color2 - Secondary color (default: '#6366f1' - indigo)
 */
const NebulaShader = ({ 
    intensity = 0.5, 
    speed = 1.0,
    color1 = '#14b8a6',
    color2 = '#6366f1',
    ...props 
}) => {
    const meshRef = useRef();
    const materialRef = useRef();
    
    // Convert color strings to THREE.Color
    const color1Obj = useMemo(() => new Color(color1), [color1]);
    const color2Obj = useMemo(() => new Color(color2), [color2]);
    
    // Create shader material
    const shaderMaterial = useMemo(() => {
        return new ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
                uIntensity: { value: intensity },
                uSpeed: { value: speed },
                uColor1: { value: color1Obj },
                uColor2: { value: color2Obj },
            },
            vertexShader: `
                varying vec2 vUv;
                
                void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform float uTime;
                uniform float uIntensity;
                uniform float uSpeed;
                uniform vec3 uColor1;
                uniform vec3 uColor2;
                
                varying vec2 vUv;
                
                // Noise function for organic patterns
                float noise(vec2 p) {
                    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
                }
                
                // Smooth noise
                float smoothNoise(vec2 p) {
                    vec2 i = floor(p);
                    vec2 f = fract(p);
                    f = f * f * (3.0 - 2.0 * f);
                    
                    float a = noise(i);
                    float b = noise(i + vec2(1.0, 0.0));
                    float c = noise(i + vec2(0.0, 1.0));
                    float d = noise(i + vec2(1.0, 1.0));
                    
                    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
                }
                
                // Fractal noise for layered detail
                float fractalNoise(vec2 p) {
                    float value = 0.0;
                    float amplitude = 0.5;
                    float frequency = 1.0;
                    
                    for (int i = 0; i < 4; i++) {
                        value += amplitude * smoothNoise(p * frequency);
                        frequency *= 2.0;
                        amplitude *= 0.5;
                    }
                    
                    return value;
                }
                
                void main() {
                    vec2 uv = vUv;
                    
                    // Animate the UV coordinates
                    vec2 animatedUV = uv + vec2(
                        sin(uTime * uSpeed * 0.3) * 0.1,
                        cos(uTime * uSpeed * 0.2) * 0.1
                    );
                    
                    // Create plasma/nebula pattern
                    float n1 = fractalNoise(animatedUV * 2.0 + uTime * uSpeed * 0.1);
                    float n2 = fractalNoise(animatedUV * 3.0 - uTime * uSpeed * 0.15);
                    float n3 = fractalNoise(animatedUV * 5.0 + uTime * uSpeed * 0.08);
                    
                    // Combine noise layers
                    float pattern = (n1 * 0.5 + n2 * 0.3 + n3 * 0.2);
                    
                    // Create radial gradient from center
                    vec2 center = vec2(0.5, 0.5);
                    float dist = distance(uv, center);
                    float radial = 1.0 - smoothstep(0.0, 0.7, dist);
                    
                    // Combine pattern with radial gradient
                    float finalPattern = pattern * radial * uIntensity;
                    
                    // Mix colors based on pattern
                    vec3 color = mix(uColor1, uColor2, pattern);
                    
                    // Add depth with darker edges
                    color *= (0.7 + finalPattern * 0.3);
                    
                    // Output with alpha for transparency
                    gl_FragColor = vec4(color, finalPattern * 0.8);
                }
            `,
            transparent: true,
            depthWrite: false,
        });
    }, [intensity, speed, color1Obj, color2Obj]);
    
    useFrame((state) => {
        if (shaderMaterial) {
            shaderMaterial.uniforms.uTime.value = state.clock.elapsedTime;
            shaderMaterial.uniforms.uIntensity.value = intensity;
            shaderMaterial.uniforms.uSpeed.value = speed;
        }
    });
    
    return (
        <mesh ref={meshRef} {...props}>
            <planeGeometry args={[2, 2]} />
            <primitive object={shaderMaterial} ref={materialRef} attach="material" />
        </mesh>
    );
};

export default NebulaShader;
