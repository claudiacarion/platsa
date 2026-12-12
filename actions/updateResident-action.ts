"use server";

import { createClient } from "@/lib/supabase/server";
import { residentSchema } from "./schema";

export const updateResident = async (id: string, formData: unknown) => {
  const validation = residentSchema.safeParse(formData);

  if (!validation.success) {
    return { error: "Kontrollera att alla fält är korrekt ifyllda." };
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("residents")
    .update({
      name: validation.data.name,
      apartment_number: validation.data.apartmentNumber,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Error updating resident:", error);
    return { error: "Kunde inte uppdatera boende. Försök igen." };
  }

  return {
    data: {
      id: data.id,
      name: data.name,
      apartmentNumber: data.apartment_number,
      parkingSpaces: [],
    },
  };
};