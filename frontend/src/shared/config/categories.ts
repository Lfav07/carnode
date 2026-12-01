export interface CategoryStyle {
  label: string;
  tagline: string;
  /** Pill / badge classes (tinted bg + text). */
  badge: string;
  /** Text colour class. */
  text: string;
  /** Soft gradient used behind monograms / visuals. */
  gradient: string;
  /** Hairline accent used under section headers. */
  line: string;
  /** Dot / solid fill. */
  dot: string;
  /** Border tint for active filter chips. */
  ring: string;
}

export const CATEGORY_CONFIG: Record<string, CategoryStyle> = {
  ECONOMY: {
    label: "Economy",
    tagline: "Smart & efficient",
    badge: "bg-cat-economy/15 text-cat-economy",
    text: "text-cat-economy",
    gradient: "from-cat-economy/25 to-cat-economy/5",
    line: "from-cat-economy/60 to-transparent",
    dot: "bg-cat-economy",
    ring: "border-cat-economy/40",
  },
  COMPACT: {
    label: "Compact",
    tagline: "City explorer",
    badge: "bg-cat-compact/15 text-cat-compact",
    text: "text-cat-compact",
    gradient: "from-cat-compact/25 to-cat-compact/5",
    line: "from-cat-compact/60 to-transparent",
    dot: "bg-cat-compact",
    ring: "border-cat-compact/40",
  },
  SUV: {
    label: "SUV",
    tagline: "Adventure ready",
    badge: "bg-cat-suv/15 text-cat-suv",
    text: "text-cat-suv",
    gradient: "from-cat-suv/25 to-cat-suv/5",
    line: "from-cat-suv/60 to-transparent",
    dot: "bg-cat-suv",
    ring: "border-cat-suv/40",
  },
  LUXURY: {
    label: "Luxury",
    tagline: "Travel in style",
    badge: "bg-cat-luxury/15 text-cat-luxury",
    text: "text-cat-luxury",
    gradient: "from-cat-luxury/25 to-cat-luxury/5",
    line: "from-cat-luxury/60 to-transparent",
    dot: "bg-cat-luxury",
    ring: "border-cat-luxury/40",
  },
  PICKUP: {
    label: "Pickup",
    tagline: "Built for work",
    badge: "bg-cat-pickup/15 text-cat-pickup",
    text: "text-cat-pickup",
    gradient: "from-cat-pickup/25 to-cat-pickup/5",
    line: "from-cat-pickup/60 to-transparent",
    dot: "bg-cat-pickup",
    ring: "border-cat-pickup/40",
  },
  VAN: {
    label: "Van",
    tagline: "Space for everyone",
    badge: "bg-cat-van/15 text-cat-van",
    text: "text-cat-van",
    gradient: "from-cat-van/25 to-cat-van/5",
    line: "from-cat-van/60 to-transparent",
    dot: "bg-cat-van",
    ring: "border-cat-van/40",
  },
};

const FALLBACK: CategoryStyle = {
  label: "Other",
  tagline: "",
  badge: "bg-muted text-muted-foreground",
  text: "text-muted-foreground",
  gradient: "from-primary/20 to-accent/5",
  line: "from-border to-transparent",
  dot: "bg-muted-foreground",
  ring: "border-border",
};

export function getCategoryStyle(category: string): CategoryStyle {
  return CATEGORY_CONFIG[category.toUpperCase()] ?? FALLBACK;
}
