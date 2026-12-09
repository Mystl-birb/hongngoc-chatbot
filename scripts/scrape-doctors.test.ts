import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { parseListPage } from "./scrape-doctors";

const html = readFileSync("scripts/fixtures/doctor-list-page.html", "utf-8");
const doctors = parseListPage(html, "https://hongngochospital.vn/vi/danh-sach-bac-si?page=26");

describe("parseListPage", () => {
  it("finds all 10 doctors", () => {
    expect(doctors).toHaveLength(10);
  });

  it("skips the filter heading", () => {
    expect(doctors.some((d) => d.name.includes("Bộ lọc"))).toBe(false);
  });

  it("keeps doctors without a profile page", () => {
    const d = doctors.find((d) => d.name.includes("Đinh Văn Quyết"));
    expect(d?.profileUrl).toBeNull();
    expect(d?.sourceUrl).toContain("page=26");
  });

  it("builds full profile links", () => {
    const d = doctors.find((d) => d.name.includes("Hà Văn Lộc"));
    expect(d?.profileUrl).toBe("https://hongngochospital.vn/vi/ha-van-loc");
  });
});