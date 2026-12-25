import React, { useEffect, useImperativeHandle, useRef } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import * as THREE from "three";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "./App";
import { STOPS } from "./data/stopsData";
import { project3DToScreen } from "./utils/animation";
import { normalizeSnapshotLine } from "./utils/snapshotLines";

const deviceState = vi.hoisted(() => ({ type: "desktop", orientation: "l" }));

vi.mock("@react-three/fiber", () => ({
  Canvas: ({ children, onCreated }) => {
    const onCreatedRef = useRef(onCreated);
    useEffect(() => {
      const camera = new THREE.PerspectiveCamera(45, 800 / 600, 0.1, 5000);
      camera.position.set(0, 0, 100);
      camera.lookAt(0, 0, 0);
      onCreatedRef.current({ camera, size: { width: 800, height: 600 } });
    }, []);
    return <div>{children.filter((child) => typeof child.type !== "string")}</div>;
  },
}));
vi.mock("@react-three/drei", () => ({
  OrbitControls: () => null,
  Environment: () => null,
}));
vi.mock("./components/3d/FitCameraToModel", () => ({
  default: ({ cameraPos, cameraTarget }) => (
    <div
      data-testid="camera"
      data-position={cameraPos.join(",")}
      data-target={cameraTarget.join(",")}
    />
  ),
}));
vi.mock("./components/3d/MicroEncabulatorModel", () => ({
  default: function MockModel({ ref, setLoading, shouldAnimate }) {
    useImperativeHandle(ref, () => {
      const model = new THREE.Object3D();
      model.rotation.set(0.5, 0.8, 0.2);
      model.scale.setScalar(1.5);
      return model;
    }, []);
    useEffect(() => setLoading(false), [setLoading]);
    return <div data-testid="model" data-animating={String(shouldAnimate)} />;
  },
}));
vi.mock("./utils/deviceDetection", () => ({
  getDeviceType: () => deviceState.type,
  getOrientation: () => deviceState.orientation,
}));

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  deviceState.type = "desktop";
  deviceState.orientation = "l";
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("restores the label and starts model animation after scrolling", () => {
  render(<App />);
  fireEvent.wheel(window, { deltaY: 100 });
  expect(document.querySelector(".model-label-overlay").className).toContain(
    "fade-out"
  );

  act(() => vi.advanceTimersByTime(400));

  expect(screen.getByText("Panametric Fan")).toBeTruthy();
  expect(document.querySelector(".model-label-overlay").className).not.toContain(
    "fade-out"
  );
  expect(screen.getByTestId("model").getAttribute("data-animating")).toBe(
    "true"
  );
});

it("projects original world-space anchors with the original camera framing", () => {
  render(<App />);
  fireEvent.wheel(window, { deltaY: 100 });
  act(() => vi.advanceTimersByTime(400));

  const camera = new THREE.PerspectiveCamera(45, 800 / 600, 0.1, 5000);
  camera.position.set(0, 0, 100);
  camera.lookAt(0, 0, 0);
  const { x, y, z } = STOPS[1].lineTo;
  const expected = project3DToScreen(
    new THREE.Vector3(x, y, z),
    camera,
    { width: 800, height: 600 }
  );
  const line = document.querySelector("svg.overlay-lines line");
  expect(Number(line.getAttribute("x2"))).toBeCloseTo(expected.x);
  expect(Number(line.getAttribute("y2"))).toBeCloseTo(expected.y);
  expect(screen.getByTestId("camera").getAttribute("data-position")).toBe(
    STOPS[0].cameraPos.join(",")
  );
  expect(screen.getByTestId("camera").getAttribute("data-target")).toBe(
    STOPS[0].cameraTarget.join(",")
  );
});

it("uses the mobile snapshot and calibrated image pointer", () => {
  deviceState.type = "mobile";
  deviceState.orientation = "p";
  let resize;
  let size = { width: 390, height: 900 };
  vi.stubGlobal("ResizeObserver", class {
    constructor(callback) {
      resize = callback;
    }
    observe() {}
    disconnect() {}
  });
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    function () {
      if (this.classList.contains("snapshot-crossfade")) return size;
      return { x: 0, y: 0, width: 0, height: 0 };
    }
  );
  render(<App />);
  fireEvent.keyDown(window, { key: "ArrowDown" });
  act(() => vi.advanceTimersByTime(450));

  const image = document.querySelector(".snapshot-img");
  Object.defineProperties(image, {
    naturalWidth: { value: 1440 },
    naturalHeight: { value: 2558 },
  });
  fireEvent.load(image);

  const pointer = STOPS[1].line2DMobilePortrait;
  const expected = normalizeSnapshotLine(
    pointer,
    size,
    1440 / 2558
  );
  const line = document.querySelector("svg.overlay-lines line");

  expect(screen.queryByTestId("model")).toBeNull();
  expect(image.src).toContain("stop1mp.webp");
  expect(Number(line.getAttribute("x2"))).toBeCloseTo(expected.endX);
  expect(Number(line.getAttribute("y2"))).toBeCloseTo(expected.endY);

  size = { width: 390, height: 800 };
  act(() => resize());
  const resized = normalizeSnapshotLine(pointer, size, 1440 / 2558);
  expect(Number(line.getAttribute("x2"))).toBeCloseTo(resized.endX);
  expect(Number(line.getAttribute("y2"))).toBeCloseTo(resized.endY);

  fireEvent.keyDown(window, { key: "ArrowDown" });
  act(() => vi.advanceTimersByTime(450));
  expect(document.querySelector("svg.overlay-lines line")).toBeNull();
  const nextImage = document.querySelector(".snapshot-img");
  expect(nextImage.src).toContain("stop2mp.webp");
  Object.defineProperties(nextImage, {
    naturalWidth: { value: 1440 },
    naturalHeight: { value: 2560 },
  });
  fireEvent.load(nextImage);
  expect(document.querySelector("svg.overlay-lines line")).not.toBeNull();
});
