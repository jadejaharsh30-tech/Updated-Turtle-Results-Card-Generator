import { Metric } from "./types";

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

export const computeChange = (current: number | null, prev: number | null, isRatio: boolean): number | null => {
  if (current === null || current === undefined || prev === null || prev === undefined) return null;
  if (isRatio) {
    // Plain point difference for ratios
    return current - prev;
  } else {
    // Relative percentage change for absolute figures
    if (prev === 0) return null;
    return ((current - prev) / prev) * 100;
  }
};

export const formatChange = (change: number | null, isRatio: boolean): string => {
  if (change === null || change === undefined || isNaN(change)) return "-";
  const prefix = change > 0 ? "+" : "";
  const absChange = Math.abs(change);
  const formattedVal = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(absChange);
  const sign = change < 0 ? "-" : prefix;
  return `${sign}${formattedVal}%`;
};

export const isFavorableMove = (change: number | null, lowerIsBetter: boolean): boolean | null => {
  if (change === null || change === 0) return null;
  if (lowerIsBetter) {
    return change < 0; // Decrease is good (e.g., lower NPAs, lower costs)
  } else {
    return change > 0; // Increase is good (e.g., higher profits, higher revenue, higher margins)
  }
};

export const formatIndianNumber = (val: number | string | null | undefined, isRatio: boolean = false): string => {
  if (val === null || val === undefined) return "-";
  const num = typeof val === "number" ? val : parseFloat(String(val).replace(/,/g, "").replace(/%/g, "").trim());
  if (isNaN(num)) return "-";
  
  if (isRatio) {
    const formatted = new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);
    return `${formatted}%`;
  }

  const rounded = Math.round(num);
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(rounded);
};

export const formatMetricValue = (val: number | string | null | undefined, isRatio: boolean): string => {
  if (val === null || val === undefined) return "-";
  return formatIndianNumber(val, isRatio);
};

export const isEbitdaMarginRow = (m: { label: string }): boolean => {
  if (!m || !m.label) return false;
  const l = m.label.toLowerCase();
  return (
    l.includes("ebitda margin") ||
    l.includes("operating margin") ||
    l.includes("opm") ||
    l.includes("ebitda %") ||
    (l.includes("ebitda") && l.includes("margin"))
  );
};

export const getDerivedEbitdaMargin = (
  metrics: Metric[],
  field: "current" | "prev_q" | "prev_y"
): number | null => {
  const rev = metrics.find((m) => {
    const l = m.label.toLowerCase();
    return (
      l.includes("revenue") ||
      l.includes("income") ||
      l.includes("sales") ||
      l.includes("nii")
    );
  });

  const ebitda = metrics.find((m) => {
    const l = m.label.toLowerCase();
    return (
      (l.includes("ebitda") || l.includes("operating profit")) &&
      !l.includes("margin") &&
      !l.includes("%") &&
      !l.includes("opm")
    );
  });

  if (rev && ebitda) {
    const revVal = rev[field];
    const ebitdaVal = ebitda[field];
    if (
      revVal !== null &&
      revVal !== undefined &&
      ebitdaVal !== null &&
      ebitdaVal !== undefined &&
      !isNaN(revVal) &&
      !isNaN(ebitdaVal) &&
      revVal !== 0
    ) {
      return (ebitdaVal / revVal) * 100;
    }
  }

  return null;
};

export const isProfitRow = (m: { label: string }): boolean => {
  if (!m || !m.label) return false;
  const l = m.label.toLowerCase();
  return (
    l.includes("profit") ||
    l.includes("pat") ||
    l.includes("bottomline") ||
    l.includes("pbt")
  );
};

export const PROFIT_MANTRA_COLOR = "rgb(204, 153, 0)";

export const getHoldStatement = (score: 1 | 2 | 3, fund: string, includeProfitMantra: boolean = false): string => {
  let fundName: string;
  if (includeProfitMantra) {
    const baseFund = fund.replace(/ Fund$/i, "");
    fundName = `${baseFund} and Profit Mantra Fund`;
  } else {
    fundName = fund.endsWith("Fund") ? fund : `${fund} Fund`;
  }

  if (score === 1) {
    return `Based on Turtle score we are Actively Seeking New Opportunities to Replace this Company in Our ${fundName}.`;
  } else if (score === 2) {
    return `Based on the Turtle Score we are Reviewing this Company and we Continue to Hold it in Our ${fundName}.`;
  } else {
    return `Based on Turtle score we remain Confident and Continue to Hold this Company in Our ${fundName}.`;
  }
};

export const getThemeColors = (fund: "Growth Mantra" | "Wealth Mantra") => {
  if (fund === "Growth Mantra") {
    return {
      primary: "rgb(0, 128, 128)", // Teal
      hover: "rgb(0, 102, 102)",
      light: "rgba(0, 128, 128, 0.08)",
      border: "border-teal-600",
      bg: "bg-teal-600",
      text: "text-teal-600",
      ring: "focus:ring-teal-600",
    };
  } else {
    return {
      primary: "rgb(192, 0, 0)", // Deep red
      hover: "rgb(160, 0, 0)",
      light: "rgba(192, 0, 0, 0.08)",
      border: "border-red-700",
      bg: "bg-red-700",
      text: "text-red-700",
      ring: "focus:ring-red-700",
    };
  }
};
