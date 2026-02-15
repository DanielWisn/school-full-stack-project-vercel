import type {
  Wildlife,
  Trail,
  MonthlyVisitorData,
  SeasonTrailMap,
} from "./types";

export const wildlifeData: Wildlife[] = [
  {
    id: "1",
    name: "European Bison",
    latinName: "Bison bonasus",
    category: "mammal",
    population: 700,
    description:
      "The European bison, or wisent, is the heaviest surviving wild land animal in Europe. Bialowieza is the key site for its conservation and reintroduction into the wild.",
    endangered: true,
    imageUrl: "/images/bison.jpg",
  },
  {
    id: "2",
    name: "Eurasian Lynx",
    latinName: "Lynx lynx",
    category: "mammal",
    population: 30,
    description:
      "A medium-sized wild cat native to European and Siberian forests. The lynx is an elusive predator that hunts deer and small mammals in the dense forest.",
    endangered: true,
    imageUrl: "/images/lynx.jpg",
  },
  {
    id: "3",
    name: "Grey Wolf",
    latinName: "Canis lupus",
    category: "mammal",
    population: 45,
    description:
      "The grey wolf is the apex predator of Bialowieza Forest. Wolf packs play a crucial role in maintaining the ecological balance of the primeval forest.",
    endangered: false,
    imageUrl: "/images/wolf.jpg",
  },
];

export const trailsData: Trail[] = [
  {
    id: "t1",
    name: "Royal Oaks Trail",
    lengthKm: 4.5,
    difficulty: "easy",
    season: ["spring", "summer", "autumn"],
    elevation: 45,
    description: "Walk among centuries-old oaks in the heart of the strict reserve.",
    createdAt: "2024-01-15",
  },
  {
    id: "t2",
    name: "Bison Sanctuary Path",
    lengthKm: 7.2,
    difficulty: "moderate",
    season: ["spring", "summer", "autumn", "winter"],
    elevation: 80,
    description: "A guided trail through the bison breeding reserve and observation points.",
    createdAt: "2024-02-20",
  },
  {
    id: "t3",
    name: "Primeval Forest Loop",
    lengthKm: 12.0,
    difficulty: "hard",
    season: ["summer", "autumn"],
    elevation: 150,
    description:
      "A challenging full-day hike through the untouched primeval forest sections.",
    createdAt: "2024-03-10",
  },
  {
    id: "t4",
    name: "Narewka River Walk",
    lengthKm: 5.8,
    difficulty: "easy",
    season: ["spring", "summer"],
    elevation: 25,
    description: "A scenic riverside path along the Narewka with bird-watching spots.",
    createdAt: "2024-04-05",
  },
  {
    id: "t5",
    name: "Woodpecker Trail",
    lengthKm: 3.2,
    difficulty: "easy",
    season: ["spring", "summer", "autumn", "winter"],
    elevation: 15,
    description: "A short educational trail focused on the park's diverse woodpecker species.",
    createdAt: "2024-05-12",
  },
];

export const visitorData: MonthlyVisitorData[] = [
  { month: "Jan", visitors: 2100, previousYear: 1800 },
  { month: "Feb", visitors: 2400, previousYear: 2000 },
  { month: "Mar", visitors: 4200, previousYear: 3800 },
  { month: "Apr", visitors: 6800, previousYear: 5900 },
  { month: "May", visitors: 12500, previousYear: 11000 },
  { month: "Jun", visitors: 18200, previousYear: 16500 },
  { month: "Jul", visitors: 24800, previousYear: 22000 },
  { month: "Aug", visitors: 26100, previousYear: 23500 },
  { month: "Sep", visitors: 15400, previousYear: 13800 },
  { month: "Oct", visitors: 8900, previousYear: 7600 },
  { month: "Nov", visitors: 3600, previousYear: 3100 },
  { month: "Dec", visitors: 2800, previousYear: 2400 },
];

export const seasonTrailMap: SeasonTrailMap = {
  spring: trailsData.filter((t) => t.season.includes("spring")),
  summer: trailsData.filter((t) => t.season.includes("summer")),
  autumn: trailsData.filter((t) => t.season.includes("autumn")),
  winter: trailsData.filter((t) => t.season.includes("winter")),
};

export const parkStats = {
  area: 105_017,
  established: 1932,
  species: 12_000,
  unescoYear: 1979,
} as const;

export const seasonDateRanges = {
  winter: { startMonth: 11, startDay: 21, endMonth: 2, endDay: 20 },
  spring: { startMonth: 2, startDay: 21, endMonth: 5, endDay: 20 }, 
  summer: { startMonth: 5, startDay: 21, endMonth: 8, endDay: 22 },
  autumn: { startMonth: 8, startDay: 23, endMonth: 11, endDay: 20 },
} as const;
