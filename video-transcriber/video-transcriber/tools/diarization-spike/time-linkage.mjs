import { linkage, cut } from './src/cluster.mjs';
for (const n of [300, 800, 1600, 3200]) {
  const centres = Array.from({ length: 4 }, () => Float32Array.from({ length: 512 }, () => Math.random() - 0.5));
  const E = Array.from({ length: n }, (_, i) => {
    const c = centres[i % 4];
    const v = Float32Array.from(c, (x) => x + (Math.random() - 0.5) * 0.4);
    const nn = Math.hypot(...v); return v.map((x) => x / nn);
  });
  const t = performance.now();
  const tree = linkage(E);
  const ms = performance.now() - t;
  const labels = cut(tree, { threshold: 0.6 });
  console.log(n, 'embeddings:', ms.toFixed(0), 'ms,', 'clusters', Math.max(...labels) + 1, ', matrix MB', (n * n * 8 / 1e6).toFixed(0));
}
