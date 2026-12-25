export function normalizeSnapshotLine(lineProps, viewportSize) {
  if (!lineProps || !viewportSize?.width || !viewportSize?.height) {
    return null;
  }

  const width = viewportSize.width;
  const height = viewportSize.height;
  const scale = (value) => (value >= 0 && value <= 1 ? value : null);

  if (
    scale(lineProps.startX) === null ||
    scale(lineProps.startY) === null ||
    scale(lineProps.endX) === null ||
    scale(lineProps.endY) === null
  ) {
    return null;
  }

  return {
    startX: lineProps.startX * width,
    startY: lineProps.startY * height,
    endX: lineProps.endX * width,
    endY: lineProps.endY * height,
  };
}
