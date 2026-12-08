"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vertex = /* glsl */ `
uniform float uTime; uniform vec2 uMouse; uniform float uAmp;
varying vec3 vNormal; varying vec3 vView; varying float vNoise;
${noise}
void main(){
  vec3 p = position;
  float n = snoise(p * 1.4 + vec3(uTime * 0.25, uTime*0.18, 0.0));
  float n2 = snoise(p * 3.2 - uTime * 0.3) * 0.25;
  float m = length(uMouse) * 0.35;
  float d = (n + n2) * (uAmp + m);
  vNoise = d;
  p += normal * d;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const fragment = /* glsl */ `
uniform float uTime;
varying vec3 vNormal; varying vec3 vView; varying float vNoise;
void main(){
  vec3 blue = vec3(0.30, 0.42, 1.0);
  vec3 violet = vec3(0.61, 0.36, 1.0);
  vec3 ember = vec3(1.0, 0.42, 0.17);
  vec3 acid = vec3(0.83, 1.0, 0.23);
  float f = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.2);
  float t = vNoise * 1.6 + 0.5 + sin(uTime*0.4)*0.1;
  vec3 col = mix(blue, violet, smoothstep(0.0, 0.6, t));
  col = mix(col, ember, smoothstep(0.55, 1.0, t));
  col += acid * pow(f, 3.0) * 0.6;
  col = mix(col * 0.35, col, f + 0.25);
  // iridescent bands
  col += 0.08 * sin(vec3(0.0, 2.0, 4.0) + vNoise * 18.0 + uTime);
  gl_FragColor = vec4(col, 1.0);
}`;

function Blob({ mouse }: { mouse: React.MutableRefObject<THREE.Vector2> }) {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uMouse: { value: new THREE.Vector2() }, uAmp: { value: 0.26 } }),
    []
  );
  useFrame((state, delta) => {
    const u = material.current?.uniforms;
    if (u) {
      u.uTime.value += delta;
      (u.uMouse.value as THREE.Vector2).lerp(mouse.current, 0.05);
    }
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.12;
      mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, mouse.current.y * 0.4, 0.05);
      mesh.current.rotation.z = THREE.MathUtils.lerp(mesh.current.rotation.z, -mouse.current.x * 0.3, 0.05);
      mesh.current.position.x = THREE.MathUtils.lerp(mesh.current.position.x, mouse.current.x * 0.35, 0.04);
      mesh.current.position.y = THREE.MathUtils.lerp(mesh.current.position.y, mouse.current.y * 0.25, 0.04);
    }
    state.camera.position.z = 5.2 - Math.min(window.scrollY / 900, 1) * 1.4;
  });
  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.12, 96]} />
      <shaderMaterial ref={material} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} />
    </mesh>
  );
}

/** Deterministic pseudo-random in [0, 1) — keeps render pure. */
function hash(n: number) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function Particles({ count = 900 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + hash(i * 3) * 4;
      const th = hash(i * 3 + 1) * Math.PI * 2;
      const ph = Math.acos(2 * hash(i * 3 + 2) - 1);
      arr[i * 3] = r * Math.sin(ph) * Math.cos(th);
      arr[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
      arr[i * 3 + 2] = r * Math.cos(ph);
    }
    return arr;
  }, [count]);
  useFrame((_, d) => {
    if (ref.current) {
      ref.current.rotation.y -= d * 0.03;
      ref.current.rotation.x += d * 0.01;
    }
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.018} color="#c9c6ff" transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Rings() {
  const g = useRef<THREE.Group>(null);
  useFrame((_, d) => {
    if (g.current) {
      g.current.rotation.z += d * 0.08;
      g.current.rotation.x = 1.2 + Math.sin(performance.now() / 4000) * 0.1;
    }
  });
  return (
    <group ref={g}>
      <mesh>
        <torusGeometry args={[2.45, 0.006, 8, 200]} />
        <meshBasicMaterial color="#d4ff3a" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[0.3, 0.2, 0]}>
        <torusGeometry args={[2.85, 0.004, 8, 200]} />
        <meshBasicMaterial color="#9b5cff" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  const mouse = useRef(new THREE.Vector2());
  useEffect(() => {
    const move = (e: PointerEvent) =>
      mouse.current.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <div className="absolute inset-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Blob mouse={mouse} />
        <Rings />
        <Particles />
      </Canvas>
    </div>
  );
}
