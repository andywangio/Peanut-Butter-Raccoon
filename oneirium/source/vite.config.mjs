import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('.',import.meta.url));
export default {base:'./',resolve:{alias:[
 {find:/^three-avbd\/advanced$/,replacement:root+'valley/vendor/three-avbd/src/lib/advanced.ts'},
 {find:/^three-avbd$/,replacement:root+'valley/vendor/three-avbd/src/lib/world.ts'},
 {find:/^three\/webgpu$/,replacement:root+'valley/src/physics/three-webgpu-shim.js'}
]},build:{target:'es2022',rollupOptions:{input:{valley:root+'index.html',garden:root+'garden.html'}}}};
