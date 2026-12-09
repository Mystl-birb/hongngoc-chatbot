import { mkdir, writeFile } from "node:fs/promises";
import { fetchPage } from "./fetcher";

async function main() {
  const html = await fetchPage(
    "https://hongngochospital.vn/vi/danh-sach-bac-si?page=26"
  );
  await mkdir("scripts/fixtures", { recursive: true });
  await writeFile("scripts/fixtures/doctor-list-page.html", html, "utf-8");
  console.log("Saved fixture");
}

main();