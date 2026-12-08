import * as T from 'three';
const v=()=>new T.Vector3(), q=()=>new T.Quaternion(), clamp=T.MathUtils.clamp;
const chains=[[0,1,2,3,4],[0,5,6,7,8],[0,9,10,11,12],[0,13,14,15,16],[0,17,18,19,20]];

// Solve against the animated skeleton each frame. MediaPipe reports a wrist and
// fingers but no elbow; an outward elbow pole supplies the missing joint.
export function handRig(body,scene){
  const bones=Object.fromEntries(body.children.length?collect():[]);
  function collect(){const found=[];body.traverse(n=>{if(n.isBone)found.push([n.name.replace(/[._]/g,'').toLowerCase(),n])});return found}
  const sides=['Left','Right'].map((side,i)=>{
    const suffix=i?'r':'l',material=new T.MeshBasicMaterial({color:i?0xffbe83:0x8bf5e9,transparent:true,opacity:.84});
    const group=new T.Group();scene.add(group);group.visible=false;
    const dots=Array.from({length:21},(_,j)=>{const m=new T.Mesh(new T.SphereGeometry(j%4===0?.014:.009,8,6),material);group.add(m);return m});
    const links=chains.flatMap(chain=>chain.slice(1).map((b,j)=>{const m=new T.Mesh(new T.CylinderGeometry(.007,.009,1,6),material);group.add(m);return {a:chain[j],b,m}}));
    const s={side,upper:bones['upperarm'+suffix],lower:bones['lowerarm'+suffix],hand:bones['hand'+suffix],slot:bones['handslot'+suffix],group,dots,links,points:null,last:0,weight:0,target:v(),tip:v(),palm:v()};
    if(!s.upper||!s.lower||!s.hand)throw Error('Missing mage arm bones: '+side);return s;
  });
  const linkData=new Float32Array(33*3),geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.BufferAttribute(linkData,3));
  const bridge=new T.Line(geometry,new T.LineBasicMaterial({color:0xffe6aa,transparent:true,opacity:.8}));
  bridge.visible=false;bridge.frustumCulled=false;scene.add(bridge);
  const point=(bone)=>bone.getWorldPosition(v());
  function turn(bone,child,goal,w){const origin=point(bone),axis=point(child).sub(origin).normalize(),toward=goal.clone().sub(origin).normalize();
    const dest=q().setFromUnitVectors(axis,toward).multiply(bone.getWorldQuaternion(q())).premultiply(bone.parent.getWorldQuaternion(q()).invert());
    bone.quaternion.slerp(dest,w);bone.updateWorldMatrix(false,true)}
  function track(frames){for(const s of sides){const f=frames.find(f=>f.side===s.side);s.points=f?.points||null;if(f)s.last=performance.now()}}
  function update(dt){
    body.updateWorldMatrix(true,true);
    for(const s of sides){
      const on=s.points&&performance.now()-s.last<450;
      s.weight=T.MathUtils.damp(s.weight,on?1:0,14,dt);s.group.visible=Boolean(on);
      if(!on)continue;
      const p=s.points, wrist=p[0],root=point(s.upper),elbow=point(s.lower),hand=point(s.hand);
      const a=root.distanceTo(elbow),b=elbow.distanceTo(hand),sign=s.side==='Left'?1:-1;
      const span=Math.max(.035,Math.hypot(wrist.x-p[9].x,wrist.y-p[9].y));
      const local=new T.Vector3((wrist.x-.5)*1.3,1.14+(.53-wrist.y)*1.5,.18+clamp(span*1.65,.06,.36));
      const dest=body.localToWorld(local);if(s.weight<.2)s.target.copy(dest);else s.target.lerp(dest,1-Math.exp(-dt*20));
      const ray=s.target.clone().sub(root),d=clamp(ray.length(),Math.abs(a-b)+.001,a+b-.001);ray.normalize();
      const pole=new T.Vector3(sign,-.7,-.3).applyQuaternion(body.getWorldQuaternion(q()));pole.addScaledVector(ray,-ray.dot(pole)).normalize();
      const projection=(a*a-b*b+d*d)/(2*d);const elbowGoal=root.clone().addScaledVector(ray,projection).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-projection*projection)));
      turn(s.upper,s.lower,elbowGoal,s.weight);turn(s.lower,s.hand,root.clone().addScaledVector(ray,d),s.weight);
      const base=point(s.hand),rotation=body.getWorldQuaternion(q()),scale=.115/span;
      for(let j=0;j<21;j++){const h=p[j];s.dots[j].position.set((h.x-wrist.x)*scale,-(h.y-wrist.y)*scale,-(h.z-wrist.z)*scale).applyQuaternion(rotation).add(base)}
      if(s.slot)turn(s.hand,s.slot,s.dots[9].position,s.weight);
      s.tip.copy(s.dots[8].position);s.palm.copy(s.dots[9].position);
      for(const {a,b,m} of s.links){const u=s.dots[a].position,z=s.dots[b].position,delta=z.clone().sub(u);m.position.copy(u).lerp(z,.5);m.scale.y=delta.length();m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize())}
    }
  }
  function animate(dt){
    update(dt);bridge.visible=sides.every(s=>s.group.visible);
    if(!bridge.visible)return;
    const t=performance.now()*.004;
    for(let i=0;i<33;i++){const f=i/32,wave=.026*Math.sin(f*Math.PI);
      const p=sides[0].palm.clone().lerp(sides[1].palm,f);
      p.y+=Math.sin(t+f*16)*wave;p.z+=Math.cos(t+f*16)*wave;p.toArray(linkData,i*3)}
    geometry.attributes.position.needsUpdate=true;
  }
  return {track,update:animate,active:()=>sides.some(s=>s.group.visible),tip(out){const active=sides.filter(s=>s.group.visible);if(!active.length)return false;out.copy(active[0].tip);if(active.length===2)out.lerp(active[1].tip,.5);return true}};
}
