"use server";

import { createClient } from "@/lib/supabase/server";

export const deleteParking = async (id: string) => {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { error: "Du måste vara inloggad för att ta bort en parkeringsplats." };
  }

  const { data: space, error: fetchError } = await supabase
    .from("parking_spaces")
    .select("id, resident_id")
    .eq("id", id)
    .single();

  if (fetchError || !space) {
    return { error: "Kunde inte hitta parkeringsplatsen." };
  }

  if (space.resident_id !== null) {
    return { error: "Parkeringsplatsen måste vara otilldelad innan den kan tas bort." };
  }

  const { error: deleteError } = await supabase.from("parking_spaces").delete().eq("id", id);

  if (deleteError) {
    console.error("Error deleting parking space:", deleteError);
    return { error: "Kunde inte ta bort parkeringsplatsen. Försök igen." };
  }

  return { success: true };
};
