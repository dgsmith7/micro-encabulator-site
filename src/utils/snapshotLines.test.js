import { describe, expect, it } from "vitest";
import { normalizeSnapshotLine } from "./snapshotLines";

describe("normalizeSnapshotLine", () => {
  it("converts normalized coordinates to viewport pixels", () => {
    expect(
      normalizeSnapshotLine(
        { startX: 0.25, startY: 0.5, endX: 0.75, endY: 0.8 },
        { width: 800, height: 600 }
      )
    ).toEqual({ startX: 200, startY: 300, endX: 600, endY: 480 });
  });

  it("rejects legacy or incomplete coordinates", () => {
    expect(
      normalizeSnapshotLine(
        { startX: 200, startY: 600, endX: 300, endY: 400 },
        { width: 800, height: 600 }
      )
    ).toBeNull();
  });
});
