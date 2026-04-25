export type Vehicle = {
  id: string;
  make: string;
  model: string;
  year: number;
  trim: string;
  display: string;
};

export type Make = {
  name: string;
  models: {
    name: string;
    years: number[];
    trims: string[];
  }[];
};

export const MAKES: Make[] = [
  {
    name: "Audi",
    models: [
      {
        name: "Q7",
        years: [2017, 2018, 2019, 2020],
        trims: ["3.0T Premium", "3.0T Premium Plus", "3.0T Prestige", "3.0T Prestige Plus"],
      },
      {
        name: "A4",
        years: [2017, 2018, 2019, 2020, 2021],
        trims: ["2.0T Premium", "2.0T Premium Plus", "2.0T Prestige"],
      },
    ],
  },
  {
    name: "Toyota",
    models: [
      {
        name: "Camry",
        years: [2018, 2019, 2020, 2021, 2022, 2023],
        trims: ["LE", "SE", "XSE", "XLE"],
      },
      {
        name: "RAV4",
        years: [2019, 2020, 2021, 2022, 2023],
        trims: ["LE", "XLE", "Adventure", "TRD Off-Road", "Limited"],
      },
    ],
  },
];

export const DEFAULT_VEHICLE: Vehicle = {
  id: "audi-q7-2017-3.0t-prestige-plus",
  make: "Audi",
  model: "Q7",
  year: 2017,
  trim: "3.0T Prestige Plus",
  display: "2017 Audi Q7 — 3.0T Prestige Plus",
};

export function makeDisplay(v: Omit<Vehicle, "id" | "display">): string {
  return `${v.year} ${v.make} ${v.model} — ${v.trim}`;
}

export function makeId(v: Omit<Vehicle, "id" | "display">): string {
  return `${v.make}-${v.model}-${v.year}-${v.trim}`
    .toLowerCase()
    .replace(/\s+/g, "-");
}
