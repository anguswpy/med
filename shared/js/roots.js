// Word parts: the Greek and Latin pieces medical terms are built from, shown in the lecture section that uses them.
// General knowledge, not taken from the slides. Each row: part | meaning | how the word must look | memory hook (optional).
// Twins (Latin and Greek for the same thing) share one row, because meeting both is what confuses people.
const RAW = `
ren- (Latin), nephr- (Greek) | kidney | ^(adre|supra|peri|extra)?renal|^renin|^nephr | The same organ has two names: renal artery, but nephron.
cerebr- (Latin), encephal- (Greek) | brain | ^cerebr(al|o|um)|encephal | Cerebral palsy, encephalitis: both are brain.
cerebell- | little brain | ^cerebell | The ending -ellum means small.
hepat- | liver | ^hepat|^(ham|hemi)?hepar | Hepatitis is an inflamed liver. Heparin was first found in liver.
cardi- (Greek), cor- (Latin) | heart | cardi(ac|al|o|u)|^coronary|^cor$ | Coronary means crown: the arteries sit on the heart like one.
pulmon- (Latin), pneum- (Greek) | lung, air | pulmon|^pneum
pleur- | lining of the lung | pleur
bronch- | airway branch | bronch
alveol- | small hollow | alveol | Lung air sacs and tooth sockets are both alveoli.
-pnea | breathing | pnea$ | Apnea is no breathing, dyspnea is hard breathing.
-capnia | carbon dioxide | capni
gastr- (Greek) | stomach | gastr(ic|i|o|a)
enter- (Greek) | gut | ^enter(ic|o|itis)|mesenter|^dysenter
duoden- | twelve | ^duoden | The duodenum is about twelve finger widths long.
jejun- | empty | ^jejun | It was usually found empty after death.
col- | large bowel | ^colon(ic)?$|^coli(tis|c)$|mesocolon
chol- | bile | ^chol(e|a|ic)|^cholangi | Cholesterol was first found in gallstones, which form in bile.
pancreat- | all flesh | ^pancrea
splen- (Greek), lien- (Latin) | spleen | ^splen|lienal
cyst-, vesic- | bladder or sac | cyst(ic|itis|o)|^vesic(al|le|o) | Cystic duct: the duct of the gallbladder.
ureter, urethra | two different tubes | ^uret(er|hr)ral?|^ureter | Two ureters run from kidneys to bladder. One urethra runs from bladder to outside.
glomerul- | little ball of thread | glomerul
hilum | small thing, the doorway | ^hil(um|ar|a)$ | The dent where vessels enter and leave.
my-, myos- | muscle | ^my(o|ocyte|ofib|osin|oglob|algia|asth)|myos|^epimys|^perimys|^endomys
myel- | marrow or spinal cord | myel | Myelin, myeloid: myel- is not my- (muscle).
sarc- | flesh | ^sarco
oste- | bone | oste(o|um|al) | Osteoblast builds, osteoclast clears.
chondr- | cartilage | chondr | Mitochondria is a false friend: there it means grain. | mitochondr
arthr- | joint | arthr | Arthritis, arthroscopy.
burs- | purse | ^burs(a|i)
syn-, sym- | together | ^(synap|syner|synov|sympath|symphys|synthes|syndesm)
ligament, ligand | something that ties | ^liga(ment|nd|t)
tend-, ten- | stretch | ^tend(on|in)|^tenosyn
condyl- | knuckle | condyl
foramen | hole | ^foram
fossa | ditch | ^fossa
-blast, -clast, -cyte | builder, breaker, cell | (osteo|fibro|chondro|erythro|myo)(blast|clast|cyte) | Blast builds, clast clears, cyte stays.
derm- (Greek), cut- (Latin) | skin | derm(is|al|at|o)|cutane
kerat- | horn, hard | ^kerat
melan- | black | ^melan
adip-, lip- | fat | ^adip|^lip(id|o|as)|phospholip
squam- | scale, flat | ^squam | Like fish scales.
strat- | layer | stratif|^stratum
lamin- | thin sheet | ^lamin
epi- | upon, outer | ^epi(th|derm|card|neur|glot|phys|mys|gast)
endo- | inside | ^endo(card|cyt|neur|thel|cri|mys|chond|metr|plasm)
peri- | around | ^peri(card|ton|ost|neur|chond|mys|phe|ren|neph)
sub- | under | ^sub(clav|cut|mand|muc|ling|phren|arach|dur)
supra-, super- | above | ^supra|^superio
infra-, infer- | below | ^infra(sp|orb|red|hy)|^inferio
inter-, intra- | between, within | ^inter(cost|stit|cell|neur|calat|ventric)|^intra(cell|pleur|memb|ven|musc) | An international flight goes between countries.
retro- | behind | ^retro(per|stern|grad)
ante-, pre- | before, in front | ^anter|^antebr|^pre(gang|syn|load|opt|cent)
post- | after, behind | ^post(er|gang|syn|cent)
trans- | across | ^trans(ver|cyt|memb|port|pul|am)
contra-, ipsi- | opposite side, same side | ^(contra|ipsi)lat
af-, ef- | towards, away | ^(af|ef)feren | Afferent arrives, efferent exits.
ab-, ad- | away, towards | ^(ab|ad)duct | To abduct someone is to take them away.
dors-, ventr- | back, belly | ^dors|^ventral
ventricle | little belly | ventricul|^ventricle | The heart and the brain both have hollow ones.
atri- | entrance hall | ^(inter)?atri(um|a|al|o) | Blood waits in the hall before entering the ventricle.
sept- | wall, fence | ^sept(um|al|a)$
-cuspid | point | cuspid | Bicuspid two, tricuspid three.
semilunar | half moon | semilun
mitral | like a bishop's hat | ^mitral | The mitre has two flaps, so the mitral valve has two cusps.
angi-, vas- | vessel | angio|^vas(o|cul|a$)|^(a|neo)vasc
phleb- (Greek), ven- (Latin) | vein | ^phleb|^ven(a|ous|ul|o)
arteri- | artery | ^arteri
sten- | narrow | stenos|^stenot
scler- | hard | scler
thromb- | clot | thromb
isch- | hold back | ^ischem | Blood is held back. Infarct means the tissue is already dead.
ather- | gruel, paste | ^ather | The soft fatty core of a plaque.
-emia | in the blood | (an|ur|glyc|ox|kal|natr|cholesterol|isch|leuk|lip|vol|calc)emi(a|c)
hem- | blood | ^hem(o|at)(?!r)|^hemor
erythr-, leuk- | red, white | ^eryth|^leu[kc](o|e)
-penia | too few | penia$
-poiesis | making | poie | 
kal-, natr- | potassium, sodium | (hypo|hyper)(kal|natr) | The symbols K and Na come from these words.
hyper-, hypo- | above normal, below normal | ^hyp(er|o)(ten|cap|kal|nat|gly|ther|pn|ven|pol|tro|pla|ton|vol|ox) | HypO is lOw: look for the o.
iso-, tonic | equal, tension | ^iso(ton|met|vol|osm)
tachy-, brady- | fast, slow | ^(tachy|brady)
a-, an- | without | ^an(oxi|aero|uri|esth|emi)|^apn|^avascul|^asyst|^ataxi|^aphas|^amen
dys- | bad, difficult | ^dys(pn|pha|tro|men|fun|uri|pla)
-itis | inflammation | itis$
-osis | a condition | (fibr|scler|sten|acid|alkal|necr|thromb|kyph|tubercul|cirrh)osis$
-oma | lump, tumor | (carcin|sarc|lip|aden|melan|lymph|hemat|gli|my)oma
-ectomy, -otomy, -ostomy | cut out, cut into, make an opening | (ec|o|os)tomy$
-plegia, -paresis | paralysis, weakness | plegi|pares(is|es|tic)
-algia | pain | algi(a|c)$|^analges
-lysis | break apart | (?<!ana|dia)lysis$|^lys(o|is)|^hemolyt
-trophy, -plasia | size, number | (hyper|hypo|a)(troph|plas) | Hypertrophy: bigger cells. Hyperplasia: more cells.
neur- | nerve | neur(o|al)|^neuritis
gangli- | knot | gangli
dendr- | tree | ^dendr
ax- | axle | ^axon
astr- | star | ^astr(o)
glia | glue | ^(neuro|micro|macro|astro)?gli(a|al)$
mening- | membrane | mening
dura, pia, arachnoid | tough, tender, spider-like | ^(dura|pia|arachnoid|subarachn|epidur|subdur)$|^(subarachn|epidur|subdur)
cortex, medulla | bark, core | ^cort(ex|ic)|^medull | The outside and the inside of kidney, adrenal and brain.
hippocamp- | seahorse | ^hippocam | Named for its curved shape.
amygdal- | almond | ^amygdal
thalam- | inner room | thalam | Hypothalamus lies under it.
striat- | striped | ^stria(t|$)
vag- | wandering | ^vag(us|al)$ | It wanders from the brainstem down to the gut.
phren- | diaphragm | ^(costo)?phren | C3, 4, 5 keeps the diaphragm alive.
cost- | rib | ^cost(al|o)|intercost
stern- | breastbone | ^stern(um|al|o)|^manubrio
clavic- | little key | clavic|^clavian|subclav
brachi- | arm | brachi(a|o) 
carp-, tars- | wrist, ankle | ^(meta)?(carp|tars)(al|us)
cervic- | neck | cervi(c|x) | The neck of the body and the neck of the womb.
thorac- | chest | thorac|^thorax
lumb- | lower back | ^lumb(ar|o)
sacr- | sacred bone | ^sacr(al|um|o)
caud- | tail | ^caud | Cauda equina looks like a horse's tail.
cephal- | head | cephal(ic|o|us)
ocul- (Latin), ophthalm- (Greek) | eye | ocul(ar|o)|ophthalm
ot-, aur- | ear | ^oti(c|tis)|^aur(ic|al)
rhin- (Greek), nas- (Latin) | nose | ^rhin|^nas(al|o)
pharyng-, laryng- | throat, voice box | pharyn|laryn | The pharynx is the shared passage, the larynx makes the voice.
gloss- (Greek), lingu- (Latin) | tongue | gloss(al|o|us)|lingua
stom-, or- | mouth | ^stom(ato|at)|^oral$
phag- | eat, swallow | phag | Phagocyte: eating cell. Esophagus: carries food.
glyc- | sugar | glyc(o|e|a)
-gen, -genesis | makes, making | (glyco|pepsino|trypsino|fibrino|colla|anti|patho)gens?$|genesis$
-ase | enzyme | (lip|amyl|prote|kin|lact|synth|phosphat|hydrogen|reduct|polymer)ase$
endocrin, exocrin | release inside, release outside | (endo|exo)crin | Endocrine into blood, exocrine into a duct.
thyr- | shield | thyr(o|e)
insul- | island | ^insul | Insulin comes from the islets, little islands.
ovari-, oo- | egg | ^ovar|^oocyt|^oogen|^ovul
hyster- (Greek), uter- (Latin) | womb | ^hyster|uter(us|ine|o)
orchi- (Greek), test- (Latin) | testis | orchi|^testi(s|c|e)
mamm- (Latin), mast- (Greek) | breast | ^mamm(a|o)|^mast(itis|ect)
sperm- | seed | ^sperm
gest-, grav- | carry, heavy | ^gest|^gravid
lact- | milk | ^lact(at|o|ea|as) | Lacteals look milky after a fatty meal.
lymph- | clear water | ^lymph
aden- | gland | ^aden(o|i|ohy)|lymphaden
immun- | exempt | ^immun
cyt- | cell | ^cyt(o|s)
necr- | dead | ^necr
path- | disease, feeling | ^path(o)|neuropath|myopath
somat- | body | somat
therm-, pyr- | heat, fire or fever | therm|^pyr(ex|og|et)
ambi-, bi- | both, two | ^bilat|^bicep|^bicusp
quadri-, tri- | four, three | ^quadr(i|an)|^tri(cep|gem|cus|gon)
gemin- | twin | gemin(i|al) | Trigeminal: three branches born together.
plexus | braid | plexus
rect- | straight | ^rect(us|um|al)$|^recto
acu- | needle, sharp | ^acu(pun|te|po)
cruci- | cross | ^cruci
menisc- | crescent | ^menisc
delt- | triangle | ^delto
gastrocnem- | belly of the leg | ^gastrocn
pter- | wing | ^pter
`;

