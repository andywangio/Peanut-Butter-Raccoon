import{S as x,s as k,c as M,a as E,p as j,b as _,d as S,e as w,f as q,g as G,h as R,i as I}from"./sdf-broadphase-BKgSICpq.js";import{as as L,P as z,at as U}from"./voxel-sxp7BP1q.js";import{a as W,R as H}from"./raycast-DASHActj.js";const $=(v=x)=>`
struct Point { x: vec4f, normal: vec4f, anchorA: vec4f, anchorB: vec4f, flags: vec4u, ellipsoidA: vec4f, ellipsoidB: vec4f }
struct Result { identity: vec4u, stats: vec4u, points: array<Point,${v}> }
@group(0) @binding(0) var<storage,read> source: array<Result>;
@group(0) @binding(1) var<storage,read_write> destination: array<Result>;
@group(0) @binding(2) var<storage,read> retained: array<u32>;
@compute @workgroup_size(64) fn copyHistory(@builtin(global_invocation_id) gid:vec3u) {
  let i=gid.x; if(i>=arrayLength(&destination)) { return; }
  destination[i].identity=vec4u(0xffffffffu,0xffffffffu,0xffffffffu,0u);
  if(i>=arrayLength(&source)) { return; }
  let p=source[i].identity;
  if(p.x>=arrayLength(&retained)||p.y>=arrayLength(&retained)) { return; }
  if(retained[p.x]!=0u&&retained[p.y]!=0u) { destination[i]=source[i]; }
}
`,O=(v=x,e=!1)=>`
fn meshPlaneContacts(pair: vec4u) -> bool {
  if(params.distances.w==0.0) { return false; }
  let fixedA=bodyA.velocity.w!=0.0 && atlas[bodyHeader(bodyA)].x==0u;
  let fixedB=bodyB.velocity.w!=0.0 && atlas[bodyHeader(bodyB)].x==0u;
  if(!fixedA && !fixedB) { return false; }
  var mesh=bodyA; var plane=bodyB;
  if(fixedA) { mesh=bodyB; plane=bodyA; }
  let h=bodyHeader(mesh); let header=atlas[h]; let count=atlas[h+3u].w;
  if(mesh.velocity.w!=0.0 || count==0u) { return false; }
  let half=bitcast<vec4f>(atlas[bodyHeader(plane)+5u]).xyz;
  // Restrict the plane shortcut to a top face covering the entire moving AABB.
  // Edge/side/underside contacts must continue through the general SDF search.
  for(var i=0u;i<8u;i++) {
    let corner=vec3f(select(mesh.lo.x,mesh.hi.x,(i&1u)!=0u),select(mesh.lo.y,mesh.hi.y,(i&2u)!=0u),select(mesh.lo.z,mesh.hi.z,(i&4u)!=0u));
    let p=localPoint(plane,corner);
    if(abs(p.x)>=half.x || abs(p.z)>=half.z || p.y<=-half.y) { return false; }
  }
  let up=rot(plane.rotation,vec3f(0,1,0));
  let normal=select(-up,up,fixedA);
  var lowest=1e30; var best=0u;
  for(var i=0u;i<count;i++) {
    let p=worldPoint(mesh,bitcast<vec4f>(atlas[header.z+header.w+i]).xyz);
    let separation=(localPoint(plane,p).y-half.y)*plane.position.w;
    if(separation<lowest) { lowest=separation; best=i; }
  }
  work.stats.x+=count;
  // Supplemental safeguard only: preserve ordinary contacts and their ranking.
  if(lowest>=min(params.distances.x,0.5*params.values.w)) { return false; }
  let p=worldPoint(mesh,bitcast<vec4f>(atlas[header.z+header.w+best]).xyz);
  let separation=lowest; let projected=p-up*separation;
  var a=p; var b=projected; if(fixedA) { a=projected; b=p; }
  let id=0x40000000u+best;
  var cached=0u;
  if(params.flags.y!=0u && pair.w!=0xffffffffu && pair.w<arrayLength(&previous)) {
    // Read individual history entries; avoid a per-invocation copy of the entire contact array.
    if(all(previous[pair.w].identity.xyz==pair.xyz)) {
      for(var j=0u;j<previous[pair.w].identity.w;j++) { if(previous[pair.w].points[j].flags.z==id) { cached=1u; } }
    }
  }
  let slot=min(work.identity.w,${v-1}u);
  work.points[slot]=Point(vec4f(p,min(0.0,separation)),vec4f(normal,separation),
    vec4f(rot(bodyA.anchorRotation,invrot(bodyA.rotation,a-bodyA.position.xyz)),0),
    vec4f(rot(bodyB.anchorRotation,invrot(bodyB.rotation,b-bodyB.position.xyz)),0),vec4u(1,cached,id,0),vec4f(1,0,0,1),vec4f(0,1,0,0));
  work.identity.w=slot+1u;
  return true;
}
/** Deepest source vertex of 'mesh' (inside the pair volume) in 'other's field. */
fn meshVertexScan(mesh: Body, other: Body, side: u32, best: ptr<function,vec4f>, bestId: ptr<function,u32>) {
  let h=bodyHeader(mesh); let header=atlas[h]; let count=min(atlas[h+3u].w,0x08000000u);
  for(var i=0u;i<count;i++) {
    // Re-evaluate the selected vertex in the original scalar arithmetic context.
    // Reusing a workgroup-computed point/phi changed normals by a few ULPs on Metal.
    ${e?"if((0x40000000u|(side<<27u)|i)!=meshWitnesses[witnessSlot].info.x) { continue; }":""}
    let p=worldPoint(mesh,bitcast<vec4f>(atlas[header.z+header.w+i]).xyz);
    if(!inside(p)) { continue; }
    let s=worldField(other,p); ${e?"":"work.stats.x++;"}
    // A vanishing gradient gives no usable normal; leave that vertex to Algorithm 1.
    if(s.phi<(*best).w && dot(s.gradient,s.gradient)>=0.25) { *best=vec4f(p,s.phi); *bestId=0x40000000u|(side<<27u)|i; }
  }
}
/** Mesh-to-mesh analogue of the plane support: one exact vertex witness per pair. */
fn meshMeshContacts(pair: vec4u) -> bool {
  if(params.distances.w==0.0 || bodyA.velocity.w!=0.0 || bodyB.velocity.w!=0.0) { return false; }
  var best=vec4f(0,0,0,1e30); var id=0u;
  ${e?"work.stats.x+=meshWitnesses[witnessSlot].info.y;":""}
  meshVertexScan(bodyA,bodyB,0u,&best,&id);meshVertexScan(bodyB,bodyA,1u,&best,&id);
  if(id==0u || best.w>=min(params.distances.x,0.5*params.values.w)) { return false; }
  let p=best.xyz; let separation=best.w; let fromB=((id>>27u)&1u)!=0u;
  var a=p; var b=p; var normal: vec3f;
  // Point normals follow addPoint: na=unit(gradA), nb=-unit(gradB).
  if(fromB) { let n=unit(worldField(bodyA,p).gradient); normal=n; a=p-n*separation; }
  else { let n=unit(worldField(bodyB,p).gradient); normal=-n; b=p-n*separation; }
  var cached=0u;
  if(params.flags.y!=0u && pair.w!=0xffffffffu && pair.w<arrayLength(&previous)) {
    // Read individual history entries; avoid a per-invocation copy of the entire contact array.
    if(all(previous[pair.w].identity.xyz==pair.xyz)) {
      for(var j=0u;j<previous[pair.w].identity.w;j++) { if(previous[pair.w].points[j].flags.z==id) { cached=1u; } }
    }
  }
  let slot=min(work.identity.w,${v-1}u);
  work.points[slot]=Point(vec4f(p,min(0.0,separation)),vec4f(normal,separation),
    vec4f(rot(bodyA.anchorRotation,invrot(bodyA.rotation,a-bodyA.position.xyz)),0),
    vec4f(rot(bodyB.anchorRotation,invrot(bodyB.rotation,b-bodyB.position.xyz)),0),vec4u(1,cached,id,0),vec4f(1,0,0,1),vec4f(0,1,0,0));
  work.identity.w=slot+1u;
  return true;
}
`,N=v=>`
var<workgroup> witnessBest: array<vec4f,64>;
var<workgroup> witnessId: array<u32,64>;
var<workgroup> witnessQueries: array<u32,64>;
@compute @workgroup_size(64)
fn supplementContacts(@builtin(workgroup_id) group: vec3u,@builtin(local_invocation_index) lane: u32) {
  let slot=group.x+group.y*${v}u;
  var pair=vec4u(0xffffffffu);var eligible=false;
  if(slot<params.counts.x && params.distances.w!=0.0) {
    pair=pairs[slot];
    if(pair.x!=0xffffffffu) {
      bodyA=bodies[pair.x];bodyB=bodies[pair.y];
      let margin=vec3f(0.5*params.distances.x);
      lo=max(bodyA.lo.xyz-margin,bodyB.lo.xyz-margin);hi=min(bodyA.hi.xyz+margin,bodyB.hi.xyz+margin);
      eligible=!any(lo>hi) && bodyA.velocity.w==0.0 && bodyB.velocity.w==0.0;
    }
  }
  var best=vec4f(0,0,0,1e30);var id=0u;var queries=0u;
  if(eligible) {
    for(var side=0u;side<2u;side++) {
      var mesh=bodyA;var other=bodyB;if(side==1u) { mesh=bodyB;other=bodyA; }
      let h=bodyHeader(mesh);let header=atlas[h];let count=min(atlas[h+3u].w,0x08000000u);
      for(var i=lane;i<count;i+=64u) {
        let p=worldPoint(mesh,bitcast<vec4f>(atlas[header.z+header.w+i]).xyz);
        if(!inside(p)) { continue; }
        let s=worldField(other,p);queries++;
        if(s.phi<best.w && dot(s.gradient,s.gradient)>=0.25) { best=vec4f(p,s.phi);id=0x40000000u|(side<<27u)|i; }
      }
    }
  }
  witnessBest[lane]=best;witnessId[lane]=id;witnessQueries[lane]=queries;
  workgroupBarrier();
  for(var stride=32u;stride>0u;stride/=2u) {
    if(lane<stride) {
      let other=witnessBest[lane+stride];let otherId=witnessId[lane+stride];
      if(other.w<witnessBest[lane].w || (other.w==witnessBest[lane].w && otherId<witnessId[lane])) { witnessBest[lane]=other;witnessId[lane]=otherId; }
      witnessQueries[lane]+=witnessQueries[lane+stride];
    }
    workgroupBarrier();
  }
  if(lane==0u && slot<params.counts.x) {
    meshWitnesses[slot]=MeshWitness(witnessBest[0],vec4u(witnessId[0],witnessQueries[0],0,0));
  }
}
`,D=`
struct Sample { phi: f32, gradient: vec3f }
fn rot(q: vec4f, v: vec3f) -> vec3f { let t = 2.0 * cross(q.xyz, v); return v + q.w * t + cross(q.xyz, t); }
fn invrot(q: vec4f, v: vec3f) -> vec3f { return rot(vec4f(-q.xyz, q.w), v); }
fn unit(v: vec3f) -> vec3f { let l = length(v); if (l > 1e-12) { return v / l; } return vec3f(0,1,0); }
fn signnz(x: f32) -> f32 { return select(1.0, -1.0, x < 0.0); }
fn radial(p: vec3f, r: f32) -> vec3f { if (r > 1e-9) { return vec3f(p.x / r, 0, p.z / r); } return vec3f(1,0,0); }
fn boxField(p: vec3f, h: vec3f) -> Sample {
  let q = abs(p) - h; let outside = max(q, vec3f(0)); let d = length(outside); var g = vec3f(0);
  if (d > 0.0) { g = outside / d * vec3f(signnz(p.x), signnz(p.y), signnz(p.z)); }
  else { var axis = 2u; if (q.x > q.y) { if (q.x > q.z) { axis = 0u; } } else if (q.y > q.z) { axis = 1u; } g[axis] = signnz(p[axis]); }
  return Sample(d + min(max(q.x, max(q.y, q.z)), 0.0), g);
}
fn sphereField(p: vec3f, r: f32) -> Sample { let d = length(p); var g = vec3f(0,1,0); if (d > 1e-9) { g = p / d; } return Sample(d-r,g); }
fn cylinderField(p: vec3f, r: f32, h: f32) -> Sample {
  let radialLength = length(p.xz); let d = vec2f(radialLength-r, abs(p.y)-h); let outside = max(d,vec2f(0)); let l = length(outside); let e = radial(p,radialLength);
  var g = vec3f(0,signnz(p.y),0); if (d.x > d.y) { g = e; }
  if (l > 0.0) { g = e * (outside.x/l) + vec3f(0,signnz(p.y)*outside.y/l,0); }
  return Sample(l + min(max(d.x,d.y),0.0),g);
}
fn coneField(p: vec3f, radius: f32, h: f32) -> Sample {
  let qx = length(p.xz); let qy = p.y;
  let ca = vec2f(qx-min(qx,select(0.0,radius,qy<0.0)),abs(qy)-h); let k = vec2f(-radius,2.0*h);
  let t = clamp((qx*radius+(h-qy)*k.y)/dot(k,k),0.0,1.0); let cb = vec2f(qx,qy-h)+k*t;
  let s = select(1.0,-1.0,cb.x<0.0 && ca.y<0.0); let da=dot(ca,ca); let db=dot(cb,cb);
  var g=cb; if (da<db) { g=vec2f(ca.x,ca.y*signnz(qy)); }
  let l=length(g); if(l>1e-9) { g *= s/l; } else if(da<db) { g=vec2f(0,signnz(qy)); } else { g=normalize(vec2f(k.y,radius)); }
  return Sample(s*sqrt(min(da,db)),radial(p,qx)*g.x+vec3f(0,g.y,0));
}
fn torusField(p: vec3f, major: f32, minor: f32) -> Sample {
  let r=length(p.xz); let q=vec2f(r-major,p.y); let l=length(q); let e=radial(p,r); var g=e;
  if(l>1e-9) { g=e*(q.x/l)+vec3f(0,q.y/l,0); } return Sample(l-minor,g);
}
fn warpField(p: vec3f, h: vec3f, k: f32, kind: u32) -> Sample {
  if(kind==2u) { let s=sin(p*7.0); let c=cos(p*7.0); let b=boxField(p,h); return Sample(b.phi+k*s.x*s.y*s.z,b.gradient+7.0*k*vec3f(c.x*s.y*s.z,s.x*c.y*s.z,s.x*s.y*c.z)); }
  let angle=k*select(p.y,p.x,kind==0u); let c=cos(angle); let s=sin(angle); var q=vec3f(c*p.x-s*p.z,s*p.x+c*p.z,p.y);
  if(kind==0u) { q=vec3f(c*p.x-s*p.y,s*p.x+c*p.y,p.z); }
  let b=boxField(q,h); let g=b.gradient;
  if(kind==0u) { return Sample(b.phi,vec3f(dot(vec3f(c-k*q.y,s+k*q.x,0),g),dot(vec3f(-s,c,0),g),g.z)); }
  return Sample(b.phi,vec3f(dot(vec3f(c,s,0),g),dot(vec3f(-k*q.y,k*q.x,1),g),dot(vec3f(-s,c,0),g)));
}
fn shapeHash01(value: u32) -> f32 {
  var x=value; x=(x^(x>>16u))*0x7feb352du; x=(x^(x>>15u))*0x846ca68bu; x=x^(x>>16u); return f32(x&0xffffffu)/16777216.0;
}
fn spikePlateField(p: vec3f, primary: vec4f, secondary: vec4f) -> Sample {
  let h=primary.xyz; let count=i32(primary.w); let radius=secondary.x; let pitch=h*(2.0/primary.w);
  let ci=clamp(i32(floor((p.x+h.x)/pitch.x)),0,count-1); let cj=clamp(i32(floor((p.z+h.z)/pitch.z)),0,count-1);
  var result=boxField(p,h);
  for(var j=max(cj-1,0);j<=min(cj+1,count-1);j++) { for(var i=max(ci-1,0);i<=min(ci+1,count-1);i++) {
    let height=secondary.y+(secondary.z-secondary.y)*shapeHash01(17u*(u32(i)+u32(j)*u32(count))+11u);
    let center=vec3f(-h.x+(f32(i)+0.5)*pitch.x,h.y+0.5*height-0.5*radius,-h.z+(f32(j)+0.5)*pitch.z);
    let candidate=coneField(p-center,radius*(height+radius)/height,0.5*(height+radius));
    if(candidate.phi<result.phi) { result=candidate; }
  } }
  return result;
}
fn spikyWheelField(p: vec3f, primary: vec4f, spikes: f32) -> Sample {
  let radius=primary.x; let halfWidth=primary.y; let spikeRadius=primary.z; let spikeHeight=primary.w;
  var result=cylinderField(p,radius,halfWidth); let step=(2.0*3.1415927410125732)/spikes; let ring=halfWidth-spikeRadius;
  let nearest=i32(floor(atan2(p.z,p.x)/step+0.5));
  for(var k=nearest-1;k<=nearest+1;k++) {
    let a=f32(k)*step; let side=vec3f(-sin(a),0,cos(a)); let dir=vec3f(cos(a),0,sin(a));
    for(var j=0u;j<2u;j++) {
      let y=select(-ring,ring,j==1u); let r=p-dir*(radius+spikeHeight)-vec3f(0,y,0);
      let candidate=coneField(vec3f(dot(r,side),dot(r,dir),r.y),spikeRadius,spikeHeight);
      if(candidate.phi<result.phi) { result=Sample(candidate.phi,side*candidate.gradient.x+dir*candidate.gradient.y+vec3f(0,candidate.gradient.z,0)); }
    }
  }
  return result;
}
fn localField(h: u32, p: vec3f) -> Sample {
  let kind=atlas[h].x; let param=bitcast<vec4f>(atlas[h+5u]);
  switch(kind) {
    case 0u: { return boxField(p,param.xyz); }
    case 1u: { return sphereField(p,param.x); }
    case 2u: { return sphereField(vec3f(p.x,p.y-clamp(p.y,-param.y,param.y),p.z),param.x); }
    case 3u: { return cylinderField(p,param.x,param.y); }
    case 4u: { return coneField(p,param.x,param.y); }
    case 5u: { return torusField(p,param.x,param.y); }
    case 6u: { return warpField(p,param.xyz,param.w,atlas[h+6u].x); }
    case 8u: { return spikePlateField(p,param,bitcast<vec4f>(atlas[h+6u])); }
    case 9u: { return spikyWheelField(p,param,bitcast<vec4f>(atlas[h+6u]).x); }
    default: {
      let grid=atlas[h+1u]; let dims=grid.yzw; let origin=bitcast<vec4f>(atlas[h+7u]).xyz; let cell=bitcast<vec4f>(atlas[h+2u]).w;
      let hi=origin+vec3f(dims-vec3u(1u))*cell; let q=clamp(p,origin,hi); let coord=(q-origin)/cell;
      let base=min(vec3u(coord),dims-vec3u(2u)); let t=coord-vec3f(base); var value=vec4f(0);
      for(var i=0u;i<8u;i++) {
        let offset=vec3u(i&1u,(i>>1u)&1u,(i>>2u)&1u); let v=base+offset;
        let w=select(vec3f(1)-t,t,offset!=vec3u(0));
        value += bitcast<vec4f>(atlas[grid.x+v.x+dims.x*(v.y+dims.y*v.z)])*(w.x*w.y*w.z);
      }
      let outside=p-q; let d=length(outside); var g=value.yzw; if(d>0.0) { g=unit(g+outside/d); }
      return Sample(value.x+d,g);
    }
  }
}
fn bodyHeader(body: Body) -> u32 { return bitcast<u32>(body.omega.w); }
fn localPoint(body: Body, p: vec3f) -> vec3f { return invrot(body.rotation,p-body.position.xyz)/body.position.w+bitcast<vec4f>(atlas[bodyHeader(body)+4u]).xyz; }
fn worldPoint(body: Body, p: vec3f) -> vec3f { return body.position.xyz+rot(body.rotation,(p-bitcast<vec4f>(atlas[bodyHeader(body)+4u]).xyz)*body.position.w); }
fn worldField(body: Body, p: vec3f) -> Sample { let s=localField(bodyHeader(body),localPoint(body,p)); return Sample(s.phi*body.position.w,rot(body.rotation,s.gradient)); }
`,T=(v=x,e=0,i=!1,t=65535)=>`
struct Params { counts: vec4u, values: vec4f, distances: vec4f, flags: vec4u, opt: vec4u }
struct Body { position: vec4f, rotation: vec4f, velocity: vec4f, omega: vec4f, lo: vec4f, hi: vec4f, anchorRotation: vec4f }
struct Point { x: vec4f, normal: vec4f, anchorA: vec4f, anchorB: vec4f, flags: vec4u, ellipsoidA: vec4f, ellipsoidB: vec4f }
struct Result { identity: vec4u, stats: vec4u, points: array<Point,${v}> }
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage,read> atlas: array<vec4u>;
@group(0) @binding(2) var<storage,read> bodies: array<Body>;
@group(0) @binding(3) var<storage,read> pairs: array<vec4u>;
@group(0) @binding(4) var<storage,read> previous: array<Result>;
@group(0) @binding(5) var<storage,read_write> results: array<Result>;
${e?`@group(0) @binding(6) var<storage,read_write> worldSeeds: array<vec4f>;
var<private> seedBodyA: u32;
var<private> seedBodyB: u32;
@compute @workgroup_size(64) fn transformSeeds(@builtin(global_invocation_id) gid: vec3u) {
  let body=bodies[gid.y];let header=atlas[bodyHeader(body)];
  if(gid.x<header.w) { worldSeeds[gid.y*${e}u+gid.x]=vec4f(worldPoint(body,bitcast<vec4f>(atlas[header.z+gid.x]).xyz),0); }
}`:""}
${i?`struct MeshWitness { best: vec4f, info: vec4u }
@group(0) @binding(6) var<storage,read_write> meshWitnesses: array<MeshWitness>;
var<private> witnessSlot: u32;`:""}
var<private> work: Result;
var<private> bodyA: Body;
var<private> bodyB: Body;
var<private> lo: vec3f;
var<private> hi: vec3f;
var<private> rng: u32;
${D}
// Per-pair/step 32-bit RNG. Intentional scheduling-independent GPU policy, not
// the CPU oracle's global 64-bit PCG stream. Seed selection is tested separately.
fn hash(value: u32) -> u32 { var x=value; x=(x^(x>>16u))*0x7feb352du; x=(x^(x>>15u))*0x846ca68bu; return x^(x>>16u); }
fn randomU32() -> u32 { rng=hash(rng+0x9e3779b9u); return rng; }
fn randomFloat() -> f32 { return f32(randomU32()>>8u)/16777216.0; }
fn smoothMax(a: f32,b: f32) -> f32 { return 0.5*(a+b+sqrt((a-b)*(a-b)+params.values.y)); }
fn objective(p: vec3f) -> f32 {
  work.stats.x++; var value=smoothMax(worldField(bodyA,p).phi,worldField(bodyB,p).phi);
  for(var i=0u;i<work.identity.w;i++) { value -= params.values.z*length(p-work.points[i].x.xyz); }
  return value;
}
// Objective with its analytic gradient (collide.cpp): xyz gradient, w value. One query.
fn objectiveGradient(p: vec3f) -> vec4f {
  work.stats.x++; let a=worldField(bodyA,p); let b=worldField(bodyB,p);
  let root=sqrt((a.phi-b.phi)*(a.phi-b.phi)+params.values.y); var value=0.5*(a.phi+b.phi+root);
  // Hardmax (epsilon=0) uses the midpoint subgradient at an exact tie.
  var t=0.0; if(root>0.0) { t=(a.phi-b.phi)/root; }
  var gradient=a.gradient*(0.5*(1.0+t))+b.gradient*(0.5*(1.0-t));
  for(var i=0u;i<work.identity.w;i++) {
    let dx=p-work.points[i].x.xyz; let len=length(dx);
    value-=params.values.z*len; if(len>1e-9) { gradient-=dx*(params.values.z/len); }
  }
  return vec4f(gradient,value);
}
var<private> ellipsoidState: mat3x3f;
// Deep-cut ellipsoid method [LM24] (optimize.cpp). E is symmetric, so row/column order agrees.
fn ellipsoidMethod(seed: vec3f, initial: mat3x3f) -> vec3f {
  var x=seed; var E=initial; var best=clamp(x,lo,hi); var bestValue=3.4e38; var it=0u;
  for(;it<params.flags.x;it++) {
    var grad=vec3f(0); var value=0.0; var violation=0.0;
    for(var i=0u;i<3u;i++) {
      let below=lo[i]-x[i]; let above=x[i]-hi[i];
      if(max(below,above)>violation) { violation=max(below,above); grad=vec3f(0); grad[i]=select(-1.0,1.0,above>below); }
    }
    if(violation==0.0) {
      let r=objectiveGradient(x); value=r.w; grad=r.xyz;
      if(value<bestValue) { bestValue=value; best=x; }
      if(length(grad)<params.values.w) { break; }
    }
    let Eg=E*grad; let gEg=dot(grad,Eg);
    if(!(gEg>1e-12)) { break; }
    let s=sqrt(gEg); let a=min(select(value-bestValue,violation,violation>0.0)/s,0.5);
    let step=Eg*((1.0+3.0*a)/(4.0*s)); x-=step;
    E=(E-mat3x3f(Eg*Eg.x,Eg*Eg.y,Eg*Eg.z)*(2.0*(1.0+3.0*a)/(4.0*(1.0+a)*gEg)))*(9.0*(1.0-a*a)/8.0);
    E=(E+transpose(E))*0.5;
    if(length(step)<params.values.w) { break; }
  }
  work.stats.y+=it; ellipsoidState=E; return best;
}
// Uniform direction (maths.h onSphere): z, then the angle.
fn onSphere() -> vec3f { let z=-1.0+2.0*randomFloat(); let angle=6.2831855*randomFloat(); let r=sqrt(max(0.0,1.0-z*z)); return vec3f(r*cos(angle),r*sin(angle),z); }
// Stochastic projected gradient descent [RM51] (optimize.cpp).
fn gradientDescent(seed: vec3f) -> vec3f {
  var x=clamp(seed,lo,hi); var best=x; var bestValue=3.4e38; var it=0u; let stepSize=bitcast<f32>(params.opt.y);
  for(;it<params.flags.x;it++) {
    let r=objectiveGradient(x);
    if(r.w<bestValue) { bestValue=r.w; best=x; }
    let gradLength=length(r.xyz); if(gradLength<params.values.w) { break; }
    let decay=1.0/sqrt(f32(it+1u)); let noise=onSphere()*(0.25*decay*max(gradLength,1.0));
    let next=clamp(x-(r.xyz+noise)*(stepSize*decay),lo,hi); let converged=params.opt.z==0u && length(next-x)<params.values.w;
    x=next; if(converged) { break; }
  }
  work.stats.y+=it; return best;
}
fn optimize(seed: vec3f, step: vec3f) -> vec3f {
  var x: array<vec3f,4>; var values: array<f32,4>; x[0]=clamp(seed,lo,hi);
  for(var i=0u;i<3u;i++) { x[i+1u]=x[0]; x[i+1u][i] += select(-step[i],step[i],x[0][i]+step[i]<=hi[i]); x[i+1u]=clamp(x[i+1u],lo,hi); }
  for(var i=0u;i<4u;i++) { values[i]=objective(x[i]); }
  var iterations=0u;
  for(;iterations<params.flags.x;iterations++) {
    for(var i=1u;i<4u;i++) { var j=i; loop { if(j==0u) { break; } if(values[j]>=values[j-1u]) { break; }
      let v=values[j]; values[j]=values[j-1u]; values[j-1u]=v; let point=x[j]; x[j]=x[j-1u]; x[j-1u]=point; j--; } }
    let extent=max(length(x[1]-x[0]),max(length(x[2]-x[0]),length(x[3]-x[0])));
    if(extent<params.values.w || values[3]-values[0]<0.05*params.values.w) { break; }
    let centroid=(x[0]+x[1]+x[2])/3.0; let reflected=clamp(centroid+(centroid-x[3]),lo,hi); let fr=objective(reflected);
    if(fr<values[0]) { let expanded=clamp(centroid+2.0*(centroid-x[3]),lo,hi); let fe=objective(expanded);
      x[3]=select(reflected,expanded,fe<fr); values[3]=min(fe,fr);
    } else if(fr<values[2]) { x[3]=reflected; values[3]=fr; }
    else { let contracted=centroid+0.5*(select(x[3],reflected,fr<values[3])-centroid); let fc=objective(contracted);
      if(fc<min(fr,values[3])) { x[3]=contracted; values[3]=fc; }
      else { for(var i=1u;i<4u;i++) { x[i]=x[0]+0.5*(x[i]-x[0]); values[i]=objective(x[i]); } }
    }
  }
  work.stats.y += iterations; var best=0u; for(var i=1u;i<4u;i++) { if(values[i]<values[best]) { best=i; } } return x[best];
}
fn inside(p: vec3f) -> bool { return all(p>=lo) && all(p<=hi); }
fn seedPoint() -> vec3f {
  // Explicit draws avoid depending on constructor-argument evaluation ordering.
  let rx=randomFloat(); let ry=randomFloat(); let rz=randomFloat(); var p=lo+(hi-lo)*vec3f(rx,ry,rz); var n=0u;
  if(params.flags.z==0u) { return p; }
  for(var b=0u;b<2u;b++) {
    var body=bodyA; if(b==1u) { body=bodyB; } let header=atlas[bodyHeader(body)];
    for(var i=0u;i<header.w;i++) {
      let candidate=${e?`worldSeeds[select(seedBodyA,seedBodyB,b==1u)*${e}u+i].xyz`:"worldPoint(body,bitcast<vec4f>(atlas[header.z+i]).xyz)"};
      if(inside(candidate)) { n++; if(randomU32()%n==0u) { p=candidate; } }
    }
  }
  return p;
}
fn velocity(body: Body,p: vec3f) -> vec3f { return body.velocity.xyz+cross(body.omega.xyz,p-body.position.xyz); }
fn addPoint(old: Point, seed: vec3f, cached: bool) {
  var ellipsoidA=vec4f(1,0,0,1); var ellipsoidB=vec4f(0,1,0,0); var p: vec3f;
  if(params.opt.x==1u) {
    // An ellipsoid centred at the seed enclosing V; cached points blend 0.75/0.25 (collide.cpp).
    let extent=0.5*(hi-lo)+abs(seed-0.5*(lo+hi)); let d=extent*extent*3.0;
    var E=mat3x3f(vec3f(d.x,0,0),vec3f(0,d.y,0),vec3f(0,0,d.z));
    if(cached) {
      let C=mat3x3f(old.ellipsoidA.xyz,vec3f(old.ellipsoidA.y,old.ellipsoidA.w,old.ellipsoidB.x),vec3f(old.ellipsoidA.z,old.ellipsoidB.x,old.ellipsoidB.y));
      E=C*0.75+E*0.25;
    }
    p=ellipsoidMethod(seed,E); let F=ellipsoidState;
    ellipsoidA=vec4f(F[0][0],F[0][1],F[0][2],F[1][1]); ellipsoidB=vec4f(F[1][2],F[2][2],0,0);
  } else if(params.opt.x==2u) {
    p=gradientDescent(seed);
  } else {
    var step=max(0.1*(hi-lo),vec3f(0.5*params.values.w));
    if(cached) { step=min(step,vec3f(max(length(seed-old.x.xyz),5.0*params.values.w))); }
    p=optimize(seed,step);
  }
  let a=worldField(bodyA,p); let b=worldField(bodyB,p); work.stats.x++;
  let na=unit(a.gradient); let nb=-unit(b.gradient); var normal=select(nb,na,a.phi<b.phi);
  if(cached) { normal=select(nb,na,dot(na,old.normal.xyz)>dot(nb,old.normal.xyz)); }
  let offsetA=a.gradient*(a.phi/max(dot(a.gradient,a.gradient),1e-8)); let offsetB=b.gradient*(b.phi/max(dot(b.gradient,b.gradient),1e-8));
  var separation=a.phi+b.phi;
  if(a.phi>0.0 || b.phi>0.0) {
    let gap=offsetA-offsetB; separation=length(gap);
    // Unsigned distance misclassifies an embedded surface as a positive gap.
    if(params.distances.z!=0.0 && (a.phi<=0.0 || b.phi<=0.0)) {
      let fixedA=bodyA.velocity.w!=0.0 && atlas[bodyHeader(bodyA)].x==0u;
      let fixedB=bodyB.velocity.w!=0.0 && atlas[bodyHeader(bodyB)].x==0u;
      if(fixedA || fixedB) {
        normal=select(nb,na,fixedA); separation=dot(gap,normal);
        // phi/|grad|^2 is unbounded where a voxel gradient vanishes; fall back to the bounded sum.
        let moving=select(a.gradient,b.gradient,fixedA); if(dot(moving,moving)<0.25) { separation=a.phi+b.phi; }
      }
    }
    if(a.phi>0.0 && b.phi>0.0 && separation>1e-6 && !(cached && dot(gap,old.normal.xyz)<0.0)) { normal=gap/separation; }
  }
  // New ids stay below SDF_ROLLING_BIT and never equal SPHERE_FEATURE, which evalContact
  // would otherwise treat as a built-in sphere contact.
  var id=old.flags.z; if(!cached) { work.stats.z++; if(work.stats.z==${L}u) { work.stats.z++; }
    if(work.stats.z==0u || work.stats.z>=0x20000000u) { work.stats.z=1u; } id=work.stats.z; }
  let point=Point(vec4f(p,min(a.phi,b.phi)),vec4f(normal,separation),
    vec4f(rot(bodyA.anchorRotation,invrot(bodyA.rotation,p-offsetA-bodyA.position.xyz)),smoothMax(a.phi,b.phi)),
    vec4f(rot(bodyB.anchorRotation,invrot(bodyB.rotation,p-offsetB-bodyB.position.xyz)),0),vec4u(u32(separation<params.distances.x),u32(cached),id,0),ellipsoidA,ellipsoidB);
  work.points[work.identity.w]=point; work.identity.w++;
}
${O(v,i)}
@compute @workgroup_size(64)
fn narrowphase(@builtin(global_invocation_id) invocation: vec3u) {
  let slot=invocation.x; ${i?"witnessSlot=slot;":""} if(slot>=params.counts.x) { return; }
  let pair=pairs[slot]; work.identity=vec4u(pair.xyz,0u); work.stats=vec4u(0);
  if(pair.x==0xffffffffu) { results[slot]=work; return; }
  ${e?"seedBodyA=pair.x;seedBodyB=pair.y;":""}
  bodyA=bodies[pair.x]; bodyB=bodies[pair.y]; let margin=vec3f(0.5*params.distances.x);
  // Rolling surfaces must refresh anchors rather than pinning last frame's material point: analytic
  // sphere, capsule, cylinder, cone and torus (atlas kinds 1-5). A pinned anchor sank rolling cylinders.
  let kindA=atlas[bodyHeader(bodyA)].x; let kindB=atlas[bodyHeader(bodyB)].x;
  work.stats.w=u32((kindA>=1u && kindA<=5u) || (kindB>=1u && kindB<=5u));
  lo=max(bodyA.lo.xyz-margin,bodyB.lo.xyz-margin); hi=min(bodyA.hi.xyz+margin,bodyB.hi.xyz+margin);
  if(any(lo>hi) || (bodyA.velocity.w!=0.0 && bodyB.velocity.w!=0.0)) { results[slot]=work; return; }
  rng=hash(pair.z^hash(params.counts.y)^hash(pair.x)^hash(pair.y+0x9e3779b9u));
  var cached=0u; var activeCount=0u;
  if(params.flags.y!=0u && pair.w!=0xffffffffu && pair.w<arrayLength(&previous)) {
    // Read individual history entries; avoid a per-invocation copy of the entire contact array.
    if(all(previous[pair.w].identity.xyz==pair.xyz)) {
      work.stats.z=previous[pair.w].stats.z;
      for(var i=0u;i<min(previous[pair.w].identity.w,${v-1}u);i++) {
        let point=previous[pair.w].points[i];
        if(point.flags.z>=0x40000000u) { continue; }
        if(cached>=params.counts.z) { break; }
        cached++; activeCount += point.flags.x;
        let va=velocity(bodyA,point.x.xyz); let vb=velocity(bodyB,point.x.xyz); var v=0.5*(va+vb);
        if(bodyA.velocity.w!=0.0) { v=vb; } else if(bodyB.velocity.w!=0.0) { v=va; }
        addPoint(point,point.x.xyz+v*params.values.x,true);
      }
    }
  }
  // Gradient descent keeps its samples under the convex skip (collide.cpp).
  let skip=params.flags.w!=0u && params.opt.x!=2u && activeCount>0u && activeCount==params.counts.z && atlas[bodyHeader(bodyA)].y!=0u && atlas[bodyHeader(bodyB)].y!=0u;
  let samples=select(params.counts.w,0u,skip)+params.counts.z-cached;
  for(var i=0u;i<samples;i++) { var empty: Point; addPoint(empty,seedPoint(),false); }
  // First-wins duplicate rejection, then stable ranking (Algorithm 1).
  var unique=0u;
  for(var i=0u;i<work.identity.w;i++) {
    let point=work.points[i]; var duplicate=false;
    for(var j=0u;j<unique;j++) { let d=point.x.xyz-work.points[j].x.xyz; if(dot(d,d)<params.values.w*params.values.w) { duplicate=true; } }
    if(!duplicate) { work.points[unique]=point; unique++; }
  }
  work.identity.w=unique;
  for(var i=0u;i<unique;i++) {
    var rank=work.points[i].anchorA.w+select(params.distances.y,0.0,work.points[i].flags.y!=0u);
    for(var j=0u;j<unique;j++) { rank -= params.values.z*length(work.points[i].x.xyz-work.points[j].x.xyz); }
    work.points[i].anchorB.w=rank;
  }
  for(var i=1u;i<unique;i++) { var j=i; loop { if(j==0u) { break; } if(work.points[j].anchorB.w>=work.points[j-1u].anchorB.w) { break; }
    let point=work.points[j]; work.points[j]=work.points[j-1u]; work.points[j-1u]=point; j--; } }
  if(!meshPlaneContacts(pair)) { _ = meshMeshContacts(pair); }
  results[slot]=work;
}
${i?N(t):""}
`;class B{device;atlas;options;pipeline;witnessBuffer;supportPipeline;supportGroup;seedPipeline;seedBuffer;seedGroup;seedStride;historyPipeline;shapeBuffer;bodyBuffer;pairBuffer;paramsBuffer;output;groups;current=0;count=0;stepIndex=0;disposed=!1;get maxPoints(){return this.options.maxPoints??x}get resultWords(){return k(this.maxPoints)}static async create(e,i,t){for(const m of[t.maxBodies,t.maxPairs])if(!Number.isSafeInteger(m)||m<1)throw new Error("SDF capacities must be positive integers");const r=Math.min(e.limits.maxBufferSize,e.limits.maxStorageBufferBindingSize),a=M(t.maxPoints??x),o=k(a);if(t.maxBodies*E*4>r||t.maxPairs*o*4>r||Math.ceil(t.maxPairs/64)>e.limits.maxComputeWorkgroupsPerDimension)throw new Error("SDF pass capacities exceed device limits");if(e.limits.maxStorageBuffersPerShaderStage<5||e.limits.maxComputeInvocationsPerWorkgroup<64)throw new Error("Device cannot run the SDF pass");const l=j(i,Math.min(t.maxAtlasBytes??64*1024*1024,r),t.meshVertexContacts),n=i.reduce((m,F)=>Math.max(m,F.seeds.length),0),d=e.limits.maxStorageBuffersPerShaderStage>=6&&t.maxBodies>=256&&t.maxBodies<=e.limits.maxComputeWorkgroupsPerDimension&&Math.ceil(n/64)<=e.limits.maxComputeWorkgroupsPerDimension&&n*t.maxBodies*16<=Math.min(r,128*1024*1024)?n:0,f=!!t.meshVertexContacts&&t.parallelMeshWitnesses!==!1&&!d&&e.limits.maxStorageBuffersPerShaderStage>=6&&t.maxPairs*32<=Math.min(r,64*1024*1024),c=e.createShaderModule({label:"experimental sdf narrowphase",code:T(a,d,f,e.limits.maxComputeWorkgroupsPerDimension)}),u=(await c.getCompilationInfo()).messages.filter(m=>m.type==="error");if(u.length)throw new Error(u.map(m=>`${m.lineNum}:${m.linePos} ${m.message}`).join(`
`));const p=await e.createComputePipelineAsync({label:"experimental sdf narrowphase",layout:"auto",compute:{module:c,entryPoint:"narrowphase"}}),h=f?await e.createComputePipelineAsync({label:"sdf mesh witnesses",layout:"auto",compute:{module:c,entryPoint:"supplementContacts"}}):null,g=d?await e.createComputePipelineAsync({label:"sdf transform seeds",layout:"auto",compute:{module:c,entryPoint:"transformSeeds"}}):null,b=e.createShaderModule({label:"sdf history transfer",code:$(a)}),y=await e.createComputePipelineAsync({layout:"auto",compute:{module:b,entryPoint:"copyHistory"}});return new B(e,l,{...t,maxPoints:a},p,y,g,d,h)}constructor(e,i,t,r,a,o,l,n){this.device=e,this.atlas=i,this.options={...t},this.pipeline=r,this.historyPipeline=a,this.seedPipeline=o,this.seedStride=l,this.supportPipeline=n;const d=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC,f=[],c=(s,u,p=d)=>{const h=e.createBuffer({label:s,size:u,usage:p});return f.push(h),h};try{this.shapeBuffer=c("sdf atlas",i.data.byteLength),e.queue.writeBuffer(this.shapeBuffer,0,i.data),this.bodyBuffer=c("sdf bodies",t.maxBodies*E*4),this.seedBuffer=l?c("sdf world seeds",t.maxBodies*l*16):null,this.seedGroup=o?e.createBindGroup({layout:o.getBindGroupLayout(0),entries:[{binding:1,resource:{buffer:this.shapeBuffer}},{binding:2,resource:{buffer:this.bodyBuffer}},{binding:6,resource:{buffer:this.seedBuffer}}]}):null,this.pairBuffer=c("sdf pairs",t.maxPairs*16),this.paramsBuffer=c("sdf params",80,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),this.witnessBuffer=n?c("sdf mesh witnesses",t.maxPairs*32):null,this.output=[c("sdf results 0",t.maxPairs*this.resultWords*4),c("sdf results 1",t.maxPairs*this.resultWords*4)];const s=p=>e.createBindGroup({layout:r.getBindGroupLayout(0),entries:[this.paramsBuffer,this.shapeBuffer,this.bodyBuffer,this.pairBuffer,this.output[p^1],this.output[p],...this.seedBuffer?[this.seedBuffer]:this.witnessBuffer?[this.witnessBuffer]:[]].map((h,g)=>({binding:g,resource:{buffer:h}}))});this.groups=[s(0),s(1)];const u=()=>e.createBindGroup({layout:n.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.paramsBuffer}},{binding:1,resource:{buffer:this.shapeBuffer}},{binding:2,resource:{buffer:this.bodyBuffer}},{binding:3,resource:{buffer:this.pairBuffer}},{binding:6,resource:{buffer:this.witnessBuffer}}]});this.supportGroup=n?u():null}catch(s){for(const u of f)u.destroy();throw s}}step(e,i,t,r=q()){if(this.disposed)throw new Error("SDF pass is disposed");if(r.meshVertexContacts&&!this.options.meshVertexContacts)throw new Error("meshVertexContacts must be enabled when creating the SDF pass");if(e.length>this.options.maxBodies||i.length>this.options.maxPairs)throw new Error("SDF pass capacity exceeded");const a=_(e,this.atlas),o=S(i,e.length,this.count),l=w(i.length,this.stepIndex,t,r,this.maxPoints),n=this.current^1;this.device.queue.writeBuffer(this.bodyBuffer,0,a),this.device.queue.writeBuffer(this.pairBuffer,0,o),this.device.queue.writeBuffer(this.paramsBuffer,0,l);const d=this.device.createCommandEncoder({label:"sdf narrowphase"});if(i.length){const f=d.beginComputePass();this.encodeSeeds(f,r),this.encodeSupports(f,i.length,r),f.setPipeline(this.pipeline),f.setBindGroup(0,this.groups[n]),f.dispatchWorkgroups(Math.ceil(i.length/64)),f.end()}this.device.queue.submit([d.finish()]),this.current=n,this.count=i.length,this.stepIndex=this.stepIndex+1>>>0}get storage(){return{atlas:this.shapeBuffer,bodies:this.bodyBuffer,pairs:this.pairBuffer,current:this.output[this.current],previous:this.output[this.current^1]}}encodeFromGpu(e,i,t,r,a,o){if(this.disposed)throw new Error("SDF pass is disposed");if(a.meshVertexContacts&&!this.options.meshVertexContacts)throw new Error("meshVertexContacts must be enabled when creating the SDF pass");if(i>this.options.maxBodies||t.length>this.options.maxPairs)throw new Error("SDF pass capacity exceeded");const l=S(t,i,this.count),n=w(t.length,this.stepIndex,r,a,this.maxPoints);this.device.queue.writeBuffer(this.pairBuffer,0,l),this.device.queue.writeBuffer(this.paramsBuffer,0,n),o?.(),this.encodeSeeds(e,a);const d=this.current^1;t.length&&(this.encodeSupports(e,t.length,a),e.setPipeline(this.pipeline),e.setBindGroup(0,this.groups[d]),e.dispatchWorkgroups(Math.ceil(t.length/64))),this.current=d,this.count=t.length,this.stepIndex=this.stepIndex+1>>>0}encodeGeneratedPairs(e,i,t,r){if(this.disposed)throw new Error("SDF pass is disposed");if(t.meshVertexContacts&&!this.options.meshVertexContacts)throw new Error("meshVertexContacts must be enabled when creating the SDF pass");const a=this.options.maxPairs;this.device.queue.writeBuffer(this.paramsBuffer,0,w(a,this.stepIndex,i,t,this.maxPoints)),r(),this.encodeSeeds(e,t);const o=this.current^1;this.encodeSupports(e,a,t),e.setPipeline(this.pipeline),e.setBindGroup(0,this.groups[o]),e.dispatchWorkgroups(Math.ceil(a/64)),this.current=o,this.count=a,this.stepIndex=this.stepIndex+1>>>0}encodeSupports(e,i,t){this.supportPipeline&&t.meshVertexContacts&&(e.setPipeline(this.supportPipeline),e.setBindGroup(0,this.supportGroup),e.dispatchWorkgroups(Math.min(i,this.device.limits.maxComputeWorkgroupsPerDimension),Math.ceil(i/this.device.limits.maxComputeWorkgroupsPerDimension)))}encodeSeeds(e,i){this.seedPipeline&&i.curvatureSampling&&(e.setPipeline(this.seedPipeline),e.setBindGroup(0,this.seedGroup),e.dispatchWorkgroups(Math.ceil(this.seedStride/64),this.options.maxBodies))}resized(e){if(this.disposed)throw new Error("SDF pass is disposed");const i=Math.min(this.device.limits.maxBufferSize,this.device.limits.maxStorageBufferBindingSize);if(!Number.isSafeInteger(e)||e<this.options.maxPairs||e*this.resultWords*4>i||Math.ceil(e/64)>this.device.limits.maxComputeWorkgroupsPerDimension)throw new Error("Invalid SDF growth capacity");if(this.witnessBuffer&&e*32>Math.min(i,64*1024*1024))throw new Error("SDF mesh witness growth exceeds cache byte limit");return new B(this.device,this.atlas,{...this.options,maxPairs:e},this.pipeline,this.historyPipeline,this.seedPipeline,this.seedStride,this.supportPipeline)}inheritHistory(e,i){if(this.disposed||e.disposed||this.device!==e.device||this===e)throw new Error("Invalid SDF history owner");if(i.length!==this.options.maxBodies)throw new Error("Invalid SDF retained slot count");if(e.maxPoints!==this.maxPoints)throw new Error("SDF history requires matching point capacity");const t=this.device,r=t.createBuffer({size:i.length*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});try{t.queue.writeBuffer(r,0,new Uint32Array(i.map(n=>+n)));const a=t.createBindGroup({layout:this.historyPipeline.getBindGroupLayout(0),entries:[e.storage.current,this.storage.current,r].map((n,d)=>({binding:d,resource:{buffer:n}}))}),o=t.createCommandEncoder(),l=o.beginComputePass();l.setPipeline(this.historyPipeline),l.setBindGroup(0,a),l.dispatchWorkgroups(Math.ceil(this.options.maxPairs/64)),l.end(),t.queue.submit([o.finish()]),this.count=Math.min(e.count,this.options.maxPairs),this.stepIndex=e.stepIndex}finally{r.destroy()}}async readResults(){if(this.disposed)throw new Error("SDF pass is disposed");const e=this.count;if(!e)return[];const i=e*this.resultWords*4,t=this.device.createBuffer({label:"sdf readback",size:i,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const r=this.device.createCommandEncoder();return r.copyBufferToBuffer(this.output[this.current],0,t,0,i),this.device.queue.submit([r.finish()]),await t.mapAsync(GPUMapMode.READ),G(t.getMappedRange().slice(0),e,this.maxPoints)}finally{t.destroy()}}destroy(){if(!this.disposed){this.disposed=!0,this.seedBuffer?.destroy(),this.witnessBuffer?.destroy();for(const e of[this.shapeBuffer,this.bodyBuffer,this.pairBuffer,this.paramsBuffer,...this.output])e.destroy()}}}const V=`
${z}
struct SdfBody { position: vec4f, rotation: vec4f, velocity: vec4f, omega: vec4f, lo: vec4f, hi: vec4f, anchorRotation: vec4f }
@group(0) @binding(0) var<storage,read> bodies: array<Body>;
struct Config { info: vec4u, rotation: vec4f }
@group(0) @binding(1) var<storage,read> configs: array<Config>;
@group(0) @binding(2) var<storage,read> atlas: array<vec4u>;
@group(0) @binding(3) var<storage,read_write> output: array<SdfBody>;
@compute @workgroup_size(64) fn prepare(@builtin(global_invocation_id) gid: vec3u) {
  let i=gid.x; if(i>=arrayLength(&configs)) { return; }
  let body=bodies[i]; let config=configs[i].info; let rotation=qmul(body.rot,configs[i].rotation); let h=config.x; let scale=bitcast<f32>(config.y);
  let localLo=bitcast<vec4f>(atlas[h+2u]).xyz; let localHi=bitcast<vec4f>(atlas[h+3u]).xyz;
  let com=bitcast<vec4f>(atlas[h+4u]).xyz;
  var lo=vec3f(3.4e38); var hi=vec3f(-3.4e38);
  for(var c=0u;c<8u;c++) {
    let p=vec3f(select(localLo.x,localHi.x,(c&1u)!=0u),select(localLo.y,localHi.y,(c&2u)!=0u),select(localLo.z,localHi.z,(c&4u)!=0u));
    let world=body.pos.xyz+qrotate(rotation,(p-com)*scale); lo=min(lo,world); hi=max(hi,world);
  }
  output[i]=SdfBody(vec4f(body.pos.xyz,scale),rotation,vec4f(body.vel.xyz,f32(body.size.w<=0.0)),
    vec4f(body.angVel.xyz,bitcast<f32>(h)),vec4f(lo,bitcast<f32>(config.z)),vec4f(hi,0),configs[i].rotation);
}`,Y=(v=x)=>`
${z}
struct Point { x: vec4f, normal: vec4f, anchorA: vec4f, anchorB: vec4f, flags: vec4u, ellipsoidA: vec4f, ellipsoidB: vec4f }
struct Result { identity: vec4u, stats: vec4u, points: array<Point,${v}> }
struct BridgeParams { counts: vec4u, distances: vec4f }
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<uniform> bridge: BridgeParams;
@group(0) @binding(2) var<storage,read> bodies: array<Body>;
@group(0) @binding(3) var<storage,read_write> results: array<Result>;
@group(0) @binding(4) var<storage,read> previous: array<Result>;
@group(0) @binding(5) var<storage,read> pairs: array<vec4u>;
@group(0) @binding(6) var<storage,read> prevContacts: array<Contact>;
@group(0) @binding(7) var<storage,read_write> contacts: array<Contact>;
@group(0) @binding(8) var<storage,read_write> manifolds: array<Manifold>;
@group(0) @binding(9) var<storage,read_write> counters: array<atomic<u32>>;
@compute @workgroup_size(64) fn exportContacts(@builtin(global_invocation_id) gid: vec3u) {
  let slot=gid.x; if(slot>=bridge.counts.x) { return; }
  let pair=pairs[slot]; if(pair.x==0xffffffffu) { return; }
  let result=results[slot]; let a=pair.x; let b=pair.y;
  atomicAdd(&counters[C_PAIRS],1u);
  for(var i=0u;i<result.identity.w;i++) {
    let point=result.points[i]; results[slot].points[i].flags.w=0u;
    if(point.flags.x==0u) { continue; }
    let n=-point.normal.xyz; let basis=orthonormal(n);
    var rA=point.anchorA.xyz; var rB=point.anchorB.xyz;
    var lam=vec3f(0); var pen=vec3f(0); var stick=0u;
    // Only the previous SDF result can identify the solved production point.
    // Its export slot is separate from pair keys and from rank/sort position.
    if(point.flags.y!=0u && pair.w!=0xffffffffu && pair.w<arrayLength(&previous)) {
      // Read individual history entries; avoid a per-invocation copy of the entire contact array.
      if(all(previous[pair.w].identity.xyz==pair.xyz)) {
        for(var j=0u;j<previous[pair.w].identity.w;j++) {
          let prior=previous[pair.w].points[j];
          if(prior.flags.z==point.flags.z && prior.flags.w>0u && prior.flags.w<=arrayLength(&prevContacts)) {
            let k=prevContacts[prior.flags.w-1u];
            let oldBasis=orthonormal(-prior.normal.xyz);
            lam=transpose(basis)*(oldBasis*k.lam); pen=k.pen;
            stick=select(k.key&STICK_BIT,0u,result.stats.w!=0u);
            if(stick!=0u && bridge.distances.z>0.0) {
              let retained=bodies[a].pos.xyz+qrotate(bodies[a].rot,k.rA)-bodies[b].pos.xyz-qrotate(bodies[b].rot,k.rB);
              let moved=max(length(rA-k.rA),length(rB-k.rB));
              // A relocated optimizer point cannot keep an unrelated material constraint.
              if(moved>3.0*bridge.distances.z && point.normal.w<dot(n,retained)-bridge.distances.z) { stick=0u; }
            }
            if(stick!=0u) { rA=k.rA; rB=k.rB; }
            break;
          }
        }
      }
    }
    let d=bodies[a].pos.xyz+qrotate(bodies[a].rot,rA)-bodies[b].pos.xyz-qrotate(bodies[b].rot,rB);
    // A sticking constraint retains its material anchors. Its normal error must
    // use those same anchors, not the optimizer's newly relocated contact.
    let separation=select(point.normal.w,dot(n,d),stick!=0u);
    let c0=vec3f(separation-bridge.distances.x+bridge.distances.y,
      select(0.0,dot(basis[1],d),stick!=0u),select(0.0,dot(basis[2],d),stick!=0u));
    lam *= params.alpha*params.gamma;
    pen=clamp(pen*params.gamma,vec3f(PENALTY_MIN),vec3f(PENALTY_MAX));
    if((params.flags&FLAG_MASS_PENALTY)!=0u) {
      let mA=select(bodies[a].size.w,3.4e38,bodies[a].size.w<=0.0);
      let mB=select(bodies[b].size.w,3.4e38,bodies[b].size.w<=0.0);
      pen.x=max(pen.x,clamp(min(mA,mB)/(params.dt*params.dt),PENALTY_MIN,PENALTY_MAX));
    }
    let m=atomicAdd(&counters[C_MANIFOLDS],1u);
    if(m>=params.manifoldCapacity) { atomicOr(&counters[C_OVERFLOW],4u); continue; }
    let c=atomicAdd(&counters[C_CONTACTS],1u);
    if(c>=params.contactCapacity) {
      atomicOr(&counters[C_OVERFLOW],2u); manifolds[m]=Manifold(vec4u(a,b,0u,0u),vec4f(n,0)); continue;
    }
    let rolling=select(0u,SDF_ROLLING_BIT,result.stats.w!=0u);
    contacts[c]=Contact(rA,(point.flags.z&~STICK_BIT)|stick|rolling,rB,c0.x,pen,c0.y,lam,c0.z);
    manifolds[m]=Manifold(vec4u(a,b,c,1u|(params.step<<4u)),vec4f(n,sqrt(bodies[a].pos.w*bodies[b].pos.w)));
    results[slot].points[i].flags.w=c+1u;
  }
}`,Q=`
${z}
struct SdfBody { position: vec4f, rotation: vec4f, velocity: vec4f, omega: vec4f, lo: vec4f, hi: vec4f, anchorRotation: vec4f }
struct BridgeParams { counts: vec4u, distances: vec4f }
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<uniform> bridge: BridgeParams;
@group(0) @binding(2) var<storage,read> sdfBodies: array<SdfBody>;
@group(0) @binding(3) var<storage,read_write> pairs: array<vec4u>;
@group(0) @binding(4) var<storage,read> statics: array<u32>;
@group(0) @binding(5) var<storage,read> joints: array<Joint>;
@group(0) @binding(6) var<storage,read> filters: array<vec2u>;
${U}
@compute @workgroup_size(64) fn filterPairs(@builtin(global_invocation_id) gid: vec3u) {
  let slot=gid.x; if(slot>=bridge.counts.x) { return; }
  let pair=pairs[slot]; let a=sdfBodies[pair.x]; let b=sdfBodies[pair.y];
  let fa=filters[pair.x]; let fb=filters[pair.y];
  let margin=vec3f(bridge.distances.x);
  if((a.velocity.w!=0.0&&b.velocity.w!=0.0) || (fa.x&fb.y)==0u || (fb.x&fa.y)==0u ||
    any(a.lo.xyz>b.hi.xyz+margin) || any(b.lo.xyz>a.hi.xyz+margin) || ignored(pair.x,pair.y)) {
    pairs[slot].x=0xffffffffu;
  }
}`,X=(v=x)=>`
${z}
struct Point { x: vec4f, normal: vec4f, anchorA: vec4f, anchorB: vec4f, flags: vec4u, ellipsoidA: vec4f, ellipsoidB: vec4f }
struct Result { identity: vec4u, stats: vec4u, points: array<Point,${v}> }
struct BridgeParams { counts: vec4u, distances: vec4f }
@group(0) @binding(0) var<uniform> bridge: BridgeParams;
@group(0) @binding(1) var<storage,read> results: array<Result>;
@group(0) @binding(2) var<storage,read> solved: array<Contact>;
@group(0) @binding(3) var<storage,read_write> manifolds: array<Manifold>;
@group(0) @binding(4) var<storage,read_write> contacts: array<Contact>;
@group(0) @binding(5) var<storage,read_write> counters: array<u32>;
@compute @workgroup_size(64) fn reportPairs(@builtin(global_invocation_id) id: vec3u) {
  let i=id.x;
  if(i==0u) { counters[C_MANIFOLDS]=bridge.counts.x; }
  if(i>=bridge.counts.x) { return; }
  let r=results[i]; var count=0u; var anchor=vec3f(0); var normal=vec3f(0); var fallback=vec3f(0,1,0); var force=0.0;
  for(var j=0u;j<r.identity.w;j++) {
    let p=r.points[j];
    if(p.flags.x==0u || p.flags.w==0u || p.flags.w>arrayLength(&solved)) { continue; }
    let k=solved[p.flags.w-1u]; count++; anchor+=k.rA;
    let strength=abs(k.lam.x); force+=strength;
    fallback=-p.normal.xyz; normal+=fallback*strength;
  }
  if(length(normal)>1e-12) { normal=normalize(normal); } else { normal=fallback; }
  manifolds[i]=Manifold(vec4u(r.identity.xy,i,select(0u,1u,count>0u)),vec4f(normal,0));
  contacts[i]=Contact(anchor/f32(max(count,1u)),0u,vec3f(0),0,vec3f(0),0,vec3f(force,0,0),0);
}`;function K(v,e){const i=v.data,t=new Float32Array(i.buffer),r=e*4;let a=1;if(i[r]===7){const[l,n,d,f]=i.subarray(r+4,r+8),c=t[r+11],s=[0,0,0];for(let u=0;u<f;u++)for(let p=0;p<d;p++)for(let h=0;h<n;h++){const g=l*4+4*(h+n*(p+d*u));h+1<n&&(s[0]=Math.max(s[0],Math.abs(t[g+4]-t[g])/c)),p+1<d&&(s[1]=Math.max(s[1],Math.abs(t[g+4*n]-t[g])/c)),u+1<f&&(s[2]=Math.max(s[2],Math.abs(t[g+4*n*d]-t[g])/c))}a=Math.hypot(...s)+1}else if(i[r]===6){const l=Math.abs(t[r+23]),n=Math.hypot(...[0,1,2].map(d=>Math.max(Math.abs(t[r+8+d]),Math.abs(t[r+12+d]))));a=1+l*(i[r+24]===2?7*Math.sqrt(3):n)}const o=Math.fround(a*1.001);if(!Number.isFinite(o))throw new Error("SDF ray slope bound exceeds float32 range");return o}const J=`
struct Body { position: vec4f, rotation: vec4f, velocity: vec4f, omega: vec4f, lo: vec4f, hi: vec4f, anchorRotation: vec4f }
struct Ray { o: vec4f, d: vec4f }
struct Params { bodies: u32, rays: u32, ignored: u32, mask: u32, ignore: array<vec4u,4> }
struct Hit { t: f32, n: vec3f }
@group(0) @binding(0) var<storage,read> bodies: array<Body>;
@group(0) @binding(1) var<storage,read> atlas: array<vec4u>;
@group(0) @binding(2) var<storage,read> rays: array<Ray>;
@group(0) @binding(3) var<storage,read_write> best: array<atomic<u32>>;
@group(0) @binding(4) var<storage,read_write> hits: array<vec4f>;
@group(0) @binding(5) var<uniform> params: Params;
@group(0) @binding(6) var<storage,read> filters: array<vec2u>;
const NONE=0xffffffffu;
const MISS=Hit(-1.0,vec3f(0));
${D}
fn ignored(b: u32) -> bool {
  if((filters[b].x&params.mask)==0u) { return true; }
  for(var i=0u;i<params.ignored;i++) { if(params.ignore[i/4u][i%4u]==b) { return true; } }
  return false;
}
fn worldNormal(b: u32, n: vec3f) -> vec3f { return n; }
fn trace(b: u32, r: Ray) -> Hit {
  let body=bodies[b]; var enter=0.0; var leave=r.o.w;
  if(leave<0.0 || dot(r.d.xyz,r.d.xyz)<0.5) { return MISS; }
  // Clip in field space: a rotated world AABB includes points beyond the domain
  // used for the warped-field slope bound. Parameter t remains in world units.
  let h=bodyHeader(body);
  let lo=bitcast<vec4f>(atlas[h+2u]).xyz; let hi=bitcast<vec4f>(atlas[h+3u]).xyz;
  let origin=localPoint(body,r.o.xyz); let direction=invrot(body.rotation,r.d.xyz)/body.position.w;
  for(var axis=0u;axis<3u;axis++) {
    let d=direction[axis]; let o=origin[axis];
    // Uniform scale can make a valid local direction arbitrarily small.
    if(d==0.0) {
      if(o<lo[axis] || o>hi[axis]) { return MISS; }
    } else {
      let a=(lo[axis]-o)/d; let c=(hi[axis]-o)/d;
      enter=max(enter,min(a,c)); leave=min(leave,max(a,c));
    }
  }
  if(enter>leave) { return MISS; }
  let extent=hi-lo;
  let tolerance=max(1e-6, min(extent.x,min(extent.y,extent.z))*1e-4)*body.position.w;
  var t=enter;
  for(var i=0u;i<512u;i++) {
    let s=worldField(body,r.o.xyz+r.d.xyz*t);
    if(s.phi<=tolerance) {
      var normal=unit(s.gradient);
      if(t==0.0 && s.phi<=0.0) { normal=-r.d.xyz; }
      return Hit(t,normal);
    }
    let next=t+s.phi/body.lo.w*0.9;
    if(next<=t || next>leave) { return MISS; }
    t=next;
  }
  // A bounded query that failed to converge is a miss, never a fabricated hit.
  return MISS;
}
${W}
`;class A{pairs=[];prior=[];disposed=!1;config;uniform;prepareGroup;buffers=[];eventManifolds;eventContacts;eventCounters;raycaster=null;eventPipeline;spatial;bindings;params;solver;sdf;preparePipeline;exportPipeline;filterPipeline;static async createAutomatic(e,i,t={},r={}){if(e.isDestroyed)throw new Error("SDF solver was destroyed");if(!i.length||i.length!==e.bodyCount)throw new Error("SDF bridge requires a field for every GPU body slot");const a=R(e.device,i,r);return e.reserveCollisionCapacity(a.maxPairs*a.maxPoints),this.create(e,i,[],t,a)}static async create(e,i,t,r={},a,o=x){if(e.isDestroyed)throw new Error("SDF solver was destroyed");if(i.length!==e.bodyCount||!i.length)throw new Error("SDF bridge requires a field for every GPU body slot");if(Math.ceil(i.length/64)>e.device.limits.maxComputeWorkgroupsPerDimension)throw new Error("SDF body preparation exceeds workgroup limit");if(e.device.limits.maxStorageBuffersPerShaderStage<8)throw new Error("SDF bridge requires eight storage bindings");for(const s of i)if(!(Math.fround(s.scale??1)>0)||!Number.isFinite(Math.fround(s.scale??1)))throw new Error("Invalid SDF bridge scale");for(const s of i)if(s.rotation&&(s.rotation.length!==4||!s.rotation.every(Number.isFinite)||Math.abs(Math.hypot(...s.rotation)-1)>1e-5))throw new Error("SDF field rotation must be a unit quaternion");const l={...q(),...r};if(!Number.isFinite(Math.fround(l.allowedPenetration))||l.allowedPenetration<0)throw new Error("Invalid SDF allowed penetration");const n=M(a?.maxPoints??o);w(t.length,0,e.params.dt,l,n);const d=a?.maxPairs??Math.max(1,t.length);if(d*n>Math.min(e.contactCapacity,e.manifoldCapacity))throw new Error(`SDF bridge requires capacity for ${n} contacts/manifolds per candidate pair`);const f=await B.create(e.device,i.map(s=>s.field),{maxBodies:i.length,maxPairs:d,meshVertexContacts:l.meshVertexContacts,maxPoints:n});let c=null;try{const s=async(b,y)=>{const m=e.device.createShaderModule({code:b}),C=(await m.getCompilationInfo()).messages.filter(P=>P.type==="error");if(C.length)throw new Error(C.map(P=>P.message).join(`
`));return e.device.createComputePipelineAsync({layout:"auto",compute:{module:m,entryPoint:y}})},u=await s(V,"prepare"),p=await s(Y(n),"exportContacts"),h=await s(Q,"filterPairs"),g=await s(X(n),"reportPairs");if(a&&(c=await I.create(e.device,i.length,a)),e.isDestroyed)throw new Error("SDF solver was destroyed during setup");return new A(e,i,t,l,f,u,p,h,g,c)}catch(s){throw c?.destroy(),f.destroy(),s}}constructor(e,i,t,r,a,o,l,n,d,f){this.bindings=i.map(s=>({...s,rotation:s.rotation?[...s.rotation]:void 0})),this.spatial=f,this.solver=e,this.sdf=a,this.preparePipeline=o,this.exportPipeline=l,this.filterPipeline=n,this.params=r,this.eventPipeline=d;const c=e.device;try{this.config=c.createBuffer({size:i.length*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.buffers.push(this.config),this.uniform=c.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.buffers.push(this.uniform);const s=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST;this.eventManifolds=c.createBuffer({size:a.options.maxPairs*32,usage:s}),this.buffers.push(this.eventManifolds),this.eventContacts=c.createBuffer({size:a.options.maxPairs*64,usage:s}),this.buffers.push(this.eventContacts),this.eventCounters=c.createBuffer({size:64,usage:s}),this.buffers.push(this.eventCounters);const u=new Uint32Array(i.length*8),p=new Float32Array(u.buffer),h=new Map;i.forEach((g,b)=>{const y=a.atlas.offsets.get(g.field);h.has(y)||h.set(y,K(a.atlas,y)),u[b*8]=y,p[b*8+1]=g.scale??1,p[b*8+2]=h.get(y),p.set(g.rotation??[0,0,0,1],b*8+4)}),c.queue.writeBuffer(this.config,0,u),this.prepareGroup=this.group(o,[e.bodyBuffer,this.config,a.storage.atlas,a.storage.bodies]),f||this.setPairs(t)}catch(s){for(const u of this.buffers)u.destroy();throw s}}group(e,i){return this.solver.device.createBindGroup({layout:e.getBindGroupLayout(0),entries:i.map((t,r)=>({binding:r,resource:{buffer:t}}))})}setPairs(e){if(this.disposed)throw new Error("SDF bridge is disposed");if(this.spatial)throw new Error("Automatic SDF candidates are GPU generated");if(e.length>this.sdf.options.maxPairs)throw new Error("SDF candidate capacity exceeded");const i=e.map(({a:r,b:a,key:o})=>({a:r,b:a,key:o}));S(i,this.sdf.options.maxBodies,0);const t=new Set;for(const r of i){const a=`${r.a}:${r.b}`;if(r.a<=r.b||t.has(a))throw new Error("SDF candidates require unique body pairs with a > b");t.add(a)}this.pairs=i}prepare(e){if(this.disposed||e!==this.solver)throw new Error("Invalid SDF bridge owner/lifecycle");if(e.bodyCount!==this.sdf.options.maxBodies)throw new Error("Recreate SDF bridge after changing body slots");if((this.spatial?this.sdf.options.maxPairs:this.pairs.length)*this.sdf.maxPoints>Math.min(e.contactCapacity,e.manifoldCapacity))throw new Error("Insufficient SDF solver contact capacity");if(!Number.isFinite(Math.fround(this.params.allowedPenetration))||this.params.allowedPenetration<0)throw new Error("Invalid SDF allowed penetration");w(this.pairs.length,0,e.params.dt,this.params,this.sdf.maxPoints)}encode(e,i){e.setPipeline(this.preparePipeline),e.setBindGroup(0,this.prepareGroup),e.dispatchWorkgroups(Math.ceil(this.sdf.options.maxBodies/64));const t=new Uint32Array(8),r=new Float32Array(t.buffer),a=this.spatial?this.sdf.options.maxPairs:this.pairs.length;if(t[0]=a,r[4]=this.params.margin,r[5]=this.params.allowedPenetration,r[6]=this.params.refreshDeeperContacts?this.params.tolerance:0,this.solver.device.queue.writeBuffer(this.uniform,0,t),this.spatial)this.sdf.encodeGeneratedPairs(e,this.solver.params.dt,this.params,()=>this.spatial.encode(e,i,this.sdf,this.params.margin));else{const n=new Map(this.prior.map((s,u)=>[s.key,u])),d=this.pairs.map(s=>{const u=n.get(s.key),p=u===void 0?void 0:this.prior[u],h=p&&p.a===s.a&&p.b===s.b?u:-1;return{...s,...h>=0?{previous:h}:{}}}),f=this.sdf.storage,c=this.group(this.filterPipeline,[i.params,this.uniform,f.bodies,f.pairs,i.statics,i.joints,i.filters]);this.sdf.encodeFromGpu(e,this.sdf.options.maxBodies,d,this.solver.params.dt,this.params,()=>{d.length&&(e.setPipeline(this.filterPipeline),e.setBindGroup(0,c),e.dispatchWorkgroups(Math.ceil(d.length/64)))})}const o=this.sdf.storage,l=this.group(this.exportPipeline,[i.params,this.uniform,i.bodies,o.current,o.previous,o.pairs,i.previousContacts,i.contacts,i.manifolds,i.counters]);a&&(e.setPipeline(this.exportPipeline),e.setBindGroup(0,l),e.dispatchWorkgroups(Math.ceil(a/64))),this.prior=this.pairs.map(n=>({...n}))}contactEventStorage(){this.prepare(this.solver);const e=this.solver.device,i=e.createCommandEncoder(),t=i.beginComputePass(),r=this.group(this.eventPipeline,[this.uniform,this.sdf.storage.current,this.solver.contactStorage.contacts,this.eventManifolds,this.eventContacts,this.eventCounters]);return t.setPipeline(this.eventPipeline),t.setBindGroup(0,r),t.dispatchWorkgroups(Math.max(1,Math.ceil((this.spatial?this.sdf.options.maxPairs:this.prior.length)/64))),t.end(),e.queue.submit([i.finish()]),{manifolds:this.eventManifolds,contacts:this.eventContacts,counters:this.eventCounters}}raycasts(e,i,t){if(this.prepare(this.solver),e.length>256)throw new Error("SDF raycasts support at most 256 rays per call");for(const o of e){const l=[o.origin[0],o.origin[1],o.origin[2],o.direction[0],o.direction[1],o.direction[2],o.maxDistance??3e38];if(!l.every(n=>Number.isFinite(Math.fround(n)))||Math.hypot(...l.slice(3,6))===0||l[6]<0)throw new Error("SDF ray requires finite origin, nonzero direction and nonnegative distance")}this.raycaster??=new H(this.solver.device,J);const r=this.solver.device.createCommandEncoder(),a=r.beginComputePass();return a.setPipeline(this.preparePipeline),a.setBindGroup(0,this.prepareGroup),a.dispatchWorkgroups(Math.ceil(this.sdf.options.maxBodies/64)),a.end(),this.solver.device.queue.submit([r.finish()]),this.raycaster.cast(this.sdf.storage.bodies,this.sdf.storage.atlas,this.solver.filterStorage,this.sdf.options.maxBodies,e,i,t)}get capacity(){return this.sdf.options.maxPairs}grown(e){if(this.disposed||!this.spatial)throw new Error("SDF growth requires an active spatial bridge");if(!Number.isSafeInteger(e)||e<=this.capacity)throw new Error("Invalid SDF requested capacity");const i=Math.min(this.solver.device.limits.maxBufferSize,this.solver.device.limits.maxStorageBufferBindingSize);let t=Math.max(e,Math.min(this.capacity*2,Math.floor(i/(k(this.sdf.maxPoints)*4)))),r;try{r=this.spatial.resized(t)}catch(l){if(t===e)throw l;t=e,r=this.spatial.resized(t)}let a,o;try{return a=this.sdf.resized(t),this.solver.reserveCollisionCapacity(t*this.sdf.maxPoints),o=new A(this.solver,this.bindings,[],{...this.params},a,this.preparePipeline,this.exportPipeline,this.filterPipeline,this.eventPipeline,r),o.inheritHistory(this,Array(this.bindings.length).fill(!0)),o}catch(l){throw o?o.destroy():(a?.destroy(),r.destroy()),l}}inheritHistory(e,i){if(this.disposed||e.disposed||this.solver!==e.solver||!this.spatial||!e.spatial)throw new Error("Invalid SDF bridge history transfer");this.sdf.inheritHistory(e.sdf,i)}async readResults(){const e=await this.sdf.readResults();return this.spatial?e.filter(i=>i.a!==4294967295):e}readBroadphaseStats(){if(!this.spatial)throw new Error("Explicit candidates have no spatial grid");return this.spatial.readStats()}destroy(){if(!this.disposed){this.disposed=!0,this.spatial?.destroy(),this.sdf.destroy();for(const e of this.buffers)e.destroy()}}}export{A as SdfCollisionBridge};
