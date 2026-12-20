import type { jsPDF } from "jspdf";
import artwork from "../constants/cheilArtwork.generated.json";

export type CheilArtId = keyof typeof artwork;

export function getCheilArtwork(id: CheilArtId) {
  return artwork[id];
}

export function getCheilCompanyId(templateId: string, isBack: boolean): CheilArtId {
  const shortName = templateId === "4" || templateId.toLowerCase().includes("cheil_front_name");
  return isBack ? "en" : shortName ? "short" : "full";
}

// generate-cheil-artwork.mjs의 절대 좌표 경로만 처리한다. PDF 좌표와 폭은 mm 단위다.
export function drawCheilArtwork(doc: jsPDF, id: CheilArtId, x: number, y: number, width: number): void {
  const art = getCheilArtwork(id);
  const scale = width / art.width;
  doc.saveGraphicsState();
  try {
    doc.setFillColor(0, 0, 0, art.ink);
    for (const path of art.paths) {
      const commands = path.split(/(?=[MLCZ])/).map(segment => {
        if (segment === "Z") return { op: "h", c: [] };
        const c = segment.slice(1).split(" ").map((v, i) => Number(v) * scale + (i % 2 ? y : x));
        return { op: segment[0].toLowerCase(), c };
      });
      doc.path(commands).fill();
    }
  } finally {
    doc.restoreGraphicsState();
  }
}
