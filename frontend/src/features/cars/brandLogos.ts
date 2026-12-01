const brandLogos: Record<string, string> = {
  TOYOTA: "T",
  HONDA: "H",
  HYUNDAI: "H",
  CHEVROLET: "C",
  VOLKSWAGEN: "V",
  FORD: "F",
  NISSAN: "N",
  RENAULT: "R",
  FIAT: "F",
  JEEP: "J",
  PEUGEOT: "P",
  CITROEN: "C",
  MITSUBISHI: "M",
  SUBARU: "S",
  KIA: "K",
  SUZUKI: "S",
  MAZDA: "M",
  BMW: "B",
  MERCEDES_BENZ: "MB",
  AUDI: "A",
  VOLVO: "V",
  LEXUS: "L",
  LAND_ROVER: "LR",
  PORSCHE: "P",
  TESLA: "T",
};

/** Short monogram used as a stand-in for brand logos. */
export function getBrandMonogram(brand: string): string {
  return brandLogos[brand] ?? brand[0];
}

/** Human readable brand name, e.g. MERCEDES_BENZ -> MERCEDES BENZ. */
export function formatBrand(brand: string): string {
  return brand.replace(/_/g, " ");
}
