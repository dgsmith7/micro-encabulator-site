export function getNextStopIndex(current, direction, stopCount) {
  if (!Number.isInteger(stopCount) || stopCount < 1) return 0;

  if (direction === "up") {
    return current > 0 ? current - 1 : stopCount - 1;
  }

  if (direction === "down") {
    return current < stopCount - 1 ? current + 1 : 0;
  }

  if (Number.isFinite(direction)) {
    return ((direction % stopCount) + stopCount) % stopCount;
  }

  return current;
}

export function isSnapshotDevice(deviceType) {
  return deviceType === "mobile" || deviceType === "tablet";
}
