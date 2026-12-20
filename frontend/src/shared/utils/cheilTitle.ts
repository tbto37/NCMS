import { parse, type Font } from "opentype.js";

let pending: Promise<Font | null> | undefined;

// 글자 획의 왼쪽 여백을 측정할 수 없을 때는 원래 좌표로 출력한다.
export function loadCheilTitleFont(): Promise<Font | null> {
  return pending ??= fetch("/fonts/NanumSquareB_1.ttf")
    .then(response => response.arrayBuffer())
    .then(bytes => parse(bytes))
    .catch(() => {
      pending = undefined;
      return null;
    });
}

// 첫 줄의 위치와 각 행의 자간은 고정하고, 후속 행의 첫 획만 맞춘다.
// size는 미리보기에서 SVG 단위, PDF에서 mm 단위다.
export function cheilTitleOffset(font: Font | null, first: string, next: string, size: number) {
  if (!font || !first || !next || /^\s/.test(first) || /^\s/.test(next)) return 0;
  const left = (text: string) => font.getPath(Array.from(text)[0], 0, 0, size).getBoundingBox().x1;
  try {
    const shift = left(first) - left(next);
    return Number.isFinite(shift) ? shift : 0;
  } catch {
    // 첫 글자의 윤곽을 얻지 못해도 기존 텍스트 출력은 계속한다.
    return 0;
  }
}
