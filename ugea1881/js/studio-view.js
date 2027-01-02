// TCM Studio: match the pairs. Facts only; the game is in shared/js/match-pairs.js.
import { mountMatch } from '../../shared/js/match-pairs.js';

const SETS = [
  { id: 'roles', label: 'Ma Huang Tang', left: 'Herb', right: 'Role in the formula', note: 'Order of rank: Chief 君, Deputy 臣, Assistant 佐, Envoy 使.', pairs: [
    ['Ma Huang 麻黃, Ephedra, 9 g', 'Chief 君', 'Pungent and warm. Treats the main problem, wind-cold on the surface, and drives the sweating.'],
    ['Gui Zhi 桂枝, Cinnamon twig, 6 g', 'Deputy 臣', 'Pungent, sweet and warm. Helps the Chief cause sweating, warms the channels and eases body aches.'],
    ['Xing Ren 杏仁, Apricot kernel, 6 g', 'Assistant 佐', 'Bitter and warm. Treats the cough and wheeze, and tempers the harsh herbs.'],
    ['Gan Cao 甘草, Licorice, 3 g', 'Envoy 使', 'Sweet. Guides the formula to its target and harmonizes the other herbs.']] },
  { id: 'sounds', label: 'Six healing sounds', left: 'Organ', right: 'Sound', pairs: [
    ['Liver', 'SHHHHHH'], ['Heart', 'HAWWWW'], ['Spleen and stomach', 'WHHOOOO'], ['Lungs', 'SSSSSSSSSS'], ['Kidneys', 'HOOOOOO'], ['San Jiao and gallbladder', 'HHEEEEEEE']] },
  { id: 'baduanjin', label: 'Baduanjin', left: 'Organ', right: 'Movement', pairs: [
    ['Liver', 'Clench the fists and glare fiercely'], ['Heart', 'Sway the head and shake the tail'], ['Spleen and stomach', 'Separate heaven and earth'], ['Lungs', 'Draw the bow to shoot the eagle'], ['Kidneys', 'Two hands hold the feet'], ['San Jiao', 'Two hands hold up the heavens']] },
  { id: 'yin', label: 'Yin meridians', left: 'Organ', right: 'Meridian', note: 'Yin meridians belong to the Zang organs and the pericardium, and run on the inner side of the limbs, chest and abdomen.', pairs: [
    ['Lung', 'Hand Taiyin'], ['Pericardium', 'Hand Jueyin'], ['Heart', 'Hand Shaoyin'], ['Spleen', 'Foot Taiyin'], ['Liver', 'Foot Jueyin'], ['Kidney', 'Foot Shaoyin']] },
  { id: 'yang', label: 'Yang meridians', left: 'Organ', right: 'Meridian', note: 'Yang meridians belong to the six Fu organs, and run on the outer side of the limbs, head and trunk.', pairs: [
    ['Large intestine', 'Hand Yangming'], ['San Jiao', 'Hand Shaoyang'], ['Small intestine', 'Hand Taiyang'], ['Stomach', 'Foot Yangming'], ['Gallbladder', 'Foot Shaoyang'], ['Bladder', 'Foot Taiyang']] }
];
export function renderStudioView(container) {
  mountMatch(container, { title: 'TCM Studio', intro: 'Tap one item on each side to make a pair. Nothing is shown first, so each match comes from memory.', sets: SETS, store: 'ugea1881_match_v1' });
}
