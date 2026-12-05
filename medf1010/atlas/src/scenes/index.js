import { createWaterHBondsSim } from './Sim_WaterHBonds.js';
import { createLipoproteinSim } from './Sim_Lipoprotein.js';
import { createBloodClottingSim } from './Sim_BloodClotting.js';
import { createHemoglobinSim } from './Sim_Hemoglobin.js';
import { createMitochondriaSim } from './Sim_Mitochondria.js';
import { createMembraneSim } from './Sim_Membrane.js';
import { createKinesinSim } from './Sim_Kinesin.js';
import { createSignalingSim } from './Sim_Signaling.js';

export const FLAGSHIP_3D_LABS = {
  L01: { id: 'L01', short: 'Water & H-Bonds', create: createWaterHBondsSim },
  L12: { id: 'L12', short: 'Blood Clot', create: createBloodClottingSim },
  L02: { id: 'L02', short: 'Hemoglobin', create: createHemoglobinSim },
  L05: { id: 'L05', short: 'Mitochondria', create: createMitochondriaSim },
  L06: { id: 'L06', short: 'Lipoproteins', create: createLipoproteinSim },
  L07: { id: 'L07', short: 'Membrane', create: createMembraneSim },
  L08: { id: 'L08', short: 'Kinesin', create: createKinesinSim },
  L11: { id: 'L11', short: 'Signaling', create: createSignalingSim },
};
