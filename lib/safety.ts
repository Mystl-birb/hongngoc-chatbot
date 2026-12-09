const EMERGENCY_KEYWORDS = [
  // English
  "chest pain", "can't breathe", "cannot breathe", "difficulty breathing",
  "heavy bleeding", "unconscious", "passed out", "stroke", "seizure",
  "suicide", "kill myself",
  // Vietnamese
  "đau ngực", "khó thở", "không thở được", "chảy máu nhiều",
  "bất tỉnh", "ngất", "đột quỵ", "co giật", "tự tử", "muốn chết",
];

export const EMERGENCY_MESSAGE =
  "⚠️ This may be an emergency. Call **115** now, or the Hong Ngoc emergency line **1900 636 555**.\n" +
  "⚠️ Đây có thể là trường hợp cấp cứu. Hãy gọi ngay **115** hoặc cấp cứu Hồng Ngọc **1900 636 555**.";

export function isEmergency(text: string): boolean {
  const t = text.toLowerCase();
  return EMERGENCY_KEYWORDS.some((k) => t.includes(k));
}