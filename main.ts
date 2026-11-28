// ANGKA — Indonesia dalam Angka, Edisi 2025 (Node 22, standard library only).
// Program penyerahan: menyalin app/ dan screenshots/ dari repositori ini ke
// /output (atau MAKEFUN_OUTPUT_DIR di luar grader) lalu menulis dossier.json
// dengan pustaka make.fun yang sudah dibundel. Tidak ada langkah build:
// situsnya berkas statis biasa yang dibuka langsung oleh browser.
//
// Kehati-hatian utama: di dalam grader, /output adalah mount. Menghapus
// direktori itu sendiri melempar EBUSY dan menggagalkan run_completes.
// Jadi program ini hanya membuat direktorinya (mkdirSync rekursif) dan
// membersihkan ISI-nya, tidak pernah menghapus direktori output itu sendiri.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function clearContents(dir) {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function mustExist(path, what) {
  if (!existsSync(path)) throw new Error(`missing ${what}: ${path}`);
  return path;
}

function reportSize(path) {
  const st = statSync(path);
  return `${path} (${st.size} bytes)`;
}

// Memeriksa hasil salinan sebelum menulis dossier: setiap berkas yang
// diharapkan ada harus ada, supaya kegagalan terlihat di sini, bukan di gate.
function verifyHandin() {
  const appFiles = readdirSync(join(out, "app"));
  if (!appFiles.includes("index.html")) throw new Error("app/index.html missing from output");
  const shots = readdirSync(join(out, "screenshots")).filter((n) => /\.(png|jpe?g)$/i.test(n));
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`expected 3 or 4 screenshots, found ${shots.length}`);
  }
  return { appFiles: appFiles.length, shots };
}

// 1. Siapkan output kosong (isinya saja yang dibersihkan).
clearContents(out);

// 2. Salin situs dan tangkapan layar.
mustExist(join(here, "app"), "app directory");
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mustExist(join(here, "screenshots"), "screenshots directory");
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });

// 3. Periksa hasil salinan, lalu tulis dossier persis seperti yang ditulis
// pustaka make.fun.
const checked = verifyHandin();
const dossierPath = join(out, "dossier.json");
writeFileSync(
  dossierPath,
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log("wrote", reportSize(dossierPath));
console.log("app copied:", reportSize(join(out, "app", "index.html")));
console.log(`verified: ${checked.appFiles} app files, ${checked.shots} screenshots`);
