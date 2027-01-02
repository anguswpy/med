// Search for the 3D body: lecture structures, everyday group names ("hamstrings", "kneecap", "IVC") and every named part of the model.
import { SYSTEMS, LECTURE_STRUCTURES } from '../data/medu1110-curriculum.js';

// Name | other names people type | parts of the model
const GROUPS = `
Heart (whole)|heart,cor,心臟|right atrium;left atrium;right ventricle;left ventricle
Left lung|lung left,左肺|superior lobe of left lung;inferior lobe of left lung
Right lung|lung right,右肺|superior lobe of right lung;middle lobe of right lung;inferior lobe of right lung
Lungs|lung,pulmones,肺|superior lobe of left lung;inferior lobe of left lung;superior lobe of right lung;middle lobe of right lung;inferior lobe of right lung
Larynx (cartilages)|larynx,voice box,vocal cords,laryngeal,adams apple,喉|thyroid cartilage;cricoid cartilage;arytenoid cartilage;epiglottis
Aorta (whole)|aorta,主動脈|ascending aorta;*arch of aorta*;*aortic arch*;*thoracic aorta*;abdominal aorta
Inferior vena cava|ivc,vena cava inferior,下腔靜脈|inferior vena cava (thoracic part);inferior vena cava (abdominal part)
Mitral valve (left atrioventricular)|mitral,bicuspid valve,av valve left|*leaflet of left atrioventricular valve*
Tricuspid valve (right atrioventricular)|tricuspid,av valve right|*leaflet of right atrioventricular valve*
Pulmonary valve|semilunar valve|*leaflet of pulmonary valve*
Aortic valve|semilunar valve|left coronary leaflet;right coronary leaflet;non-coronary leaflet
Brain|cerebrum,cerebral cortex,cerebral hemisphere,腦|*gyrus*;*cerebell*;midbrain;pons;medulla oblongata;thalamus;corpus callosum
Brainstem|brain stem,腦幹|midbrain;pons;medulla oblongata
Cerebellum|小腦|*cerebell* lobule
Spinal cord|脊髓|*of spinal cord*
Brachial plexus|臂叢|*of brachial plexus*
Skull|cranium,顱骨|frontal bone;parietal bone;temporal bone;occipital bone;sphenoid bone;ethmoid bone;maxilla;mandible;zygomatic bone;nasal bone
Cervical spine (C1–C7)|neck bones,cervical vertebrae|atlas (c1);axis (c2);vertebra c3;vertebra c4;vertebra c5;vertebra c6;vertebra c7
Thoracic spine (T1–T12)|thoracic vertebrae|*vertebra t*
Lumbar spine (L1–L5)|lower back,lumbar vertebrae|*vertebra l*
Vertebral column|spine,backbone,spinal column,脊柱|*vertebra *;atlas (c1);axis (c2);sacrum;coccyx
Ribs|rib cage,ribcage,肋骨|*rib
Shoulder joint (bones)|shoulder,glenohumeral,肩關節|scapula;humerus;clavicle
Elbow joint (bones)|elbow,肘|humerus;radius;ulna
Hip joint (bones)|hip,pelvic girdle,髖關節|hip bone;femur
Knee joint (bones)|knee,膝關節|femur;patella;tibia;fibula
Ankle joint (bones)|ankle,踝|tibia;fibula;talus;calcaneus
Knee ligaments and menisci|unhappy triad,acl,pcl,mcl,lcl,cruciate ligaments,collateral ligaments,menisci,膝韌帶|anterior cruciate ligament;posterior cruciate ligament;medial meniscus;lateral meniscus;superficial part of tibial collateral ligament;deep part of tibial collateral ligament;fibular collateral ligament
Hip ligaments|iliofemoral ligament,y ligament of bigelow,髖韌帶|descending part of iliofemoral ligament;transverse part of iliofemoral ligament;pubofemoral ligament;ischiofemoral ligament
Ankle ligaments|ankle sprain,lateral ligament of ankle,踝韌帶|anterior talofibular ligament;calcaneofibular ligament;posterior talofibular ligament;tibionavicular ligament;tibiocalcaneal ligament;posterior tibiotalar ligament
Deltoid ligament of the ankle|medial ligament of ankle|tibionavicular ligament;tibiocalcaneal ligament;posterior tibiotalar ligament
Shoulder ligaments and labrum|rotator interval,肩韌帶|glenoid labrum;superior glenohumeral ligament;middle glenohumeral ligament;inferior glenohumeral ligament;coracohumeral ligament;coraco-acromial ligament
Intervertebral discs|slipped disc,disc,discs,iv disc,椎間盤|*intervertebral disc*
Ligaments of the spine|lumbar puncture layers,脊柱韌帶|anterior longitudinal ligament;posterior longitudinal ligament;ligamenta flava;interspinous ligaments;supraspinous ligament;nuchal ligament
Carpal bones (wrist)|wrist,carpals,腕骨|scaphoid bone;lunate bone;triquetrum bone;pisiform bone;trapezium bone;trapezoid bone;capitate bone;hamate bone
Bony pelvis|pelvis,骨盆|hip bone;sacrum;coccyx
Rotator cuff|sits muscles,肩袖|supraspinatus muscle;infraspinatus muscle;teres minor muscle;subscapularis muscle
Deltoid|三角肌|*part of deltoid muscle*
Pectoralis major|pecs,chest muscle,胸大肌|*head of pectoralis major muscle*;(abdominal part of pectoralis major muscle)
Biceps brachii|biceps,肱二頭肌|long head of biceps brachii;short head of biceps brachii
Triceps brachii|triceps,肱三頭肌|*head of triceps brachii*
Quadriceps femoris|quads,quadriceps,股四頭肌|rectus femoris muscle;vastus lateralis muscle;vastus medialis muscle;vastus intermedius muscle
Hamstrings|hamstring,膕繩肌|long head of biceps femoris;short head of biceps femoris;semitendinosus muscle;semimembranosus muscle
Biceps femoris|股二頭肌|long head of biceps femoris;short head of biceps femoris
Adductors of the thigh|groin muscles,adductor|adductor longus;adductor brevis;adductor magnus;gracilis muscle
Gluteal muscles|glutes,buttock,臀肌|gluteus maximus muscle;gluteus medius muscle;gluteus minimus muscle
Calf muscles|calf,gastrocnemius,triceps surae,小腿|lateral head of gastrocnemius;medial head of gastrocnemius;soleus muscle
Small intestine (duodenum, jejunum)|small bowel,ileum,小腸|duodenum;jejunum
Large intestine|large bowel,colon,bowel,大腸|ascending colon;transverse colon;descending colon;sigmoid colon;vermiform appendix
Thyroid and parathyroid glands|endocrine neck|thyroid gland;superior parathyroid gland;inferior parathyroid gland
Male reproductive organs|genitals,male pelvis,penis|prostate;testis;epididymis;ductus deferens;seminal gland;corpus cavernosum of penis;corpus spongiosum of penis
Eye|eyeball,ocular,眼|cornea;lens;retina;*of eyeball*
Inner and middle ear|ear,hearing,耳|cochlea;malleus;tympanic membrane
Teeth|tooth,dental,牙|*tooth
`.trim().split('\n').map(r => { const [label, also, keys] = r.split('|'); return { label, also: also.split(','), keys: keys.split(';') }; });

