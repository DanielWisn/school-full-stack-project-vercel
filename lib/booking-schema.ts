import { z } from "zod";
import { seasonDateRanges } from "./data";

function isDateInSeason(dateStr: string, season: string): boolean {
  const date = new Date(dateStr);
  const month = date.getMonth();
  const day = date.getDate();

  const range =
    seasonDateRanges[season as keyof typeof seasonDateRanges];
  if (!range) return true;

  if (season === "winter") {
    return (
      (month === range.startMonth && day >= range.startDay) ||
      (month > range.startMonth || month < range.endMonth) ||
      (month === range.endMonth && day <= range.endDay)
    );
  }

  return (
    (month === range.startMonth && day >= range.startDay) ||
    (month > range.startMonth && month < range.endMonth) ||
    (month === range.endMonth && day <= range.endDay)
  );
}

export const personalInfoSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be at most 50 characters"),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be at most 50 characters"),
  email: z
    .string()
    .regex(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please enter a valid email address"
    ),
  phone: z
    .string()
    .regex(
      /^\+?[0-9]{7,15}$/,
      "Phone number must be 7-15 digits, optionally starting with +"
    ),
});

const visitDetailsBaseSchema = z.object({
  visitDate: z
    .string()
    .min(1, "Please select a visit date")
    .refine(
      (date) => new Date(date) > new Date(),
      "Visit date must be in the future"
    ),
  groupSize: z
    .number()
    .min(1, "At least 1 person required")
    .max(20, "Maximum group size is 20"),
  trailPreference: z.string().min(1, "Please select a trail"),
  season: z.enum(["spring", "summer", "autumn", "winter"], {
    required_error: "Please select a season",
  }),
});

export const visitDetailsSchema = visitDetailsBaseSchema.refine(
  (data) => isDateInSeason(data.visitDate, data.season),
  {
    message:
      "Selected date is not within the chosen season. Please select a date in the correct season.",
    path: ["visitDate"],
  }
);

export const additionalOptionsSchema = z
  .object({
    guideRequested: z.boolean(),
    accommodation: z.string().min(1, "Please select accommodation type"),
    specialRequests: z.string().max(500, "Maximum 500 characters").optional(),
    agreeToTerms: z.boolean(),
  })
  .refine((data) => data.agreeToTerms === true, {
    message: "You must agree to the terms and conditions",
    path: ["agreeToTerms"],
  });

export const bookingFormSchema = personalInfoSchema
  .merge(visitDetailsBaseSchema)
  .merge(
    z.object({
      guideRequested: z.boolean(),
      accommodation: z.string().min(1, "Please select accommodation type"),
      specialRequests: z.string().max(500).optional(),
      agreeToTerms: z.boolean(),
    })
  )
  .refine(
    (data) => isDateInSeason(data.visitDate, data.season),
    {
      message:
        "Selected date is not within the chosen season. Please select a date in the correct season.",
      path: ["visitDate"],
    }
  )
  .refine((data) => data.agreeToTerms === true, {
    message: "You must agree to the terms and conditions",
    path: ["agreeToTerms"],
  });

export type BookingFormValues = z.infer<typeof bookingFormSchema>;

export const FORM_STEPS = [
  { id: 1, title: "Personal Info", schema: personalInfoSchema },
  { id: 2, title: "Visit Details", schema: visitDetailsSchema },
  { id: 3, title: "Options & Confirm", schema: additionalOptionsSchema },
] as const;
