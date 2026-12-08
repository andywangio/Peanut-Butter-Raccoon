import * as T from 'three';
export const dreamPages=['潮汐泉', '銀河雨', '鏡蓮', '月輪', '沙漏星環', '琥珀花', '浮石階', '蝶夢', '引星門', '鳴晶林'].map((name,i)=>({name,key:'dream'+i,dream:i,colour:['#99e4df','#ffd8a1','#dac5ff'][i%3],sides:6}));
export function dreamGarden({scene,world,fire,walker}){
const floor=world.ground;
const player={position:walker.feet,get rotation(){return {y:walker.yaw}}};
const mesh=(g,c,lit=true)=>new T.Mesh(g,lit?new T.MeshStandardMaterial({color:c,roughness:.65}):new T.MeshBasicMaterial({color:c}));
const ring=(r,c)=>mesh(new T.TorusGeometry(r,.025,6,80),c,false);
const palette=[0x8de4e4,0xffddb5,0xc0e6fc,0xc8dafa,0xffcf88,0xffc694,0xc9b3d4,0xf5a7d2,0xdfb2ff,0xb9a7ff];

const live=[];
function remove(e){scene.remove(e.g);e.g.traverse((m)=>{m.geometry?.dispose();m.material?.dispose()})}
function castSpell(id,power){const g=new T.Group();g.position.copy(player.position);g.position.x+=Math.sin(player.rotation.y)*5;g.position.z+=Math.cos(player.rotation.y)*5;g.position.y=floor(g.position.x,g.position.z);scene.add(g);
if(id===0||id===2){fire.quench(g.position.x,g.position.z,4);world.mark(g.position.x,g.position.z,4,1,.75)}
if(id===5||id===7){fire.regrow(g.position.x,g.position.z,6,1);world.mark(g.position.x,g.position.z,6,3,.8)}
let size=1+power*.18;g.scale.setScalar(size);
const e={id,g,age:0,life:[5,5,120,4,8,120,60,10,30,120][id],size,used:false};live.push(e);if(live.length>32)remove(live.shift());
const c=palette[id];function part(obj,x=0,y=0,z=0){obj.position.set(x,y,z);g.add(obj);return obj}
const sigil=part(ring(.95,c),0,.09);sigil.rotation.x=Math.PI/2;
if(id===0||id===1||id===4){for(let i=0;i<60;i++){let p=part(mesh(new T.OctahedronGeometry(.075+(i%4)*.018),c,false));if(id===1)p.scale.y=3}}
if(id===2){for(let i=0;i<14;i++){let a=i*2.4,r=i<8?.65:.33,p=part(mesh(new T.OctahedronGeometry(1),i%2?c:0xedb3d8),Math.sin(a)*r,.45,Math.cos(a)*r);p.scale.set(.32,.68,.22);p.rotation.set(Math.cos(a)*.75,a,0)}}
if(id===3){for(let i=0;i<3;i++){let p=part(ring(1,c),0,.25+i*.12);p.rotation.x=Math.PI/2}}
if(id===5){part(mesh(new T.CylinderGeometry(.13,.22,1.8,7),0x92687a),0,.9);for(let i=0;i<15;i++){let a=i*2.4,r=.7+.3*Math.sin(i);let p=part(mesh(new T.IcosahedronGeometry(.47,0),i%2?c:0xec9aa4),Math.sin(a)*r,1.7+(i%4)*.31,Math.cos(a)*r);p.scale.y=.7}}
if(id===6){for(let i=0;i<7;i++){let p=part(mesh(new T.IcosahedronGeometry(1,0),c),Math.sin(i*.65)*.6,.3+i*.3,-i*.85);p.scale.set(.9,.24,.63)}}
if(id===7){for(let i=0;i<13;i++){let b=new T.Group();for(let s of [-1,1]){let w=mesh(new T.OctahedronGeometry(1),i%2?c:0xffe6bb,false);w.position.x=s*.13;w.scale.set(.18,.15,.035);w.rotation.z=s*.48;b.add(w)}part(b)}}
if(id===8){for(let i=0;i<3;i++){let p=part(ring(1.1+i*.12,c),0,1.42);p.rotation.y=i*.22}}
if(id===9){for(let i=0;i<11;i++){let a=i*2.4,r=.4+i*.13;let p=part(mesh(new T.OctahedronGeometry(1),i%2?c:0x9de3d5),Math.sin(a)*r,.65,Math.cos(a)*r);p.scale.set(.25,.65+i%3*.25,.3);p.rotation.z=Math.sin(i)*.27}}}
function tickSpells(dt){for(let j=live.length-1;j>=0;j--){let e=live[j];e.age+=dt;let t=e.age;if(t>e.life){remove(e);live.splice(j,1);continue}e.g.scale.setScalar(e.size*Math.min(1,.05+t*3,(e.life-t)*3));e.g.children[0].scale.setScalar(1+Math.sin(3*t)*.08);
e.g.children.slice(1).forEach((p,i)=>{let a=i*2.399+t,f=(i/60+t*.52)%1;switch(e.id){case 0:p.position.set(Math.sin(a+f*6)*(.25+f),3.7*Math.sin(f*Math.PI),Math.cos(a+f*6)*(.25+f));break;case 1:p.position.set(Math.sin(i*42)*3+f,5*(1-f),Math.cos(i*13)*2);break;case 3:p.scale.setScalar(.2+((t+i*.42)%1.3)*2.8);break;case 4:{let y=i/59*3.4;p.position.set(Math.sin(a*2)*Math.abs(y-1.7)*.7,y,Math.cos(a*2)*Math.abs(y-1.7)*.7);break}case 6:p.position.y=.35+i*.28+Math.sin(t*2+i)*.15;break;case 7:p.position.set(Math.sin(a)*1.8,1.2+Math.sin(a*2)*.7,Math.cos(a)*1.5);p.rotation.y=-a;p.scale.x=.65+.35*Math.sin(t*15+i);break;case 8:p.rotation.y=Math.sin(t+i)*.3;break}});
if(e.id===8&&!e.used&&Math.hypot(e.g.position.x-player.position.x,e.g.position.z-player.position.z)<1.1){e.used=true;walker.place(-e.g.position.x,-e.g.position.z,walker.yaw)}}}

let held=false;const found=new Set();
return {input(spell,down){if(spell.dream!==undefined&&down&&!held){found.add(spell.dream);castSpell(spell.dream,[3,6,10].filter(n=>found.size>=n).length)}held=down},update:tickSpells,clear(){live.splice(0).forEach(remove);held=false}};
}
