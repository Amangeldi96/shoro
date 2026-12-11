// Generated from shoro-premium.html — original vanilla logic, wrapped so React can mount/unmount it.
import * as THREE from 'three'
import { logo, logoMask } from './logo.js'
import { openDetail, closeDetail } from './detail.js'

export function initHero(){
const ac=new AbortController(),signal=ac.signal,on=(t,ev,fn)=>t.addEventListener(ev,fn,{signal});
let alive=true,raf=0;
const BOTTOM = [[479,51.8],[481,52.4],[499,52.4],[502.5,51.9],[506,52.3],[520,52.3],[528,51.6],[535,50.2],[540,48.2],
  [543.5,45.3],[546,41],[547.2,36.5],[547.7,31],[547.5,24],[546.6,14],[545.8,6],[545.6,0]];
const PROFILE = {
  std: [[179.4,0],[179.5,12],[179.8,16.5],[180.6,18.5],[182,19.3],[202.6,19.4],[203,18.7],[205.5,18.7],[205.8,19.6],
    [206.6,20.7],[208.4,20.7],[209,19.2],[209.4,15.8],[213,15.6],[214.8,18.2],[217,22],[220,25.4],[225,28.8],[230,31],
    [240,33],[250,34.4],[270,36],[290,37.8],[310,39.3],[320,40.6],[325,42.2],[330,45.2],[335,47.8],[340,49.7],[345,50.9],
    [350,51.6],[360,52.2],[373,52.4],[375,51.7],[377,52.3],[377.6,52.8],[476.6,52.8],[477.2,52.3], ...BOTTOM],
  sleeve: [[199.6,0],[199.7,22],[200.2,29],[201.2,31.8],[203,33.2],[206,33.6],[215,34.2],[225,35.2],[235,37.2],[245,39],
    [260,39.6],[290,39.7],[304,39.4],[306.3,39.9],[306.8,39.5],[310,40.6],[320,43],[330,47.6],[340,51],[350,52.6],[360,53],
    [375,52.5],[377,52.8],[377.6,53.2],[477.6,53.2],[478.2,52.7], ...BOTTOM],
};
const Y0 = 179, YH = 369, S = 0.01, YBOT = 547.7;
const SEG = 128;
const smooth = (a,b,x) => { const t = Math.min(1, Math.max(0, (x-a)/(b-a))); return t*t*(3-2*t); };

function buildGeometry(kind){
  // равномерно уплотняем профиль по длине дуги
  const src = PROFILE[kind], prof = [];
  for (let i=0;i<src.length-1;i++){
    const [y1,r1] = src[i], [y2,r2] = src[i+1];
    const n = Math.max(1, Math.ceil(Math.hypot(y2-y1, r2-r1) / 1.5));
    for (let k=0;k<n;k++) prof.push([y1+(y2-y1)*k/n, r1+(r2-r1)*k/n]);
  }
  prof.push(src[src.length-1]);
  const rows = prof.length, cols = SEG+1;
  const pos = new Float32Array(rows*cols*3), uv = new Float32Array(rows*cols*2);
  for (let j=0;j<rows;j++){
    const [y, r0] = prof[j];
    // лепестковое дно: 5 "ножек", впадины между ними уходят внутрь
    const D = 0.5*smooth(501, 546.5, y);
    for (let i=0;i<cols;i++){
      const u = i/SEG, th = (u-0.5)*Math.PI*2;
      let r = r0;
      if (D > 0) r *= 1 - D*Math.pow((1-Math.cos(5*th))/2, 2.2);
      const k = (j*cols+i);
      pos[k*3]   = Math.sin(th)*r*S;
      pos[k*3+1] = (YBOT - y)*S;
      pos[k*3+2] = Math.cos(th)*r*S;
      uv[k*2] = u; uv[k*2+1] = 1 - (y - Y0)/YH;
    }
  }
  const idx = [];
  for (let j=0;j<rows-1;j++) for (let i=0;i<SEG;i++){
    const a = j*cols+i, b = a+1, c = a+cols, d = c+1;
    idx.push(a,c,b, b,c,d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos,3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv,2));
  g.setIndex(idx);
  g.computeVertexNormals();
  // сшиваем шов и полюса, чтобы не было видимых линий
  const n = g.attributes.normal;
  for (let j=0;j<rows;j++){
    const a = j*cols, b = a+SEG;
    const x=(n.getX(a)+n.getX(b))/2, y=(n.getY(a)+n.getY(b))/2, z=(n.getZ(a)+n.getZ(b))/2, l=Math.hypot(x,y,z)||1;
    n.setXYZ(a,x/l,y/l,z/l); n.setXYZ(b,x/l,y/l,z/l);
  }
  for (let i=0;i<cols;i++){ n.setXYZ(i,0,1,0); n.setXYZ((rows-1)*cols+i,0,-1,0); }
  return g;
}
const GEO = { std: buildGeometry('std'), sleeve: buildGeometry('sleeve') };


const products=[
{name:'Бозо',short:'БОЗО',tag:'Салттын жылуу даамы.',color:'#d66b25',light:'#ffb45e',drink:'#ddd2b2',kind:'sleeve',motif:'grain',desc:'Бозонун классикалык стилин жылуу кызгылт сары өңдөр менен жаңырткан дизайн.'},
{name:'Чалап',short:'ЧАЛАП',tag:'Жаңы дем. Жаңы сезим.',color:'#1465c9',light:'#86baff',drink:'#eeeadd',kind:'std',motif:'milk',desc:'Көк түс жана ак толкундар аркылуу сергектик маанайын берген визуалдык концепт.'},
{name:'Аралаш',short:'АРАЛАШ',tag:'Эки даам. Бир мүнөз.',color:'#867467',light:'#dbcbb1',drink:'#e5ded0',kind:'std',motif:'grain',desc:'Жумшак беж жана күрөң өңдөрдү айкалыштырган минималисттик этикетка.'},
{name:'Максым',short:'МАКСЫМ',tag:'Салттын жаңы деми.',color:'#e3362a',light:'#ff9b77',drink:'#e2d8c4',kind:'std',motif:'grain',desc:'Кыргыз даамынын күчтүү мүнөзүн кызыл түс, алтын сымал дан мотивдери жана жаңы типография менен көрсөткөн дизайн.'},
{name:'Квас',short:'КВАС',tag:'Терең даам. Өз мүнөзү.',color:'#864326',light:'#e4ab72',drink:'#91522e',kind:'std',motif:'grain',desc:'Күрөң жана янтарь түстөрүндөгү классикалык кваска арналган премиум концепт.'},
{name:'Таң',short:'ТАҢ',tag:'Күндүн жаңы башталышы.',color:'#7955bd',light:'#bfa3ff',drink:'#e6e3d7',kind:'std',motif:'milk',desc:'Күлгүн түс, ачык толкундар жана заманбап графика менен жасалган дизайн.'},
{name:'Жарма',short:'ЖАРМА',tag:'Табияттын күчү.',color:'#2a8e49',light:'#a4e68a',drink:'#dfdbcd',kind:'std',motif:'grain',desc:'Жашыл түс аркылуу табият менен салтты байланыштырып турган жаңы визуалдык концепт.'},
{name:'Чалап',short:'ЧАЛАП',tag:'Жеңилдиктин жаңы өңү.',color:'#009ac0',light:'#7ceaff',drink:'#eeeadd',kind:'std',motif:'milk',desc:'Сүрөттөгү экинчи Чалап үчүн өзүнчө бирюза түстөгү сергек дизайн.'},
{name:'Бозо чычырканак',short:'БОЗО',tag:'Күн сыяктуу жаркын.',color:'#e45b25',light:'#ffcf72',drink:'#e1ceb0',kind:'sleeve',motif:'berry',desc:'Чычырканактын жылуу өңүнөн шыктанган кызгылт сары дизайн.'}
];
const W=2048,H=1100,L=306; // label texture uses proportional y mapped to source bottle
const $=id=>document.getElementById(id);
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function rounded(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function grain(c,x,y,scale,color){c.save();c.translate(x,y);c.rotate(.45);c.scale(scale,scale);c.strokeStyle=color;c.fillStyle=color;c.lineWidth=3;c.beginPath();c.moveTo(0,85);c.quadraticCurveTo(-7,-5,0,-76);c.stroke();for(let j=0;j<6;j++)for(const sign of [-1,1]){c.save();c.translate(sign*9,-60+j*21);c.rotate(sign*.65);c.beginPath();c.ellipse(0,0,5,15,0,0,Math.PI*2);c.fill();c.restore()}c.restore()}
function wrapLabel(p){
 const cv=canvas(W,620),c=cv.getContext('2d'),h=cv.height;
 const bg=c.createLinearGradient(0,0,W,h);bg.addColorStop(0,p.color);bg.addColorStop(.5,p.color);bg.addColorStop(1,p.color);c.fillStyle=bg;c.fillRect(0,0,W,h);
 // Continuous geometric bands and ornamental rhythm, without copying another label.
 c.save();c.globalAlpha=.22;c.fillStyle=p.light;for(let x=-800;x<W+800;x+=100){c.beginPath();c.moveTo(x,0);c.lineTo(x+26,0);c.lineTo(x+470,h);c.lineTo(x+444,h);c.closePath();c.fill()}c.restore();
 c.fillStyle='#fff7e6';c.beginPath();c.moveTo(0,0);c.lineTo(W,0);c.lineTo(W,48);c.bezierCurveTo(1450,65,1370,220,1024,258);c.bezierCurveTo(678,220,598,65,0,48);c.closePath();c.fill();
 // large front logo exactly opposite back panel
 logoMask(c,810,29,428,174,'#211d19');
 c.textAlign='center';c.fillStyle='#fff7e6';c.font='bold 22px Arial';c.fillText('УЛУТТУК ДААМ  /  KYRGYZ HERITAGE',1024,294);
 const sz=p.short.length>6?92:112;c.font='bold '+sz+'px Arial';c.fillText(p.short,1024,419);
 if(p.name.includes('чычырканак')){c.font='bold 30px Arial';c.fillText('ЧЫЧЫРКАНАК',1024,459)}
 c.fillStyle=p.light;c.fillRect(858,487,332,4);c.fillStyle='#fff7e6';c.font='bold 22px Arial';c.fillText('ЖАҢЫ ДИЗАЙН • NEW LOOK',1024,539);
 // Side motifs, leaving front and rear unobstructed.
 for(const x of [550,1498]){
  c.save();c.translate(x,360);c.globalAlpha=.78;
  if(p.motif==='grain'){grain(c,-42,0,1.45,p.light);grain(c,40,-25,1.28,'#fff0b8')}
  else if(p.motif==='berry'){for(let j=0;j<6;j++){c.fillStyle=j%2?'#ffb44c':'#ffd27d';c.beginPath();c.arc(Math.cos(j*2.4)*45,Math.sin(j*2.4)*78,21,0,Math.PI*2);c.fill()}c.strokeStyle='#dce9a5';c.lineWidth=5;c.beginPath();c.moveTo(-30,95);c.quadraticCurveTo(20,0,35,-110);c.stroke()}
  else{c.strokeStyle='#fff7e6';c.lineWidth=15;for(let j=0;j<3;j++){c.beginPath();c.moveTo(-77,70-j*41);c.bezierCurveTo(-21,-20-j*41,15,110-j*41,78,5-j*41);c.stroke()}for(let j=0;j<4;j++){c.fillStyle=p.light;c.beginPath();c.arc(-48+j*33,-90+(j%2)*32,8+j*2,0,Math.PI*2);c.fill()}}
  c.restore();
 }
 // Back is at the seam: the same continuous information panel appears at 180°.
 for(const x of [0,W]){c.save();c.translate(x,0);c.fillStyle='#fff7e6';rounded(c,-260,91,520,474,24);c.fill();
 c.fillStyle='#282923';c.textAlign='center';c.font='bold 27px Arial';c.fillText('ШОРО  /  '+p.short,0,131);
 c.strokeStyle=p.color;c.lineWidth=3;c.beginPath();c.moveTo(-233,147);c.lineTo(233,147);c.stroke();
 const rows=[['KG','Курамы · Сактоо шарттары · Өндүрүүчү','Расмий этикеткадан толтурулат.'],['RU','Состав · Условия хранения · Изготовитель','Уточняется по оригинальной этикетке.'],['KZ','Құрамы · Сақтау шарттары · Өндіруші','Түпнұсқа жапсырмадан толтырылады.']];
 rows.forEach((r,i)=>{const y=175+i*96;c.textAlign='left';c.fillStyle=p.color;c.font='bold 26px Arial';c.fillText(r[0],-235,y);c.fillStyle='#282923';c.font='bold 17px Arial';c.fillText(r[1],-165,y);c.font='17px Arial';c.fillText(r[2],-165,y+26);c.strokeStyle='#ae9f922e';c.lineWidth=1;c.beginPath();c.moveTo(-235,y+52);c.lineTo(235,y+52);c.stroke()});
 c.textAlign='center';c.fillStyle='#282923';c.font='bold 17px Arial';c.fillText('ДИЗАЙН КОНЦЕПТИ · НЕ ДЛЯ ПРОДАЖИ',0,498);c.font='15px Arial';c.fillText('Өлчөмү жана маалыматтары текшериле элек',0,530);c.restore()}
 return cv;
}
function exportLabel(p){const l=wrapLabel(p),cv=canvas(W,l.height),c=cv.getContext('2d');const shift=W/4;c.drawImage(l,shift,0,W-shift,l.height,0,0,W-shift,l.height);c.drawImage(l,0,0,shift,l.height,W-shift,0,shift,l.height);return cv}
function texture(p){const cv=canvas(W,H),c=cv.getContext('2d'),py=y=>(y-Y0)/YH*H;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,p.drink);g.addColorStop(.65,p.drink);g.addColorStop(1,p.kind==='sleeve'?'#d3c2a6':p.drink);c.fillStyle=g;c.fillRect(0,0,W,H);
 if(p.kind==='std'){c.fillStyle='#efeee9';c.fillRect(0,0,W,py(209));c.strokeStyle='#d0d1cb';c.lineWidth=2;for(let x=0;x<W;x+=17){c.beginPath();c.moveTo(x,2);c.lineTo(x,py(202));c.stroke()}}
 else{c.fillStyle=p.color;c.fillRect(0,py(199.6),W,py(307)-py(199.6));c.save();c.globalAlpha=.25;c.fillStyle=p.light;for(let x=-500;x<W+500;x+=76){c.beginPath();c.moveTo(x,py(199));c.lineTo(x+32,py(199));c.lineTo(x+250,py(307));c.lineTo(x+218,py(307));c.fill()}c.restore();logoMask(c,856,py(226),336,130,'#fff7e6')}
 c.drawImage(wrapLabel(p),0,py(377.5),W,py(478)-py(377.5));
 // fine molded ornamental pattern above and below the label
 c.strokeStyle=p.name==='Квас'?'#b4764b':'#c5c4b9';c.lineWidth=2.5;c.globalAlpha=.4;for(const y of [365,489])for(let x=0;x<W;x+=78){c.beginPath();c.moveTo(x,py(y-7));c.lineTo(x+22,py(y));c.lineTo(x,py(y+7));c.lineTo(x-22,py(y));c.closePath();c.stroke();c.beginPath();c.moveTo(x+22,py(y));c.quadraticCurveTo(x+45,py(y-10),x+56,py(y));c.quadraticCurveTo(x+45,py(y+10),x+22,py(y));c.stroke()}return cv}
let active=3,angle=0,target=0,auto=true,drag=null,renderer,scene,camera,mesh,material,shadow,webgl=false,last=0;
let transition=null,requested=3,lift=0,portal=[],currentTexture=null,portalGlow=0;
let scale=1,tilt=0,side=0,depth=0,ripple=0,sparkles=null,clock=0,requestedDir=1;
const stage=$('stage'),viewer=$('viewer');
const reduce=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce)auto=false;
const smoothStep=t=>t*t*(3-2*t);
const easeIn=t=>t*t*t;
const easeOut=t=>1-Math.pow(1-t,3);
const sineEase=t=>.5-.5*Math.cos(Math.PI*t);
const clamp01=n=>Math.max(0,Math.min(1,n));
function bumpTexture(p){const cv=canvas(1024,550),c=cv.getContext('2d'),py=y=>(y-Y0)/YH*550;c.fillStyle='#808080';c.fillRect(0,0,1024,550);if(p.kind==='std'){for(let x=0;x<1024;x+=9){const g=c.createLinearGradient(x,0,x+9,0);g.addColorStop(0,'#555');g.addColorStop(.5,'#c3c3c3');g.addColorStop(1,'#555');c.fillStyle=g;c.fillRect(x,py(181),9,py(203)-py(181))}}c.strokeStyle='#b5b5b5';c.lineWidth=1.5;for(const y of [365,489])for(let x=0;x<1024;x+=38){c.beginPath();c.moveTo(x,py(y-6));c.lineTo(x+9,py(y));c.lineTo(x,py(y+6));c.lineTo(x-9,py(y));c.closePath();c.stroke()}c.fillStyle='#919191';c.fillRect(0,py(377.5),1024,py(478)-py(377.5));return cv}
function fallbackDraw(){const cv=$('fallback'),rect=viewer.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);const w=Math.round(rect.width*d),h=Math.round(rect.height*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const c=cv.getContext('2d'),s=Math.min(h*.76/369,w*.50/108),floor=h*.85;c.clearRect(0,0,w,h);
 c.save();c.translate(w/2,floor);c.strokeStyle=products[active].light;c.lineWidth=1.2*d;for(let i=0;i<3;i++){const r=1+ripple*(.27+i*.13);c.globalAlpha=(.58-i*.11)*(1-ripple*.38)+portalGlow*.16;c.beginPath();c.ellipse(0,0,s*(60+i*19)*r,s*(11+i*4)*r,0,0,Math.PI*2);c.stroke()}if(portalGlow>0.01){c.fillStyle=products[active].light;for(let i=0;i<18;i++){const a=i*Math.PI*2/18+clock*1.7;const rr=(58+ripple*25+i%3*6)*s;const y=Math.sin(a)*rr*.20-portalGlow*(12+i%5*11)*s;c.globalAlpha=portalGlow*(.35+.3*Math.sin(i*2+clock*3));c.beginPath();c.arc(Math.cos(a)*rr,y,(1+i%3*.3)*d,0,Math.PI*2);c.fill()}}c.restore();
 c.save();c.beginPath();c.rect(0,0,w,floor);c.clip();c.translate(w/2+side*100*s,floor-lift*100*s);c.rotate(tilt);c.scale(s*scale,s*scale);c.translate(0,-369);const p=products[active],prof=PROFILE[p.kind];c.beginPath();prof.forEach(([y,r],i)=>i?c.lineTo(r,y-Y0):c.moveTo(r,y-Y0));[...prof].reverse().forEach(([y,r])=>c.lineTo(-r,y-Y0));c.closePath();c.clip();const tx=currentTexture||texture(p);const start=((.5+angle/(2*Math.PI))%1+1)%1;const center=(1-start)*W,off=center-W/4;c.fillStyle=p.drink;c.fillRect(-55,0,110,369);for(let k=-1;k<=1;k++)c.drawImage(tx,-53+(k*W-off)*106/(W/2),0,W*106/(W/2),369);const gr=c.createLinearGradient(-53,0,53,0);gr.addColorStop(0,'#0009');gr.addColorStop(.16,'#fff2');gr.addColorStop(.33,'#fff0');gr.addColorStop(.65,'#0000');gr.addColorStop(1,'#0009');c.fillStyle=gr;c.fillRect(-53,0,106,369);c.restore()}
