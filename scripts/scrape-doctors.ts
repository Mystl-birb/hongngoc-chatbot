import * as cheerio from "cheerio";
import { mkdir, writeFile } from "node:fs/promises";
import { fetchPage } from "./fetcher";

const BASE = "https://hongngochospital.vn";
const LIST_URL = "https://hongngochospital.vn/vi/danh-sach-bac-si";
const TOTAL_PAGES = 42;
const CAMPUS = "Phúc Trường Minh";

type Doctor = {
  name: string;
  profileUrl: string | null;
  sourceUrl: string;
  details: string[];
  scrapedAt: string;
};

function clean(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

export function parseListPage(html: string, pageUrl: string): Doctor[] {
  const $ = cheerio.load(html);
  const doctors: Doctor[] = [];

  $('[class~="--txt"]').each((_, card) => {
    const name = clean($(card).find('[class~="--name"]').text());
    const href = $(card).find('[class~="--name"]').closest("a").attr("href");
    const details = $(card)
      .find("li span")
      .map((_, el) => clean($(el).text()))
      .get();

    if (name && details.length > 0) {
      doctors.push({
        name,
        profileUrl: href ? BASE + href : null,
        sourceUrl: href ? BASE + href : pageUrl,
        details,
        scrapedAt: new Date().toISOString(),
      });
    }
  });

  return doctors;
}

async function main() {
  const all: Doctor[] = [];
  for (let page = 1; page <= TOTAL_PAGES; page++) {
    const pageUrl = `${LIST_URL}?page=${page}`;
    const html = await fetchPage(pageUrl);
    const found = parseListPage(html, pageUrl);
    console.log(`Page ${page}: ${found.length} doctors`);
    all.push(...found);
  }

  const ptm = all.filter((d) => d.details.some((x) => x.includes(CAMPUS)));
  console.log(`Total: ${all.length}. At ${CAMPUS}: ${ptm.length}`);

  await mkdir("data", { recursive: true });
  await writeFile("data/doctors.json", JSON.stringify(ptm, null, 2), "utf-8");
}
if (process.argv[1]?.includes("scrape-doctors")) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
