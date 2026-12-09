import * as cheerio from "cheerio";
import { fetchPage } from "./fetcher";

async function main() {
  const html = await fetchPage("https://hongngochospital.vn/vi/danh-sach-bac-si?page=26");
  const $ = cheerio.load(html);

  $('[class~="--name"]').each((i, el) => {
    const name = $(el).text().replace(/\s+/g, " ").trim();
    const href = $(el).closest("a").attr("href");
    console.log(i + 1, name, "->", href);
  });
}

main();