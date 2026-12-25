export function normalizeSnapshotLine(lineProps, viewportSize, imageAspectRatio) {
  if (
    !lineProps ||
    !viewportSize?.width ||
    !viewportSize?.height ||
    !Number.isFinite(imageAspectRatio) ||
    imageAspectRatio <= 0
  ) {
    return null;
  }

  const width = viewportSize.width;
  const height = viewportSize.height;
  const coordinates = [
    lineProps.startX,
    lineProps.startY,
    lineProps.endX,
    lineProps.endY,
  ];
  if (coordinates.some((value) => !Number.isFinite(value) || value < 0 || value > 1)) {
    return null;
  }

  const imageHeight = Math.max(height, width / imageAspectRatio);
  const imageWidth = imageHeight * imageAspectRatio;

  return {
    startX: lineProps.startX * width,
    startY: lineProps.startY * height,
    endX: lineProps.endX * imageWidth + (width - imageWidth) / 2,
    endY: lineProps.endY * imageHeight + (height - imageHeight) / 2,
  };
}
