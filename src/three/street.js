// Generated from shoro-premium.html — original vanilla logic, wrapped so React can mount/unmount it.
import * as THREE from 'three'
import { logoMask } from './logo.js'

export function initStreet(){
const ac=new AbortController(),signal=ac.signal,on=(t,ev,fn)=>t.addEventListener(ev,fn,{signal});
let alive=true,raf=0,ro=null,io=null;
const $=id=>document.getElementById(id),viewer=$('streetViewer'),cv=$('streetCanvas'),fb=$('streetFallback'),status=$('streetStatus'),msg=$('streetMessage'),orbitBtn=$('streetOrbit'),reset=$('streetReset'),pourBtn=$('streetPour');
const btns=[...document.querySelectorAll('[data-street]')];
const drinks=[{name:'Максым',color:'#d92727',light:'#e98265',mid:'#e34331',dark:'#a91b23',text:'#fff0d9',liquid:'#bda17a'},{name:'Чалап',color:'#007dbb',light:'#76c0df',mid:'#219acb',dark:'#045088',text:'#e8f4ee',liquid:'#f7f0de'},{name:'Квас',color:'#93601e',light:'#eac15b',mid:'#c7942d',dark:'#684311',text:'#ffe1a0',liquid:'#6e381e'}];
const reduce=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer,scene,camera,root,ready=false,started=false,visible=false,auto=!reduce,rot=.02,target=.02,time=0,last=0,drag=null,selected=0,serving=null,barrels=[],cup,stream,cupLiquid,ring;
const mat=(color,r=.65)=>new THREE.MeshStandardMaterial({color,roughness:r,metalness:0});
const C=(w,h)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c};
const tx=c=>{const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy());return t};
function mesh(geo,material,p,x=0,y=0,z=0){const v=new THREE.Mesh(geo,material);v.position.set(x,y,z);p.add(v);return v}
function group(p,x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g}
function cyl(top,bottom,h,color,p,x=0,y=0,z=0){return mesh(new THREE.CylinderGeometry(top,bottom,h,40),mat(color),p,x,y,z)}
function ell(x,y,z,c,p,px=0,py=0,pz=0){const a=mesh(new THREE.SphereGeometry(1,28,18),mat(c),p,px,py,pz);a.scale.set(x,y,z);return a}
function superPoint(a,rx,rz){return [Math.sin(a)*rx,Math.cos(a)*rz]}
function sackGeo(rx,rz,h,lid=false){
 // The actual street containers are soft, tall, circular-section insulated sleeves, not metal drums.
 const profile=lid?[[0,.97],[.015,1],[.055,1.01],[.092,1.005],[.113,.98],[.121,.90],[.122,0]]:[[0,0],[.005,.73],[.023,.81],[.048,.876],[.085,.909],[.14,.926],[.34,.936],[.60,.948],[.91,.961],[1.18,.98],[1.32,.993],[1.39,1],[1.435,1],[1.45,1]];
 const N=144,R=profile.length,pos=[],uv=[],index=[];
 // Arc-length UVs keep logos and wording proportional on the circular sleeve.
 const perimeter=[0];let total=0,prior=superPoint(-Math.PI,rx,rz);
 for(let i=1;i<=N;i++){const q=superPoint((i/N-.5)*Math.PI*2,rx,rz);total+=Math.hypot(q[0]-prior[0],q[1]-prior[1]);perimeter.push(total);prior=q}
 for(let j=0;j<R;j++){let [y,s]=profile[j];for(let i=0;i<=N;i++){const a=(i/N-.5)*Math.PI*2;const [x,z]=superPoint(a,rx*s,rz*s);pos.push(x,y*h/(lid?.122:1.45),z);uv.push(perimeter[i]/total,y/(lid?.122:1.45));}}
 for(let j=0;j<R-1;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+1,c=a+N+1,d=c+1;index.push(a,b,c,b,d,c)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(index);geo.computeVertexNormals();const n=geo.attributes.normal;
 for(let j=0;j<R;j++){const a=j*(N+1),b=a+N;const v=new THREE.Vector3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}return geo;
}
function seam(p,y,rx,rz,col,r=.012){const pts=[];for(let i=0;i<144;i++){const [x,z]=superPoint(i/144*2*Math.PI,rx,rz);pts.push(new THREE.Vector3(x,y,z))}const curve=new THREE.CatmullRomCurve3(pts,true);mesh(new THREE.TubeGeometry(curve,144,r,8,true),mat(col,.85),p)}
function mark(c,x,y,w,h,color){if(typeof logoMask==='function')logoMask(c,x,y,w,h,color);else{c.fillStyle=color;c.font='italic bold '+h*.78+'px Georgia';c.textAlign='center';c.fillText('Шоро',x+w/2,y+h*.75)}}
function sleeve(d){
 const c=C(2048,1024),g=c.getContext('2d');
 const bg=g.createLinearGradient(0,0,0,1024);bg.addColorStop(0,'#fff9ef');bg.addColorStop(.60,d.color);bg.addColorStop(1,d.color);g.fillStyle=bg;g.fillRect(0,0,2048,1024);
 // The white upper sleeve is continuous; an angular mountain skyline transitions into the color bands.
 g.fillStyle='#fffaf1';g.fillRect(0,0,2048,1024);
 const peaks=[.20,.04,.31,.23,.46,.34,.40,.70,.92,.41,.31,.18,.44,.29,.52,.34,.20];
 for(let layer=0;layer<4;layer++){const col=[d.light,d.mid,d.dark,d.color][layer];g.fillStyle=col;g.beginPath();g.moveTo(0,1024);
 const base=[480,625,698,743][layer],amp=[235,111,67,24][layer];
 for(let i=0;i<=64;i++){const x=2048*i/64;const q=peaks[(i+layer*3)%16],micro=Math.sin(i*2.13)*8;g.lineTo(x,base-amp*q+micro)}
 g.lineTo(2048,1024);g.closePath();g.fill()}
 // Front and back logo and large lettering. Dot accents are part of the new sleeve graphic.
 for(const center of [0,1024,2048]){
 mark(g,center-165,97,330,134,'#25211e');
 g.font='bold 100px Arial';g.textAlign='center';g.fillStyle=d.text;g.fillText(d.name.toUpperCase(),center,866,420);
 for(const sign of [-1,1]){const x=center+sign*232,y=831;g.beginPath();g.moveTo(x,y-7);g.lineTo(x+7,y);g.lineTo(x,y+7);g.lineTo(x-7,y);g.closePath();g.fill()}
 }
 // Fine shallow cloth creases near the folded white rim, not a rigid plastic lid.
 for(let i=0;i<55;i++){const x=i*38;const q=17+(i%4)*4;const crease=g.createLinearGradient(x,0,x+q,0);crease.addColorStop(0,'#0000');crease.addColorStop(.5,'#9a8b7724');crease.addColorStop(1,'#0000');g.fillStyle=crease;g.beginPath();g.moveTo(x,0);g.lineTo(x+q,0);g.quadraticCurveTo(x+q+9,130,x+q*.6,250+(i%5)*19);g.quadraticCurveTo(x-3,110,x,0);g.fill()}
 let seed=9;g.globalAlpha=.035;for(let i=0;i<18000;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const x=seed%2048;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const y=seed%1024;g.fillStyle=i%2?'white':'black';g.fillRect(x,y,2,1)}g.globalAlpha=1;
 return tx(c)
}
function woven(){const c=C(256,256),g=c.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,256,256);g.fillStyle='#787878';for(let x=0;x<256;x+=4)g.fillRect(x,0,1,256);g.fillStyle='#898989';for(let y=0;y<256;y+=4)g.fillRect(0,y,256,1);let t=tx(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4,3);return t}
function roundTable(w,d,h,color,p){const shape=new THREE.Shape();const r=.14,x=-w/2,z=-d/2;shape.moveTo(x+r,z);shape.lineTo(x+w-r,z);shape.quadraticCurveTo(x+w,z,x+w,z+r);shape.lineTo(x+w,z+d-r);shape.quadraticCurveTo(x+w,z+d,x+w-r,z+d);shape.lineTo(x+r,z+d);shape.quadraticCurveTo(x,z+d,x,z+d-r);shape.lineTo(x,z+r);shape.quadraticCurveTo(x,z,x+r,z);const g=new THREE.ExtrudeGeometry(shape,{depth:h,bevelEnabled:true,bevelSegments:3,bevelThickness:.035,bevelSize:.035,steps:1,curveSegments:10});const o=mesh(g,mat(color,.68),p);o.rotation.x=-Math.PI/2;return o}
function makeBarrel(d,i){
 const size=i===2?.84:1,baseX=[-1.29,0,1.19][i];const g=group(root,baseX,.33,0);g.scale.setScalar(size);
 const geo=sackGeo(.59,.59,1.45);const body=mesh(geo,new THREE.MeshStandardMaterial({map:sleeve(d),bumpMap:woven(),bumpScale:.004,roughness:.88}),g);
 // Thin white circular lip with a flat cover, just like the supplied reference.
 mesh(sackGeo(.606,.606,.031,true),mat('#fffcf6',.9),g,0,1.435,0);
 seam(g,1.446,.60,.60,'#f0e9dc',.008);seam(g,.062,.526,.526,d.dark,.011);
 // Small spigot on the side for demonstrating pouring; keeps the main face clear.
 const tapAngle=.71,txp=Math.sin(tapAngle)*.558,tzp=Math.cos(tapAngle)*.558;
 const tap=group(g,txp,.32,tzp);tap.rotation.y=tapAngle;
 const flange=cyl(.05,.05,.031,'#222222',tap,0,0,0);flange.rotation.x=Math.PI/2;
 const tube=cyl(.029,.029,.081,'#333333',tap,0,0,.048);tube.rotation.x=Math.PI/2;
 cyl(.032,.030,.10,'#29292a',tap,0,-.025,.091);cyl(.015,.015,.055,'#262628',tap,0,.043,.075);ell(.061,.013,.023,'#333135',tap,0,.076,.075);
 barrels.push({g,d,tap,body,baseX,size,tapX:(txp+Math.sin(tapAngle)*.091)*size,tapZ:(tzp+Math.cos(tapAngle)*.091)*size});
}
function softShadow(p,x,z,w,d){const c=C(128,128),g=c.getContext('2d'),r=g.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,'#000b');r.addColorStop(1,'#0000');g.fillStyle=r;g.fillRect(0,0,128,128);const o=mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:tx(c),transparent:true,depthWrite:false,opacity:.48}),p,x,.329,z);o.rotation.x=-Math.PI/2}
function setup(){if(started)return;started=true;try{
 renderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.NoToneMapping;scene=new THREE.Scene();camera=new THREE.OrthographicCamera(-3.5,3.5,2.0,-2.0,.1,30);camera.position.set(3.25,2.8,9.9);camera.lookAt(0,.99,0);
 scene.add(new THREE.HemisphereLight(0xffffff,0x929499,.68));const light=new THREE.DirectionalLight(0xfff6e8,.74);light.position.set(-4,7,7);scene.add(light);const rim=new THREE.DirectionalLight(0xe2efff,.32);rim.position.set(4,3,-5);scene.add(rim);const fill=new THREE.DirectionalLight(0xffffff,.14);fill.position.set(5,2,3);scene.add(fill);
 root=group(scene);const stand=mesh(new THREE.BoxGeometry(5.25,.28,1.64),mat('#651c25'),root,0,.14,0);const top=mesh(new THREE.BoxGeometry(5.29,.046,1.68),mat('#cf2c35'),root,0,.305,0);
 for(let i=0;i<3;i++){const x=[-1.29,0,1.19][i],size=i===2?.84:1;softShadow(root,x,0,1.28*size,1.28*size);makeBarrel(drinks[i],i)}
 // A paper cup and simulated pouring.
 cup=group(root,0,.328,.63);cyl(.075,.050,.15,'#fff8eb',cup,0,.075,0);cyl(.079,.079,.012,'#ffffff',cup,0,.151,0);cupLiquid=cyl(.068,.068,.008,drinks[0].liquid,cup,0,.145,0);cup.visible=false;
 stream=cyl(.010,.010,.19,drinks[0].liquid,root,0,.57,.57);stream.visible=false;
 ring=mesh(new THREE.RingGeometry(.58,.61,64),new THREE.MeshBasicMaterial({color:drinks[0].color,transparent:true,opacity:.65,side:THREE.DoubleSide}),root,-1.33,.332,0);ring.rotation.x=-Math.PI/2;
 resize();renderer.render(scene,camera);ready=true;fb.classList.add('hidden');status.innerHTML='<i></i> 3D МОДЕЛЬ';pick(0);if(alive)raf=requestAnimationFrame(frame);
 }catch(e){console.warn('Dispenser 3D not available',e);cv.style.display='none';status.textContent='РЕАЛИСТТИК ДИЗАЙН';msg.textContent='3D иштебесе, визуалдык концепт көрсөтүлөт.';orbitBtn.disabled=reset.disabled=pourBtn.disabled=true}}
