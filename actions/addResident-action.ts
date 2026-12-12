"use server";

import { createClient } from "@/lib/supabase/server";
import { residentSchema } from "./schema";

export const addResident = async (formData: unknown) => {
  const validation = residentSchema.safeParse(formData);

  if (!validation.success) {
    return { error: "Kontrollera att alla fält är korrekt ifyllda." };
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("residents")
    .insert({
      name: validation.data.name,
      apartment_number: validation.data.apartmentNumber,
    })
    .select()
    .single();

  if (error) {
    console.error("Error adding resident:", error);
    return { error: "Kunde inte lägga till boende. Försök igen." };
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