import { describe, expect, it } from "vitest";
import { normalizeSnapshotLine } from "./snapshotLines";

describe("normalizeSnapshotLine", () => {
  it("converts normalized coordinates to viewport pixels", () => {
    expect(
      normalizeSnapshotLine(
        { startX: 0.25, startY: 0.5, endX: 0.75, endY: 0.8 },
        { width: 800, height: 600 },
        4 / 3
      )
    ).toEqual({ startX: 200, startY: 300, endX: 600, endY: 480 });
  });

  it("maps snapshot coordinates through portrait image cropping", () => {
    const line = normalizeSnapshotLine(
      { startX: 0.5, startY: 0.9, endX: 0.32, endY: 0.46 },
      { width: 390, height: 844 },
      9 / 16
    );

    expect(line.startX).toBe(195);
    expect(line.startY).toBe(759.6);
    expect(line.endX).toBeCloseTo(109.545);
    expect(line.endY).toBeCloseTo(388.24);
  });

  it("maps snapshot coordinates through landscape image cropping", () => {
    const line = normalizeSnapshotLine(
      { startX: 0.5, startY: 0.9, endX: 0.6, endY: 0.56 },
      { width: 844, height: 390 },
      16 / 9
    );

    expect(line.startX).toBe(422);
    expect(line.startY).toBe(351);
    expect(line.endX).toBeCloseTo(506.4);
    expect(line.endY).toBeCloseTo(223.485);
  });

  it("rejects legacy or incomplete coordinates", () => {
    expect(
      normalizeSnapshotLine(
        { startX: 200, startY: 600, endX: 300, endY: 400 },
        { width: 800, height: 600 },
        4 / 3
      )
    ).toBeNull();
  });
});
