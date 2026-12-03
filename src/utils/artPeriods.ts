export function getArtPeriod(
  year: string
):
  | "historical-art"
  | "early-modern-art"
  | "modern-art"
  | "contemporary-art"
  | undefined {
  const century = Math.ceil(Number(year) / 100);
  if (century >= 10 && century <= 17) {
    return "historical-art";
  }
  if (century === 18) {
    return "early-modern-art";
  }

  if (century === 19) {
    return "modern-art";
  }

  if (century >= 20 && century <= 21) {
    return "contemporary-art";
  }
  return undefined;
}
