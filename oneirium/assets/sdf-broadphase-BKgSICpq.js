import{au as b,ar as p,aq as I,P as A,at as B}from"./voxel-sxp7BP1q.js";const T=()=>({optimizer:0,cacheSize:4,randomSamples:1,warmStart:!0,curvatureSampling:!0,skipConvexSamples:!0,epsilon:b(.1),alpha:b(.01),replacementThreshold:b(.01),tolerance:b(.01),maxIterations:50,stepSize:b(.1),margin:b(.02),allowedPenetration:b(.01)}),P=4096;function U(c){if(!c.surfaceTriangles?.length)return[];const i=new Map,s=c.surfaceTriangles;for(let e=0;e<s.length;e+=3)i.set(`${s[e]},${s[e+1]},${s[e+2]}`,[s[e],s[e+1],s[e+2]]);if(i.size>P)throw new Error(`meshVertexContacts supports at most ${P} unique surface vertices per field (got ${i.size}); decimate the source mesh`);return[...i.values()].sort((e,t)=>e[0]-t[0]||e[1]-t[1]||e[2]-t[2])}const k=32,v=28,_=28,S=5,M=20,z=(c=S)=>8+c*_;function E(c){if(!Number.isInteger(c)||c<2||c>M)throw new Error(`SDF point capacity must be an integer 2–${M}`);return c}const F=4294967295,D={box:0,sphere:1,capsule:2,cylinder:3,cone:4,torus:5,warp:6,"spike-plate":8,"spiky-wheel":9};function g(c,i){if(!c.every(Number.isFinite))throw new Error(`${i} exceeds finite float32 range`)}function C(c,i=64*1024*1024,s=!1){if(!Number.isSafeInteger(i)||i<16)throw new Error("Invalid SDF atlas byte limit");const e=[...new Set(c)],t=new Map;let r=0;const l=new Map(e.map(a=>[a,s?U(a):[]]));for(const a of e){if(!(a instanceof p)&&!(a instanceof I&&Object.hasOwn(D,a.spec.kind)))throw new Error("Unsupported GPU SDF: bake custom fields to voxels first");if(t.set(a,r/4),r+=k+(a.seeds.length+l.get(a).length)*4+(a instanceof p?a.grid.length:0),!Number.isSafeInteger(r)||r*4>i||r>4294967295)throw new Error("SDF atlas exceeds byte/index limit")}const u=new Uint32Array(Math.max(4,r)),n=new Float32Array(u.buffer);for(const a of e){const d=t.get(a)*4,h=d+k,f=h+(a instanceof p?a.grid.length:0);if(u.set([a instanceof p?7:D[a.spec.kind],+a.convex,f/4,a.seeds.length],d),n.set([...a.bounds.min,a instanceof p?a.cell:0],d+8),n.set([...a.bounds.max,0],d+12),n.set([...a.centerOfMass,0],d+16),a instanceof p)u.set([h/4,...a.dimensions],d+4),n.set(a.origin,d+28),n.set(a.grid,h);else{const o=a.spec;if(o.kind==="box")n.set(o.halfExtents,d+20);else if(o.kind==="sphere")n[d+20]=o.radius;else if(o.kind==="capsule")n.set([o.radius,o.halfLength],d+20);else if(o.kind==="cone"||o.kind==="cylinder")n.set([o.radius,o.halfHeight],d+20);else if(o.kind==="torus")n.set([o.majorRadius,o.minorRadius],d+20);else if(o.kind==="spike-plate"){if(o.count>=2**24)throw new Error("GPU SDF spike count exceeds exact float32 range");n.set([...o.halfExtents,o.count],d+20),n.set([o.spikeRadius,o.minHeight,o.maxHeight,0],d+24)}else if(o.kind==="spiky-wheel"){if(o.spikes>=2**24)throw new Error("GPU SDF spike count exceeds exact float32 range");n.set([o.hubRadius,o.hubHalfWidth,o.spikeRadius,o.spikeHalfHeight],d+20),n[d+24]=o.spikes}else o.kind==="warp"&&(n.set([...o.halfExtents,o.k],d+20),u[d+24]=o.type)}a.seeds.forEach((o,y)=>n.set(o,f+4*y));const m=l.get(a);u[d+15]=m.length,m.forEach((o,y)=>n.set(o,f+4*(a.seeds.length+y))),g(n.subarray(d+8,d+24),"SDF header"),g(n.subarray(d+28,d+32),"SDF origin"),u[d]!==6&&g(n.subarray(d+24,d+28),"SDF secondary parameters"),g(n.subarray(h,f+(a.seeds.length+l.get(a).length)*4),"SDF grid/seeds")}return{data:u,offsets:t}}function j(c,i){const s=new Uint32Array(Math.max(4,c.length*v)),e=new Float32Array(s.buffer);return c.forEach((t,r)=>{const l=r*v,u=i.offsets.get(t.field);if(u===void 0)throw new Error("Body field is absent from SDF atlas");const n=Math.fround(t.scale);if(!Number.isFinite(n)||n<=0||Math.abs(Math.hypot(...t.orientation)-1)>1e-4)throw new Error("Invalid GPU SDF body transform");const a=t.bounds;e.set([...t.position,t.scale,...t.orientation,...t.velocity,+t.isStatic,...t.angularVelocity,0,...a.min,0,...a.max,0,0,0,0,1],l),g(e.subarray(l,l+v),"SDF body"),s[l+15]=u}),s}function G(c,i,s){const e=new Uint32Array(Math.max(4,c.length*4)),t=new Set;return c.forEach((r,l)=>{if(![r.a,r.b].every(u=>Number.isSafeInteger(u)&&u>=0&&u<i)||r.a===r.b)throw new Error("Invalid SDF pair body IDs");if(!Number.isSafeInteger(r.key)||r.key<0||r.key>=F||t.has(r.key))throw new Error("SDF pair keys must be unique uint32 IDs");if(r.previous!==void 0&&(!Number.isInteger(r.previous)||r.previous<0||r.previous>=s))throw new Error("Invalid previous SDF pair slot");t.add(r.key),e.set([r.a,r.b,r.key,r.previous??F],l*4)}),e}function L(c,i,s,e=T(),t=S){if(!Number.isInteger(c)||c<0||c>4294967295||!Number.isInteger(i)||i<0||i>4294967295||!Number.isFinite(s)||s<0)throw new Error("Invalid SDF dispatch parameters");if(E(t),![0,1,2].includes(e.optimizer))throw new Error(`Unknown SDF optimizer ${e.optimizer}`);if(e.optimizer===2&&!(Math.fround(e.stepSize)>0&&Number.isFinite(Math.fround(e.stepSize))))throw new Error("SDF gradient descent needs a finite positive stepSize");if(!Number.isInteger(e.cacheSize)||e.cacheSize<0||e.cacheSize>t-1||!Number.isInteger(e.randomSamples)||e.randomSamples<0||e.cacheSize+e.randomSamples>t||!Number.isInteger(e.maxIterations)||e.maxIterations<1||e.maxIterations>512)throw new Error(`This GPU SDF pass supports at most ${t-1} cached/${t} total samples and 1–512 iterations`);if(!(e.epsilon===0||Math.fround(e.epsilon)>0)||![e.tolerance].every(u=>Math.fround(u)>0&&Number.isFinite(Math.fround(u)))||![e.epsilon,e.alpha,e.margin,e.replacementThreshold].every(u=>u>=0&&Number.isFinite(Math.fround(u))))throw new Error("Invalid SDF collision distances");const r=new Uint32Array(20),l=new Float32Array(r.buffer);return r.set([c,i,e.cacheSize,e.randomSamples]),l.set([s,e.epsilon,e.alpha,e.tolerance],4),l.set([e.margin,e.replacementThreshold,+(e.signedSeparation??!1),+(e.meshVertexContacts??!1)],8),r.set([e.maxIterations,+e.warmStart,+e.curvatureSampling,+e.skipConvexSamples],12),r[16]=e.optimizer,l[17]=e.optimizer===2?e.stepSize:0,r[18]=+(e.optimizer===2&&(e.sgdGradientStopOnly??!1)),g(l.subarray(4,12),"SDF parameters"),r}function H(c,i,s=S){const e=z(E(s));if(!Number.isSafeInteger(i)||i<0||c.byteLength<i*e*4)throw new Error("SDF result buffer too short");const t=new Uint32Array(c),r=new Float32Array(c),l=[];for(let u=0;u<i;u++){const n=u*e,a=t[n+3];if(a>s)throw new Error("Invalid SDF result count");const d=[];for(let h=0;h<a;h++){const f=n+8+h*_;g(r.subarray(f,f+16),"SDF output"),d.push({x:Array.from(r.slice(f,f+3)),depth:r[f+3],normal:Array.from(r.slice(f+4,f+7)),separation:r[f+7],anchorA:Array.from(r.slice(f+8,f+11)),anchorB:Array.from(r.slice(f+12,f+15)),rank:r[f+15],active:!!t[f+16],cached:!!t[f+17],id:t[f+18]})}l.push({a:t[n],b:t[n+1],key:t[n+2],queries:t[n+4],iterations:t[n+5],points:d})}return l}const O=(c=S)=>`
${A}
struct SdfBody { position: vec4f, rotation: vec4f, velocity: vec4f, omega: vec4f, lo: vec4f, hi: vec4f, anchorRotation: vec4f }
struct Point { x: vec4f, normal: vec4f, anchorA: vec4f, anchorB: vec4f, flags: vec4u, ellipsoidA: vec4f, ellipsoidB: vec4f }
struct Result { identity: vec4u, stats: vec4u, points: array<Point,${c}> }
// counts: bodies, pair capacity, cell table size, cache table size.
// offsets: next links, large head, pair counter, cache table. The next two words
// after the pair counter hold tested pairs and large-body count.
struct BroadParams { counts: vec4u, offsets: vec4u, distances: vec4f }
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<uniform> broad: BroadParams;
@group(0) @binding(2) var<storage,read> bodies: array<SdfBody>;
@group(0) @binding(3) var<storage,read_write> grid: array<atomic<u32>>;
@group(0) @binding(4) var<storage,read_write> pairs: array<vec4u>;
@group(0) @binding(5) var<storage,read> previous: array<Result>;
@group(0) @binding(6) var<storage,read> statics: array<u32>;
@group(0) @binding(7) var<storage,read> joints: array<Joint>;
@group(0) @binding(8) var<storage,read> filters: array<vec2u>;
@group(0) @binding(9) var<storage,read_write> counters: array<atomic<u32>>;
const EMPTY=0xffffffffu;
${B}
fn mixHash(value: u32) -> u32 {
  var x=value; x=(x^(x>>16u))*0x7feb352du; x=(x^(x>>15u))*0x846ca68bu; return x^(x>>16u);
}
fn pairHash(a:u32,b:u32) -> u32 { return mixHash(a^mixHash(b)); }
fn cell(i:u32) -> vec3i {
  let p=(bodies[i].lo.xyz*0.5+bodies[i].hi.xyz*0.5)/broad.distances.x;
  // Saturation preserves correctness (aliases are AABB-tested), avoids int overflow
  // in neighbour offsets, but remote saturated regions can lose spatial efficiency.
  return vec3i(clamp(floor(p),vec3f(-1e9),vec3f(1e9)));
}
fn bucket(c:vec3i) -> u32 { return mixHash((bitcast<u32>(c.x)*0x8da6b343u)^(bitcast<u32>(c.y)*0xd8163841u)^(bitcast<u32>(c.z)*0xcb1ab31fu))&(broad.counts.z-1u); }
fn large(i:u32) -> bool { return any(bodies[i].hi.xyz-bodies[i].lo.xyz+vec3f(broad.distances.y)>vec3f(broad.distances.x)); }
@compute @workgroup_size(64) fn clearGrid(@builtin(global_invocation_id) id:vec3u) {
  let i=id.x;
  if(i<arrayLength(&grid)) { atomicStore(&grid[i],EMPTY); }
  if(i<broad.counts.y) { pairs[i]=vec4u(EMPTY); }
  // These words are assigned only by their own invocation, never by a racing clear.
  if(i>=broad.offsets.z && i<=broad.offsets.z+2u) { atomicStore(&grid[i],0u); }
}
@compute @workgroup_size(64) fn buildGrid(@builtin(global_invocation_id) id:vec3u) {
  let i=id.x; if(i>=broad.counts.x) { return; }
  var head=bucket(cell(i));
  if(large(i)) { head=broad.offsets.y; atomicAdd(&grid[broad.offsets.z+2u],1u); }
  let old=atomicExchange(&grid[head],i); atomicStore(&grid[broad.offsets.x+i],old);
}
@compute @workgroup_size(64) fn cachePairs(@builtin(global_invocation_id) id:vec3u) {
  let i=id.x; if(i>=broad.counts.y) { return; }
  let p=previous[i].identity;
  if(p.x>=broad.counts.x || p.x<=p.y) { return; }
  var h=pairHash(p.x,p.y)&(broad.counts.w-1u);
  for(var probe=0u;probe<2u*broad.counts.w;probe++) {
    let result=atomicCompareExchangeWeak(&grid[broad.offsets.w+h],EMPTY,i);
    if(result.exchanged) { return; }
    if(result.old_value!=EMPTY) { h=(h+1u)&(broad.counts.w-1u); }
  }
  atomicOr(&counters[C_OVERFLOW],1u);
}
fn previousSlot(a:u32,b:u32) -> u32 {
  var h=pairHash(a,b)&(broad.counts.w-1u);
  for(var probe=0u;probe<broad.counts.w;probe++) {
    let i=atomicLoad(&grid[broad.offsets.w+h]); if(i==EMPTY) { return EMPTY; }
    if(all(previous[i].identity.xy==vec2u(a,b))) { return i; }
    h=(h+1u)&(broad.counts.w-1u);
  }
  return EMPTY;
}
fn candidate(i:u32,j:u32) {
  let a=max(i,j); let b=min(i,j); atomicAdd(&grid[broad.offsets.z+1u],1u);
  let ba=bodies[a]; let bb=bodies[b]; let fa=filters[a]; let fb=filters[b];
  if((ba.velocity.w!=0.0&&bb.velocity.w!=0.0) || (fa.x&fb.y)==0u || (fb.x&fa.y)==0u ||
    any(ba.lo.xyz>bb.hi.xyz+vec3f(broad.distances.y)) || any(bb.lo.xyz>ba.hi.xyz+vec3f(broad.distances.y)) || ignored(a,b)) { return; }
  let slot=atomicAdd(&grid[broad.offsets.z],1u);
  if(slot>=broad.counts.y) {
    atomicOr(&counters[C_OVERFLOW],1u); atomicAdd(&counters[C_PAIRS],1u); return;
  }
  // The hash is a sampling key; exact (a,b) is the identity, even on hash collision.
  pairs[slot]=vec4u(a,b,pairHash(a,b),previousSlot(a,b));
}
@compute @workgroup_size(64) fn findPairs(@builtin(global_invocation_id) id:vec3u) {
  let i=id.x; if(i>=broad.counts.x) { return; }
  let isLarge=large(i);
  if(!isLarge) {
    let c=cell(i);
    for(var z=-1;z<=1;z++) { for(var y=-1;y<=1;y++) { for(var x=-1;x<=1;x++) {
      let neighbor=c+vec3i(x,y,z); var j=atomicLoad(&grid[bucket(neighbor)]);
      while(j!=EMPTY) {
        if(i>j && all(cell(j)==neighbor)) { candidate(i,j); }
        j=atomicLoad(&grid[broad.offsets.x+j]);
      }
    } } }
  }
  var j=atomicLoad(&grid[broad.offsets.y]);
  while(j!=EMPTY) {
    if(!isLarge || i>j) { candidate(i,j); }
    j=atomicLoad(&grid[broad.offsets.x+j]);
  }
}
`,x=c=>2**Math.ceil(Math.log2(Math.max(2,c)));function N(c,i,s){const e=i.length,t=Math.min(c.limits.maxBufferSize,c.limits.maxStorageBufferBindingSize),r=E(s.maxPointsPerPair??S),l=Math.min(Math.floor(t/(z(r)*4)),c.limits.maxComputeWorkgroupsPerDimension*64),u=s.maxPairs??Math.max(1,Math.min(e*(e-1)/2,Math.max(64,e*8),l)),n=i.map(m=>Math.hypot(...m.field.bounds.max.map((o,y)=>o-m.field.bounds.min[y]))*(m.scale??1)).sort((m,o)=>m-o),a=Math.fround(s.cellSize??n[Math.floor(e/2)]);if(!Number.isSafeInteger(u)||u<1||u>l)throw new Error("Invalid SDF broadphase pair capacity");if(!(a>0)||!Number.isFinite(a))throw new Error("Invalid SDF broadphase cell size");const d=x(e*2),h=x(u*2),f=d+e+4+h;if(f*4>t||Math.ceil(Math.max(f,u)/64)>c.limits.maxComputeWorkgroupsPerDimension)throw new Error("SDF spatial grid exceeds device limits");return{maxPairs:u,maxPoints:r,cellSize:a,tableSize:d,cacheSize:h,words:f}}class w{grid;uniform;layout;pipelines;device;size;bodyCount;disposed=!1;static async create(i,s,e){const t=i.createShaderModule({label:"sdf spatial broadphase",code:O(e.maxPoints)}),r=await t.getCompilationInfo(),l=r.messages.filter(h=>h.type==="error");if(l.length)throw new Error(l.map(h=>h.message).join(`
`));const u=["uniform","uniform","read-only-storage","storage","storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","storage"],n=i.createBindGroupLayout({entries:u.map((h,f)=>({binding:f,visibility:GPUShaderStage.COMPUTE,buffer:{type:h}}))}),a=i.createPipelineLayout({bindGroupLayouts:[n]}),d=[];for(const h of["clearGrid","buildGrid","cachePairs","findPairs"])d.push(await i.createComputePipelineAsync({layout:a,compute:{module:t,entryPoint:h}}));return new w(i,s,e,n,d)}constructor(i,s,e,t,r){this.device=i,this.bodyCount=s,this.size=e,this.layout=t,this.pipelines=r,this.grid=i.createBuffer({label:"sdf spatial grid/cache",size:e.words*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC});try{this.uniform=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}catch(l){throw this.grid.destroy(),l}}resized(i){const s=x(i*2),e=this.size.tableSize+this.bodyCount+4+s,t=Math.min(this.device.limits.maxBufferSize,this.device.limits.maxStorageBufferBindingSize);if(!Number.isSafeInteger(i)||i<this.size.maxPairs||i*z(this.size.maxPoints)*4>t||e*4>t||Math.ceil(Math.max(e,i)/64)>this.device.limits.maxComputeWorkgroupsPerDimension)throw new Error("SDF growth exceeds device limits");return new w(this.device,this.bodyCount,{...this.size,maxPairs:i,cacheSize:s,words:e},this.layout,this.pipelines)}encode(i,s,e,t){if(this.disposed)throw new Error("SDF spatial broadphase disposed");const r=this.size,l=this.bodyCount,u=new Uint32Array(12),n=new Float32Array(u.buffer);u.set([l,r.maxPairs,r.tableSize,r.cacheSize,r.tableSize,r.tableSize+l,r.tableSize+l+1,r.tableSize+l+4]),n.set([r.cellSize,t],8),this.device.queue.writeBuffer(this.uniform,0,u);const a=[s.params,this.uniform,e.storage.bodies,this.grid,e.storage.pairs,e.storage.current,s.statics,s.joints,s.filters,s.counters],d=this.device.createBindGroup({layout:this.layout,entries:a.map((h,f)=>({binding:f,resource:{buffer:h}}))});i.setBindGroup(0,d),[Math.max(r.words,r.maxPairs),l,r.maxPairs,l].forEach((h,f)=>{i.setPipeline(this.pipelines[f]),i.dispatchWorkgroups(Math.ceil(h/64))})}async readStats(){if(this.disposed)throw new Error("SDF spatial broadphase disposed");const i=this.device.createBuffer({size:12,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{const s=this.device.createCommandEncoder();s.copyBufferToBuffer(this.grid,(this.size.tableSize+this.bodyCount+1)*4,i,0,12),this.device.queue.submit([s.finish()]),await i.mapAsync(GPUMapMode.READ);const e=new Uint32Array(i.getMappedRange());return{pairs:e[0],testedPairs:e[1],largeBodies:e[2],capacity:this.size.maxPairs,cellSize:this.size.cellSize}}finally{i.destroy()}}destroy(){this.disposed||(this.disposed=!0,this.grid.destroy(),this.uniform.destroy())}}const W=Object.freeze(Object.defineProperty({__proto__:null,SdfSpatialBroadphase:w,sdfBroadphaseOptions:N},Symbol.toStringTag,{value:"Module"}));export{S,v as a,j as b,E as c,G as d,L as e,T as f,H as g,N as h,w as i,W as j,C as p,z as s};
