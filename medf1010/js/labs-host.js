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
    container.innerHTML = `<div style="padding:24px;color:var(--stage-muted)">Lab "${labId}" not found.</div>`;
    return;
  }
  container.innerHTML = `<div id="lab2d-mount" class="lab2d-host"></div>`;
  const mod = await loader();
  const mount = container.querySelector('#lab2d-mount');
  const fn = Object.values(mod).find(v => typeof v === 'function');
  if (fn) {
    fn(mount);
  }
}

export function mount3DAtlasIframe(container, ch = '', lab = '') {
  const qs = new URLSearchParams({ embed: '1' });
  if (ch) qs.set('ch', ch);
  if (lab) qs.set('lab', lab);
  const src = `./atlas/?${qs.toString()}`;
  container.innerHTML = `
    <iframe src="${src}" title="MEDF1010 3D Molecular Studio" style="width:100%;height:100%;min-height:460px;border:none;display:block;background:#060a14"></iframe>
  `;
}
