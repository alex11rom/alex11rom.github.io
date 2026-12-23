export function occupancyMonitor(timeout = 30) {
  if (!Number.isSafeInteger(timeout) || timeout < 1) throw new Error('Use a positive timeout.');
  let lastSeen = null;
  let previous = 0;
  return (second, motion = false) => {
    if (!Number.isSafeInteger(second) || second < previous || typeof motion !== 'boolean') {
      throw new Error('Use nondecreasing whole seconds and a boolean motion flag.');
    }
    previous = second;
    if (motion) lastSeen = second;
    const remaining = lastSeen === null ? 0 : Math.max(0, timeout - (second - lastSeen));
    return { occupied: remaining > 0, remaining };
  };
}
