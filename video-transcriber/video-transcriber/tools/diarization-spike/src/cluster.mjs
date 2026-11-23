/**
 * Average-linkage agglomerative clustering on cosine distance (nearest-neighbour chain, O(n^2) time and memory).
 * Returns the merge list; `cut` turns it into labels by a distance threshold or a wanted number of clusters.
 */

/** @param {Float32Array[]} E L2-normalised embeddings */
export function linkage(E) {
  const n = E.length;
  if (n < 2) return { n, merges: [] };
  const d = new Float64Array(n * n);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      let s = 0;
      const a = E[i];
      const b = E[j];
      for (let k = 0; k < a.length; k++) s += a[k] * b[k];
      d[i * n + j] = d[j * n + i] = 1 - s;
    }
  }
  const size = new Float64Array(n).fill(1);
  const active = new Uint8Array(n).fill(1);
  const id = Array.from({ length: n }, (_, i) => i); // cluster id of slot i (leaves 0..n-1, merges n..)
  const merges = [];
  const chain = [];
  let left = n;
  let next = n;
  while (left > 1) {
    if (chain.length === 0) {
      for (let i = 0; i < n; i++) if (active[i]) { chain.push(i); break; }
    }
    // follow nearest neighbours until a reciprocal pair
    for (;;) {
      const a = chain[chain.length - 1];
      const prev = chain.length > 1 ? chain[chain.length - 2] : -1;
      let best = -1;
      let bd = Infinity;
      for (let j = 0; j < n; j++) {
        if (!active[j] || j === a) continue;
        const v = d[a * n + j];
        if (v < bd || (v === bd && j === prev)) { bd = v; best = j; }
      }
      if (best === prev) {
        chain.pop();
        chain.pop();
        const i = prev;
        const j = a;
        merges.push({ a: id[i], b: id[j], h: bd, size: size[i] + size[j], slot: i });
        // Lance-Williams, average linkage; the merged cluster keeps slot i
        for (let k = 0; k < n; k++) {
          if (!active[k] || k === i || k === j) continue;
          const v = (size[i] * d[i * n + k] + size[j] * d[j * n + k]) / (size[i] + size[j]);
          d[i * n + k] = d[k * n + i] = v;
        }
        size[i] += size[j];
        active[j] = 0;
        id[i] = next++;
        left--;
        break;
      }
      chain.push(best);
    }
  }
  return { n, merges };
}

/** Labels 0..k-1 for each of the n points: merges with height <= threshold applied, or the first n-k merges by height. */
export function cut({ n, merges }, { threshold, clusters }) {
  const parent = Array.from({ length: n + merges.length }, (_, i) => i);
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  const order = merges.map((m, i) => [m, i]).sort((p, q) => p[0].h - q[0].h || p[1] - q[1]);
  let applied = 0;
  for (const [m] of order) {
    if (clusters != null) { if (n - applied <= clusters) break; } else if (m.h > threshold) break;
    // merge nodes a, b into a new node (its id is n + index in creation order)
    const nodeId = n + merges.indexOf(m);
    parent[find(m.a)] = nodeId;
    parent[find(m.b)] = nodeId;
    applied++;
  }
  const map = new Map();
  return Array.from({ length: n }, (_, i) => {
    const r = find(i);
    if (!map.has(r)) map.set(r, map.size);
    return map.get(r);
  });
}