// Other names for one part
const ALSO = {
  'anterior cruciate ligament': 'acl', 'posterior cruciate ligament': 'pcl', 'superficial part of tibial collateral ligament': 'mcl', 'fibular collateral ligament': 'lcl', 'anterior talofibular ligament': 'atfl', 'ligamenta flava': 'ligamentum flavum',
  'suprarenal gland': 'adrenal gland', clavicle: 'collarbone,collar bone', scapula: 'shoulder blade', patella: 'kneecap,knee cap', coccyx: 'tailbone,tail bone', mandible: 'jaw,lower jaw,jawbone', maxilla: 'upper jaw',
  'body of sternum': 'breastbone', femur: 'thigh bone,thighbone', tibia: 'shin bone', calcaneus: 'heel bone', 'zygomatic bone': 'cheekbone', 'calcaneal tendon': 'achilles tendon', 'superior vena cava': 'svc',
  'left coronary artery': 'lca', 'right coronary artery': 'rca', 'vagus nerve (x)': 'cn x,cranial nerve 10', 'facial nerve (vii)': 'cn vii,cranial nerve 7', 'optic nerve (ii)': 'cn ii,cranial nerve 2', 'abducens nerve (vi)': 'cn vi,cranial nerve 6',
  'trochlear nerve (iv)': 'cn iv,cranial nerve 4', 'oculomotor nerve (iii)': 'cn iii,cranial nerve 3', 'trigeminal nerve (v)': 'cn v,cranial nerve 5', 'vestibulocochlear nerve (viii)': 'cn viii,cranial nerve 8', 'glossopharyngeal nerve (ix)': 'cn ix,cranial nerve 9',
  'accessory nerve (xi)': 'cn xi,cranial nerve 11', 'hypoglossal nerve (xii)': 'cn xii,cranial nerve 12', 'urinary bladder': 'bladder', 'vermiform appendix': 'appendix', 'anterior interventricular artery': 'lad,left anterior descending,left anterior descending artery', adenohypophysis: 'pituitary,pituitary gland,hypophysis', neurohypophysis: 'pituitary,pituitary gland,hypophysis', 'latissimus dorsi muscle': 'lats', 'descending part of trapezius muscle': 'traps', 'transverse part of trapezius muscle': 'traps', 'ascending part of trapezius muscle': 'traps', oesophagus: 'gullet,food pipe', trachea: 'windpipe', gallbladder: 'gall bladder',
  'hip bone': 'ilium,ischium,pubis,innominate,coxal', 'hepatic portal vein': 'portal vein', 'atlas (c1)': 'vertebra c1,first cervical', 'axis (c2)': 'vertebra c2,second cervical', humerus: 'funny bone,upper arm bone', 'common fibular nerve': 'common peroneal nerve',
  'deep fibular nerve': 'deep peroneal nerve', 'superficial fibular nerve': 'superficial peroneal nerve', 'seminal gland': 'seminal vesicle', 'ductus deferens': 'vas deferens', 'septal leaflet of right atrioventricular valve': 'tricuspid'
};

