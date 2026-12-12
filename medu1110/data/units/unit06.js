window.MEDU = window.MEDU || { units: {}, mcqs: [], pathways: [], saqs: [] };
window.MEDU.units['06'] = {
  id: '06',
  shortTitle: 'Digestive',
  title: 'Digestive System: Organs & Energy Supply',
  subtitle: 'Dr Josephine Lau · 43 Slides + GI Handout',
  primarySource: '06 Slides (43p) + 2025 PP (95 MCQs)',
  examWeight: 'Very High (~18%)',
  tagline: 'Oral cavity & salivary ducts, 4 GI layers, peritoneum, stomach/SI/LI specializations, liver & portal hypertension.',
  examRadar: {
    patterns: [
      'Salivary gland ducts & cell types: Parotid = serous only, opens opposite 2nd upper molar; Submandibular = mixed, opens lateral to lingual frenulum; Sublingual = mostly mucous, 10–12 short ducts on mouth floor (S06 p.8–9; PP 22-23 Q37).',
      'Esophageal 3 constrictions (fishbone lodgment): Upper (pharyngoesophageal junction), Middle (aortic arch & left main bronchus), Lower (diaphragmatic esophageal hiatus) (S06 p.4, 13).',
      'Small vs. Large intestine histology/gross ID: Duodenum = Brunner\'s glands; Jejunum = dense plicae circulares (ULQ); Ileum = Peyer\'s patches; Colon = teniae coli, haustra, epiploic appendages (PP 22-23 Q41, Q43).',
      'Liver dual blood supply & portal hypertension: 3/4 portal vein + 1/4 hepatic artery; cirrhosis redirects portal flow to 3 portosystemic anastomoses -> esophageal varices, caput medusae, hemorrhoids (S06 p.31–34; PP 22-23 Q42).'
    ],
    cutWatch: 'SMA supplies colon up to proximal 2/3 of transverse colon; IMA supplies distal 1/3 to upper rectum (Slide 39 notes the 1/2 variation is "for reference & curiosity" only — exam uses the classic 2/3 vs. 1/3 split).'
  },
  schematicTitle: 'Liver Dual Supply & Portosystemic Anastomoses',
  schematicSvg: `<svg viewBox="0 0 640 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Liver and Portal Hypertension">
    <rect x="12" y="14" width="296" height="132" rx="10" fill="var(--sage-soft)" stroke="var(--sage)" stroke-width="1.5"/>
    <text x="26" y="36" font-family="var(--font-sans)" font-size="13.5" font-weight="700" fill="var(--sage)">Liver Dual Inflow → IVC</text>
    <text x="26" y="60" font-size="11.8" fill="var(--ink)">• Hepatic portal vein (~75%): nutrient-rich,</text>
    <text x="36" y="76" font-size="11.2" fill="var(--ink-secondary)">deoxygenated blood from GI, spleen, pancreas</text>
    <text x="26" y="98" font-size="11.8" fill="var(--ink)">• Hepatic artery (~25%): O2-rich (celiac trunk)</text>
    <text x="26" y="124" font-size="11.5" font-weight="600" fill="var(--sage)">Sinusoids → Central v. → Hepatic vv. → IVC</text>
    <rect x="322" y="14" width="306" height="132" rx="10" fill="var(--crimson-soft)" stroke="var(--crimson)" stroke-width="1.5"/>
    <text x="336" y="36" font-family="var(--font-sans)" font-size="13.5" font-weight="700" fill="var(--crimson)">Portal Hypertension (3 Shunt Sites)</text>
    <text x="336" y="62" font-size="11.8" fill="var(--ink)">1. Left gastric ↔ Esophageal vv. → Varices</text>
    <text x="336" y="88" font-size="11.8" fill="var(--ink)">2. Paraumbilical ↔ Epigastric vv. → Caput medusae</text>
    <text x="336" y="114" font-size="11.8" fill="var(--ink)">3. Sup. rectal ↔ Inf./mid rectal vv. → Hemorrhoids</text>
    <text x="336" y="136" font-size="11" fill="var(--ink-secondary)">+ Splenomegaly from splenic vein back-pressure</text>
  </svg>`,
  sections: [
    {
      title: '1. Oral Cavity, Tongue, Salivary Glands & Esophagus',
      cite: 'S06 p.6–13',
      bullets: [
        'Tongue muscles: {{intrinsic}} (no bony attachment → changes shape) vs. {{extrinsic}} (bony origins → changes position). Papillae: {{filiform}} (most abundant, NO taste buds); fungiform, foliate, and {{circumvallate}} (all have taste buds).',
        '4 universal GI wall layers (esophagus onward): {{Mucosa}}, {{Submucosa}} (vessels/nerves/glands), {{Muscularis externa}} (inner circular + outer longitudinal + autonomic nerves), {{Serosa/Adventitia}}.',
        'Esophagus (~23–24 cm thoracic, 1–2 cm abdominal): muscularis gradually shifts from {{skeletal to smooth muscle}}. 3 constrictions where fishbones lodge: {{pharyngoesophageal junction}}, {{aortic arch / left main bronchus}}, and {{esophageal hiatus}} of diaphragm.'
      ],
      table: {
        headers: ['Salivary Gland', 'Secretory Cells', 'Duct Opening Site (S06 p.9)'],
        rows: [
          ['{{Parotid}} (largest)', 'Serous only (watery + amylase)', 'Inner cheek opposite {{2nd upper molar}}'],
          ['{{Submandibular}}', 'Mixed (serous + mucous)', 'Floor of mouth {{lateral to lingual frenulum}}'],
          ['{{Sublingual}}', 'Mostly mucous', '{{10–12 short ducts}} on floor of mouth']
        ]
      }
    },
    {
      title: '2. Peritoneum, Stomach & Small Intestine',
      cite: 'S06 p.16–26',
      bullets: [
        '{{Greater omentum}} ("abdominal policeman") migrates to wall off intraperitoneal infections (e.g., appendicitis). {{Mesentery}} (double peritoneum) suspends jejunum & ileum and carries SMA vessels/nerves.',
        'Stomach has an extra {{inner oblique muscle layer}} for churning and {{gastric rugae}} for expansion. {{Pyloric sphincter}} (thickened circular muscle) controls chyme release (hypertrophy → {{pyloric stenosis}}).',
        'Gastric gland cells: {{mucous neck}} (mucus), {{parietal}} ({{HCl}}), {{chief}} ({{pepsinogen}}), {{enteroendocrine}} (gastrin).',
        'Small intestine maximizes surface area via {{plicae circulares}}, {{villi}} (containing central {{lacteal}} for lipids), and {{microvilli}}.'
      ],
      table: {
        headers: ['SI Segment', 'Length / Location', 'Hallmark Microscopic / Gross Feature'],
        rows: [
          ['{{Duodenum}}', '~25 cm; C-curve around pancreas head', 'Submucosal {{Brunner\'s (duodenal) glands}}; receives bile & pancreatic ducts'],
          ['{{Jejunum}}', '~2.5 m; upper left quadrant', 'Closely packed, prominent {{circular folds (plicae circulares)}}'],
          ['{{Ileum}}', '~3 m; lower right quadrant → cecum', 'Abundant lymphoid nodules = {{Peyer\'s patches}}']
        ]
      }
    },
    {
      title: '3. Liver, Biliary Tree, Pancreas & Large Intestine',
      cite: 'S06 p.27–40',
      bullets: [
        '{{Pancreas}} (retroperitoneal behind stomach; head in duodenal curve, tail reaches splenic hilum): mixed gland — {{pancreatic acini}} (exocrine) + {{Islets of Langerhans}} (endocrine). Bile + main pancreatic duct meet at {{hepatopancreatic ampulla}} → {{major duodenal papilla}}.',
        'Liver: {{falciform ligament}} (with {{round ligament}} in free margin); {{porta hepatis}} transmits portal vein, hepatic artery, common bile duct; {{hepatic lobule}} has central vein, sinusoids with phagocytic {{Kupffer cells}}, and portal triad.',
        'Large intestine hallmarks: {{teniae coli}} (3 longitudinal muscle strips), {{haustra}} (pouches), {{epiploic appendages}} (fat tags). Vascular split: {{SMA}} (cecum to proximal 2/3 transverse colon) vs. {{IMA}} (distal 1/3 transverse colon to upper rectum).',
        'Anal sphincters: {{internal anal sphincter}} (involuntary smooth muscle) vs. {{external anal sphincter}} (voluntary skeletal muscle).'
      ]
    }
  ],
  matchPairs: [
    { left: 'Parotid duct', right: 'Opens into inner cheek opposite 2nd upper molar' },
    { left: 'Parietal cells', right: 'Gastric gland cells secreting HCl' },
    { left: 'Brunner\'s glands', right: 'Submucosal glands characteristic of duodenum' },
    { left: 'Kupffer cells', right: 'Phagocytic macrophages lining hepatic sinusoids' },
    { left: 'Teniae coli & haustra', right: 'Distinctive gross features of the large intestine' },
    { left: "Filiform papillae", right: "Most abundant tongue papillae; provide friction with NO taste buds" }
  ]
};
