import { Component, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'

const FLOOR_COUNT = 12

function ResidentialTower({ position = [0, 0, 0], scale = 1, tone = '#dce5ec' }) {
  const group = useRef(null)
  const balcony = '#f5f7f8'
  const glass = '#6f9eb8'
  const dark = '#31536c'

  return <group ref={group} position={position} scale={scale}>
    {/* Main residential block */}
    <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.38, 5.1, 1.18]} />
      <meshStandardMaterial color={tone} roughness={0.82} />
    </mesh>
    {/* Central vertical glass stair/lift core */}
    <mesh position={[0, 2.52, .604]}>
      <boxGeometry args={[.3, 5.02, .035]} />
      <meshStandardMaterial color={dark} roughness={.28} metalness={.22} />
    </mesh>
    {Array.from({ length: FLOOR_COUNT }, (_, i) => {
      const y = .42 + i * .405
      return <group key={i} position={[0, y, 0]}>
        {/* Balcony slab and fine gold edge */}
        <mesh position={[0, .02, .68]} castShadow>
          <boxGeometry args={[1.58, .075, .42]} />
          <meshStandardMaterial color={balcony} roughness={.55} />
        </mesh>
        <mesh position={[0, -.015, .895]}>
          <boxGeometry args={[1.58, .025, .018]} />
          <meshStandardMaterial color="#d4ad58" metalness={.45} roughness={.35} />
        </mesh>
        {/* Recessed windows */}
        {[-.43, .43].map(x => <mesh key={x} position={[x, .12, .601]}>
          <boxGeometry args={[.34, .22, .025]} />
          <meshStandardMaterial color={glass} metalness={.28} roughness={.22} />
        </mesh>)}
        {/* Balcony side fins */}
        {[-.75, .75].map(x => <mesh key={x} position={[x, .13, .76]}>
          <boxGeometry args={[.035, .25, .28]} />
          <meshStandardMaterial color="#e9eef1" roughness={.7} />
        </mesh>)}
      </group>
    })}
    {/* Rooftop pergola and crown */}
    <mesh position={[0, 5.12, 0]} castShadow>
      <boxGeometry args={[1.52, .18, 1.3]} />
      <meshStandardMaterial color="#d4ad58" metalness={.25} roughness={.45} />
    </mesh>
    <mesh position={[0, 5.38, -.02]}>
      <boxGeometry args={[.62, .36, .72]} />
      <meshStandardMaterial color="#c8d4dc" roughness={.8} />
    </mesh>
    {/* Ground floor lobby */}
    <mesh position={[0, .13, .605]}>
      <boxGeometry args={[.62, .45, .04]} />
      <meshStandardMaterial color="#24455f" roughness={.3} />
    </mesh>
    <mesh position={[0, -.08, 0]} castShadow>
      <boxGeometry args={[1.85, .18, 1.62]} />
      <meshStandardMaterial color="#b6c2c9" roughness={.88} />
    </mesh>
  </group>
}

function LandscapeTree({ position, scale = 1 }) {
  return <group position={position} scale={scale}>
    <mesh position={[0, .23, 0]} castShadow><cylinderGeometry args={[.035, .05, .48, 7]} /><meshStandardMaterial color="#806447" /></mesh>
    <mesh position={[0, .58, 0]} castShadow><icosahedronGeometry args={[.28, 1]} /><meshStandardMaterial color="#638c75" roughness={1} /></mesh>
  </group>
}

function Architecture(){
  const scene = useRef(null)
  useFrame((state, delta) => {
    if (scene.current) scene.current.rotation.y += delta * .055
  })
  return <group ref={scene} position={[0, -.1, 0]}>
    <ResidentialTower position={[0, 0, 0]} scale={.92} tone="#e5ebee" />
    <ResidentialTower position={[-1.32, -.12, -.48]} scale={.68} tone="#cbd8df" />
    <ResidentialTower position={[1.3, -.18, -.55]} scale={.62} tone="#d6e0e5" />
    {/* Landscaped podium */}
    <mesh position={[0, -.28, 0]} receiveShadow>
      <boxGeometry args={[4.2, .2, 2.8]} />
      <meshStandardMaterial color="#b7c5c3" roughness={1} />
    </mesh>
    <LandscapeTree position={[-1.78, -.17, .82]} scale={.85}/>
    <LandscapeTree position={[1.82, -.17, .76]} scale={.78}/>
    <LandscapeTree position={[.95, -.17, 1.05]} scale={.55}/>
  </group>
}

class SceneBoundary extends Component {
  constructor(props){super(props);this.state={failed:false}}
  static getDerivedStateFromError(){return {failed:true}}
  componentDidCatch(error){console.warn('Optional 3D scene unavailable:',error?.message||'WebGL error')}
  render(){return this.state.failed?<div className="architecture-css-fallback" aria-hidden="true"><div className="architecture-static"><i/><i/><i/></div></div>:this.props.children}
}

export default function ArchitectureScene(){
  return <SceneBoundary>
    <div className="architecture-canvas" aria-label="Stylized three-dimensional residential building complex">
      <Canvas dpr={[1,1.35]} camera={{position:[5.2,3.6,7.4],fov:32}} gl={{alpha:true,antialias:false,powerPreference:'low-power'}}>
        <ambientLight intensity={1.25}/>
        <directionalLight position={[4,8,6]} intensity={2.3} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/>
        <directionalLight position={[-4,4,-3]} intensity={.65} color="#8bc9e8"/>
        <Architecture/>
        <ContactShadows position={[0,-.43,0]} opacity={.28} scale={7} blur={2.5} far={4}/>
        <OrbitControls enablePan={false} enableZoom={false} enableRotate={true} enableDamping={true} dampingFactor={0.08} rotateSpeed={0.75} minPolarAngle={0.55} maxPolarAngle={2.35} />
      </Canvas>
    </div>
  </SceneBoundary>
}
