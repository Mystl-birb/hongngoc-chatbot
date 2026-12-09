import { describe, it, expect } from "vitest";
import { findAnswer } from "./model";

describe("findAnswer", () => {
  it("answers opening hours", () => {
    expect(findAnswer("What are your opening hours?")?.answer).toContain("24/7");
  });

  it("answers in Vietnamese", () => {
    expect(findAnswer("Bệnh viện mở cửa lúc mấy giờ?")?.answer).toContain("24/7");
  });

  it("gives the hotline", () => {
    expect(findAnswer("What is your phone number?")?.answer).toContain("024 3927 5568");
  });

  it("says nothing for unknown questions", () => {
    expect(findAnswer("Who won the football match?")).toBeNull();
  });
});