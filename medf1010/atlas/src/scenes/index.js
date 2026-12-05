import { createWaterHBondsSim } from './Sim_WaterHBonds.js';
import { createHemoglobinSim } from './Sim_Hemoglobin.js';
import { createProteinFoldingSim } from './Sim_ProteinFolding.js';
import { createBiocatalysisSim } from './Sim_Biocatalysis.js';
import { createCarbohydratesSim } from './Sim_Carbohydrates.js';
import { createMitochondriaSim } from './Sim_Mitochondria.js';
import { createLipoproteinSim } from './Sim_Lipoprotein.js';
import { createCellExplorerSim } from './Sim_CellExplorer.js';
import { createMembraneSim } from './Sim_Membrane.js';
import { createKinesinSim } from './Sim_Kinesin.js';
import { createSecretorySim } from './Sim_Secretory.js';
import { createDNAHelixSim } from './Sim_DNAHelix.js';
import { createVisualCycleSim } from './Sim_VisualCycle.js';
import { createSignalingSim } from './Sim_Signaling.js';
import { createBloodClottingSim } from './Sim_BloodClotting.js';
import { createImmuneHuntSim } from './Sim_ImmuneHunt.js';

export const LABS_3D = {
  L01_water: createWaterHBondsSim,
  L02_hb: createHemoglobinSim,
  L02_folding: createProteinFoldingSim,
  L03_enzyme: createBiocatalysisSim,
  L04_carbs: createCarbohydratesSim,
  L05_mito: createMitochondriaSim,
  L06_lipo: createLipoproteinSim,
  L07_cell: createCellExplorerSim,
  L07_membrane: createMembraneSim,
  L08_kinesin: createKinesinSim,
  L08_secretory: createSecretorySim,
  L09_dna: createDNAHelixSim,
  L10_visual: createVisualCycleSim,
  L11_signaling: createSignalingSim,
  L12_clot: createBloodClottingSim,
  L12_immune: createImmuneHuntSim,
};
