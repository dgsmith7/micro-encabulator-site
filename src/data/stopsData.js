/**
 * Stops Data Configuration
 *
 * Defines the complete tour sequence through the micro-encabulator.
 * Contains all positioning, text, and animation data for each stop.
 *
 * Data Structure:
 * Each stop contains:
 * - name: Feature title
 * - desc: Feature description
 * - rotation: 3D model orientation [x,y,z]
 * - cameraPos: Camera position [x,y,z]
 * - cameraTarget: Look-at point [x,y,z]
 * - modalClass: CSS class for positioning
 * - lineAnchor: SVG line connection point
 * - lineTo: 3D model connection point
 *
 * Special Configurations:
 * - Mobile/tablet specific line positions
 * - Orientation-specific adjustments
 * - Custom modal classes for specific views
 * - Mobile line starts use viewport coordinates; tips match the desktop anchors
 *   in normalized snapshot image coordinates
 *
 * Usage:
 * - Drives main navigation sequence
 * - Controls camera animations
 * - Positions overlays and lines
 *
 * Note: Order is critical as it defines the
 * navigation sequence and transition flow.
 */

/**
 * This file defines all stop points for the Micro-encabulator tour.
 * Each stop includes camera, label, and line data for the UI.
 */

const INITIAL_DESCRIPTION =
  "An nano-instrument currently used in the operation of microscopic milford trenions. It not only provides inverse reactive current, for use in unilateral phase detractors, but is also capable of automatically synchronizing cardinal grammeters. Power is produced by the modial interaction of magneto-reluctance and capacitive diractance.";

export const INITIAL_STOP = {
  name: "Micro-encabulator",
  desc: INITIAL_DESCRIPTION,
  rotation: [0, -0.7, 0.3], // rotate 90 degrees from previous (side view)
  cameraTarget: [0, 0, 0],
  cameraPos: [-12, 0, 0], // move camera to the other side for a long-side view
  labelPos: { x: 0, y: 0, z: 0 },
  lineTo: { x: 0, y: 0, z: 0 },
  lineAnchor: "right",
};

