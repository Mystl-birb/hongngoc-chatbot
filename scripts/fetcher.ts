import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";

const CACHE_DIR = "data/raw";
const USER_AGENT = "HongNgocStudentBot/0.1 (student project, with permission)";
let lastRequest = 0;

function cachePath(url: string) {
  const name = createHash("md5").update(url).digest("hex");
  return path.join(CACHE_DIR, name + ".html");
}

export async function fetchPage(url: string): Promise<string> {
  const file = cachePath(url);
  if (existsSync(file)) return readFile(file, "utf-8");

  const wait = 1000 - (Date.now() - lastRequest);
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  lastRequest = Date.now();

  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const html = await res.text();

  await mkdir(CACHE_DIR, { recursive: true });
  await writeFile(file, html, "utf-8");
  return html;
}