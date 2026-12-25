import { describe, expect, it } from "vitest";
import * as THREE from "three";
import {
  easeInOutCubic,
  lerp,
  project3DToScreen,
} from "./animation";

describe("animation utilities", () => {
  it("interpolates and eases values", () => {
    expect(lerp(10, 20, 0.5)).toBe(15);
    expect(easeInOutCubic(0)).toBe(0);
    expect(easeInOutCubic(0.5)).toBe(0.5);
    expect(easeInOutCubic(1)).toBe(1);
  });

  it("projects an updated camera transform into viewport coordinates", () => {
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 10);
    camera.lookAt(0, 0, 0);

    const result = project3DToScreen(
      new THREE.Vector3(0, 0, 0),
      camera,
      { width: 800, height: 600 }
    );

    expect(result.x).toBeCloseTo(400, 5);
    expect(result.y).toBeCloseTo(300, 5);
  });

});
