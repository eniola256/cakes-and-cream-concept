import type { Cake } from "@/lib/cakes";

// Each filter lists its options and how to test a cake against the chosen one.
export const filters = [
  {
    key: "occasion", label: "Occasion",
    options: [["birthday", "Birthday"], ["wedding", "Wedding"], ["engagement", "Engagement"], ["sports", "Sports"], ["other", "Other"]],
    match: (cake: Cake, value: string) => cake.occasion === value,
  },
  {
    key: "budget", label: "Budget",
    options: [["under40", "Under ₦40k"], ["40to80", "₦40k – ₦80k"], ["80to150", "₦80k – ₦150k"], ["over150", "Above ₦150k"]],
    match: (cake: Cake, value: string) => {
      const p = cake.price;
      if (value === "under40") return p < 40000;
      if (value === "40to80") return p >= 40000 && p < 80000;
      if (value === "80to150") return p >= 80000 && p <= 150000;
      return p > 150000;
    },
  },
  {
    key: "for", label: "Kids or adults",
    options: [["adults", "Adults"], ["kids", "Kids"]],
    match: (cake: Cake, value: string) => cake.audience === value,
  },
  {
    key: "layers", label: "Layers",
    options: [["1", "1 layer"], ["2", "2 layers"], ["3", "3 layers"], ["4", "4+ layers"]],
    match: (cake: Cake, value: string) =>
      value === "4" ? cake.layers >= 4 : cake.layers === Number(value),
  },
  {
    key: "finish", label: "Finish",
    options: [["buttercream", "Buttercream"], ["fondant", "Fondant"]],
    match: (cake: Cake, value: string) => cake.finish === value,
  },
  {
    key: "ready", label: "Ready today",
    options: [["1", "Ready today"]],
    match: (cake: Cake) => cake.ready,
  },
];

// Every word typed must appear in the cake's details. "weddings" also finds "wedding".
export function matchesSearch(cake: Cake, query: string) {
  const details = `${cake.name} ${cake.occasion} ${cake.audience} ${cake.finish}`.toLowerCase();
  return query.toLowerCase().split(/\s+/).filter(Boolean)
    .every((word) => details.includes(word) || details.includes(word.replace(/s$/, "")));
}
