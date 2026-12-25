import React, { useEffect, useRef } from "react";

/**
 * CreditsModal Component
 *
 * Overlay modal displaying project credits and attributions.
 * Appears above all other UI elements when activated.
 *
 * Key Features:
 * - Backdrop with click-to-close functionality
 * - Responsive layout for all device sizes
 * - Accessible close button
 * - External links to credited works
 *
 * Props:
 * @param {boolean} showCredits - Controls modal visibility
 * @param {Function} setShowCredits - Toggle callback
 *
 * Interaction Model:
 * - Click overlay to close
 * - Click close button to dismiss
 * - Modal prevents background interaction
 *
 * CSS Dependencies:
 * - .credits-modal-overlay: Backdrop and positioning
 * - .credits-modal: Content container styling
 * - .credits-content: Text formatting
 * - Link styling and hover states
 *
 * Z-Index Layering:
 * - Overlay: 1000
 * - Content: 1001
 */

/**
 * Modal component for displaying project credits and attributions.
 * Appears as an overlay when showCredits is true.
 */
function CreditsModal({ showCredits, setShowCredits }) {
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(document.activeElement);

  useEffect(() => {
    if (!showCredits) return;
    const previousFocus = previousFocusRef.current;
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") setShowCredits(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [showCredits, setShowCredits]);

  if (!showCredits) return null;

  return (
    <div
      className="credits-modal-overlay"
      onClick={() => setShowCredits(false)}
    >
      <div
        className="credits-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="credits-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="credits-close"
          onClick={() => setShowCredits(false)}
        >
          close
        </button>
        <div className="credits-content">
          <div id="credits-title" className="credits-blurb">
            Website by David G. Smith, (c) 2025, DGS Creative, LLC
          </div>
          <div className="credits-adapted">Adapted from these originals:</div>
          <div>
            <a
              href="https://www.youtube.com/watch?v=Ac7G7xOG2Ag"
              target="_blank"
              rel="noopener noreferrer"
            >
              Turbo encabulator
            </a>
          </div>
          <div>
            <a
              href="https://www.youtube.com/watch?v=RXJKdh1KZ0w"
              target="_blank"
              rel="noopener noreferrer"
            >
              Retro encabulator
            </a>
          </div>
          <div className="license-credit">
            3d model: This work is based on{" "}
            <a
              href="https://sketchfab.com/3d-models/scifi-generator-bf2e1a087adb4628a376ffbed17c41ff"
              target="_blank"
              rel="noopener noreferrer"
            >
              "SCIFI GENERATOR"
            </a>{" "}
            by{" "}
            <a
              href="https://sketchfab.com/LordCinn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cinnamine3D
            </a>{" "}
            licensed under{" "}
            <a
              href="http://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
            >
              CC-BY-4.0
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreditsModal;
