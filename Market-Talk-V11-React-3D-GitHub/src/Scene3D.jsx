import React,{useEffect,useRef} from 'react';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export default function Scene3D({shop,shopName}){
 const host=useRef(null);
 useEffect(()=>{
  const el=host.current;if(!el)return;
  const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(8,5.3,11);camera.lookAt(0,.45,0);
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.shadowMap.enabled=true;el.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xffffff,0x8796b5,2.5));const sun=new THREE.DirectionalLight(0xffffff,3);sun.position.set(4,9,7);scene.add(sun);
  let model=null,alive=true;new GLTFLoader().load(`${import.meta.env.BASE_URL}models/${shop}.glb`,g=>{if(!alive)return;model=g.scene;scene.add(model)},undefined,e=>console.error('3D model loading failed',e));
  const resize=()=>{const w=el.clientWidth,h=el.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)};
  const observer=new ResizeObserver(resize);observer.observe(el);resize();let raf=0;const clock=new THREE.Clock();const animate=()=>{raf=requestAnimationFrame(animate);const t=clock.getElapsedTime();camera.position.x=8+Math.sin(t*.27)*1.4;camera.lookAt(0,.45,0);renderer.render(scene,camera)};animate();
  return()=>{alive=false;cancelAnimationFrame(raf);observer.disconnect();if(model)model.traverse(o=>{if(o.isMesh){o.geometry?.dispose();const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(m=>m?.dispose())}});renderer.dispose();el.removeChild(renderer.domElement)};
 },[shop]);
 return <div className="scene3d" style={{backgroundImage:`url(${import.meta.env.BASE_URL}backgrounds/${shop}.svg)`}}><div className="scene-label"><span>✦ 3D SHOWROOM</span><strong>{shopName}</strong></div><div ref={host} className="canvas3d"/><div className="scene-tip">↻ กล้องหมุนชมร้านอัตโนมัติ · โมเดล 3D (.glb)</div></div>
}
