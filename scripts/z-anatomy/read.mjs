import fs from 'fs'; globalThis.window=globalThis; globalThis.document={createElementNS:()=>({style:{}})}; globalThis.self=globalThis;
const THREE=await import('three'); const {FBXLoader}=await import('three/addons/loaders/FBXLoader.js');
export const load=f=>{const b=fs.readFileSync(f);const g=new FBXLoader().parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');g.updateMatrixWorld(true);return g};
export {THREE};
if(process.argv[2])for(const f of process.argv.slice(2)){const g=load(f);let n=0,t=0;const names=new Set();const box=new THREE.Box3();const ex=[];
g.traverse(o=>{if(!o.isMesh)return;n++;const p=o.geometry.attributes.position;t+=(o.geometry.index?o.geometry.index.count:p.count)/3;names.add(o.name.replace(/([._]?[lr])?$/,''));const b=new THREE.Box3().setFromObject(o);box.union(b);if(/spleen|thymus|^Anterior_cruciate|Anterior cruc/i.test(o.name)||ex.length<2)ex.push([o.name,o.parent?.name,b.min.toArray().map(x=>+x.toFixed(3)),b.max.toArray().map(x=>+x.toFixed(3))])});
console.log('##',f,n,Math.round(t),JSON.stringify(box),g.scale.x);ex.forEach(e=>console.log(JSON.stringify(e)));console.log([...names].sort().join('; '))}
