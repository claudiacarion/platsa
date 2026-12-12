"use server";

import { createClient } from "@/lib/supabase/server";

export const deleteResident = async (id: string) => {
  const supabase = await createClient();

  const { error } = await supabase.from("residents").delete().eq("id", id);

  if (error) {
    console.error("Error deleting resident:", error);
    return { error: "Kunde inte ta bort boende. Försök igen." };
  }

  return { success: true };
};
