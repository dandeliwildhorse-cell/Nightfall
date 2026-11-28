'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {Float} from '@react-three/drei';
import {useRef} from 'react';
import * as THREE from 'three';
function Object3D(){const ref=useRef<THREE.Group>(null);useFrame((state,delta)=>{if(!ref.current)return;ref.current.rotation.y+=delta*.1;ref.current.rotation.x=THREE.MathUtils.lerp(ref.current.rotation.x,state.pointer.y*.15,.05);ref.current.rotation.z=THREE.MathUtils.lerp(ref.current.rotation.z,-state.pointer.x*.15,.05)});return <Float speed={1.2} floatIntensity={.7} rotationIntensity={.2}><group ref={ref}><mesh><cylinderGeometry args={[.48,.6,1.3,8,1,true]}/><meshStandardMaterial color="#b7924d" wireframe /></mesh><mesh position={[0,0,0]}><sphereGeometry args={[.3,16,16]}/><meshStandardMaterial color="#f9b95c" emissive="#ec8b26" emissiveIntensity={2}/></mesh><mesh position={[0,.7,0]}><cylinderGeometry args={[.25,.53,.14,8]}/><meshStandardMaterial color="#a67a36" metalness={.7}/></mesh><mesh position={[0,-.7,0]}><cylinderGeometry args={[.6,.55,.12,8]}/><meshStandardMaterial color="#a67a36" metalness={.7}/></mesh><pointLight color="#ffa644" intensity={5} distance={4}/></group></Float>}
export default function Lantern(){return <div className="lantern" aria-hidden="true"><Canvas camera={{position:[0,0,4],fov:35}} dpr={[1,1.5]}><ambientLight intensity={1}/><Object3D/></Canvas></div>}
