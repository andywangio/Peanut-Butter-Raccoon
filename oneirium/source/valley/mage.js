import {handRig} from './hand-rig.js';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export async function meadowMage(scene) {
  const {scene:body,animations} = await new GLTFLoader().loadAsync('./mage/Mage.glb');
  scene.add(body);
  scene.add(new T.HemisphereLight(0xffefda,0xb7bed5,2.1));
  for(const name of ['Spellbook','Spellbook_open','1H_Wand'])body.getObjectByName(name).visible=false;
  body.scale.setScalar(.85);
  body.traverse(m=>{if(m.isMesh){m.castShadow=true;m.frustumCulled=false;}});
  const staff=body.getObjectByName('2H_Staff'),box=new T.Box3().setFromBufferAttribute(staff.geometry.attributes.position);
  const tip=box.getCenter(new T.Vector3());tip.y=box.max.y;
  const mixer=new T.AnimationMixer(body), actions=new Map();
  for(const a of animations)if(['Idle','Running_A','Spellcast_Shoot','Spellcasting','Jump_Idle'].includes(a.name))actions.set(a.name,mixer.clipAction(a));
  const rig=handRig(body,scene);let current,casting=0;
  return {body,rig,held:{heart:out=>rig.tip(out)?out:staff.localToWorld(out.copy(tip))},drive(s){
    body.position.set(s.x,s.y,s.z);body.rotation.y=s.yaw;
    if(s.kick>.3)casting=.38;
    const action=actions.get(s.pour||s.circle>.1?'Spellcasting':casting>0?'Spellcast_Shoot':!s.grounded?'Jump_Idle':Math.hypot(s.vx,s.vz)>.4?'Running_A':'Idle');
    if(action!==current){current?.fadeOut(.15);action.reset().fadeIn(.15).play();current=action}
  },update(dt){casting-=dt;mixer.update(dt);rig.update(dt);staff.visible=!rig.active()}};
}
