export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pickScored<T>(
  items: T[],
  score: (item: T) => number,
  random: () => number,
): T | undefined {
  if (items.length === 0) {
    return undefined;
  }

  const ranked = [...items].sort((left, right) => {
    const scoreDelta = score(right) - score(left);
    if (scoreDelta !== 0) {
      return scoreDelta;
    }
    return random() - 0.5;
  });

  const top = ranked.slice(0, Math.min(3, ranked.length));
  return top[Math.floor(random() * top.length)];
}
