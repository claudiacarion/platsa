import { z } from "zod";

export const residentSchema = z.object({
  name: z.string().trim().min(1, "Namn måste anges."),
  apartmentNumber: z.string().trim().min(1, "Lägenhetsnummer måste anges."),
});

export type ResidentInput = z.infer<typeof residentSchema>;