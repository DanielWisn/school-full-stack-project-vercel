export type Season = "spring" | "summer" | "autumn" | "winter";
export type DifficultyLevel = "easy" | "moderate" | "hard";
export type AnimalCategory = "mammal" | "bird" | "reptile" | "amphibian";

type HasId = { id: string };
type HasTimestamp = { createdAt: string };
type HasImage = { imageUrl: string };

export type Wildlife = HasId &
  HasImage & {
    name: string;
    latinName: string;
    category: AnimalCategory;
    population: number;
    description: string;
    endangered: boolean;
  };

export type Trail = HasId &
  HasTimestamp & {
    name: string;
    lengthKm: number;
    difficulty: DifficultyLevel;
    season: Season[];
    elevation: number;
    description: string;
  };

export type TrailSummary = Pick<Trail, "id" | "name" | "lengthKm" | "difficulty">;
export type TrailWithoutTimestamp = Omit<Trail, "createdAt">;
export type PartialWildlife = Partial<Wildlife>;
export type RequiredTrail = Required<Trail>;
export type SeasonTrailMap = Record<Season, Trail[]>;

export type MonthlyVisitorData = {
  month: string;
  visitors: number;
  previousYear: number;
};

export type PersonalInfo = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export type VisitDetails = {
  visitDate: string;
  groupSize: number;
  trailPreference: string;
  season: Season;
};

export type AdditionalOptions = {
  guideRequested: boolean;
  accommodation: string;
  specialRequests: string;
  agreeToTerms: boolean;
};

export type BookingFormData = PersonalInfo & VisitDetails & AdditionalOptions;

export function formatParkInfo(value: number): string;
export function formatParkInfo(value: string): string;
export function formatParkInfo(value: number | string): string {
  if (typeof value === "number") {
    return value.toLocaleString("pl-PL");
  }
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function isWildlife(item: unknown): item is Wildlife {
  return (
    typeof item === "object" &&
    item !== null &&
    "latinName" in item &&
    "category" in item &&
    "population" in item
  );
}

export function isEndangeredAnimal(
  animal: Wildlife
): animal is Wildlife & { endangered: true } {
  return animal.endangered === true;
}
