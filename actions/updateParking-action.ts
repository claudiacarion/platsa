"use server";

import { createClient } from "@/lib/supabase/server";
import type { UpdateParkingInput } from "@/types";

export const updateParking = async ({
  id,
  status,
  statusNote,
  residentId,
  assignmentStartDate,
}: UpdateParkingInput) => {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, error: "Du måste vara inloggad." };
  }

  if (!["active", "out_of_service", "removed"].includes(status)) {
    return { success: false, error: "Ogiltig status." };
  }

  if (status === "out_of_service" && !statusNote?.trim()) {
    return { success: false, error: "Ange en anledning till varför platsen är Avstängd." };
  }

  if (status !== "active" && residentId !== null) {
    return {
      success: false,
      error: "Ta bort tilldelningen innan parkeringsplatsen kan markeras som otillgänglig.",
    };
  }

  if (residentId !== null && !assignmentStartDate) {
    return {
      success: false,
      error: "Ange ett startdatum för tilldelningen.",
    };
  }

  if (residentId !== null) {
    const { count, error: countError } = await supabase
      .from("parking_spaces")
      .select("id", { count: "exact", head: true })
      .eq("resident_id", residentId)
      .eq("status", "active")
      .neq("id", id);

    if (countError) {
      console.error("Error checking resident assignments:", countError);
      return { success: false, error: "Kunde inte kontrollera boendes tilldelningar." };
    }

    if ((count ?? 0) >= 2) {
      return {
        success: false,
        error: "En boende kan ha högst två parkeringsplatser.",
      };
    }
  }

  const { error } = await supabase
    .from("parking_spaces")
    .update({
      status,
      status_note: status === "out_of_service" ? statusNote?.trim() : null,
      resident_id: residentId,
      assignment_start_date: residentId !== null ? assignmentStartDate : null,
    })
    .eq("id", id);

  if (error) {
    console.error("Error updating parking space:", error);
    return { success: false, error: "Kunde inte uppdatera parkeringsplatsen." };
  }

  return { success: true };
};
