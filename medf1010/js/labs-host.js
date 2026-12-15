// Lazy-loaded 2D Labs & 3D Molecular Scene Host for MEDF1010
const LAB_LOADERS = {
  BloodBufferLab: () => import('../atlas/src/labs2d/BloodBufferLab.js'),
  EnzymeKineticsLab: () => import('../atlas/src/labs2d/EnzymeKineticsLab.js'),
  LipoproteinLab: () => import('../atlas/src/labs2d/LipoproteinLab.js'),
  CellCycleLab: () => import('../atlas/src/labs2d/CellCycleLab.js')
};

export async function mount2DLab(container, labId) {
  const loader = LAB_LOADERS[labId];
  if (!loader) {
    container.innerHTML = `<div style="padding:24px;color:var(--stage-muted)">Lab not found.</div>`;
    return;
  }
  container.innerHTML = `<div id="lab2d-mount" style="padding:18px;background:var(--bg-sheet);color:var(--ink-primary);min-height:100%"></div>`;
  const mod = await loader();
  const mount = container.querySelector('#lab2d-mount');
  const fn = Object.values(mod).find(v => typeof v === 'function');
  if (fn) {
    fn(mount);
  }
}

export function mount3DAtlasIframe(container, sceneId = '') {
  const src = sceneId ? `./atlas/?scene=${encodeURIComponent(sceneId)}` : './atlas/';
  container.innerHTML = `
    <iframe src="${src}" title="MEDF1010 3D Molecular Studio" style="width:100%;height:100%;min-height:460px;border:none;display:block;background:#060a14"></iframe>
  `;
}
