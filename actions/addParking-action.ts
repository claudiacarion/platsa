"use server";

import { createClient } from "@/lib/supabase/server";
import { AddParkingSpaceInput } from "@/types";

export const addParking = async ({ area, spaceNumber }: AddParkingSpaceInput) => {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, error: "Du måste vara inloggad för att lägga till en parkeringsplats." };
  }

  const cleanArea = area.trim();
  const cleanSpaceNumber = spaceNumber.trim();

  if (!cleanArea || !cleanSpaceNumber) {
    return { success: false, error: "Fyll i både område och platsnummer." };
  }

  const { error } = await supabase.from("parking_spaces").insert({
    area: cleanArea,
    space_number: cleanSpaceNumber,
    resident_id: null,
    status: "active",
    status_note: null,
  });

  if (error) {
    if (error.code === "23505") {
      return { success: false, error: "Det finns redan en parkeringsplats med det numret i området." };
    }

    console.error("Error adding parking space:", error);

    return { success: false, error: "Kunde inte lägga till parkeringsplatsen." };
  }

  return { success: true };
};
