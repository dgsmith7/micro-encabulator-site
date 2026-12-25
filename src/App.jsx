import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useLayoutEffect,
} from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import * as THREE from "three";
import "./App.css";
import ModelLabel from "./components/ModelLabel";
import TouchNavControls from "./components/TouchNavControls";
import { STOPS } from "./data/stopsData";
import { getDeviceType, getOrientation } from "./utils/deviceDetection";
import { project3DToScreen } from "./utils/animation";
import MicroEncabulatorModel from "./components/3d/MicroEncabulatorModel";
import FitCameraToModel from "./components/3d/FitCameraToModel";
import CreditsModal from "./components/CreditsModal";
import SVGLines from "./components/SVGLines";
import SnapshotDisplay from "./components/SnapshotDisplay";
import { getNextStopIndex } from "./utils/navigation";
import { normalizeSnapshotLine } from "./utils/snapshotLines";

const base = import.meta.env.BASE_URL;

/**
 * Main application component for the Micro-encabulator interactive site.
 * Uses snapshots on phones and the 3D model on larger devices.
 */
function App() {
  const [stop, setStop] = useState(0);
  const [bounds, setBounds] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cameraObj, setCameraObj] = useState(null);
  const [canvasSize, setCanvasSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [fade, setFade] = useState(1); // 1 = visible, 0 = hidden
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [crossfade, setCrossfade] = useState({
    prevImg: null,
    nextImg: null,
    fading: false,
    direction: null,
  });
  const stopData = STOPS[stop];
  const modalRef = useRef();
  const modelRef = useRef();
  const [showCredits, setShowCredits] = useState(false);
  const touchTransitionTimersRef = useRef([]);
  const wheelFadeTimerRef = useRef(null);

  // Device and orientation detection
  const deviceType = getDeviceType();
  const orientation = getOrientation(canvasSize.width, canvasSize.height);
  const useSnapshotsOnly = deviceType === "mobile";

  const isTouch =
    "ontouchstart" in window || navigator.maxTouchPoints > 0;
  const isTouchDevice =
    deviceType === "mobile" || deviceType === "tablet" || isTouch;

  useEffect(() => {
    if (useSnapshotsOnly) setLoading(false);
  }, [useSnapshotsOnly]);

  const snapshotFolder =
    deviceType === "mobile" ? `mobile-${orientation}` : null;
  const snapshotImg = snapshotFolder
    ? base + `snapshots/${snapshotFolder}/stop${stop}m${orientation}.webp`
    : null;

  useEffect(() => {
    if (!snapshotFolder) return;

    const neighborIndexes = [
      getNextStopIndex(stop, "up", STOPS.length),
      getNextStopIndex(stop, "down", STOPS.length),
    ];

    neighborIndexes.forEach((neighborIndex) => {
      const image = new Image();
      image.src =
        base +
        `snapshots/${snapshotFolder}/stop${neighborIndex}m${orientation}.webp`;
    });
  }, [orientation, snapshotFolder, stop]);

  useEffect(() => {
    if (!useSnapshotsOnly) return;
    setCrossfade((prev) => ({
      prevImg: prev.nextImg || snapshotImg,
      nextImg: snapshotImg,
      fading: false,
      direction: null,
    }));
  }, [useSnapshotsOnly, snapshotImg]);

  // Touch navigation handler with image crossfades on mobile.
  const handleTouchNav = useCallback((direction) => {
    if (loading || (useSnapshotsOnly && crossfade.fading) || fade === 0) return;
    const nextStop = getNextStopIndex(stop, direction, STOPS.length);
    if (nextStop === stop) return;

    setFade(0);
    setShouldAnimate(false);
    if (useSnapshotsOnly) {
      const nextImg =
        base +
        `snapshots/${snapshotFolder}/stop${nextStop}m${orientation}.webp`;
      setCrossfade({
        prevImg: snapshotImg,
        nextImg,
        fading: true,
        direction,
      });

      const stopTimer = setTimeout(() => {
        setStop(nextStop);
        const fadeTimer = setTimeout(() => {
          setCrossfade((prev) => ({
            ...prev,
            fading: false,
            prevImg: null,
          }));
          setFade(1);
          setShouldAnimate(true);
        }, 50);
        touchTransitionTimersRef.current.push(fadeTimer);
      }, 400);
      touchTransitionTimersRef.current.push(stopTimer);
    } else {
      setStop(nextStop);
    }
  }, [
    loading,
    useSnapshotsOnly,
    crossfade.fading,
    fade,
    stop,
    snapshotFolder,
    orientation,
    snapshotImg,
  ]);

  // Update canvas size on window resize
  useEffect(() => {
    const handleResize = () => {
      setCanvasSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fade logic on scroll: fade out, change stop, fade in
  useEffect(() => {
    let lastScrollTime = 0;
    const scrollDelay = 500; // Minimum time between scrolls (ms)
    const scrollThreshold = 20; // Minimum scroll delta to trigger navigation
    const fadeOutDuration = 400; // Match the CSS transition duration

    const onWheel = (e) => {
      e.preventDefault();
      if (loading) return;

      const now = Date.now();
      if (now - lastScrollTime < scrollDelay) {
        return; // Ignore scroll events that happen too quickly
      }

      // Only process scroll if the delta is above our threshold
      if (Math.abs(e.deltaY) < scrollThreshold) {
        return;
      }

      const nextStop = getNextStopIndex(
        stop,
        e.deltaY > 0 ? "down" : "up",
        STOPS.length
      );

      if (nextStop !== stop) {
        lastScrollTime = now;
        setFade(0);
        setShouldAnimate(false);

        // Wait for fade out to complete before changing stop
        wheelFadeTimerRef.current = setTimeout(() => {
          setStop(nextStop);
          setFade(1);
          setShouldAnimate(true);
        }, fadeOutDuration);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      if (wheelFadeTimerRef.current) clearTimeout(wheelFadeTimerRef.current);
    };
  }, [stop, loading]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (showCredits) return;

      let direction = null;
      if (event.key === "ArrowDown" || event.key === "PageDown") direction = "down";
      if (event.key === "ArrowUp" || event.key === "PageUp") direction = "up";
      if (event.key === "Home") {
        setFade(0);
        setStop(0);
        requestAnimationFrame(() => setFade(1));
        return;
      }
      if (event.key === "End") {
        setFade(0);
        setStop(STOPS.length - 1);
        requestAnimationFrame(() => setFade(1));
        return;
      }
      if (direction) {
        event.preventDefault();
        if (useSnapshotsOnly) handleTouchNav(direction);
        else {
          setFade(0);
          setShouldAnimate(false);
          setStop(getNextStopIndex(stop, direction, STOPS.length));
          requestAnimationFrame(() => {
            setFade(1);
            setShouldAnimate(true);
          });
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showCredits, stop, useSnapshotsOnly, handleTouchNav]);

  useEffect(() => {
    return () => {
      touchTransitionTimersRef.current.forEach(clearTimeout);
      touchTransitionTimersRef.current = [];
    };
  }, []);

  // Get modal position for overlay line calculation
  const [modalPos, setModalPos] = useState(null);
  useLayoutEffect(() => {
    if (modalRef.current) {
      const rect = modalRef.current.getBoundingClientRect();
      setModalPos({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        width: rect.width,
        height: rect.height,
      });
    }
  }, [stop, canvasSize]);

  let lineProps = null;
  if (useSnapshotsOnly && stop !== 0) {
    const lineOverride =
      orientation === "p"
        ? stopData.line2DMobilePortrait
        : stopData.line2DMobileLandscape;
    const snapshotAspectRatio = orientation === "p" ? 9 / 16 : 16 / 9;
    lineProps =
      normalizeSnapshotLine(
        lineOverride || stopData.line2D,
        canvasSize,
        snapshotAspectRatio
      ) || null;
  } else if (cameraObj && modalPos && stopData.lineTo) {
    const linePoint = new THREE.Vector3(
      stopData.lineTo.x,
      stopData.lineTo.y,
      stopData.lineTo.z
    );
    const screen = project3DToScreen(linePoint, cameraObj, canvasSize);
    // Anchor logic for modal endpoint
    let startX = modalPos.x;
    let startY = modalPos.y;
    switch (stopData.lineAnchor) {
      case "left":
        startX = modalPos.x - modalPos.width / 2;
        break;
      case "right":
        startX = modalPos.x + modalPos.width / 2;
        break;
      case "top":
        startY = modalPos.y - modalPos.height / 2;
        break;
      case "bottom":
        startY = modalPos.y + modalPos.height / 2;
        break;
      default:
        break;
    }
    const endX = screen.x;
    const endY = screen.y;
    lineProps = { startX, startY, endX, endY };
  }

  // Determine modalClass for current stop
  const modalClass = stopData.modalClass || undefined;

  // Add error handler for Three.js errors
  useEffect(() => {
    const handleError = (error) => {
      console.error("Three.js Error:", error);
      if (error.target?.tagName === "IMG" || error.target instanceof Image) {
        console.error("Asset loading error:", error.target.src);
      }
    };

    window.addEventListener("error", handleError);
    return () => window.removeEventListener("error", handleError);
  }, []);

  return (
    <div className="app-container">
      <main className="viewer-main">
        {useSnapshotsOnly ? (
          <SnapshotDisplay
            crossfade={{
              phase: crossfade.fading
                ? "fade-out"
                : crossfade.prevImg
                ? "idle"
                : "fade-in",
              prev: crossfade.prevImg,
              next: crossfade.nextImg,
            }}
            snapshotImg={snapshotImg}
            stop={stop}
            lineProps={lineProps}
          />
        ) : (
          <Canvas
            camera={{
              position: [-200, 0, 0],
              fov: 45,
              near: 0.1,
              far: 5000,
            }}
            shadows
            className="canvas"
            onCreated={({ camera, size }) => {
              setCameraObj(camera);
              setCanvasSize({ width: size.width, height: size.height });
            }}
            onResize={({ size }) =>
              setCanvasSize({ width: size.width, height: size.height })
            }
          >
            <color attach="background" args={["#44484f"]} />
            <ambientLight intensity={0.7} />
            <directionalLight position={[5, 20, 20]} intensity={0.7} />
            <MicroEncabulatorModel
              ref={modelRef}
              onBounds={setBounds}
              setLoading={setLoading}
              targetRotation={stopData.rotation}
              shouldAnimate={shouldAnimate}
            />
            <FitCameraToModel
              bounds={bounds}
              cameraTarget={STOPS[0].cameraTarget}
              cameraPos={STOPS[0].cameraPos}
            />
            <Environment preset="city" />
            <OrbitControls enablePan={false} enableZoom={false} />
          </Canvas>
        )}
        {/* Loading spinner overlay: only show when loading is true */}
        {loading && (
          <div className="loading-overlay">
            <div className="spinner" />
            <div className="loading-text">Loading 3D model...</div>
          </div>
        )}
        {/* Title and overlays: always together and centered beneath title on all devices */}
        <div className="title-and-overlays">
          <span className="floating-title">Micro-encabulator</span>
          <div className="top-overlays">
            <span className="scroll-hint">Scroll through demo</span>
            <span className="credits-link" onClick={() => setShowCredits(true)}>
              credits
            </span>
          </div>
        </div>
        {/* Model label overlay */}
        <ModelLabel
          label={stopData.name}
          desc={stopData.desc}
          isStart={stop === 0}
          isPanametric={stop === 1}
          modalRef={modalRef}
          modalClass={modalClass}
          deviceType={deviceType}
          orientation={orientation}
          viewportSize={canvasSize}
          fade={fade}
        />
        {/* Desktop and tablet project 3D anchors directly. */}
        {!useSnapshotsOnly && lineProps && (
          <SVGLines
            lineProps={lineProps}
            visible={fade === 1 && stop !== 0}
            isFixed={true}
          />
        )}
        {/* Touch controls for mobile/tablet: always above overlays and modal */}
        {isTouchDevice && (
          <div className="touch-controls-outer">
            <div className="touch-controls-inner">
              <TouchNavControls onNav={handleTouchNav} />
            </div>
          </div>
        )}
        {/* Credits modal */}
        {showCredits && (
          <CreditsModal
            showCredits={showCredits}
            setShowCredits={setShowCredits}
          />
        )}
      </main>
    </div>
  );
}

export default App;