export const STOPS = [
  {
    ...INITIAL_STOP,
    lineAnchor: "left",
    line2D: { startX: 120, startY: 400, endX: 220, endY: 300 },
  },
  {
    name: "Panametric Fan",
    desc: "Regulates the modial interaction of magneto-reluctance and capacitive diractance, ensuring phase stability.",
    rotation: [Math.PI / 6, Math.PI / 3, Math.PI],
    cameraTarget: [0, -2, 0],
    cameraPos: [8, -8, 8],
    labelPos: { x: 10, y: 2, z: 0 }, // fix: move labelPos to right and up for visibility
    lineTo: { x: 2, y: 2, z: 0 },
    lineAnchor: "top",
    line2D: { startX: 200, startY: 180, endX: 300, endY: 100 },
    line2DMobilePortrait: { startX: 0.51, startY: 0.71, endX: 0.502, endY: 0.516 },
    line2DMobileLandscape: { startX: 0.30, startY: 0.59, endX: 0.501, endY: 0.537 },
    line2DTabletPortrait: { startX: 0.30, startY: 0.80, endX: 0.55, endY: 0.52 },
    line2DTabletLandscape: { startX: 0.25, startY: 0.75, endX: 0.51, endY: 0.52 },
  },
  {
    name: "Spurving Bearings",
    desc: "Provide seamless support for the ambifacient lunar waneshaft, preventing side fumbling.",
    rotation: [0.5, Math.PI, 0.2],
    cameraTarget: [0, -2, 0],
    cameraPos: [-10, 4, 10],
    labelPos: { x: -10, y: 2, z: 0 }, // fix: move labelPos closer to model
    lineTo: { x: 40, y: 20, z: -50 },
    modalClass: "spurving-modal",
    lineAnchor: "top",
    line2D: { startX: 100, startY: 220, endX: 60, endY: 100 },
    line2DMobilePortrait: { startX: 0.51, startY: 0.71, endX: 0.437, endY: 0.504 },
    line2DMobileLandscape: { startX: 0.31, startY: 0.59, endX: 0.453, endY: 0.508 },
    line2DTabletPortrait: { startX: 0.30, startY: 0.80, endX: 0.47, endY: 0.47 },
    line2DTabletLandscape: { startX: 0.25, startY: 0.75, endX: 0.48, endY: 0.51 },
  },
  {
    name: "Ambifacient Lunar Waneshaft",
    desc: "Transmits inverse reactive current to the 'up' end of the cardinal grammeters with minimal loss.",
    rotation: [0.2, -Math.PI / 3, 0.1],
    cameraTarget: [0, 0, 0],
    cameraPos: [12, 6, 6],
    labelPos: { x: -2, y: 6, z: 0 }, // fix: move labelPos up for visibility
    lineTo: { x: 80, y: 20, z: 130 },
    lineAnchor: "top",
    line2D: { startX: 180, startY: 120, endX: 250, endY: 60 },
    line2DMobilePortrait: { startX: 0.51, startY: 0.62, endX: 0.652, endY: 0.504 },
    line2DMobileLandscape: { startX: 0.45, startY: 0.59, endX: 0.614, endY: 0.510 },
    line2DTabletPortrait: { startX: 0.52, startY: 0.77, endX: 0.65, endY: 0.49 },
    line2DTabletLandscape: { startX: 0.53, startY: 0.72, endX: 0.64, endY: 0.52 },
  },
  {
    name: "Hydrocoptic Marzlevanes",
    desc: "Six marzlevanes fitted to optimize sinusoidal repleneration and reduce vibrational artifacts when employed in conjunction with a drawn reciprocation dingle arm.",
    rotation: [0.7, -0.9, 0.5],
    cameraTarget: [0, -3, 0],
    cameraPos: [0, -10, -12],
    labelPos: { x: 8, y: 8, z: -6 }, // fix: move labelPos to right and up
    lineTo: { x: 0, y: -2, z: -2 },
    modalClass: "marzlevanes-modal",
    lineAnchor: "left",
    line2D: { startX: 300, startY: 400, endX: 350, endY: 500 },
    line2DMobilePortrait: { startX: 0.51, startY: 0.68, endX: 0.508, endY: 0.525 },
    line2DMobileLandscape: { startX: 0.68, startY: 0.56, endX: 0.506, endY: 0.474 },
    line2DTabletPortrait: { startX: 0.72, startY: 0.77, endX: 0.51, endY: 0.49 },
    line2DTabletLandscape: { startX: 0.78, startY: 0.70, endX: 0.55, endY: 0.53 },
  },
  {
    name: "Lotus-o-Delta Main Winding",
    desc: "Panendermic semi-boloid slots house the main winding, enhancing differential girdle spring efficiency.",
    rotation: [0.2, Math.PI / 2, -0.2],
    cameraTarget: [0, 2, 0],
    cameraPos: [-8, 8, 8],
    labelPos: { x: 10, y: 0, z: 0 }, // fix: move labelPos to right
    lineTo: { x: 2, y: 0, z: 0 },
    modalClass: "lotus-modal",
    lineAnchor: "left",
    line2D: { startX: 400, startY: 300, endX: 500, endY: 350 },
    line2DMobilePortrait: { startX: 0.51, startY: 0.71, endX: 0.499, endY: 0.518 },
    line2DMobileLandscape: { startX: 0.68, startY: 0.59, endX: 0.499, endY: 0.542 },
    line2DTabletPortrait: { startX: 0.72, startY: 0.80, endX: 0.52, endY: 0.51 },
    line2DTabletLandscape: { startX: 0.78, startY: 0.75, endX: 0.53, endY: 0.52 },
  },
  {
    name: "Non-reversible Tremie Pipe",
    desc: "Connects every seventh conductor to the differential girdle spring, ensuring unidirectional flow.",
    rotation: [0.3, 0.2, 0],
    cameraTarget: [0, 0, 0],
    cameraPos: [7, 6, 14],
    labelPos: { x: -10, y: -2, z: 4 }, // fix: move labelPos left and down
    lineTo: { x: 1, y: -1, z: 1 },
    modalClass: "tremie-modal",
    lineAnchor: "right",
    line2D: { startX: 120, startY: 500, endX: 200, endY: 600 },
    line2DMobilePortrait: { startX: 0.51, startY: 0.71, endX: 0.500, endY: 0.518 },
    line2DMobileLandscape: { startX: 0.28, startY: 0.62, endX: 0.500, endY: 0.543 },
    line2DTabletPortrait: { startX: 0.29, startY: 0.80, endX: 0.57, endY: 0.51 },
    line2DTabletLandscape: { startX: 0.23, startY: 0.75, endX: 0.57, endY: 0.56 },
  },
  {
    name: "Cardinal Grammeters",
    desc: "Synchronizes the entire system, automatically adjusting for flourescent skor motion.",
    rotation: [0.1, 0.2, Math.PI / 2],
    cameraTarget: [0, 4, 0],
    cameraPos: [0, 14, 8],
    labelPos: { x: -10, y: 10, z: 0 }, // fix: move labelPos left and up
    lineTo: { x: -50, y: -51, z: -80 },
    modalClass: "grammeters-modal",
    lineAnchor: "top",
    line2D: { startX: 80, startY: 80, endX: 40, endY: 40 },
    line2DMobilePortrait: { startX: 0.51, startY: 0.71, endX: 0.389, endY: 0.557 },
    line2DMobileLandscape: { startX: 0.54, startY: 0.62, endX: 0.417, endY: 0.635 },
    line2DTabletPortrait: { startX: 0.72, startY: 0.80, endX: 0.42, endY: 0.56 },
    line2DTabletLandscape: { startX: 0.74, startY: 0.75, endX: 0.43, endY: 0.60 },
  },
];

// Responsive label positions for each stop
export const getResponsiveLabelPos = (stop, size) => {

  // Example breakpoints (customize as needed)
  if (size.width < 600) {
    // Mobile: move labels further out, higher/lower, or shrink
    return stop.labelPosMobile || stop.labelPos || { x: 0, y: 0, z: 0 };
  } else if (size.width < 1000) {
    // Tablet: slightly different
    return stop.labelPosTablet || stop.labelPos || { x: 0, y: 0, z: 0 };
  } else {
    // Desktop
    return stop.labelPos || { x: 0, y: 0, z: 0 };
  }
};

export default STOPS;
