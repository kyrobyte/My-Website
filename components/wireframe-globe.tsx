"use client"

import { useRef, useState, useEffect, useMemo, Suspense } from "react"
import { Canvas, useFrame, useLoader, extend, useThree } from "@react-three/fiber"
import { Sphere, OrbitControls, shaderMaterial } from "@react-three/drei"
import * as THREE from "three"

// --- Constants ---
const TROY_COORDS = { lat: 42.7284, lon: -73.6918 }
const EARTH_RADIUS = 1.90 // Base reference

// --- Custom Shader: Clean Edge Detector ---
const CoastlineMaterial = shaderMaterial(
    {
        uMap: null,
        uColor: new THREE.Color(1, 1, 1),
        uOpacity: 1.0,
        uThreshold: 0.1,
    },
    // Vertex
    `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
    // Fragment
    `
    uniform sampler2D uMap;
    uniform vec3 uColor;
    uniform float uOpacity;
    uniform float uThreshold;
    varying vec2 vUv;

    void main() {
      // Resolution setup (assuming 2k texture)
      vec2 texel = vec2(1.0/2048.0, 1.0/1024.0);
      
      // Sample center and neighbors
      float val = texture2D(uMap, vUv).r;
      float valRight = texture2D(uMap, vUv + vec2(texel.x, 0.0)).r;
      float valUp = texture2D(uMap, vUv + vec2(0.0, texel.y)).r;
      
      // Compute gradient magnitude
      float diff = abs(val - valRight) + abs(val - valUp);
      
      // Strict Thresholding to remove noise (Internal dots)
      // Only keep the strongest edges (Coastlines)
      if (diff < uThreshold) discard;
      
      // Smooth out the retained edges
      float alpha = smoothstep(uThreshold, uThreshold + 0.1, diff);
      
      gl_FragColor = vec4(uColor, uOpacity * alpha);
    }
  `
)
extend({ CoastlineMaterial })

// Helper
function latLongToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
    const phi = (90 - lat) * (Math.PI / 180)
    const theta = (lon + 180) * (Math.PI / 180)
    const x = -(radius * Math.sin(phi) * Math.cos(theta))
    const z = radius * Math.sin(phi) * Math.sin(theta)
    const y = radius * Math.cos(phi)
    return new THREE.Vector3(x, y, z)
}

function TroyMarker({ isDark }: { isDark: boolean }) {
    const markerPos = useMemo(() => latLongToVector3(TROY_COORDS.lat, TROY_COORDS.lon, EARTH_RADIUS + 0.1), [])
    const meshRef = useRef<THREE.Mesh>(null)

    useFrame((state) => {
        if (meshRef.current) {
            const scale = 1 + Math.sin(state.clock.elapsedTime * 6) * 0.4
            meshRef.current.scale.set(scale, scale, scale)
        }
    })

    // Marker Colors
    const color = isDark ? "#FF3333" : "#66CC00"

    return (
        <mesh ref={meshRef} position={markerPos}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
    )
}

function StackedEarth({ isDark }: { isDark: boolean }) {
    const groupRef = useRef<THREE.Group>(null)
    const { gl } = useThree()

    const earthMap = useLoader(THREE.TextureLoader, 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg')

    // Clean Texture Settings
    useMemo(() => {
        earthMap.minFilter = THREE.LinearFilter
        earthMap.magFilter = THREE.LinearFilter
        earthMap.anisotropy = 16 // Sharp lines at oblique angles
    }, [earthMap])

    useFrame(() => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.002
        }
    })

    // Theme Colors
    const oceanBaseColor = "#8C8C70"
    const fillColor = isDark ? "#600000" : "#B0C48A"
    const lineColor = isDark ? "#D00000" : "#3B4218"
    const gridColor = isDark ? "#FF8080" : "#6B7340"

    return (
        <group rotation={[0, 0, 23.5 * (Math.PI / 180)]}>
            <group ref={groupRef}>

                {/* LAYER 0: Ocean Base Sphere (Light Mode Only) */}
                {!isDark && (
                    <mesh>
                        <sphereGeometry args={[1.89, 64, 64]} />
                        <meshBasicMaterial
                            color={oceanBaseColor}
                            transparent={true}
                            opacity={0.15}
                            side={THREE.FrontSide}
                        />
                    </mesh>
                )}

                {/* LAYER 1: Continent Fill Sphere */}
                <mesh>
                    <sphereGeometry args={[1.90, 64, 64]} />
                    <meshBasicMaterial
                        map={null}
                        color={fillColor}
                        alphaMap={earthMap}
                        transparent={true}
                        opacity={0.25}
                        side={THREE.FrontSide}
                        alphaTest={0.2}
                    />
                </mesh>

                {/* LAYER 2: Coastline Glow Sphere (Clean) */}
                <mesh>
                    <sphereGeometry args={[1.92, 64, 64]} />
                    {/* @ts-ignore */}
                    <coastlineMaterial
                        uMap={earthMap}
                        uColor={new THREE.Color(lineColor)}
                        uOpacity={0.7} // Slightly softer
                        uThreshold={0.12} // Higher threshold to cut noise/dots inside continents
                        transparent={true}
                        side={THREE.FrontSide}
                        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
                        depthWrite={false}
                        toneMapped={false}
                        alphaTest={0.85}
                    />
                </mesh>

                {/* LAYER 3: Wireframe Grid */}
                <mesh>
                    <sphereGeometry args={[1.94, 24, 24]} />
                    <meshBasicMaterial
                        color={gridColor}
                        wireframe={true}
                        transparent={true}
                        opacity={0.08}
                        side={THREE.FrontSide}
                    />
                </mesh>

                <TroyMarker isDark={isDark} />
            </group>
        </group>
    )
}

function LoadingFallback() {
    return (
        <mesh>
            <sphereGeometry args={[1.9, 16, 16]} />
            <meshBasicMaterial wireframe color="gray" transparent opacity={0.1} />
        </mesh>
    )
}

export function WireframeGlobe() {
    const [isDark, setIsDark] = useState(false)
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const checkState = () => {
            setIsMobile(window.innerWidth < 1024)
            setIsDark(document.documentElement.classList.contains("dark"))
        }

        checkState()
        window.addEventListener("resize", checkState)

        const observer = new MutationObserver(checkState)
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

        return () => {
            window.removeEventListener("resize", checkState)
            observer.disconnect()
        }
    }, [])

    if (isMobile) return null

    return (
        <div
            className="fixed z-0 pointer-events-auto"
            style={{
                right: "15%",
                top: "50%",
                transform: "translateY(-50%)",
                width: "500px",
                height: "500px",
                overflow: "visible"
            }}
        >
            <Canvas
                camera={{ position: [0, 0, 5.5], fov: 45 }}
                gl={{ alpha: true, antialias: true }}
            >
                <ambientLight intensity={0.6} />
                <pointLight position={[10, 10, 10]} intensity={1.5} />

                <Suspense fallback={<LoadingFallback />}>
                    <StackedEarth isDark={isDark} />
                </Suspense>

                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    enableRotate={true}
                    rotateSpeed={0.6}
                />
            </Canvas>
        </div>
    )
}
