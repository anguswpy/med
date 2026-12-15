import * as THREE from 'three';

function getBoxForKeys(meshIndex, keys) {
  const box = new THREE.Box3();
  let found = false;
  for (const k of keys) {
    const list = meshIndex.get(k.toLowerCase());
    if (list && list.length) {
      for (const m of list) {
        box.expandByObject(m);
        found = true;
      }
    }
  }
  return found ? box : null;
}

function getCenter(meshIndex, keys, fallback) {
  const box = getBoxForKeys(meshIndex, keys);
  if (!box) return fallback.clone();
  const c = new THREE.Vector3();
  box.getCenter(c);
  return c;
}

function makeMat(color, opacity = 1.0, roughness = 0.48) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness,
    metalness: 0.04,
    clearcoat: 0.2,
    clearcoatRoughness: 0.4,
    transparent: opacity < 1,
    opacity,
    side: opacity < 1 ? THREE.DoubleSide : THREE.FrontSide
  });
}

function tagMesh(mesh, id, displayName, latin, sysLabel) {
  mesh.name = displayName;
  mesh.userData.supplementalId = id;
  mesh.userData.displayName = displayName;
  mesh.userData.latin = latin;
  mesh.userData.sysLabel = sysLabel;
  mesh.userData.origColor = mesh.material.color.clone();
  mesh.userData.origOpacity = mesh.material.opacity;
  mesh.userData.origTransparent = mesh.material.transparent;
  return mesh;
}

