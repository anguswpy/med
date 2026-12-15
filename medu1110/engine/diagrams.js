// Interactive Visual Schematics for all 8 MEDU1110 Units
// High-contrast, spacious HTML/CSS anatomical flow & comparison diagrams synced to the 3D viewer.

const SCHEMATICS = {
  terminology: {
    title: 'Anatomical Planes & Directional Axes',
    caption: 'Click any plane to inspect its clinical orientation.',
    html: `
      <div class="vdiag-grid-3">
        <button class="vdiag-card" style="--dc:#3B82F6" data-plane="sagittal" data-note="Sagittal Plane: Vertical plane dividing the body into left and right parts. Midsagittal = equal left/right halves.">
          <span class="vdiag-badge">Vertical</span>
          <strong>Sagittal Plane</strong>
          <span class="vdiag-sub">Left ↔ Right</span>
        </button>
        <button class="vdiag-card" style="--dc:#14B8A6" data-plane="coronal" data-note="Coronal (Frontal) Plane: Vertical plane dividing the body into anterior (front) and posterior (back) parts.">
          <span class="vdiag-badge">Vertical</span>
          <strong>Coronal Plane</strong>
          <span class="vdiag-sub">Anterior ↔ Posterior</span>
        </button>
        <button class="vdiag-card" style="--dc:#F59E0B" data-plane="transverse" data-note="Transverse (Horizontal) Plane: Divides the body into superior (upper) and inferior (lower) parts — standard CT/MRI axial slice.">
          <span class="vdiag-badge">Horizontal</span>
          <strong>Transverse Plane</strong>
          <span class="vdiag-sub">Superior ↔ Inferior</span>
        </button>
      </div>`
  },
  respiratory: {
    title: 'Airway Flow & Right vs Left Lung Comparison',
    caption: 'Click any structure to spotlight it in 3D with connected neighbors.',
    html: `
      <div class="vdiag-flow">
        <button class="vdiag-pill" data-lec="resp_thyroid_cartilage" data-note="Larynx: Thyroid, cricoid, and arytenoid cartilages + epiglottis.">Larynx</button>
        <span class="vdiag-arrow">→</span>
        <button class="vdiag-pill" data-lec="resp_trachea" data-note="Trachea: 16–20 C-shaped hyaline cartilage rings; bifurcates at the carina (T4–T5).">Trachea &amp; Carina</button>
        <span class="vdiag-arrow">→</span>
        <button class="vdiag-pill" data-lec="resp_main_bronchi" data-note="Right main bronchus is wider, shorter, and more vertical than the left — common site for aspirated foreign bodies.">Main Bronchi</button>
      </div>
      <div class="vdiag-grid-2">
        <button class="vdiag-card" style="--dc:#2563EB" data-lec="resp_right_lung" data-note="Right Lung: 3 lobes (superior, middle, inferior) separated by horizontal and oblique fissures; shorter due to liver.">
          <span class="vdiag-badge">3 Lobes • 2 Fissures</span>
          <strong>Right Lung</strong>
          <span class="vdiag-sub">Wider, shorter, vertical bronchus</span>
        </button>
        <button class="vdiag-card" style="--dc:#E11D48" data-lec="resp_left_lung" data-note="Left Lung: 2 lobes (superior, inferior) separated by oblique fissure; features cardiac notch &amp; lingula.">
          <span class="vdiag-badge">2 Lobes • 1 Fissure</span>
          <strong>Left Lung</strong>
          <span class="vdiag-sub">Cardiac notch &amp; lingula</span>
        </button>
      </div>
      <button class="vdiag-card full-w" style="--dc:#10B981;margin-top:8px" data-lec="resp_diaphragm" data-note="Diaphragm: Dome-shaped chief muscle of inspiration, innervated by the Phrenic Nerve (C3, C4, C5).">
        <strong>Diaphragm</strong>
        <span class="vdiag-sub">Phrenic Nerve (C3–C5) • Pierced at T8 (IVC), T10 (Oesophagus), T12 (Aorta)</span>
      </button>`
  },
  cardiovascular: {
    title: 'Dual Circulation & Heart Valve Mechanics',
    caption: 'Click any chamber or vessel to spotlight it in 3D.',
    html: `
      <div class="vdiag-grid-2">
        <button class="vdiag-card" style="--dc:#2B5EA8" data-lec="cv_svc" data-note="SVC &amp; IVC return deoxygenated systemic blood into the Right Atrium.">
          <span class="vdiag-badge">Deoxygenated</span>
          <strong>SVC / IVC → Right Atrium</strong>
          <span class="vdiag-sub">Tricuspid Valve (3 cusps • S1 Lub)</span>
        </button>
        <button class="vdiag-card" style="--dc:#C92A3E" data-lec="cv_valves" data-note="Left Atrium -> Mitral/Bicuspid Valve (2 cusps, S1 'Lub') -> Left Ventricle -> Aortic Valve (S2 'Dup').">
          <span class="vdiag-badge">Oxygenated</span>
          <strong>Left Atrium → Left Ventricle</strong>
          <span class="vdiag-sub">Mitral Valve (2 cusps • S1 Lub)</span>
        </button>
        <button class="vdiag-card" style="--dc:#C92A3E" data-lec="cv_aorta" data-note="Aorta (Ascending -> Arch -> Thoracic -> Abdominal) distributes oxygenated blood systemically.">
          <span class="vdiag-badge">Systemic Outflow</span>
          <strong>Aorta (4 Parts)</strong>
          <span class="vdiag-sub">Aortic Semilunar Valve (S2 Dup)</span>
        </button>
        <button class="vdiag-card" style="--dc:#8B5CF6" data-lec="cv_portal_vein" data-note="SMV + Splenic Vein (receiving IMV) form the Hepatic Portal Vein delivering GI blood to the liver.">
          <span class="vdiag-badge">Portal System</span>
          <strong>Hepatic Portal Vein</strong>
          <span class="vdiag-sub">75% of liver blood supply</span>
        </button>
      </div>`
  },
  lymphatic: {
    title: 'Right Lymphatic Duct (1/4) vs Thoracic Duct (3/4)',
    caption: 'Click a duct or lymphoid organ to spotlight it in 3D.',
    html: `
      <div class="vdiag-grid-2">
        <button class="vdiag-card" style="--dc:#22C55E" data-lec="lymph_right_duct" data-note="Right Lymphatic Duct (~1 cm): Drains ONLY the right upper 1/4 of the body into the right venous angle.">
          <span class="vdiag-badge">1/4 Drainage</span>
          <strong>Right Lymphatic Duct</strong>
          <span class="vdiag-sub">R. Head, R. Arm, R. Thorax → R. Venous Angle</span>
        </button>
        <button class="vdiag-card" style="--dc:#10B981" data-lec="lymph_thoracic_duct" data-note="Thoracic Duct (~40 cm): Arises from Cisterna Chyli (L1–L2), ascends between aorta &amp; azygos vein to left venous angle (drains 3/4).">
          <span class="vdiag-badge">3/4 Drainage</span>
          <strong>Thoracic Duct &amp; Cisterna Chyli</strong>
          <span class="vdiag-sub">L1–L2 → Left Venous Angle</span>
        </button>
      </div>
      <button class="vdiag-card full-w" style="--dc:#E11D48;margin-top:8px" data-lec="lymph_spleen" data-note="Spleen (filters blood) &amp; Thymus (T-cell maturation). Lymph nodes: Superficial cortex (B-cells) &amp; Paracortex (T-cells).">
        <strong>Spleen, Thymus &amp; Lymph Nodes</strong>
        <span class="vdiag-sub">Cortex (B-cell follicles) • Paracortex (T-cells) • Medulla</span>
      </button>`
  },
  nervous: {
    title: 'Ventricular CSF Pathway & Deep Nuclei',
    caption: 'Click any structure to spotlight it in 3D.',
    html: `
      <div class="vdiag-flow">
        <button class="vdiag-pill" data-lec="ns_ventricles" data-note="Lateral Ventricles -> Interventricular Foramen (Monro) -> 3rd Ventricle -> Cerebral Aqueduct -> 4th Ventricle.">Lateral Ventricles</button>
        <span class="vdiag-arrow">→</span>
        <button class="vdiag-pill" data-lec="ns_ventricles" data-note="3rd Ventricle lies between the right and left thalami.">3rd Ventricle</button>
        <span class="vdiag-arrow">→</span>
        <button class="vdiag-pill" data-lec="ns_ventricles" data-note="Cerebral Aqueduct runs through the midbrain; blockage causes obstructive hydrocephalus.">Aqueduct</button>
        <span class="vdiag-arrow">→</span>
        <button class="vdiag-pill" data-lec="ns_ventricles" data-note="4th Ventricle lies between pons/medulla and cerebellum.">4th Ventricle</button>
      </div>
      <div class="vdiag-grid-2">
        <button class="vdiag-card" style="--dc:#D97706" data-lec="ns_basal_ganglia" data-note="Basal Ganglia (Caudate, Putamen, Globus Pallidus, Substantia Nigra): Motor control; Parkinson's involves substantia nigra.">
          <strong>Basal Ganglia</strong>
          <span class="vdiag-sub">Caudate • Putamen • Globus Pallidus</span>
        </button>
        <button class="vdiag-card" style="--dc:#B45309" data-lec="ns_sympathetic_spinal" data-note="Brachial Plexus (C5–T1) &amp; Sympathetic Trunk (lateral to vertebral column).">
          <strong>Plexuses &amp; Autonomic</strong>
          <span class="vdiag-sub">Brachial (C5–T1) • Sympathetic Trunk</span>
        </button>
      </div>`
  },
  musculoskeletal: {
    title: 'Lower Limb Compartment Nerve Map',
    caption: 'Click any nerve compartment to spotlight it in 3D.',
    html: `
      <div class="vdiag-grid-3">
        <button class="vdiag-card" style="--dc:#EA580C" data-lec="msk_lower_nerves" data-note="Femoral Nerve: Anterior thigh -> Hip flexion &amp; Knee extension.">
          <strong>Femoral</strong>
          <span class="vdiag-sub">Ant. Thigh (Flex/Ext)</span>
        </button>
        <button class="vdiag-card" style="--dc:#EA580C" data-lec="msk_lower_nerves" data-note="Obturator Nerve: Medial thigh -> Adduction of lower limb.">
          <strong>Obturator</strong>
          <span class="vdiag-sub">Med. Thigh (Adduction)</span>
        </button>
        <button class="vdiag-card" style="--dc:#EA580C" data-lec="msk_lower_nerves" data-note="Sciatic Nerve: Posterior thigh -> Hip extension &amp; Knee flexion.">
          <strong>Sciatic</strong>
          <span class="vdiag-sub">Post. Thigh</span>
        </button>
      </div>
      <div class="vdiag-grid-2" style="margin-top:8px">
        <button class="vdiag-card" style="--dc:#F97316" data-lec="msk_lower_nerves" data-note="Tibial Nerve: Posterior leg -> Plantarflexion &amp; toe flexion.">
          <strong>Tibial Nerve</strong>
          <span class="vdiag-sub">Posterior Leg • Plantarflexion</span>
        </button>
        <button class="vdiag-card" style="--dc:#F97316" data-lec="msk_lower_nerves" data-note="Common Fibular Nerve: Anterior &amp; Lateral leg -> Dorsiflexion &amp; Eversion (injury = foot drop).">
          <strong>Common Fibular Nerve</strong>
          <span class="vdiag-sub">Ant/Lat Leg • Dorsiflexion (Foot Drop)</span>
        </button>
      </div>`
  },
  digestive: {
    title: 'Abdominal 9-Region Grid & Liver Dual Supply',
    caption: 'Click any region to spotlight its organs in 3D.',
    html: `
      <div class="vdiag-grid-3">
        <button class="vdiag-card" style="--dc:#14B8A6" data-lec="dig_liver" data-note="Right Hypochondrium: Liver &amp; Gallbladder."><strong>R. Hypochondrium</strong><span class="vdiag-sub">Liver, Gallbladder</span></button>
        <button class="vdiag-card" style="--dc:#14B8A6" data-lec="dig_oesophagus_stomach" data-note="Epigastric: Stomach &amp; Left lobe of Liver."><strong>Epigastric</strong><span class="vdiag-sub">Stomach</span></button>
        <button class="vdiag-card" style="--dc:#14B8A6" data-lec="lymph_spleen" data-note="Left Hypochondrium: Spleen &amp; Fundus of Stomach."><strong>L. Hypochondrium</strong><span class="vdiag-sub">Spleen</span></button>
        <button class="vdiag-card" style="--dc:#0D9488" data-lec="dig_large_intestine" data-note="Right Lumbar / Iliac: Ascending colon, Cecum &amp; Appendix (McBurney's point)."><strong>R. Flank / Iliac</strong><span class="vdiag-sub">Asc. Colon, Appendix</span></button>
        <button class="vdiag-card" style="--dc:#0D9488" data-lec="dig_small_intestine" data-note="Umbilical &amp; Hypogastric: Small intestine (Jejunum/Ileum)."><strong>Umbilical</strong><span class="vdiag-sub">Small Intestine</span></button>
        <button class="vdiag-card" style="--dc:#0D9488" data-lec="dig_large_intestine" data-note="Left Lumbar / Iliac: Descending &amp; Sigmoid colon."><strong>L. Flank / Iliac</strong><span class="vdiag-sub">Desc. / Sigmoid Colon</span></button>
      </div>
      <button class="vdiag-card full-w" style="--dc:#0F766E;margin-top:8px" data-lec="cv_portal_vein" data-note="Portal Triad: 75% Hepatic Portal Vein (nutrient-rich) + 25% Proper Hepatic Artery (O2-rich) + Common Bile Duct.">
        <strong>Liver Dual Blood Supply</strong>
        <span class="vdiag-sub">75% Hepatic Portal Vein • 25% Proper Hepatic Artery</span>
      </button>`
  },
  urogenital: {
    title: '3 Ureteric Obstruction Sites & Female Pelvis Pouches',
    caption: 'Click any card to spotlight it in 3D.',
    html: `
      <div class="vdiag-grid-2">
        <button class="vdiag-card" style="--dc:#8B5CF6" data-lec="ug_ureter" data-note="3 Ureteric Stone Obstruction Sites: (1) Pelvi-ureteric junction, (2) Pelvic brim (iliac crossing), (3) Vesico-ureteric junction.">
          <span class="vdiag-badge">Kidney Stones</span>
          <strong>3 Ureteric Obstruction Sites</strong>
          <span class="vdiag-sub">1. PUJ • 2. Pelvic Brim • 3. VUJ</span>
        </button>
        <button class="vdiag-card" style="--dc:#EC4899" data-lec="ug_uterus" data-note="Pouch of Douglas (Rectouterine Pouch): Lowest point of female peritoneal cavity between uterus and rectum.">
          <span class="vdiag-badge">Female Pelvis</span>
          <strong>Peritoneal Pouches &amp; Perineum</strong>
          <span class="vdiag-sub">Pouch of Douglas • Perineal Body</span>
        </button>
      </div>`
  }
};

export function renderDiagram(systemId, containerEl, onSelectStructure) {
  const data = SCHEMATICS[systemId] || SCHEMATICS.terminology;
  containerEl.innerHTML = `
    <div class="diagram-head">
      <div>
        <h3>${data.title}</h3>
        <p class="muted">${data.caption}</p>
      </div>
    </div>
    <div class="diagram-frame">${data.html}</div>
    <div class="diagram-callout" id="diagram-callout">Click any element above to inspect its anatomy and spotlight it in 3D.</div>
  `;

  const callout = containerEl.querySelector('#diagram-callout');
  containerEl.querySelectorAll('[data-note]').forEach((node) => {
    node.addEventListener('click', () => {
      containerEl.querySelectorAll('.vdiag-active').forEach((n) => n.classList.remove('vdiag-active'));
      node.classList.add('vdiag-active');
      const note = node.getAttribute('data-note');
      if (note) callout.textContent = note;
      const lecId = node.getAttribute('data-lec');
      const planeId = node.getAttribute('data-plane');
      if ((lecId || planeId) && onSelectStructure) onSelectStructure(lecId, planeId);
    });
  });
}