function resize(){if(!renderer)return;const r=viewer.getBoundingClientRect();if(r.width<1||r.height<1)return;const a=r.width/r.height,span=Math.max(1.43,2.93/a);renderer.setSize(r.width,r.height,false);camera.left=-span*a;camera.right=span*a;camera.top=span;camera.bottom=-span;camera.updateProjectionMatrix()}
function pick(i){selected=i;btns.forEach((b,k)=>b.classList.toggle('selected',i===k));msg.textContent=drinks[i].name+' · жаңы бачок дизайны';if(ready){ring.position.x=barrels[i].baseX;ring.scale.setScalar(barrels[i].size);ring.material.color.set(drinks[i].color);cup.visible=false;stream.visible=false;serving=null}}
function pour(){if(!ready){if(!started)setup();if(!ready)return}serving={i:selected,start:time};const b=barrels[selected],x=b.baseX+b.tapX;cup.position.set(x,.337,b.tapZ);cup.visible=true;cup.scale.setScalar(.05);cupLiquid.material=mat(b.d.liquid);cupLiquid.visible=false;stream.position.set(x,.50+.025*b.size,b.tapZ);stream.scale.y=b.size;stream.material=mat(b.d.liquid);msg.textContent=b.d.name+' куюлуп жатат…'}
function frame(ms){if(!alive)return;raf=requestAnimationFrame(frame);if(!visible){last=ms;return}const dt=last?Math.min(.05,(ms-last)/1000):0;last=ms;time+=dt;if(auto&&!drag)target=.025+Math.sin(time*.24)*.36;rot+=(target-rot)*Math.min(1,dt*5);root.rotation.y=rot;
 for(let i=0;i<3;i++){const b=barrels[i];b.g.position.y=.33+(i===selected?Math.sin(time*2)*.005:0);b.g.rotation.y+=(0-b.g.rotation.y)*Math.min(1,dt*5)}ring.material.opacity=.5+.14*Math.sin(time*3);
 if(serving){const u=time-serving.start;cup.scale.setScalar(Math.min(1,u*4));stream.visible=u>.35&&u<1.7;cupLiquid.visible=u>.6;if(u>=1.85){stream.visible=false;msg.textContent=drinks[serving.i].name+' даяр! · виртуалдуу көрсөтүү';serving=null}}
 renderer.render(scene,camera)}
