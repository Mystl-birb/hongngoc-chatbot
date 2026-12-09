import { fetchPage } from "./fetcher";

const html = await fetchPage("https://hongngochospital.vn/robots.txt");
console.log(html);