export const ROOTS = RAW.trim().split('\n').map((line) => {
  const p = line.split(' | ').map(x => x.trim().replace(/\s*\|$/, ''));
  // The pattern itself contains |, but never with spaces around it
  return { part: p[0], means: p[1], re: new RegExp(p[2], 'i'), hook: p[3] || '', not: p[4] ? new RegExp(p[4], 'i') : null };
});

// Everyday words in these courses: only worth a note when the section is about them
const COMMON = /^(chol|insul|adip|cyt-|trans|-ase|lact|syn|cyst|epi-|supra|infra|ante|arteri|immun)/;

const plain = (x) => typeof x === 'string' ? x : Array.isArray(x) ? x.map(plain).join(' ') : x ? Object.values(x).map(plain).join(' ') : '';
const wordsOf = (text) => text.replace(/<[^>]+>/g, ' ').match(/[A-Za-z]{4,}/g) || [];

// For a whole lecture: the few parts to teach in each section. A part is taught once, where it first matters.
export function rootsBySection(sections, max = 3) {
  const taught = new Set();
  return sections.map((sec) => {
    const top = new Set(wordsOf(plain([sec.title, sec.intro])).map(w => w.toLowerCase()));
    const all = new Map();
    wordsOf(plain([sec.title, sec.intro, sec.heads, sec.bullets, sec.table, sec.tables])).forEach(w => { const k = w.toLowerCase(); all.set(k, (all.get(k) || 0) + 1); });
    return ROOTS.filter(r => !taught.has(r)).map(r => {
      const hits = [...all].filter(([w]) => r.re.test(w) && !r.not?.test(w));
      const score = hits.reduce((s, [w, n]) => s + n + (top.has(w) ? 4 : 0), 0) + (r.hook ? 2 : 0);
      // Examples: the most used words, without near copies such as singular and plural
      const eg = [];
      hits.sort((a, b) => b[1] - a[1]).forEach(([w]) => { if (eg.length < 2 && !eg.some(x => x.slice(0, 6) === w.slice(0, 6))) eg.push(w); });
      return { r, eg, score, n: COMMON.test(r.part) && !hits.some(([w]) => top.has(w)) ? 0 : hits.length };
    }).filter(x => x.n && x.score > 2).sort((a, b) => b.score - a.score).slice(0, max).map(x => { taught.add(x.r); return { ...x.r, eg: x.eg }; });
  });
}

