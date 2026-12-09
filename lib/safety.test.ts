import { describe, it, expect } from "vitest";
import { isEmergency } from "./safety";

describe("isEmergency", () => {
  it("catches English emergencies", () => {
    expect(isEmergency("My dad has chest pain")).toBe(true);
  });
  it("catches Vietnamese emergencies", () => {
    expect(isEmergency("Mẹ tôi bị khó thở")).toBe(true);
  });
  it("ignores normal questions", () => {
    expect(isEmergency("What are your opening hours?")).toBe(false);
  });
});