export function buildSupplementalGroups(meshIndex, skeletonBox) {
  const skelSize = new THREE.Vector3();
  const skelCenter = new THREE.Vector3();
  skeletonBox.getSize(skelSize);
  skeletonBox.getCenter(skelCenter);

  // Anchor points derived directly from loaded Z-Anatomy meshes
  const l2 = getCenter(meshIndex, ['vertebra l2'], new THREE.Vector3(0, skelCenter.y + 0.02, -0.02));
  const t12 = getCenter(meshIndex, ['vertebra t12'], new THREE.Vector3(0, skelCenter.y + 0.08, -0.03));
  const t5 = getCenter(meshIndex, ['vertebra t5'], new THREE.Vector3(0, skelCenter.y + 0.25, -0.03));
  const t1 = getCenter(meshIndex, ['vertebra t1'], new THREE.Vector3(0, skelCenter.y + 0.36, -0.02));
  const manubrium = getCenter(meshIndex, ['manubrium of sternum'], new THREE.Vector3(0, skelCenter.y + 0.34, 0.07));
  const lSubclavian = getCenter(meshIndex, ['left subclavian vein'], new THREE.Vector3(0.05, t1.y + 0.01, 0.02));
  const rSubclavian = getCenter(meshIndex, ['right subclavian vein'], new THREE.Vector3(-0.05, t1.y + 0.01, 0.02));
  const stomach = getCenter(meshIndex, ['stomach'], new THREE.Vector3(0.05, t12.y - 0.01, 0.04));
  const nasopharynx = getCenter(meshIndex, ['nasopharynx', 'oropharynx'], new THREE.Vector3(0, skelCenter.y + 0.58, 0.02));
  const bladder = getCenter(meshIndex, ['urinary bladder'], new THREE.Vector3(0, skelCenter.y - 0.16, 0.05));
  const sacrum = getCenter(meshIndex, ['sacrum'], new THREE.Vector3(0, skelCenter.y - 0.15, -0.05));
  const leftSign = lSubclavian.x >= rSubclavian.x ? 1 : -1;

  // ==========================================
  // 1. LYMPHATIC SYSTEM OVERLAY
  // ==========================================
  const lymphaticGroup = new THREE.Group();
  lymphaticGroup.name = 'supplemental_lymphatic';

  // Cisterna chyli (L1-L2)
  const cisternaGeo = new THREE.CapsuleGeometry(0.008, 0.028, 8, 16);
  const cisterna = new THREE.Mesh(cisternaGeo, makeMat(0x2e9e5b));
  cisterna.position.set(l2.x + 0.006, l2.y + 0.015, l2.z + 0.022);
  lymphaticGroup.add(tagMesh(cisterna, 'sup:cisterna_chyli', 'Cisterna Chyli', 'Cisterna chyli', 'Lymphatic System'));

  // Thoracic duct (~40 cm, L1-L2 -> T5 -> Left venous angle)
  const tdCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(l2.x + 0.006, l2.y + 0.025, l2.z + 0.022),
    new THREE.Vector3(t12.x + 0.006, t12.y, t12.z + 0.024),
    new THREE.Vector3(t5.x + 0.008, t5.y, t5.z + 0.024),
    new THREE.Vector3(t1.x + 0.022, t1.y + 0.018, t1.z + 0.018),
    new THREE.Vector3(lSubclavian.x * 0.65, lSubclavian.y + 0.022, lSubclavian.z),
    new THREE.Vector3(lSubclavian.x * 0.55, lSubclavian.y + 0.004, lSubclavian.z + 0.005)
  ]);
  const tdGeo = new THREE.TubeGeometry(tdCurve, 48, 0.0032, 10, false);
  const thoracicDuct = new THREE.Mesh(tdGeo, makeMat(0x28b463));
  lymphaticGroup.add(tagMesh(thoracicDuct, 'sup:thoracic_duct', 'Thoracic Duct', 'Ductus thoracicus', 'Lymphatic System'));

  // Right lymphatic duct (~1 cm -> Right venous angle)
  const rldCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(rSubclavian.x * 0.55 - 0.012, rSubclavian.y + 0.022, rSubclavian.z - 0.005),
    new THREE.Vector3(rSubclavian.x * 0.55, rSubclavian.y + 0.004, rSubclavian.z + 0.004)
  ]);
  const rldGeo = new THREE.TubeGeometry(rldCurve, 12, 0.0028, 8, false);
  const rightDuct = new THREE.Mesh(rldGeo, makeMat(0x28b463));
  lymphaticGroup.add(tagMesh(rightDuct, 'sup:right_lymphatic_duct', 'Right Lymphatic Duct', 'Ductus lymphaticus dexter', 'Lymphatic System'));

  // Spleen (Left hypochondrium, posterior-lateral to stomach)
  const spleenGeo = new THREE.SphereGeometry(0.036, 24, 20);
  spleenGeo.scale(0.65, 1.15, 0.85);
  const spleen = new THREE.Mesh(spleenGeo, makeMat(0x7c2d48));
  spleen.position.set(stomach.x + 0.075, stomach.y + 0.025, stomach.z - 0.045);
  spleen.rotation.set(0.25, 0.3, -0.35);
  lymphaticGroup.add(tagMesh(spleen, 'sup:spleen', 'Spleen', 'Splen (Lien)', 'Lymphatic System'));

  // Thymus (Superior/anterior mediastinum posterior to manubrium)
  const thymusGeo = new THREE.SphereGeometry(0.025, 20, 16);
  thymusGeo.scale(1.15, 1.35, 0.45);
  const thymus = new THREE.Mesh(thymusGeo, makeMat(0xd4a373));
  thymus.position.set(manubrium.x, manubrium.y - 0.015, manubrium.z - 0.025);
  lymphaticGroup.add(tagMesh(thymus, 'sup:thymus', 'Thymus', 'Thymus', 'Lymphatic System'));

  // Waldeyer's Tonsillar Ring
  const tonsilPositions = [
    [nasopharynx.x, nasopharynx.y + 0.025, nasopharynx.z - 0.01, 0.007],
    [nasopharynx.x + 0.018, nasopharynx.y - 0.012, nasopharynx.z + 0.008, 0.006],
    [nasopharynx.x - 0.018, nasopharynx.y - 0.012, nasopharynx.z + 0.008, 0.006]
  ];
  tonsilPositions.forEach(([x, y, z, r], idx) => {
    const tMesh = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), makeMat(0x34d399));
    tMesh.position.set(x, y, z);
    lymphaticGroup.add(tagMesh(tMesh, 'sup:tonsils', idx === 0 ? 'Pharyngeal Tonsil (Adenoid)' : 'Palatine Tonsil', 'Tonsillae', 'Lymphatic System'));
  });

  // Bilateral Lumbar Trunks + Intestinal Trunk -> Cisterna Chyli
  const addTube = (pts, r, id, name, latin, color = 0x22c55e) => {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, r, 8, false), makeMat(color));
    lymphaticGroup.add(tagMesh(mesh, id, name, latin, 'Lymphatic System'));
  };

  // Left & Right Lumbar + Lower Limb Collecting Vessels
  [-1, 1].forEach((side) => {
    const isLeft = side === leftSign;
    const xBase = side * 0.075;
    addTube([
      [xBase * 1.05, bladder.y - 0.24, 0.025],
      [xBase, bladder.y - 0.03, 0.04],
      [side * 0.038, sacrum.y + 0.06, 0.01],
      [l2.x + 0.006, l2.y + 0.005, l2.z + 0.022]
    ], 0.0022, 'sup:thoracic_duct', 'Lumbar & Iliac Lymphatic Trunk', 'Truncus lumbalis');

    // Upper limb collecting vessel -> Axillary -> Subclavian Trunk -> Venous Angle
    const venX = isLeft ? lSubclavian.x * 0.55 : rSubclavian.x * 0.55;
    const venY = isLeft ? lSubclavian.y + 0.004 : rSubclavian.y + 0.004;
    const venZ = isLeft ? lSubclavian.z + 0.005 : rSubclavian.z + 0.004;
    addTube([
      [side * 0.17, t5.y - 0.08, 0.01],
      [side * 0.13, t5.y + 0.04, 0.01],
      [venX, venY, venZ]
    ], 0.002, isLeft ? 'sup:thoracic_duct' : 'sup:right_lymphatic_duct',
    isLeft ? 'Left Subclavian Trunk' : 'Right Subclavian Trunk', 'Truncus subclavius');

    // Cervical -> Jugular Trunk -> Venous Angle
    addTube([
      [side * 0.042, nasopharynx.y - 0.04, 0.01],
      [side * 0.04, t1.y + 0.06, 0.015],
      [venX, venY, venZ]
    ], 0.002, isLeft ? 'sup:thoracic_duct' : 'sup:right_lymphatic_duct',
    isLeft ? 'Left Jugular Trunk' : 'Right Jugular Trunk', 'Truncus jugularis');
  });

  // Regional Lymph Node Clusters (Cervical, Axillary, Mediastinal, Para-aortic, Iliac, Inguinal)
  const nodeClusters = [
    [lSubclavian.x * 0.65, lSubclavian.y + 0.06, lSubclavian.z + 0.01],
    [lSubclavian.x * 0.72, lSubclavian.y + 0.09, lSubclavian.z + 0.005],
    [rSubclavian.x * 0.65, rSubclavian.y + 0.06, rSubclavian.z + 0.01],
    [rSubclavian.x * 0.72, rSubclavian.y + 0.09, rSubclavian.z + 0.005],
    [0.13, t5.y + 0.04, 0.01], [0.135, t5.y + 0.02, 0.012],
    [-0.13, t5.y + 0.04, 0.01], [-0.135, t5.y + 0.02, 0.012],
    [0.012, t5.y + 0.01, 0.025], [-0.012, t5.y - 0.01, 0.025],
    [0.038, sacrum.y + 0.06, 0.01], [-0.038, sacrum.y + 0.06, 0.01],
    [0.075, bladder.y - 0.03, 0.04], [0.08, bladder.y - 0.05, 0.04],
    [-0.075, bladder.y - 0.03, 0.04], [-0.08, bladder.y - 0.05, 0.04]
  ];
  nodeClusters.forEach(([x, y, z]) => {
    const nMesh = new THREE.Mesh(new THREE.SphereGeometry(0.006, 12, 10), makeMat(0x16a34a));
    nMesh.position.set(x, y, z);
    lymphaticGroup.add(tagMesh(nMesh, 'sup:lymph_nodes', 'Regional Lymph Nodes', 'Nodi lymphoidei', 'Lymphatic System'));
  });

  // ==========================================
  // 2. FEMALE PELVIS OVERLAY
  // ==========================================
  const femaleGroup = new THREE.Group();
  femaleGroup.name = 'supplemental_female_pelvis';

  // Anteverted/anteflexed Uterus (between bladder anteriorly & sacrum/rectum posteriorly)
  const uterusGeo = new THREE.SphereGeometry(0.026, 22, 18);
  uterusGeo.scale(0.88, 1.35, 0.62);
  const uterus = new THREE.Mesh(uterusGeo, makeMat(0xb94a62));
  uterus.position.set(bladder.x, bladder.y + 0.028, (bladder.z + sacrum.z) * 0.5 + 0.01);
  uterus.rotation.x = 0.65;
  femaleGroup.add(tagMesh(uterus, 'sup:uterus', 'Uterus (Anteverted / Anteflexed)', 'Uterus', 'Urogenital System'));

  // Left & Right Uterine Tubes + Ovaries
  [-1, 1].forEach((side) => {
    const tubeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(uterus.position.x + side * 0.016, uterus.position.y + 0.018, uterus.position.z + 0.005),
      new THREE.Vector3(uterus.position.x + side * 0.042, uterus.position.y + 0.024, uterus.position.z - 0.008),
      new THREE.Vector3(uterus.position.x + side * 0.052, uterus.position.y + 0.008, uterus.position.z - 0.022)
    ]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(tubeCurve, 20, 0.0032, 8, false), makeMat(0xd96b82));
    femaleGroup.add(tagMesh(tube, 'sup:uterine_tube', 'Uterine (Fallopian) Tube', 'Tuba uterina', 'Urogenital System'));

    const ovaryGeo = new THREE.SphereGeometry(0.012, 16, 12);
    ovaryGeo.scale(0.75, 1.15, 0.65);
    const ovary = new THREE.Mesh(ovaryGeo, makeMat(0xf2c6a0));
    ovary.position.set(uterus.position.x + side * 0.046, uterus.position.y + 0.002, uterus.position.z - 0.018);
    femaleGroup.add(tagMesh(ovary, 'sup:ovary', 'Ovary', 'Ovarium', 'Urogenital System'));
  });

  // Vaginal canal & Broad / Round Ligaments
  const vagCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(uterus.position.x, uterus.position.y - 0.025, uterus.position.z - 0.005),
    new THREE.Vector3(uterus.position.x, uterus.position.y - 0.068, uterus.position.z + 0.008)
  ]);
  const vagina = new THREE.Mesh(new THREE.TubeGeometry(vagCurve, 12, 0.011, 10, false), makeMat(0xc45d75));
  femaleGroup.add(tagMesh(vagina, 'sup:uterus', 'Vagina', 'Vagina', 'Urogenital System'));

  [-1, 1].forEach((side) => {
    const broadGeo = new THREE.PlaneGeometry(0.046, 0.036, 8, 6);
    const posAttr = broadGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      posAttr.setZ(i, Math.sin((x / 0.023) * 1.2) * 0.005 - (y / 0.018) * 0.003);
    }
    broadGeo.computeVertexNormals();
    const broad = new THREE.Mesh(broadGeo, makeMat(0xf472b6, 0.24, 0.7));
    broad.position.set(uterus.position.x + side * 0.032, uterus.position.y - 0.004, uterus.position.z - 0.006);
    broad.rotation.y = side * 0.25;
    femaleGroup.add(tagMesh(broad, 'sup:uterus', 'Broad Ligament of Uterus', 'Ligamentum latum uteri', 'Urogenital System'));

    const roundCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(uterus.position.x + side * 0.015, uterus.position.y + 0.014, uterus.position.z + 0.01),
      new THREE.Vector3(uterus.position.x + side * 0.045, uterus.position.y - 0.006, uterus.position.z + 0.032),
      new THREE.Vector3(uterus.position.x + side * 0.068, uterus.position.y - 0.022, uterus.position.z + 0.042)
    ]);
    const roundLig = new THREE.Mesh(new THREE.TubeGeometry(roundCurve, 16, 0.0024, 8, false), makeMat(0xf9a8d4));
    femaleGroup.add(tagMesh(roundLig, 'sup:uterus', 'Round Ligament of Uterus', 'Ligamentum teres uteri', 'Urogenital System'));
  });

  // ==========================================
  // 3. ANATOMICAL PLANES OVERLAY
  // ==========================================
  const planesGroup = new THREE.Group();
  planesGroup.name = 'supplemental_planes';

  const h = skelSize.y * 1.06;
  const w = skelSize.x * 1.18;
  const d = Math.max(skelSize.z * 1.8, 0.55);

  const planeDefs = [
    { planeId: 'sagittal', name: 'Sagittal Plane (Midsagittal)', size: [d, h], rot: [0, Math.PI / 2, 0], pos: [skelCenter.x, skelCenter.y, skelCenter.z], color: 0x2563eb },
    { planeId: 'coronal', name: 'Coronal Plane (Frontal)', size: [w, h], rot: [0, 0, 0], pos: [skelCenter.x, skelCenter.y, skelCenter.z], color: 0x0f766e },
    { planeId: 'transverse', name: 'Transverse Plane (Horizontal)', size: [w, d], rot: [Math.PI / 2, 0, 0], pos: [skelCenter.x, skelCenter.y + 0.1, skelCenter.z], color: 0xb45309 }
  ];

  planeDefs.forEach((pd) => {
    const geo = new THREE.PlaneGeometry(pd.size[0], pd.size[1]);
    const mat = new THREE.MeshBasicMaterial({
      color: pd.color,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pd.pos);
    mesh.rotation.set(...pd.rot);
    mesh.userData.isPlane = true;
    mesh.userData.planeId = pd.planeId;

    const edges = new THREE.EdgesGeometry(geo);
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: pd.color, transparent: true, opacity: 0.65 }));
    mesh.add(line);
    planesGroup.add(mesh);
  });

  return { lymphatic: lymphaticGroup, female_pelvis: femaleGroup, planes: planesGroup };
}
