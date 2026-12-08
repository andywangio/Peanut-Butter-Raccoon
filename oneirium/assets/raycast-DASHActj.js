import{S as G,F as P,B as O,q as A,s as I,z as T,p as $}from"./voxel-sxp7BP1q.js";const p=16,U=65535,D=`
@compute @workgroup_size(64)
fn nearest(@builtin(global_invocation_id) id: vec3u) {
  let b = id.x;
  if (b >= params.bodies || ignored(b)) { return; }
  let h = trace(b, rays[id.y]);
  if (h.t >= 0.0) { atomicMin(&best[2u * id.y], bitcast<u32>(h.t)); }
}

@compute @workgroup_size(64)
fn owner(@builtin(global_invocation_id) id: vec3u) {
  let b = id.x;
  if (b >= params.bodies || ignored(b)) { return; }
  let h = trace(b, rays[id.y]);
  if (h.t >= 0.0 && bitcast<u32>(h.t) == atomicLoad(&best[2u * id.y])) { atomicMin(&best[2u * id.y + 1u], b); }
}

@compute @workgroup_size(64)
fn finish(@builtin(global_invocation_id) id: vec3u) {
  let r = id.x;
  if (r >= params.rays) { return; }
  let b = atomicLoad(&best[2u * r + 1u]);
  if (b == NONE) {
    hits[2u * r] = vec4f(0.0, 0.0, 0.0, -1.0);
    return;
  }
  let h = trace(b, rays[r]);
  hits[2u * r] = vec4f(worldNormal(b, h.n), h.t);
  hits[2u * r + 1u] = vec4f(bitcast<f32>(b), 0.0, 0.0, 0.0);
}
`,H=`
struct Ray { o: vec4f, d: vec4f }   // o.w: the most distance, d: unit direction
struct Params { bodies: u32, rays: u32, ignored: u32, mask: u32, ignore: array<vec4u, ${p/4}> }
struct Hit { t: f32, n: vec3f }

@group(0) @binding(0) var<storage, read> bodies: array<vec4f>;
@group(0) @binding(1) var<storage, read> hulls: array<vec4u>;
@group(0) @binding(2) var<storage, read> rays: array<Ray>;
@group(0) @binding(3) var<storage, read_write> best: array<atomic<u32>>;   // per ray: distance bits, body
@group(0) @binding(4) var<storage, read_write> hits: array<vec4f>;         // per ray: normal + distance, body bits
@group(0) @binding(5) var<uniform> params: Params;
@group(0) @binding(6) var<storage, read> filters: array<vec2u>;          // per body: groups, collides with

const STRIDE = ${O/4}u;
const NONE = 0xffffffffu;
const MISS = Hit(-1.0, vec3f(0.0));

fn turn(q: vec4f, v: vec3f) -> vec3f {
  let t = 2.0 * cross(q.xyz, v);
  return v + q.w * t + cross(q.xyz, t);
}

fn ignored(b: u32) -> bool {
  if ((filters[b].x & params.mask) == 0u) { return true; }
  for (var i = 0u; i < params.ignored; i++) {
    if (params.ignore[i / 4u][i % 4u] == b) { return true; }
  }
  return false;
}

/** Ray r against body b: the distance to its surface (0 from inside) and the normal there, in the body's frame. */
fn trace(b: u32, r: Ray) -> Hit {
  let base = b * STRIDE;
  let q = bodies[base + ${A/4}u];
  let size = bodies[base + ${I/4}u].xyz;
  let shape = bodies[base + ${T/4}u].w;
  let inv = vec4f(-q.xyz, q.w);
  let o = turn(inv, r.o.xyz - bodies[base + ${$/4}u].xyz);
  let d = turn(inv, r.d.xyz);
  var t: f32;
  var n: vec3f;
  if (abs(shape - ${G}.0) < 0.5) {
    let radius = size.x * 0.5;
    let bh = dot(o, d);
    let c = dot(o, o) - radius * radius;
    let disc = bh * bh - c;
    if (disc < 0.0) { return MISS; }
    t = -bh - sqrt(disc);
    if (c <= 0.0) { t = 0.0; } else if (t < 0.0) { return MISS; }
    n = select(normalize(o + d * t), -d, c <= 0.0);
  } else {
    // A convex shape as planes: entering through the last plane crossed inwards, out at the first crossed outwards
    var tin = -3.0e38;
    var tout = 3.0e38;
    let isHull = shape > ${P}.0 - 0.5;
    var faces = 6u;
    var fs = 0u;
    if (isHull) {
      let head = hulls[u32(shape - ${P}.0 + 0.5)];
      fs = head.z;
      faces = head.w;
    }
    for (var k = 0u; k < faces; k++) {
      var plane: vec4f;
      if (isHull) { plane = bitcast<vec4f>(hulls[fs + 2u * k]); }
      else {
        // A box's faces: +x -x +y -y +z -z, half its size out
        let axis = k / 2u;
        var e = vec3f(0.0);
        e[axis] = select(-1.0, 1.0, k % 2u == 0u);
        plane = vec4f(e, size[axis] * 0.5);
      }
      let denom = dot(plane.xyz, d);
      let dist = plane.w - dot(plane.xyz, o);
      if (abs(denom) < 1.0e-12) {
        if (dist < 0.0) { return MISS; }
        continue;
      }
      let s = dist / denom;
      if (denom < 0.0) {
        if (s > tin) { tin = s; n = plane.xyz; }
      } else {
        tout = min(tout, s);
      }
      if (tin > tout) { return MISS; }
    }
    if (tout < 0.0) { return MISS; }
    t = tin;
    if (t <= 0.0) { t = 0.0; n = -d; }
  }
  if (t > r.o.w) { return MISS; }
  // (Never -0: its bits would sort as a huge distance)
  return Hit(select(t, 0.0, t <= 0.0), n);
}

fn worldNormal(b: u32, n: vec3f) -> vec3f {
  return normalize(turn(bodies[b * STRIDE + ${A/4}u], n));
}
${D}
`;class C{device;pipelines;layout;constructor(n,y=H){this.device=n;const h=n.createShaderModule({label:"raycast",code:y}),s=i=>({visibility:GPUShaderStage.COMPUTE,buffer:{type:i}});this.layout=n.createBindGroupLayout({label:"raycast",entries:[s("read-only-storage"),s("read-only-storage"),s("read-only-storage"),s("storage"),s("storage"),s("uniform"),s("read-only-storage")].map((i,r)=>({...i,binding:r}))});const b=n.createPipelineLayout({bindGroupLayouts:[this.layout]}),u=i=>n.createComputePipeline({label:`raycast ${i}`,layout:b,compute:{module:h,entryPoint:i}});this.pipelines={nearest:u("nearest"),owner:u("owner"),finish:u("finish")}}async cast(n,y,h,s,b,u=[],i=4294967295){const r=b.length;if(!r)return[];if(u.length>p)throw new Error(`raycast: at most ${p} bodies to ignore`);if(r>U)throw new Error(`raycast: at most ${U} rays a call`);const c=this.device,o=new Float32Array(r*8);b.forEach((e,t)=>{const a=Math.hypot(e.direction[0],e.direction[1],e.direction[2])||1,w=[e.direction[0]/a,e.direction[1]/a,e.direction[2]/a];o.set([e.origin[0],e.origin[1],e.origin[2],e.maxDistance??3e38,w[0],w[1],w[2],0],t*8)});const g=new Uint32Array(4+p);g.set([s,r,u.length,i>>>0]),g.set(u,4);const x=new Uint32Array(2*r);for(let e=0;e<r;e++)x.set([2139095039,4294967295],2*e);const m=(e,t)=>{const a=c.createBuffer({size:Math.max(16,e.byteLength),usage:t|GPUBufferUsage.COPY_DST});return c.queue.writeBuffer(a,0,e),a},B=m(o,GPUBufferUsage.STORAGE),_=m(x,GPUBufferUsage.STORAGE),v=c.createBuffer({size:r*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),z=m(g,GPUBufferUsage.UNIFORM),d=c.createBuffer({size:r*32,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),M=c.createBindGroup({layout:this.layout,entries:[n,y,B,_,v,z,h].map((e,t)=>({binding:t,resource:{buffer:e}}))}),S=c.createCommandEncoder({label:"raycast"}),f=S.beginComputePass({label:"raycast"});f.setBindGroup(0,M);const E=Math.max(1,Math.ceil(s/64));for(const e of["nearest","owner"])f.setPipeline(this.pipelines[e]),f.dispatchWorkgroups(E,r);f.setPipeline(this.pipelines.finish),f.dispatchWorkgroups(Math.ceil(r/64)),f.end(),S.copyBufferToBuffer(v,0,d,0,r*32),c.queue.submit([S.finish()]);let l;try{await d.mapAsync(GPUMapMode.READ),l=new Float32Array(d.getMappedRange().slice(0)),d.unmap()}finally{for(const e of[B,_,v,z,d])e.destroy()}const R=new Uint32Array(l.buffer);return Array.from({length:r},(e,t)=>{const a=l[t*8+3];return a<0?null:{index:R[t*8+4],distance:a,point:[o[t*8]+o[t*8+4]*a,o[t*8+1]+o[t*8+5]*a,o[t*8+2]+o[t*8+6]*a],normal:[l[t*8],l[t*8+1],l[t*8+2]]}})}}export{C as R,D as a};