btns.forEach((b,i)=>b.addEventListener('click',()=>pick(i)));pourBtn.onclick=pour;orbitBtn.onclick=()=>{auto=!auto;orbitBtn.setAttribute('aria-pressed',String(auto));orbitBtn.innerHTML=auto?'<svg class="icon" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg> Авто':'<svg class="icon" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg> Авто'};reset.onclick=()=>{target=0;auto=false;orbitBtn.setAttribute('aria-pressed','false');orbitBtn.innerHTML='<svg class="icon" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg> Авто'};
on(cv,'pointerdown',e=>{if(!ready)return;drag={x:e.clientX};auto=false;orbitBtn.setAttribute('aria-pressed','false');orbitBtn.innerHTML='<svg class="icon" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg> Авто';cv.setPointerCapture(e.pointerId)});on(cv,'pointermove',e=>{if(drag){target+=(e.clientX-drag.x)*.009;drag.x=e.clientX}});for(const n of ['pointerup','pointercancel'])on(cv,n,()=>drag=null);
const photo=$('streetPhoto'),img=photo.querySelector('img');if(!reduce){on(photo,'pointermove',e=>{if(e.pointerType==='touch')return;const r=photo.getBoundingClientRect();img.style.transform='scale(1.025) translate('+((e.clientX-r.left-r.width/2)/r.width*-9)+'px,'+((e.clientY-r.top-r.height/2)/r.height*-7)+'px)'});on(photo,'pointerleave',()=>img.style.transform='none')}
on(window,'resize',()=>{if(ready)resize()});if(typeof ResizeObserver==='function'){ro=new ResizeObserver(()=>{if(ready)resize()});ro.observe(viewer)}
if(typeof IntersectionObserver==='function'){io=new IntersectionObserver(e=>{visible=e.some(x=>x.isIntersecting);if(visible&&!started)setup()},{rootMargin:'160px'});io.observe(viewer)}else{visible=true;setup()}
return()=>{alive=false;cancelAnimationFrame(raf);ac.abort();if(ro)ro.disconnect();if(io)io.disconnect();if(renderer)renderer.dispose()}
}
