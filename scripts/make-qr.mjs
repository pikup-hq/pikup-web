// npm run qr -- [poster-name]   Writes print-ready QR codes to public/qr/.
import { writeFile } from "node:fs/promises";
import QRCode from "qrcode";
import { SITE_URL } from "../app/content/facts.ts";

const poster = process.argv[2];
if (poster && !/^[a-z0-9-]{1,40}$/.test(poster)) {
  console.error("Poster names use lowercase letters, numbers and hyphens, up to 40 characters.");
  process.exit(1);
}
const url = `${SITE_URL}/get${poster ? `?from=${poster}` : ""}`;
const name = poster ?? "get";
const code = QRCode.create(url, { errorCorrectionLevel: "H" });
const size = code.modules.size;
const QUIET = 4;
const full = size + QUIET * 2;

// The middle is left clear for the logo. High error correction covers the gap.
const hole = 7;
const start = (size - hole) / 2;
let path = "";
for (let y = 0; y < size; y++) {
  for (let x = 0; x < size; x++) {
    const covered = x >= start && x < start + hole && y >= start && y < start + hole;
    if (code.modules.get(y, x) && !covered) path += `M${x + QUIET} ${y + QUIET}h1v1h-1z`;
  }
}
const logo = QUIET + start + 1;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${full} ${full}" shape-rendering="crispEdges"><path fill="#ffffff" d="M0 0h${full}v${full}H0z"/><path fill="#191c2f" d="${path}"/><g shape-rendering="auto" transform="translate(${logo} ${logo}) scale(${(hole - 2) / 24})"><rect width="24" height="6.6" rx="2.4" fill="#fe7622"/><rect y="9.2" width="24" height="14.8" rx="2.4" fill="#191c2f"/></g></svg>\n`;
await writeFile(new URL(`../public/qr/${name}.svg`, import.meta.url), svg);
console.log(`public/qr/${name}.svg -> ${url}`);
