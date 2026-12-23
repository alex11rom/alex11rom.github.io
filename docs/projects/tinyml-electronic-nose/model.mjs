export const training = [
  { label: 'baseline', samples: [[0.08, 0.12, 0.15], [0.12, 0.08, 0.15]] },
  { label: 'pattern A', samples: [[0.78, 0.24, 0.39], [0.82, 0.26, 0.41]] },
  { label: 'pattern B', samples: [[0.25, 0.77, 0.63], [0.25, 0.83, 0.67]] }
];

export function classify(features) {
  if (!Array.isArray(features) || features.length !== 3 ||
      !features.every(value => Number.isFinite(value) && value >= 0 && value <= 1)) {
    throw new Error('Enter three normalized readings from 0 to 1.');
  }
  const candidates = training.map(({ label, samples }) => {
    const distance = Math.hypot(...features.map((value, axis) =>
      value - samples.reduce((sum, sample) => sum + sample[axis], 0) / samples.length));
    return { label, distance };
  }).sort((a, b) => a.distance - b.distance);
  const closest = candidates[0];
  return { label: closest.distance > 0.3 ? 'unknown' : closest.label, distance: closest.distance };
}
