// Bend a joint of the 3D body (used by the guided tour and the simulators)
import * as THREE from 'three';

export const ARM_BONES = /^(radius|ulna)$|of hand|metacarpal bone|scaphoid|lunate|triquetr|pisiform|trapezi|trapezoid|capitate|hamate/;
export const LEG_BONES = /^(tibia|fibula|patella|talus|calcaneus)$|of foot|navicular|cuboid|cuneiform|metatarsal bone/;

// Move the bones of both limbs to match the angle slider
export function poseJoint(viewer, joint, deg) {
  if (!viewer.poseBones) return;
  viewer.resetPose();
  const pivotBone = joint.id === 'knee' ? 'femur' : 'humerus';
  const moving = viewer.allMeshes.filter((m) => {
    const k = m.userData.resolvedKey || '';
    if (joint.id === 'knee') return LEG_BONES.test(k);
    if (joint.id === 'elbow') return m.userData.layerId === 'skeleton' && ARM_BONES.test(k);
    return m.userData.layerId === 'skeleton' && (k === 'humerus' || ARM_BONES.test(k));
  });
  const rad = (deg * Math.PI) / 180;
  const sideOf = (m) => Math.sign(viewer._bbox(m).getCenter(new THREE.Vector3()).x);
  for (const bone of viewer.meshIndex.get(pivotBone) || []) {
    const side = sideOf(bone);
    const box = viewer._bbox(bone);
    const pivot = box.getCenter(new THREE.Vector3());
    const mine = moving.filter((m) => sideOf(m) === side);
    if (joint.id === 'shoulder') {
      pivot.set(side > 0 ? box.min.x + 0.022 : box.max.x - 0.022, box.max.y - 0.022, pivot.z);
      viewer.poseBones(mine, pivot, new THREE.Vector3(0, 0, 1), side * rad);
      const delt = viewer.allMeshes.filter((m) => /part of deltoid/.test(m.userData.resolvedKey || '') && sideOf(m) === side);
      viewer.poseBones(delt, pivot, new THREE.Vector3(0, 0, 1), side * rad * 0.55);
    } else {
      const next = (viewer.meshIndex.get(joint.id === 'knee' ? 'tibia' : 'ulna') || []).find((m) => sideOf(m) === side);
      const top = next ? viewer._bbox(next) : box;
      if (joint.id === 'elbow') pivot.set(side > 0 ? box.max.x - 0.03 : box.min.x + 0.03, top.max.y - 0.022, top.max.z - 0.02);
      else pivot.set(top.getCenter(new THREE.Vector3()).x, box.min.y + 0.022, box.getCenter(new THREE.Vector3()).z);
      if (joint.id === 'elbow' && next) pivot.z = viewer._bbox(bone).getCenter(new THREE.Vector3()).z;
      viewer.poseBones(mine, pivot, new THREE.Vector3(1, 0, 0), joint.id === 'knee' ? rad : -rad);
    }
  }
}