// Asked for often, but not a separate piece of this model
const ABSENT = [
  [/^(ileum|terminal ileum)/, 'The ileum is not a separate part here. The rest of the small intestine is the closest.', 'Small intestine (duodenum, jejunum)'],
  [/^(caecum|cecum|rectum|anal canal|anus)/, 'The caecum and rectum are not separate parts here. The colon is the closest.', 'Large intestine'],
  [/^(skin|fat|breast)/, 'The model has no skin, fat or breast tissue.', '']
];

const ORDINAL = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10, eleventh: 11, twelfth: 12 };
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/oe/g, 'e').replace(/ae/g, 'e').replace(/haem/g, 'hem').replace(/['’]/g, '').replace(/[^a-z0-9\u3400-\u9fff]+/g, ' ').trim();
const wordsOf = s => norm(s).split(' ').filter(Boolean);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// One edit apart for short words, two for long ones
function near(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (Math.min(...row) > max) return false;
    prev = row;
  }
  return prev[b.length] <= max;
}

export class AtlasSearch {
  // hasKey: which parts the loaded model really has
  constructor(lookup, meshIndex) {
    const all = [...meshIndex.keys()];
    const expand = list => [...new Set(list.flatMap(k => {
      k = k.toLowerCase();
      if (k === '*cerebell* lobule') return all.filter(x => /cerebell(um|i)|^(vermis|flocculus|declive|culmen|central lobule|biventral|nodul|uvula of|pyramis|folium|tuber of|simple lobule|superior semilunar|inferior semilunar)/.test(x) && !/artery|vein|peduncle|tentorium/.test(x));
      if (k === '*rib') return all.filter(x => /^[a-z]+ rib$/.test(x));
      if (k === '*tooth') return all.filter(x => /tooth$|incisor|canine/.test(x));
      if (/^\*vertebra [tl]\*$/.test(k)) return all.filter(x => x.startsWith(k.slice(1, -1)));
      if (k.startsWith('*')) return all.filter(x => x.includes(k.slice(1, -1)) && !/artery|vein|bursa/.test(x));
      return meshIndex.has(k) ? [k] : [];
    }))];
    this.items = [];
    const add = (o) => {
      const names = [o.label, ...(o.also || []), o.la || ''].map(norm).filter(Boolean);
      // "fifth rib" is also found as "rib 5"
      names.push(...names.filter(n => /(^| )(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth) /.test(n)).map(n => n.replace(/\b[a-z]+\b/g, w => ORDINAL[w] || w)));
      this.items.push({ ...o, names, words: names.map(n => n.split(' ')) });
    };
    const seen = new Set();
    for (const s of LECTURE_STRUCTURES) {
      const keys = expand(s.meshKeys);
      if (!keys.length) continue;
      if (keys.length === 1) seen.add(keys[0]);
      const one = keys.length === 1 ? lookup.catalog[keys[0]] : null;
      add({ kind: 'lecture', id: s.id, label: s.name, sub: s.subregion, also: [...(s.aliases || []), ...(one ? [one.zh, ALSO[keys[0]] || ''] : [])].flatMap(x => x.split(',')), la: s.latin, keys, lecture: s });
    }
    for (const g of GROUPS) {
      const keys = expand(g.keys);
      if (keys.length) add({ kind: 'group', label: g.label, sub: `${keys.length} parts together`, also: g.also, keys });
    }
    for (const [k, e] of Object.entries(lookup.catalog)) {
      const key = k.toLowerCase();
      if (!meshIndex.has(key) || seen.has(key)) continue;
      add({ kind: 'part', label: e.en || k, sub: e.sys || '', la: e.la || '', zh: e.zh || '', also: [e.zh || '', (key.match(/\b[ctl]\d+\b/) || [''])[0], ...(ALSO[key] || '').split(',')], keys: [key], lecture: lookup.lectureByMeshKey.get(key) });
    }
    this.vocab = [...new Set(this.items.flatMap(i => i.words.flat()))].filter(w => w.length > 3);
  }

  score(it, q, toks) {
    let best = 0;
    it.names.forEach((n, i) => {
      const main = i === 0;
      let s = 0;
      if (n === q) s = main ? 120 : 112;
      else if (n.startsWith(`${q} `)) s = main ? 92 : 80;
      else if (toks.every(t => it.words[i].some(w => (/^(\d+|[a-z])$/.test(t) ? w === t : w.startsWith(t)) || (/[\u3400-\u9fff]/.test(t) && n.includes(t))))) {
        // Words in the name count for more when they start it and when little else is left over
        s = (main ? 60 : 44) + (n.startsWith(q) ? 14 : 0) + 16 * (toks.length / it.words[i].length);
      }
      best = Math.max(best, s);
    });
    if (!best) return 0;
    return best + (it.kind === 'group' ? 6 : it.kind === 'lecture' ? 4 : 0) - Math.min(8, it.label.length / 10);
  }

  find(query, limit = 24) {
    const q = norm(query);
    if (!q) return { list: [], note: '' };
    const toks = q.split(' ');
    const run = (qq) => { const tt = qq.split(' '); return this.items.map(it => ({ it, s: this.score(it, qq, tt) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s || a.it.label.length - b.it.label.length).slice(0, limit).map(x => x.it); };
    const gone = ABSENT.find(([re]) => re.test(query.trim().toLowerCase()));
    if (gone) return { list: this.items.filter(i => gone[2] && i.label === gone[2]), note: gone[1] };
    const list = run(q);
    if (list.length) return { list, note: '' };
    // Nothing fits: mend each word to the nearest one the model knows
    const fixed = toks.map(t => this.vocab.some(w => w.startsWith(t)) ? t : this.vocab.find(w => near(t, w, 1)) || (t.length > 5 && this.vocab.find(w => near(t, w, 2))) || t).join(' ');
    const again = fixed !== q ? run(fixed) : [];
    return again.length ? { list: again, note: `Showing results for “${fixed}”.` } : { list: [], note: 'No part with that name. Try another name, or the Latin or Chinese one.' };
  }

  // What to offer before anything is typed
  browse(systemId) {
    return SYSTEMS.filter(s => systemId === 'all' || s.id === systemId)
      .map(s => ({ title: s.title, list: this.items.filter(i => i.kind === 'lecture' && i.lecture.systemId === s.id) })).filter(g => g.list.length);
  }

  byLecture(id) { return this.items.find(i => i.id === id); }
}

const rowHtml = (it, n) => `<button type="button" class="atlas-search-item" role="option" id="as-${n}" data-sidx="${n}"><b>${esc(it.label)}</b><span>${it.kind === 'lecture' ? 'In your lectures · ' : ''}${esc(it.sub)}${it.zh ? ` · ${esc(it.zh)}` : ''}</span></button>`;

export function mountAtlasSearch(input, box, search, { system, onPick }) {
  let rows = [];
  let at = -1;
  const close = () => { box.classList.add('hidden'); input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); at = -1; };
  const draw = () => {
    const q = input.value.trim();
    at = -1;
    if (q) {
      const { list, note } = search.find(q);
      rows = list;
      box.innerHTML = `${note ? `<p class="atlas-search-note">${esc(note)}</p>` : ''}${rows.map(rowHtml).join('')}`;
    } else {
      rows = [];
      box.innerHTML = search.browse(system()).map(g => `<p class="atlas-search-head">${esc(g.title)}</p>${g.list.map(it => rowHtml(it, rows.push(it) - 1)).join('')}`).join('');
    }
    box.scrollTop = 0;
    box.classList.toggle('hidden', !box.innerHTML);
    input.setAttribute('aria-expanded', String(Boolean(box.innerHTML)));
  };
  const pick = (i) => {
    const it = rows[i];
    if (!it) return;
    input.value = it.label;
    close();
    input.blur();
    onPick(it);
  };
  const mark = (i) => {
    at = (i + rows.length) % rows.length;
    box.querySelectorAll('.atlas-search-item').forEach((b, k) => b.classList.toggle('is-at', k === at));
    const el = box.querySelector(`#as-${at}`);
    el?.scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', `as-${at}`);
  };
  input.addEventListener('input', draw);
  input.addEventListener('focus', () => { input.select(); draw(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { close(); return input.blur(); }
    if (!rows.length || box.classList.contains('hidden')) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); mark(at + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); mark(at < 0 ? rows.length - 1 : at - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); pick(Math.max(0, at)); }
  });
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-sidx]'); if (b) pick(Number(b.dataset.sidx)); });
  return { close };
}
