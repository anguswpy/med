import { LECTURE_STRUCTURES } from '../data/medu1110-curriculum.js';

const SIDE_LETTERS = 'lrjmsg';

// Names in the source model that read like file names
const LABEL_FIX = {
  'Lat_Fis-ant-Horizont': 'Lateral sulcus, anterior horizontal branch',
  'Lat_Fis-ant-Vertical': 'Lateral sulcus, anterior ascending branch',
  'Lat_Fis-post': 'Lateral sulcus, posterior branch',
  'Sulcus interm_prim-Jensen': 'Intermediate sulcus (of Jensen)',
  'Tendon sheath - abd. pollicis longus - ext. pollicis brevis': 'Tendon sheath of abductor pollicis longus and extensor pollicis brevis',
  'Insula (Subcentral gyrus and ant. and post. sulci*)': 'Insula with subcentral gyrus and sulci',
  "Inferior vein of left ventricle (//posterior '')": 'Inferior (posterior) vein of left ventricle'
};
const tidy = (n) => { const t = (LABEL_FIX[n] || n).replace(/^\((.+)\)$/, '$1').replace(/[*]/g, '').replace(/\.$/, '').trim(); return t.charAt(0).toUpperCase() + t.slice(1); };

function sanitize(s) {
  return s
    .replace(/\s/g, '_')
    .replace(/[[\].:/]/g, '')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function clean(name) {
  return sanitize(String(name).replace(/[*]/g, '').trim().toLowerCase());
}

export class AnatomyLookup {
  constructor() {
    this.catalog = {};
    this.overrides = {};
    this.bySanitized = new Map();
    this.lectureByMeshKey = new Map();
    this.lectureById = new Map();
    this.ready = false;
  }

  async init() {
    if (this.ready) return;
    const [catRes, ovRes] = await Promise.all([
      fetch(new URL('../data/anatomy-catalog.json', import.meta.url)),
      fetch(new URL('../data/mesh-overrides.json', import.meta.url))
    ]);
    this.catalog = await catRes.json();
    this.overrides = await ovRes.json();

    for (const key of Object.keys(this.catalog)) {
      this.bySanitized.set(sanitize(key), key);
      const e = this.catalog[key];
      e.en = tidy(e.en || key);
      e.la = (e.la || '').replace(/^\((.+)\)$/, '$1');
    }

    for (const item of LECTURE_STRUCTURES) {
      this.lectureById.set(item.id, item);
      for (const mk of item.meshKeys) {
        const norm = mk.toLowerCase();
        if (!this.lectureByMeshKey.has(norm)) {
          this.lectureByMeshKey.set(norm, item);
        }
      }
    }
    this.ready = true;
  }

  resolve(s) {
    if (this.bySanitized.has(s)) return { key: this.bySanitized.get(s), side: '' };

    const digits = (s.match(/\d+$/) || [''])[0];
    for (let n = digits.length; n >= 1; n--) {
      const cut = s.slice(0, s.length - n);
      if (this.bySanitized.has(cut)) return { key: this.bySanitized.get(cut), side: '' };
      const last = cut.slice(-1);
      if (SIDE_LETTERS.includes(last)) {
        const cut2 = cut.slice(0, -1);
        if (this.bySanitized.has(cut2)) return { key: this.bySanitized.get(cut2), side: last };
      }
    }

    const tail = s.slice(-1);
    if (SIDE_LETTERS.includes(tail)) {
      const head = s.slice(0, -1);
      if (this.bySanitized.has(head)) return { key: this.bySanitized.get(head), side: tail };
    }
    return null;
  }

  lookupKey(rawName) {
    if (!rawName) return null;
    const s = clean(rawName);
    const fixed = this.overrides[s];
    if (fixed) return { key: fixed[0], side: fixed[1] };

    const direct = this.resolve(s);
    if (direct) return direct;

    const dedup = s.match(/^(.*)_\d+$/);
    if (dedup) {
      const retry = this.resolve(dedup[1]);
      if (retry) return retry;
    }
    return null;
  }

  lookupMesh(mesh) {
    if (!mesh) return null;
    if (mesh.userData && mesh.userData.supplementalId) {
      const lec = this.lectureByMeshKey.get(mesh.userData.supplementalId) || null;
      return {
        key: mesh.userData.supplementalId,
        en: mesh.userData.displayName || lec?.name || mesh.name,
        la: mesh.userData.latin || lec?.latin || '',
        sys: mesh.userData.sysLabel || 'MEDU1110 Overlay',
        side: '',
        lecture: lec,
        isSupplemental: true
      };
    }

    const hit = this.lookupKey(mesh.name);
    if (!hit) {
      const fallback = String(mesh.name || '')
        .replace(/_\d+$/, '')
        .replace(new RegExp(`[${SIDE_LETTERS}]?\\d+$`), '')
        .replace(/_/g, ' ')
        .trim();
      return { key: fallback.toLowerCase(), en: fallback, la: '', sys: '', side: '', lecture: null };
    }

    const entry = this.catalog[hit.key] || {};
    const sideLabel = hit.side === 'l' ? 'Left' : hit.side === 'r' ? 'Right' : '';
    const lecture = this.lectureByMeshKey.get(hit.key.toLowerCase()) || null;

    return {
      key: hit.key,
      en: entry.en || hit.key,
      la: entry.la || '',
      zh: entry.zh || '',
      sys: entry.sys || 'Anatomical Structure',
      side: sideLabel,
      lecture
    };
  }
}
