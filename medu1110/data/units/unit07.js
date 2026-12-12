window.MEDU = window.MEDU || { units: {}, mcqs: [], pathways: [], saqs: [] };
window.MEDU.units['07'] = {
  id: '07',
  shortTitle: 'Urogenital',
  title: 'Urogenital System: Waste Elimination & Reproduction',
  subtitle: 'Dr Maria SM Wai · 52 Slides + Descent of Testes Micromodule',
  primarySource: '07 Slides (52p) + 2025 PP (85 MCQs)',
  examWeight: 'Very High (~17%)',
  tagline: 'Retroperitoneal kidneys & nephrons, ureteric constrictions, inguinal canal, pelvic pouches & perineum.',
  examRadar: {
    patterns: [
      'Kidney relations & protective layers (inner to outer): renal capsule → perirenal fat (loss causes floating kidney/nephroptosis) → renal fascia → pararenal fat; right kidney sits lower due to liver; posterior muscles medial-to-lateral = psoas major, quadratus lumborum, transversus abdominis (S07 p.5–8).',
      'Left renal vein & varicocele: left renal vein crosses anterior to aorta (compressed by SMA aneurysm = nutcracker); left gonadal vein joins left renal vein at 90° -> higher resistance -> left varicocele (S07 p.9, 11; PP 22-23 Q54).',
      'Ureter 3 narrowings (stone impaction) & bladder reflux prevention: ureteropelvic junction, pelvic brim (crossing external iliac vessels), ureterovesical junction (oblique entry closes orifice when bladder fills) (S07 p.16–17).',
      'Inguinal canal & spermatic fasciae: external oblique aponeurosis → external spermatic fascia; internal oblique → cremaster muscle; transversalis fascia → internal spermatic fascia (transversus abdominis contributes NO layer!) (S07 p.29–31).',
      'Female pelvic pouches & tubal peritonitis: rectouterine pouch (Pouch of Douglas) is the lowest point (accessible via posterior vaginal fornix); uterine tube opens into peritoneal cavity -> salpingitis can cause peritonitis (S07 p.24, 42, 44).'
    ],
    cutWatch: 'Detailed pelvic ligament mechanics (cardinal/uterosacral/pubocervical) are marked "[*discussed in MED2]" on Slides 45–46 — know their names and general roles, plus ovary supports (ovarian ligament vs. suspensory ligament carrying ovarian vessels).'
  },
  schematicTitle: 'Kidney Layers, Spermatic Cord Derivatives & Pelvic Pouches',
  schematicSvg: `<svg viewBox="0 0 640 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Urogenital Landmarks">
    <rect x="12" y="14" width="198" height="132" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.5"/>
    <text x="24" y="36" font-family="var(--font-sans)" font-size="13" font-weight="700" fill="var(--teal-dark)">Kidney Layers (In → Out)</text>
    <text x="24" y="60" font-size="11.5" fill="var(--ink)">1. Renal capsule</text>
    <text x="24" y="80" font-size="11.5" font-weight="600" fill="var(--crimson)">2. Perirenal fat (support)</text>
    <text x="24" y="100" font-size="11.5" fill="var(--ink)">3. Renal fascia</text>
    <text x="24" y="120" font-size="11.5" fill="var(--ink)">4. Pararenal fat</text>
    <text x="24" y="138" font-size="10.8" fill="var(--ink-secondary)">Hilum ant→post: V - A - U</text>
    <rect x="222" y="14" width="204" height="132" rx="10" fill="var(--ochre-soft)" stroke="var(--ochre)" stroke-width="1.5"/>
    <text x="234" y="36" font-family="var(--font-sans)" font-size="13" font-weight="700" fill="var(--ochre)">Spermatic Cord Layers</text>
    <text x="234" y="60" font-size="11.3" fill="var(--ink)">Ext. oblique apon. → Ext. fascia</text>
    <text x="234" y="82" font-size="11.3" fill="var(--ink)">Int. oblique m. → Cremaster m.</text>
    <text x="234" y="104" font-size="11.3" fill="var(--ink)">Transversalis f. → Int. fascia</text>
    <text x="234" y="128" font-size="11" font-weight="600" fill="var(--crimson)">Transversus abdominis: NONE</text>
    <rect x="438" y="14" width="190" height="132" rx="10" fill="var(--sage-soft)" stroke="var(--sage)" stroke-width="1.5"/>
    <text x="450" y="36" font-family="var(--font-sans)" font-size="13" font-weight="700" fill="var(--sage)">Pelvic Peritoneal Pouches</text>
    <text x="450" y="62" font-size="11.5" fill="var(--ink)">Male (1): Rectovesical</text>
    <text x="450" y="86" font-size="11.5" fill="var(--ink)">Female (2): Vesicouterine</text>
    <text x="450" y="108" font-size="11.5" font-weight="600" fill="var(--sage)">&amp; Rectouterine (Douglas)</text>
    <text x="450" y="130" font-size="10.8" fill="var(--ink-secondary)">Lowest point → Post. fornix</text>
  </svg>`,
  sections: [
    {
      title: '1. Kidneys, Nephrons, Ureters & Bladder/Urethra',
      cite: 'S07 p.4–20',
      bullets: [
        'Kidneys are {{retroperitoneal}} at {{T12–L3}} (right lower due to liver). Hilum anterior-to-posterior: {{Renal Vein → Renal Artery → Ureter (V-A-U)}}.',
        '{{Nephron}} = {{renal corpuscle}} (Bowman\'s capsule with {{podocytes}} + glomerulus; ultrafiltration) + {{renal tubule}} (PCT, loop of Henle, DCT). {{Juxtaglomerular apparatus}}: {{macula densa}} (DCT Na+ sensor), {{JG cells}} (renin), {{mesangial cells}}.',
        '{{Ureters}} (retroperitoneal on psoas major) have 3 stone-impaction sites: {{ureteropelvic junction}}, {{pelvic brim}} (crossing external iliac vessels), and {{ureterovesical junction}} (oblique entry prevents reflux).',
        'Bladder wall = {{detrusor}} smooth muscle; smooth triangular {{trigone}} has no rugae. Female urethra (~4 cm, short → higher {{UTI}} risk); Male urethra = {{prostatic}}, {{membranous}}, {{penile/spongy}} (runs in corpus spongiosum).'
      ]
    },
    {
      title: '2. Male Reproductive Tract & Inguinal Canal',
      cite: 'S07 p.22–39',
      bullets: [
        'Testes develop in lumbar retroperitoneum and descend via {{gubernaculum}} & {{processus vaginalis}} through the {{inguinal canal}} (3–4 cm, above medial half of inguinal ligament, from {{deep ring}} in transversalis fascia to {{superficial ring}} in external oblique aponeurosis). Failure = {{cryptorchidism}}.',
        '{{Spermatic cord}} contents: {{ductus deferens}} (cut in vasectomy), testicular artery, {{pampiniform plexus}} (countercurrent cooling), nerves. Twisting = {{testicular torsion}} (surgical emergency).',
        'Accessory glands: {{seminal vesicles}} (~60–70% fructose-rich alkaline semen; join ductus deferens → {{ejaculatory duct}}), {{prostate}} (posterior lobe palpable on {{digital rectal exam}}), {{bulbourethral (Cowper\'s) glands}}.',
        'Penis: paired {{corpora cavernosa}} + single {{corpus spongiosum}} (forms glans, houses penile urethra); supplied by {{internal pudendal artery}} (from internal iliac).'
      ]
    },
    {
      title: '3. Female Reproductive Tract & Perineum',
      cite: 'S07 p.40–52',
      bullets: [
        'Uterus layers: {{perimetrium}}, {{myometrium}} (smooth muscle), {{endometrium}} (implantation). Supported by {{levator ani}} (pelvic floor) + broad, round, cardinal, uterosacral, pubocervical ligaments.',
        'Ovary supports: {{ovarian ligament}} (to uterus) and {{suspensory ligament}} (to lateral pelvic wall — carries {{ovarian artery & vein}}).',
        '{{Uterine tube}} (isthmus, ampulla, infundibulum, fimbriae) opens into the peritoneal cavity (infection → {{peritonitis}}); dual arterial anastomosis (ovarian + uterine arteries) causes heavy bleeding in {{ectopic pregnancy}}.',
        '{{Perineum}} (below pelvic diaphragm) = diamond split into anterior {{urogenital triangle}} and posterior {{anal triangle}}; muscles include bulbospongiosus, ischiocavernosus, and external anal sphincter.'
      ]
    }
  ],
  matchPairs: [
    { left: 'Perirenal fat', right: 'Cushioning layer whose loss leads to floating kidney' },
    { left: 'Pampiniform plexus', right: 'Venous network cooling testicular artery via countercurrent' },
    { left: 'Suspensory ligament of ovary', right: 'Peritoneal fold transmitting ovarian artery and vein' },
    { left: 'Rectouterine pouch (Douglas)', right: 'Lowest female pelvic peritoneal recess behind posterior fornix' },
    { left: 'Internal oblique muscle', right: 'Abdominal wall layer giving rise to cremaster muscle' },
    { left: "Internal pudendal artery", right: "Internal iliac branch supplying dorsal and deep arteries of penis" }
  ]
};
