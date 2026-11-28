// Lê o cabeçalho de um artigo em Markdown (entre linhas "---").
// Usado pelo site (navegador) e pelos scripts de build (Node), por isso é JS puro.

/**
 * @param {string} raw
 * @returns {{ data: Record<string, string>, body: string }}
 */
export function parseFrontmatter(raw) {
  const text = raw.replace(/^﻿/, "").replace(/\r\n/g, "\n");
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: text };
  const data = {};
  for (const line of match[1].split("\n")) {
    const m = line.match(/^([A-Za-zÀ-ÿ_-]+)\s*:\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    data[m[1].toLowerCase()] = value;
  }
  return { data, body: match[2] };
}

/** Só entra no site o que estiver marcado como publicado. */
export const isPublished = (data) => (data.status || "").toLowerCase() === "publicado";

/** "minha-pasta/eca-digital.md" -> "eca-digital" */
export const slugFromPath = (path) => path.split("/").pop().replace(/\.md$/, "");