const row = (r) => `<li><b class="wp-part">${r.part}</b> <strong class="wp-means">${r.means}</strong>${r.eg?.length ? ` <span class="wp-eg">${r.eg.join(', ')}</span>` : ''}${r.hook ? `<span class="wp-hook">${r.hook}</span>` : ''}</li>`;
export const rootsHtml = (list) => list?.length ? `<aside class="word-parts" aria-label="Word parts"><h3>Word parts</h3><ul>${list.map(row).join('')}</ul></aside>` : '';
export const rootsPrint = (list) => list?.length ? `Word parts: ${list.map(r => `<strong>${r.part}</strong> ${r.means}${r.eg?.length ? ` (${r.eg.join(', ')})` : ''}`).join('; ')}.` : '';
export const allRootsHtml = () => `<details class="fold" id="word-parts-all"><summary>All ${ROOTS.length} word parts</summary><p class="sec-intro">Background for reading new terms, not slide content. Use <b>Hide key terms</b> at the top to test yourself.</p><ul class="word-parts-all">${[...ROOTS].sort((a, b) => a.part.replace(/^-/, '').localeCompare(b.part.replace(/^-/, ''))).map(row).join('')}</ul></details>`;
export const ROOT_SEARCH_ITEMS = ROOTS.map(r => ({ course: 'medu1110', kind: 'Word part', badge: 'Word part', title: `${r.part}: ${r.means}`, sub: r.hook || 'Medical word part', keywords: `${r.part.replace(/[-,]/g, ' ')} ${r.means} word root prefix suffix`, href: '/medu1110/#unit/00/word-parts-all' }));
