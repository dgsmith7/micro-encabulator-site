import { describe, expect, it } from "vitest";
import { getNextStopIndex, isSnapshotDevice } from "./navigation";

describe("getNextStopIndex", () => {
  it("moves forward and wraps", () => {
    expect(getNextStopIndex(0, "down", 8)).toBe(1);
    expect(getNextStopIndex(7, "down", 8)).toBe(0);
  });

  it("moves backward and wraps", () => {
    expect(getNextStopIndex(2, "up", 8)).toBe(1);
    expect(getNextStopIndex(0, "up", 8)).toBe(7);
  });

  it("handles invalid stop counts", () => {
    expect(getNextStopIndex(3, "down", 0)).toBe(0);
  });
});

describe("isSnapshotDevice", () => {
  it("uses snapshots only for mobile and tablet", () => {
    expect(isSnapshotDevice("mobile")).toBe(true);
    expect(isSnapshotDevice("tablet")).toBe(true);
    expect(isSnapshotDevice("desktop")).toBe(false);
  });
});
