// As fotos enviadas pelo Lovable ficam registradas em arquivos *.asset.json, que apontam para
// /__l5e/assets-v1/... Este script baixa as que ainda não estão em public/ para que o site
// funcione fora do Lovable. Fotos já baixadas são mantidas.
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const SOURCES = ["https://www.projetoprisma.com.br", "https://projetoprisma.lovable.app"];
const dir = path.resolve("src/assets/photos");
let baixadas = 0;
let faltando = 0;

for (const file of (await fs.readdir(dir)).filter((f) => f.endsWith(".asset.json"))) {
  const asset = JSON.parse(await fs.readFile(path.join(dir, file), "utf8"));
  const target = path.join("public", asset.url);
  if (existsSync(target)) continue;
  let ok = false;
  for (const base of SOURCES) {
    try {
      const res = await fetch(base + asset.url);
      const type = res.headers.get("content-type") || "";
      if (!res.ok || !type.startsWith("image/")) continue;
      await fs.mkdir(path.dirname(target), { recursive: true });
      await fs.writeFile(target, Buffer.from(await res.arrayBuffer()));
      console.log(`baixada ${asset.original_filename} de ${base}`);
      ok = true;
      baixadas++;
      break;
    } catch (e) {
      console.log(`falha em ${base}: ${e.message}`);
    }
  }
  if (!ok) { console.log(`FALTANDO ${asset.original_filename}`); faltando++; }
}
console.log(`${baixadas} fotos baixadas, ${faltando} faltando.`);
if (faltando) process.exit(1);