function init3d(){if(!alive)return;try{
 renderer=new THREE.WebGLRenderer({canvas:stage,antialias:true,alpha:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2.5));renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.NoToneMapping;renderer.localClippingEnabled=true;
 scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(31,1,.1,50);camera.position.set(0,3.15,9.6);camera.lookAt(0,1.76,0);
 scene.add(new THREE.HemisphereLight(0xfaf5ed,0x515568,.6));
 function light(color,i,x,y,z){const l=new THREE.DirectionalLight(color,i);l.position.set(x,y,z);scene.add(l)}light(0xffffff,.65,-3,6,5);light(0xe1ebff,.20,4,2,2);light(0xffffff,.30,2,3,-5);
 // Phong retains the actual label hues and avoids the old blown-out white highlights.
 material=new THREE.MeshPhongMaterial({color:0xffffff,shininess:62,specular:0x454545,bumpScale:.010,clippingPlanes:[new THREE.Plane(new THREE.Vector3(0,1,0),0)],clipShadows:true});
 mesh=new THREE.Mesh(GEO.std,material);scene.add(mesh);
 const plane=new THREE.Mesh(new THREE.CircleGeometry(.67,96),new THREE.MeshBasicMaterial({color:0x070d17,transparent:true,opacity:.83}));plane.rotation.x=-Math.PI/2;plane.position.y=-.024;scene.add(plane);
 for(let i=0;i<3;i++){const radius=.74+i*.20, ring=new THREE.Mesh(new THREE.RingGeometry(radius,radius+(i===0?.025:.011),128),new THREE.MeshBasicMaterial({color:products[active].light,transparent:true,opacity:.6,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=-.015-i*.001;scene.add(ring);portal.push(ring)}
 const sc=canvas(256,256),cx=sc.getContext('2d'),gr=cx.createRadialGradient(128,128,8,128,128,128);gr.addColorStop(0,'rgba(255,255,255,.40)');gr.addColorStop(.25,'rgba(255,255,255,.24)');gr.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=gr;cx.fillRect(0,0,256,256);shadow=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sc),color:products[active].color,transparent:true,opacity:.7,depthWrite:false,blending:THREE.AdditiveBlending}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-.04;scene.add(shadow);
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(32*3),3));sparkles=new THREE.Points(pg,new THREE.PointsMaterial({color:products[active].light,size:.035,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true}));scene.add(sparkles);webgl=true;
 }catch(e){console.warn('3D unavailable; using fallback',e);stage.style.visibility='hidden';$('fallback').classList.add('show');webgl=false}
 updateTexture();resize();$('loading').hidden=true;(alive&&(raf=requestAnimationFrame(tick)));
}
function resize(){const {width:w,height:h}=viewer.getBoundingClientRect();if(webgl){renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w/h<.9?35:31;camera.position.z=w/h<.9?8.4:9.6;camera.lookAt(0,1.76,0);camera.updateProjectionMatrix()}else fallbackDraw()}
function updateTexture(){const p=products[active];currentTexture=texture(p);if(webgl){if(material.map)material.map.dispose();if(material.bumpMap)material.bumpMap.dispose();material.map=new THREE.CanvasTexture(currentTexture);material.map.encoding=THREE.sRGBEncoding;material.map.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy());material.bumpMap=new THREE.CanvasTexture(bumpTexture(p));material.needsUpdate=true;mesh.geometry=GEO[p.kind];portal.forEach(r=>r.material.color.set(p.light));shadow.material.color.set(p.color);if(sparkles)sparkles.material.color.set(p.light)}else fallbackDraw()}
function swapProduct(i){active=i;ui();updateTexture();const copy=document.querySelector('.copy');if(copy){copy.classList.remove('swap-out','swap-in');void copy.offsetWidth;copy.classList.add('swap-in')}}
function beginTransition(i,dir){
 if(i===active)return;requested=i;requestedDir=dir;drag=null;
 transition={to:i,dir,phase:'out',elapsed:0,fromAngle:angle};
 const copy=document.querySelector('.copy');if(copy){copy.classList.remove('swap-in','swap-out');void copy.offsetWidth;copy.classList.add('swap-out')}
}
function resetPose(){lift=0;scale=1;tilt=0;side=0;depth=0;portalGlow=0;ripple=0}
function updateMotion(dt){
 clock+=dt;
 if(transition){
  const tr=transition;tr.elapsed+=dt;const u=clamp01(tr.elapsed/(tr.phase==='out'?.78:tr.phase==='hold'?.08:1.05));
  if(tr.phase==='out'){
   // The base stays visually attached to the portal while the whole bottle corkscrews smaller.
   const e=sineEase(u),arc=Math.sin(Math.PI*e);
   scale=1-.965*e;lift=.12*arc-.42*e;side=tr.dir*.36*arc;depth=-.16*arc;tilt=tr.dir*.20*arc;
   angle=tr.fromAngle+tr.dir*Math.PI*2*e;portalGlow=smoothStep(u);ripple=sineEase(u);
   if(u>=1){scale=.035;lift=-.42;side=depth=tilt=0;tr.phase='hold';tr.elapsed=0}
  }else if(tr.phase==='hold'){
   scale=.035;lift=-.42;portalGlow=1;ripple=1;
   if(u>=1){swapProduct(tr.to);tr.phase='in';tr.elapsed=0;tr.fromAngle=-tr.dir*Math.PI*2;angle=tr.fromAngle;target=0}
  }else{
   // One seamless spin, an arcing reveal, followed by a gentle, restrained settle.
   const e=sineEase(u),arc=Math.sin(Math.PI*e),settle=Math.sin(Math.PI*clamp01((u-.72)/.28))*.029;
   scale=.035+.965*e+settle;lift=-.42*(1-e)+.14*arc;side=-tr.dir*.36*arc;depth=-.16*arc;tilt=-tr.dir*.20*arc;
   angle=tr.fromAngle*(1-e);portalGlow=Math.pow(1-u,1.4);ripple=1-u;
   if(u>=1){resetPose();angle=0;target=0;transition=null;if(requested!==active)beginTransition(requested,requestedDir)}
  }
 }else{resetPose();if(auto&&!drag)target+=dt*.56;angle+=(target-angle)*Math.min(1,dt*10)}
 $('flash').style.opacity=String(portalGlow*.56);
}
function tick(ms){
 const dt=last?Math.min(Math.max((ms-last)/1000,0),.07):0;last=ms;updateMotion(dt);
 if(webgl){
  mesh.position.set(side,lift,depth);mesh.rotation.set(0,angle,tilt,'ZXY');mesh.scale.setScalar(scale);
  for(let i=0;i<portal.length;i++){portal[i].scale.setScalar(1+ripple*(.28+i*.12));portal[i].material.opacity=(.56-i*.13)*(1-ripple*.35)+portalGlow*.19}
  shadow.material.opacity=.35+portalGlow*.60;
  if(sparkles){const a=sparkles.geometry.attributes.position;for(let i=0;i<a.count;i++){const phase=i*Math.PI*2/a.count+clock*.9;const r=.7+((i%5)/5)*.54+ripple*.28;const height=.01+portalGlow*(.07+(i%7)*.062);a.setXYZ(i,Math.cos(phase)*r,height,Math.sin(phase)*r)}a.needsUpdate=true;sparkles.material.opacity=portalGlow*.62}
  renderer.render(scene,camera);
 }else fallbackDraw();
 (alive&&(raf=requestAnimationFrame(tick)))
}
const buttons=products.map((p,i)=>{const b=document.createElement('button');b.className='flavor';b.style.setProperty('--pc',p.color);b.innerHTML='<small>'+String(i+1).padStart(2,'0')+'</small><i class="dot"></i><b>'+p.name+(i===7?' · 2':'')+'</b>';b.onclick=()=>select(i);$('selector').append(b);return b});
function ui(){const p=products[active];document.body.style.setProperty('--accent',p.color);document.body.style.setProperty('--light',p.light);{const n=$('name');n.replaceChildren();const w=p.name.length>10?p.name.split(' '):[p.name];w.forEach((s,k)=>{if(k)n.append(document.createElement('br'));n.append(s)})}$('name').classList.toggle('long',p.name.length>8);$('word').textContent=p.short;$('subtitle').textContent=p.tag;$('desc').textContent=p.desc;$('index').textContent=String(active+1).padStart(2,'0');buttons.forEach((b,i)=>b.setAttribute('aria-current',String(i===active)))}
function setAngle(n){if(transition)return;auto=false;target=Math.round((angle-n)/(2*Math.PI))*2*Math.PI+n;controls(n)}
function controls(n){$('front').setAttribute('aria-pressed',String(!auto&&n===0));$('back').setAttribute('aria-pressed',String(!auto&&n===Math.PI));$('auto').setAttribute('aria-pressed',String(auto));$('auto').innerHTML=auto?'<svg class="icon" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg> Авто':'<svg class="icon" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg> Авто'}
function select(i,dir){i=(i+products.length)%products.length;const old=requested;requested=i;requestedDir=dir||(((i-old+products.length)%products.length)<=products.length/2?1:-1);if(i!==active&&!reduce){auto=true;controls(null)}if(transition)return;if(i===active)return;if(reduce){swapProduct(i);angle=target=0;return}beginTransition(i,requestedDir)}
function next(dir){select(requested+dir,dir)}
$('front').onclick=()=>setAngle(0);$('back').onclick=()=>setAngle(Math.PI);$('auto').onclick=()=>{auto=!auto;controls(null)};$('prev').onclick=()=>next(-1);$('next').onclick=()=>next(1);$('stagePrev').onclick=()=>next(-1);$('stageNext').onclick=()=>next(1);
on(viewer,'pointerdown',e=>{if(transition||e.target.closest('button'))return;drag={x:e.clientX,resume:auto};auto=false;controls(null);viewer.setPointerCapture(e.pointerId)});
on(viewer,'pointermove',e=>{if(!drag||transition)return;target+=(e.clientX-drag.x)*.015;drag.x=e.clientX});
for(const k of ['pointerup','pointercancel'])on(viewer,k,()=>{if(drag){auto=drag.resume;drag=null;controls(null)}});
on(window,'keydown',e=>{if($('dialog').open)return;if(e.key==='ArrowLeft')next(-1);if(e.key==='ArrowRight')next(1)});
$('details').onclick=()=>openDetail({index:requested,products,makeTexture:texture,makeBump:bumpTexture,geo:k=>GEO[k],onClose:i=>{if(alive&&i!==requested)select(i)}});
on(window,'resize',resize);
ui();controls(null);if(logo.complete)init3d();else{logo.addEventListener('load',init3d,{signal});logo.addEventListener('error',init3d,{signal})}
return()=>{alive=false;closeDetail();cancelAnimationFrame(raf);ac.abort();if(renderer)renderer.dispose();$('selector').replaceChildren()}
}
