export interface FieldSpec {
  x: number;
  y: number;
  fontSize: number;
  fontWeight?: string;
  fill?: string;
  letterSpacing?: string;
  lineHeight?: number;
  align?: "left" | "middle" | "right";
  fontFamily?: string;
}

// 미래 DB 부서/직급 마스터 연동 대비 표준 명함 입력 폼 인터페이스
export interface StandardCardFieldData {
  name?: string;
  department?: string;
  departmentName?: string;
  departmentId?: number | null; // 향후 DB departments 테이블 PK 매핑용
  position1?: string;
  position2?: string;
  positionName?: string;
  positionId?: number | null;   // 향후 DB positions 테이블 PK 매핑용
  companyName?: string;
  telephone?: string;
  mobile?: string;
  email?: string;
  address1?: string;
  address2?: string;
  address3?: string;
  website?: string;
  [key: string]: any;
}

export function isSingleSidedTemplate(templateId?: number | string | null): boolean {
  if (!templateId) return false;
  const tidStr = String(templateId).toLowerCase();
  return tidStr === "5" || tidStr.includes("cheil_build_office") || tidStr.includes("본사 현장사무실");
}

export function isCheilOfficeTemplate(templateId?: number | string | null): boolean {
  if (!templateId) return false;
  const tidStr = String(templateId).toLowerCase();
  return tidStr === "5" || tidStr.includes("cheil_build_office") || tidStr.includes("본사 현장사무실");
}

// 기본 양식(1번)도 제일 배치를 사용하므로 제일 전용 보정은 실제 제일 양식에만 적용한다.
export function isCheilTemplate(templateId: string): boolean {
  const id = templateId.toLowerCase();
  return id === "2" || id === "4" || id.includes("cheil") || isCheilOfficeTemplate(id);
}

