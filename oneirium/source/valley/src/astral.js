// Oneirium's interpretations of the later spellbook. All effects use game time.
import * as T from 'three';
export const astralPages=[
 ['gather','地月凝聚','#d9ad83'],['zenith','天頂烈陽','#ffbb48'],['doom','末日天蝕','#a93854'],
 ['shrine','緋紅神域','#e53646'],['gaze','雙瞳重壓','#df9cff'],['spear','天雷神槍','#92c5ff'],
 ['constellation','星座齊射','#c7b3ff'],['vermilion','朱紅連彈','#ff394a'],['nadir','天底墜擊','#4abfff']
].map(([key,name,colour])=>({key,name,colour,astral:true,sides:8}));
const tau=Math.PI*2;
export function astralMagic({scene,world,fire,ruin,fx,walker,camera,reset}) {
  const live=[];
  let shade=0, flash=0;
  const tint=new T.Color();
  const auraCanvas=document.createElement('canvas');auraCanvas.width=auraCanvas.height=128;
  const paint=auraCanvas.getContext('2d'), gradient=paint.createRadialGradient(64,64,0,64,64,64);
  gradient.addColorStop(0,'#fff');gradient.addColorStop(.21,'rgba(255,255,255,.82)');gradient.addColorStop(.48,'rgba(255,255,255,.22)');gradient.addColorStop(1,'rgba(255,255,255,0)');
  paint.fillStyle=gradient;paint.fillRect(0,0,128,128);
  const auraMap=new T.CanvasTexture(auraCanvas);
  const flare=(group,color,size)=>{const a=new T.Sprite(new T.SpriteMaterial({map:auraMap,color,transparent:true,opacity:.8,depthWrite:false,blending:T.AdditiveBlending}));a.scale.setScalar(size);group.add(a);return a};
  let charging=null,was=false,shots=0,rest=0;
  const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const orb=new T.SphereGeometry(1,32,20),hoop=new T.TorusGeometry(1,.018,6,96);
  const rock=new T.IcosahedronGeometry(1,0),rod=new T.CylinderGeometry(1,1,1,6);
  function shape(parent,geo,col,lit=false){const m=new T.Mesh(geo,lit?new T.MeshStandardMaterial({color:col}):new T.MeshBasicMaterial({color:col,toneMapped:false}));parent.add(m);return m}
  function line(parent,a,b,width,color){const m=shape(parent,rod,color);m.position.copy(a).lerp(b,.5);m.scale.set(width,a.distanceTo(b),width);m.quaternion.setFromUnitVectors(v(0,1,0),b.clone().sub(a).normalize());return m}
  function aim(){const d=camera.getWorldDirection(v()), hit=world.aim(camera.position,d,75);const wall=ruin?.ray(camera.position,d,hit.dist);
    if(wall!=null)return camera.position.clone().addScaledVector(d,wall);
    if(!hit.none)return hit.point.clone();const p=walker.feet.clone().addScaledVector(v(d.x,0,d.z).normalize(),26);p.y=world.ground(p.x,p.z);return p}
  function remove(e){scene.remove(e.g);e.g.traverse(m=>m.material?.dispose());if(e.lifting){walker.hang=false;walker.vel.y=0}}
  function burst(p,r,c){flash=Math.max(flash,Math.min(.8,r/11));const col=new T.Color(c).toArray();ruin?.blast(p,r*1.6,2.1);if(world.digs&&world.ground(p.x,p.z)>world.water)world.dig(p.x,p.z,r*.66,r*.19);
    fire.scorch(p.x,p.z,r*.78);for(let i=0;i<100;i++){const a=i*2.399,s=r*(.5+Math.random()*1.8);fx.spawn({kind:i%5===0?2:1,x:p.x,y:p.y+.5,z:p.z,vx:Math.cos(a)*s,vy:1+Math.random()*r,vz:Math.sin(a)*s,life:.45+Math.random(),size:i%5===0?[1,3]:[.16,.025],colour:i%5===0?[.51,.45,.4]:col,grav:-9,drag:.5})}}
  function start(spell){const g=new T.Group();scene.add(g);let p=aim();g.position.copy(p);
    const e={g,p,key:spell.key,c:spell.colour,t:0,age:0,free:false,power:0,beat:-1,pieces:[],base:walker.feet.clone(),lifting:false,mark:null};
    const ring=(r,y=0)=>{const a=shape(g,hoop,e.c);a.position.y=y;a.rotation.x=Math.PI/2;a.scale.setScalar(r);return a};
    e.mark=ring(2,.12);
    e.glow=flare(g,e.c,3);e.glow.position.y=1.1;
    // The thin inner wheel and its radial strokes mark the exact impact radius.
    const inner=shape(e.mark,hoop,e.c);inner.scale.setScalar(.85);
    for(let i=0;i<16;i++){const a=i*tau/16;line(e.mark,v(.86*Math.cos(a),.86*Math.sin(a),0),v(Math.cos(a),Math.sin(a),0),.009,e.c)}
    if(['gather','zenith','doom','vermilion'].includes(e.key)){
      e.core=shape(g,orb,e.key==='doom'?0x0a0015:e.key==='gather'?0x514258:e.c,e.key==='gather');
      if(e.key!=='gather')flare(e.core,e.c,4.8);
      for(let i=0;i<3;i++){const a=shape(e.core,hoop,e.c);a.scale.setScalar(1.23+i*.18);a.rotation.set(i*.75,.6+i*.3,.4)}
      if(e.key==='gather')for(let i=0;i<36;i++)e.pieces.push(shape(g,rock,0x756950,true));
    }else if(e.key==='gaze'){
      for(const s of [-1,1]){const eye=shape(g,orb,0xfaced9);eye.position.set(s*2.8,8,0);eye.scale.set(2.2,.83,.5);const pupil=shape(eye,orb,0x40124f);pupil.scale.set(.29,.83,.6);pupil.position.z=.86;e.pieces.push(eye)}
      g.rotation.y=walker.yaw+Math.PI;
    }else if(e.key==='shrine'){e.dome=shape(g,orb,0x75132b);e.dome.scale.set(11,10,11);Object.assign(e.dome.material,{transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false});for(let i=0;i<14;i++){const a=shape(g,hoop,0xff445c);a.rotation.set(i*.8,i*.51,i);a.scale.setScalar(9);e.pieces.push(a)}}
    else if(e.key==='spear'){e.bolt=new T.Group();g.add(e.bolt);let prev=v(0,26,0);for(let i=1;i<=16;i++){const b=v((Math.random()-.5)*1.6,26-i*1.62,(Math.random()-.5)*1.6);line(e.bolt,prev,b,.15,e.c);line(e.bolt,prev,b,.055,0xffffff);if(i%3===0)line(e.bolt,b,b.clone().add(v(2,2,1)),.06,e.c);prev=b}}
    else for(let i=0;i<(e.key==='nadir'?5:15);i++){const a=ring(e.key==='nadir'?2.9:.65);e.pieces.push(a)}
    live.push(e);while(live.length>7)remove(live.shift());return e;
  }
  function release(e){e.free=true;e.age=0;e.power=Math.min(1,e.t/2.1);if(e.key==='vermilion')shots++;if(e.lifting){walker.hang=false;walker.vel.y=0}
    e.origin=e.core?e.core.position.clone():v();e.destination=aim();if(e.lifting)e.air=walker.feet.clone();}
  function step(e,dt){
    const t=e.t+=dt;if(e.free)e.age+=dt;const s=e.free?e.power:Math.min(1,t/2.1),a=e.age,k=e.key;
    if(!e.free && !['nadir','zenith'].includes(k)){e.p.copy(aim());e.g.position.copy(e.p)}
    const target=e.p,rad=3+s*8;e.mark.scale.setScalar(rad*(1+.025*Math.sin(t*7)));
    e.glow.scale.setScalar((e.free?9:4)*(1+.15*Math.sin(t*5)));
    const darkness=({doom:.95,shrine:.88,nadir:.65,zenith:.48,gather:.7,gaze:.46,spear:.45}[k]??.22)*Math.min(1,t*2)*Math.max(0,1-a*.47);
    if(darkness>shade){shade=darkness;tint.set(e.c)}
    if(!e.free && (k==='gather'||k==='nadir'||k==='zenith')){
      for(let i=0;i<3;i++){const a0=Math.random()*tau,r=5+Math.random()*9;fx.spawn({kind:1,x:target.x+Math.cos(a0)*r,y:target.y+Math.random()*4,z:target.z+Math.sin(a0)*r,vx:-Math.cos(a0)*r,vy:9,vz:-Math.sin(a0)*r,life:.8,size:[.16,.025],colour:new T.Color(e.c).toArray()})}
    }
    if(k==='gather'||k==='zenith'||k==='doom'||k==='vermilion'){
      const h=k==='doom'?22:k==='vermilion'?2:12+8*s,scale=k==='vermilion'?.4:k==='doom'?8:2+4*s;
      e.core.position.y=e.free?h*(1-Math.min(1,a/.85)**2):h;e.core.scale.setScalar(scale*(.76+.24*Math.min(1,t*3)));e.core.rotation.y=t;
      if(k==='zenith'){const f=e.free?Math.min(1,a/.85):0;e.core.position.x=(e.base.x-target.x)*(1-f);e.core.position.z=(e.base.z-target.z)*(1-f);e.core.position.y+=e.free?Math.sin(f*Math.PI)*6:Math.min(15,t*7)}
      if(k==='vermilion'){const from=e.base.clone().sub(target).add(v(0,1.45,0));e.core.position.copy(from).multiplyScalar(1-Math.min(1,a/.24));}
      if(k==='gather')e.pieces.forEach((p,i)=>{const f=(i/36+t*.55)%1,r=(1-f)*12;p.position.set(Math.sin(i+t)*r,f*h,Math.cos(i+t)*r);p.scale.setScalar(.2+f*.65)});
      if(k==='zenith'&&!e.free){e.lifting=true;walker.hang=true;walker.feet.y=e.base.y+Math.min(17,t*7)}
      if(e.free&&a>=(k==='vermilion'?.24:.85)&&e.beat<0){e.beat=0;burst(target,k==='vermilion'?(shots%11===0?8:2.5):k==='doom'?17:rad,e.c);if(k==='doom')fire.ignite(target.x,target.z,10,.5);if(k==='zenith')fire.ignite(target.x,target.z,rad*.7,.6);e.core.visible=false}
    }else if(k==='gaze'||k==='shrine'){
      const beat=Math.floor(t*(k==='gaze'?1.5:4));if(beat!==e.beat){e.beat=beat;const p=target.clone();if(k==='shrine'){p.x+=Math.sin(t*8)*5;p.z+=Math.cos(t*7)*5}p.y=world.ground(p.x,p.z);burst(p,k==='gaze'?3.8:2.3,e.c)}
      e.pieces.forEach((p,i)=>{if(k==='gaze')p.scale.y=.25+.7*Math.abs(Math.sin(t*4));else{p.rotation.z=t*(i%2?1:-1)+i;p.visible=(Math.floor(t*9)+i)%4===0}});
    }else if(k==='spear'){e.bolt.position.y=e.free?Math.max(0,9-a*38):9; e.bolt.scale.setScalar(.42+.58*s);if(e.free&&a>.23&&e.beat<0){e.beat=1;burst(target,rad,e.c)}}
    else if(k==='constellation'){e.pieces.forEach((p,i)=>{const f=e.free?Math.min(1,Math.max(0,(a-i*.035)/.52)):0;const ang=i*2.399;p.position.set(Math.cos(ang)*(4+Math.sin(f*Math.PI)*4)*(1-f),(3+Math.sin(ang)*2)*(1-f),Math.sin(ang)*(1-f)*4);p.rotation.x=t+i;p.visible=i<4+s*11&&f<1;if(f===1&&!p.userData.hit&&i<4+s*11){p.userData.hit=true;burst(target,.9,e.c)}})}
    else if(k==='nadir'){e.lifting=true;walker.hang=true;if(!e.free){walker.feet.y=e.base.y+Math.min(32,t*15)}else{walker.feet.copy(e.air).lerp(target,Math.min(1,a/.65)**2);if(a>=.65&&e.beat<0){e.beat=1;burst(target,rad*1.3,e.c);walker.feet.y=world.ground(target.x,target.z);walker.hang=false;e.lifting=false}}
      e.pieces.forEach((p,i)=>{p.position.y=2+i*4;p.scale.setScalar(1.5+i*.38);p.visible=!(e.free&&a>.66)})}
    if(e.free&&a>.1){e.mark.scale.setScalar(rad*(1+a*1.4));e.mark.material.transparent=true;e.mark.material.opacity=Math.max(0,1-a*.65)}
    return e.free&&a>(k==='doom'?2.7:k==='shrine'?2.2:k==='constellation'?1.4:1.55)
  }
  return {get shade(){return shade},get flash(){return flash},get tint(){return tint},input(spell,down){if(charging&&(!down||charging.key!==spell.key)){release(charging);charging=null}
    if(spell.astral&&down&&!was&&rest<=0){charging=start(spell);if(spell.key==='vermilion'&&shots%11===10)rest=2.5}
    was=down;},update(dt){shade=0;flash=Math.max(0,flash-dt*3);rest=Math.max(0,rest-dt);for(let i=live.length-1;i>=0;i--){const e=live[i];if(step(e,dt)){remove(e);live.splice(i,1);if(e.key==='doom'){reset();break}}}},clear(){live.splice(0).forEach(remove);charging=null;was=false;rest=0;shots=0}};
}
