import React, { useLayoutEffect, useRef, useState } from "react";
import SVGLines from "./SVGLines";
import { normalizeSnapshotLine } from "../utils/snapshotLines";

/**
 * SnapshotDisplay Component
 *
 * Manages image-based view system for mobile/tablet devices.
 * Handles smooth transitions between pre-rendered views.
 *
 * Features:
 * - Device-specific image loading
 * - Smooth crossfade transitions
 * - Orientation-aware image selection
 * - Integration with overlay system
 *
 * Props:
 * @param {Object} crossfade - Controls transition states
 * @param {Object} lineProps - SVG line positioning data
 * @param {number} stop - Current view index
 * @param {string} snapshotImg - Current image path
 *
 * State Management:
 * - Handles loading states
 * - Manages transition timing
 * - Coordinates with parent navigation
 *
 * CSS Dependencies:
 * - Image positioning
 * - Crossfade transitions
 * - z-index layering
 */

/**
 * Displays a static snapshot image for the current stop (mobile/tablet only),
 * with crossfade transitions and optional SVG line overlay.
 */
function SnapshotDisplay({ crossfade, lineProps, stop, snapshotImg }) {
  const containerRef = useRef(null);
  const [containerSize, setContainerSize] = useState(null);
  const [loadedImage, setLoadedImage] = useState(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const { width, height } = container.getBoundingClientRect();
      setContainerSize((previous) =>
        previous?.width === width && previous?.height === height
          ? previous
          : { width, height }
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const onImageLoad = (event) => {
    const image = event.currentTarget;
    if (image.getAttribute("src") !== snapshotImg) return;
    setLoadedImage({
      src: image.getAttribute("src"),
      aspectRatio: image.naturalWidth / image.naturalHeight,
    });
  };

  // If there's no image to display, show fallback message
  if (!snapshotImg) {
    return (
      <div style={{ color: "#fff", textAlign: "center", marginTop: "2em" }}>
        No image available for this device/stop.
      </div>
    );
  }

  const { phase, prev, next } = crossfade;
  const normalizedLine =
    loadedImage?.src === snapshotImg
      ? normalizeSnapshotLine(lineProps, containerSize, loadedImage.aspectRatio)
      : null;

  return (
    <div className="snapshot-crossfade" ref={containerRef}>
      {/* At idle: only show the current image */}
      {phase === "idle" && next && (
        <img
          src={next}
          alt={`Micro-encabulator view ${stop}`}
          className="snapshot-img current"
          onLoad={onImageLoad}
          style={{ zIndex: 4, pointerEvents: "none" }}
        />
      )}

      {/* Fade-out phase: show current image fading out */}
      {phase === "fade-out" && prev && (
        <img
          src={prev}
          alt={`Previous micro-encabulator view`}
          className="snapshot-img current fade-out"
          onLoad={onImageLoad}
          style={{ zIndex: 4, pointerEvents: "none" }}
        />
      )}

      {/* Fade-in phase: show next image fading in */}
      {phase === "fade-in" && next && (
        <img
          src={next}
          alt={`Micro-encabulator view ${stop}`}
          className="snapshot-img next fade-in"
          onLoad={onImageLoad}
          style={{ zIndex: 4, pointerEvents: "none" }}
        />
      )}

      {/* SVG lines overlay, always above images */}
      {normalizedLine && stop !== 0 && (
        <SVGLines
          lineProps={normalizedLine}
          visible={crossfade.phase !== "fade-out"}
          isFixed={false}
        />
      )}
    </div>
  );
}

export default SnapshotDisplay;