export function wrapTextLines(text: string, maxCharsPerLine: number = 28): string[] {
  if (!text) return [];
  const trimmed = text.trim();
  if (!trimmed) return [];

  if (trimmed.includes("\n")) {
    return trimmed.split("\n").flatMap((line) => wrapTextLines(line, maxCharsPerLine));
  }
  
  if (trimmed.length <= maxCharsPerLine) return [trimmed];

  const words = trimmed.split(/\s+/);
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    if ((currentLine + (currentLine ? " " : "") + word).length <= maxCharsPerLine) {
      currentLine = currentLine + (currentLine ? " " : "") + word;
    } else {
      if (currentLine) lines.push(currentLine);
      if (word.length > maxCharsPerLine) {
        let i = 0;
        while (i < word.length) {
          lines.push(word.substring(i, i + maxCharsPerLine));
          i += maxCharsPerLine;
        }
        currentLine = lines.pop() || "";
      } else {
        currentLine = word;
      }
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

export interface LogoSpec {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SloganSpec {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CardTemplateConfig {
  viewBox: string;
  width: number;
  height: number;
  logoUrl?: string;
  logoSpec?: LogoSpec;
  showSlogan?: boolean;
  sloganText?: string;
  sloganSpec?: SloganSpec;
  showCenterLine?: boolean;
  showBottomBar?: boolean;
  fields: {
    name?: FieldSpec;
    departmentPosition?: FieldSpec;
    department?: FieldSpec;
    position1?: FieldSpec;
    position2?: FieldSpec;
    companyName?: FieldSpec;
    telephone?: FieldSpec;
    telAndFax?: FieldSpec;
    fax?: FieldSpec;
    directTelephone?: FieldSpec;
    mobile?: FieldSpec;
    email?: FieldSpec;
    website?: FieldSpec;
    address?: FieldSpec;
    address1?: FieldSpec;
    address2?: FieldSpec;
    address3?: FieldSpec;
  };
}

// 명함 표준 겉 규격: 90mm x 50mm (비율 90 : 50 = 1.8 : 1 = 519 : 288.333)
export const CARD_TEMPLATE_SPECS: Record<string, { front: CardTemplateConfig; back: CardTemplateConfig }> = {
  cheil: {
    front: {
      viewBox: "0 0 519 288.333",
      width: 519,
      height: 288.333,
      logoUrl: "/logos/cheil_logo.png",
      logoSpec: { x: 32, y: 36, width: 155, height: 48 },
      showSlogan: true,
      sloganText: '"Smiling Technology"',
      sloganSpec: { x: 35, y: 239, width: 152, height: 17.5 },
      showCenterLine: false,
      showBottomBar: true,
      fields: {
        name: {
          x: 220,
          y: 28,
          fontSize: 24.5,
          fontWeight: "700",
          fill: "#0f172a",
          letterSpacing: "0.35em",
        },
        departmentPosition: {
          x: 220,
          y: 62,
          fontSize: 12.5,
          fontWeight: "500",
          fill: "#1e293b",
        },
        position2: {
          x: 220,
          y: 79,
          fontSize: 12.5,
          fontWeight: "400",
          fill: "#475569",
        },
        companyName: {
          x: 220,
          y: 133,
          fontSize: 14,
          fontWeight: "700",
          fill: "#0f172a",
          fontFamily: "'HY울릉도M', HYUlsungdoM, 'HYPMokGak-Medium', serif",
        },
        address: {
          x: 220,
          y: 152,
          fontSize: 12.5,
          fontWeight: "400",
          fill: "#334155",
        },
        telAndFax: {
          x: 220,
          y: 171,
          fontSize: 12.5,
          fontWeight: "400",
          fill: "#1e293b",
        },
        directTelephone: {
          x: 220,
          y: 190,
          fontSize: 12.5,
          fontWeight: "400",
          fill: "#1e293b",
        },
        mobile: {
          x: 220,
          y: 209,
          fontSize: 12.5,
          fontWeight: "400",
          fill: "#1e293b",
        },
        email: {
          x: 220,
          y: 228,
          fontSize: 12.5,
          fontWeight: "400",
          fill: "#1e293b",
        },
        website: {
          x: 220,
          y: 255,
          fontSize: 13.5,
          fontWeight: "700",
          fill: "#0f172a",
        },
      },
    },
    back: {
      viewBox: "0 0 519 288.333",
      width: 519,
      height: 288.333,
      logoUrl: "/logos/cheil_logo.png",
      logoSpec: { x: 32, y: 36, width: 155, height: 48 },
      showSlogan: true,
      sloganText: '"Smiling Technology"',
      sloganSpec: { x: 35, y: 239, width: 152, height: 17.5 },
      showCenterLine: false,
      showBottomBar: true,
      fields: {
        name: {
          x: 220,
          y: 31,
          fontSize: 21,
          fontWeight: "700",
          fill: "#0f172a",
        },
        position1: {
          x: 220,
          y: 61,
          fontSize: 11.5,
          fontWeight: "400",
          fill: "#1e293b",
        },
        department: {
          x: 220,
          y: 77,
          fontSize: 11.5,
          fontWeight: "400",
          fill: "#1e293b",
        },
        companyName: {
          x: 220,
          y: 136,
          fontSize: 13.5,
          fontWeight: "700",
          fill: "#0f172a",
          fontFamily: "'HY울릉도M', HYUlsungdoM, 'HYPMokGak-Medium', serif",
        },
        address1: {
          x: 220,
          y: 149,
          fontSize: 12.5,
          fontWeight: "400",
          fill: "#334155",
        },
        address2: {
          x: 220,
          y: 166,
          fontSize: 12.5,
          fontWeight: "400",
          fill: "#334155",
        },
        telAndFax: {
          x: 220,
          y: 183,
          fontSize: 12.5,
          fontWeight: "400",
          fill: "#1e293b",
        },
        directTelephone: {
          x: 220,
          y: 200,
          fontSize: 12.5,
          fontWeight: "400",
          fill: "#1e293b",
        },
        mobile: {
          x: 220,
          y: 217,
          fontSize: 12.5,
          fontWeight: "400",
          fill: "#1e293b",
        },
        email: {
          x: 220,
          y: 234,
          fontSize: 12.5,
          fontWeight: "400",
          fill: "#1e293b",
        },
        website: {
          x: 220,
          y: 255,
          fontSize: 13.5,
          fontWeight: "700",
          fill: "#0f172a",
        },
      },
    },
  },
  hanmi: {
    front: {
      viewBox: "0 0 519 288.333",
      width: 519,
      height: 288.333,
      logoUrl: "/logos/hanmi_front_logo.png",
      logoSpec: { x: 25, y: 67, width: 165, height: 56 },
      showSlogan: false,
      showCenterLine: false,
      showBottomBar: false,
      fields: {
        name: {
          x: 268,
          y: 44,
          fontSize: 26.4, // 13pt
          fontWeight: "800",
          fill: "#0f172a",
          letterSpacing: "0.1em", // Illustrator Tracking 100
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        departmentPosition: {
          x: 268,
          y: 78,
          fontSize: 12.2, // 6pt
          fontWeight: "700",
          fill: "#1e293b",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        position2: {
          x: 268,
          y: 94,
          fontSize: 12.2, // 6pt
          fontWeight: "700",
          fill: "#1e293b",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        companyName: {
          x: 268,
          y: 136,
          fontSize: 14.2, // 7pt
          fontWeight: "700",
          fill: "#0f172a",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        telephone: {
          x: 268,
          y: 158,
          fontSize: 14.2, // 7pt
          fontWeight: "700",
          fill: "#1e293b",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        mobile: {
          x: 268,
          y: 177,
          fontSize: 14.2, // 7pt
          fontWeight: "700",
          fill: "#1e293b",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        email: {
          x: 268,
          y: 196,
          fontSize: 14.2, // 7pt
          fontWeight: "700",
          fill: "#1e293b",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        address1: {
          x: 268,
          y: 218,
          fontSize: 14.2, // 7pt
          fontWeight: "700",
          fill: "#334155",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        address2: {
          x: 268,
          y: 236,
          fontSize: 14.2, // 7pt
          fontWeight: "700",
          fill: "#334155",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
      },
    },
    back: {
      viewBox: "0 0 519 288.333",
      width: 519,
      height: 288.333,
      logoUrl: "/logos/hanmi_back_logo.png",
      logoSpec: { x: 28, y: 74, width: 215, height: 52 },
      showSlogan: false,
      showCenterLine: false,
      showBottomBar: false,
      fields: {
        name: {
          x: 268,
          y: 44,
          fontSize: 26.4, // 13pt
          fontWeight: "800",
          fill: "#0f172a",
          letterSpacing: "0.1em", // Illustrator Tracking 100
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        position1: {
          x: 268,
          y: 76,
          fontSize: 12.2, // 6pt
          fontWeight: "700",
          fill: "#1e293b",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        position2: {
          x: 268,
          y: 108,
          fontSize: 12.2, // 6pt
          fontWeight: "700",
          fill: "#1e293b",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        department: {
          x: 268,
          y: 92,
          fontSize: 12.2, // 6pt
          fontWeight: "700",
          fill: "#1e293b",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        companyName: {
          x: 268,
          y: 168,
          fontSize: 14.2, // 7pt
          fontWeight: "700",
          fill: "#0f172a",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        website: {
          x: 268,
          y: 186,
          fontSize: 14.2, // 7pt
          fontWeight: "700",
          fill: "#004B96",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        address1: {
          x: 268,
          y: 206,
          fontSize: 14.2, // 7pt
          fontWeight: "700",
          fill: "#334155",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        address2: {
          x: 268,
          y: 224,
          fontSize: 14.2, // 7pt
          fontWeight: "700",
          fill: "#334155",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
        address3: {
          x: 268,
          y: 242,
          fontSize: 14.2, // 7pt
          fontWeight: "700",
          fill: "#334155",
          fontFamily: "'나눔스퀘어OTF_ac', 'NanumSquareOTF_ac', 'NanumSquare', sans-serif",
        },
      },
    },
  },
};
