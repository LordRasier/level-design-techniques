import {Vector3,MathUtils} from 'three';

// A tapered sight corridor follows the rendered cube, independently of the
// smoothed look target. Cover the whole body and keep extra room near the lens.
// All quantities are in world meters. A tree can contain the camera.
const subject = new Vector3(), axis = new Vector3(), offset = new Vector3();
const clamp = MathUtils.clamp;
const margin = 1.45;

export function treeVisibility(tree, parts) {
  const bounds = [];
  const materials = [...new Set(parts.map(o => o.material))];
  // A single sphere around the trunk would remove trees well off the path.
  // Cover the cylinder with a short chain instead.
  const half = tree.h / 12;
  for (let j = 0; j < 6; j++) {
    bounds.push({center:new Vector3(tree.x, (2*j+1)*half, tree.z),
                 radius:Math.hypot(half,tree.r)});
  }
  for (const mesh of parts.slice(1)) {
    mesh.updateMatrixWorld(true);
    if (!mesh.geometry.boundingSphere) mesh.geometry.computeBoundingSphere();
    bounds.push(mesh.geometry.boundingSphere.clone().applyMatrix4(mesh.matrixWorld));
  }
  return {bounds,materials,parts,alpha:1};
}

function clearance(bounds, distance) {
  let gap = Infinity;
  for (const {center,radius} of bounds) {
    offset.subVectors(center,subject);
    const along = clamp(offset.dot(axis),0,distance);
    const radial = offset.addScaledVector(axis,-along).length();
    const width = .95 + Math.min(1.1,along*.16);
    gap = Math.min(gap,radial-radius-width);
    if (gap <= 0) return 0;
  }
  return gap;
}

export function updateTrees(trees, eye, player, dt, cut) {
  subject.copy(player);
  subject.y += .49;
  const distance = axis.subVectors(eye,subject).length();
  if (distance > 0) axis.multiplyScalar(1/distance);
  const restore = -Math.expm1(-9*dt);
  let count = 0;
  for (const tree of trees) {
    const limit = MathUtils.smoothstep(clearance(tree.bounds,distance),0,margin);
    // The spatial ramp leads an approaching obstruction. Never let temporal
    // smoothing leave the actor blocked. Ease only the return to full opacity.
    let alpha = cut || limit <= tree.alpha ? limit : tree.alpha+(limit-tree.alpha)*restore;
    if (alpha>.998) alpha=1;
    if (alpha<.002) alpha=0;
    if (alpha<1) count++;
    if (tree.alpha===alpha) continue;
    tree.alpha=alpha;
    for (const material of tree.materials) {
      const blend=alpha<1;
      if (material.transparent!==blend) {
        material.transparent=blend;
        material.depthWrite=!blend;
        material.needsUpdate=true;
      }
      material.opacity=alpha;
    }
  }
  return count;
}
