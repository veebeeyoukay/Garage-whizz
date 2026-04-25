export type MockSource = {
  label: string;
  href?: string;
};

export type MockResponse = {
  body: string;
  sources: MockSource[];
};

export const MOCK_RESPONSES: MockResponse[] = [
  {
    body:
      "On the {vehicle}, the oil filter housing on the 3.0T supercharged V6 should be torqued to 25 Nm (18 lb-ft). Use a 32mm cap-style socket. A common gotcha: the housing has a rubber O-ring that should be replaced every change — kits are about $9. If you hear a tick after the change, you likely didn't seat the filter cartridge fully into the cap before threading it in.",
    sources: [
      { label: "Service Manual §17.4 — Oil Service" },
      { label: "AudiForums: Q7 3.0T oil change walkthrough" },
      { label: "YouTube: Q7 oil change DIY (Humble Mechanic)" },
    ],
  },
  {
    body:
      "P0420 on a {vehicle} usually points to catalyst efficiency below threshold on bank 1. Before assuming a cat replacement (~$2,400 OEM), check: 1) downstream O2 sensor age — replace if over 100k miles, 2) any small exhaust leaks ahead of the cat, and 3) recent fuel quality. On the 3.0T specifically, the integrated cat-converter manifolds are sensitive to misfires, so pull fuel trim data and confirm no pending misfire codes.",
    sources: [
      { label: "Service Manual §26.2 — Emissions Diagnostics" },
      { label: "AudizineForums: P0420 Q7 case study" },
      { label: "Ross-Tech Wiki: VAG P0420" },
    ],
  },
  {
    body:
      "For the rear hatch struts on a {vehicle}, you'll want gas struts rated at 700N. The OEM part number is 4M0827552, but Stabilus replacements are identical hardware for about half the price. Job is ~15 minutes per side: pop the metal clip with a small flat screwdriver, swing the strut off the ball stud, and reverse. Do one side at a time so the hatch stays supported.",
    sources: [
      { label: "Service Manual §70.6 — Tailgate Hardware" },
      { label: "FCP Euro: Q7 rear strut listing" },
      { label: "Reddit r/Audi: hatch strut DIY" },
    ],
  },
  {
    body:
      "The auxiliary coolant pump on the {vehicle} is a known long-term wear item. If you're getting intermittent overheating warnings only after shutdown, that's the classic symptom. Pump is in the front-right wheel well behind the liner. Plan ~45 min, you'll need a 10mm socket and one liter of G13 coolant for the spillage. Cost is around $130 for the pump.",
    sources: [
      { label: "Service Manual §19.3 — Cooling System" },
      { label: "AudiWorld: aux pump replacement guide" },
    ],
  },
  {
    body:
      "Brake pad thickness spec on the {vehicle} is 14mm new, 7mm minimum. Front rotors should be replaced when they're under 32mm thick (new is 34mm). On the 3.0T with the Prestige Plus brake package, you have 350mm fronts. If you do the job yourself, plan to replace the pad wear sensor on the driver side front — it's a $14 part and the only one wired in.",
    sources: [
      { label: "Service Manual §46.1 — Brake Service" },
      { label: "ECS Tuning: Q7 brake kit" },
      { label: "YouTube: Q7 brake job in 30 minutes" },
    ],
  },
];

export function pickResponse(index: number, vehicleDisplay: string): MockResponse {
  const r = MOCK_RESPONSES[index % MOCK_RESPONSES.length];
  return {
    body: r.body.replaceAll("{vehicle}", vehicleDisplay),
    sources: r.sources,
  };
}

export const RECENT_FIXES = [
  "Oil filter housing torque",
  "P0420 code investigation",
  "Rear hatch strut replacement",
];

export const EXAMPLE_PROMPTS = [
  "What's the spark plug gap on my engine?",
  "How do I reset the service interval?",
  "My car shudders at 40mph — where do I start?",
];
