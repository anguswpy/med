// Labs tab list. The models themselves live in models.js and also sit inside the lectures.
import { MODELS, mountModel } from './models.js';

export const LAB_LIST = Object.entries(MODELS).map(([id, m]) => ({ id, unit: m.no, title: m.title }));
const OLD = { ActionPotentialLab: 'ap', CardiacCycleLab: 'pv', FluidCompartmentLab: 'fluid', AcidBaseLab: 'acid', O2HbMechanicsLab: 'o2' };
export const labId = (id) => OLD[id] || id;
export function mountPhysiologyLab(container, id) {
  mountModel(container, labId(id));
  return () => {};
}
