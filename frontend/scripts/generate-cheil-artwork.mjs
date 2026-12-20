// node frontend/scripts/generate-cheil-artwork.mjs "<제일 명함 수정 요청 폴더>"
// 제공된 Illustrator EPS 네 파일의 도형만 읽는다. PostScript 코드는 실행하지 않는다.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const folder = process.argv[2];
if (!folder) throw new Error("제일 EPS 원본이 있는 폴더를 지정해 주세요.");

const files = {
  full: "제일엔지니어링종합건축사사무소.eps",
  short: "제일엔지니어링 한글.eps",
  en: "제일엔지니어링 영문.eps",
  slogan: "제일 Smiling Technology(앞뒤 공용).eps",
};
// 웹 색상은 고객 제공 PNG의 불투명 영역에서 측정한 RGB, 인쇄 색상은 EPS의 K값.
const previewColors = { 0.8: "#58585a", 0.9: "#383839" };
const operators = { mo: ["M", 2], li: ["L", 2], cv: ["C", 6], cp: ["Z", 0] };

function convert(file) {
  const eps = readFileSync(join(folder, file), "latin1").replace(/\r\n?/g, "\n");
  const box = eps.match(/%%HiResBoundingBox: 0 0 ([\d.]+) ([\d.]+)/);
  // 이 EPS는 Y축 변환 후 좌상단부터 그린다. 첫 clp까지는 용지 경계다.
  const page = eps.match(/%%EndPageSetup\n1 -1 scale 0 -[\d.]+ translate[\s\S]*?\nclp\n([\s\S]*?)\n%ADOBeginClientInjection: EndPageContent/);
  if (!box || !page) throw new Error(`지원하지 않는 EPS 형식: ${file}`);

  let ink;
  let path = "";
  const paths = [];
  for (const raw of page[1].split("\n")) {
    const line = raw.trim();
    if (["", "false sop", "/0", "[/DeviceCMYK] /CSA add_res"].includes(line)) continue;
    const color = line.match(/^0 0 0 (\.\d+) cmyk$/);
    if (color && ink === undefined) {
      ink = Number(color[1]);
      continue;
    }
    // f 단위로 묶어야 한 글자의 외곽선과 내부의 빈 공간이 함께 채워진다.
    if (line === "f" && path.startsWith("M") && path.endsWith("Z")) {
      paths.push(path);
      path = "";
      continue;
    }
    const args = line.split(/\s+/);
    const op = operators[args.pop()];
    if (!op || args.length !== op[1] || !args.every(value => /^-?\d*\.?\d+$/.test(value))) {
      throw new Error(`${file}에서 지원하지 않는 명령: ${line}`);
    }
    path += op[0] + args.join(" ");
  }
  if (path || !paths.length || !previewColors[ink]) throw new Error(`불완전한 EPS: ${file}`);
  return { width: Number(box[1]), height: Number(box[2]), ink, fill: previewColors[ink], paths };
}

const output = new URL("../src/shared/constants/cheilArtwork.generated.json", import.meta.url);
const art = Object.fromEntries(Object.entries(files).map(([id, file]) => [id, convert(file)]));
writeFileSync(output, JSON.stringify(art, null, 2) + "\n");
