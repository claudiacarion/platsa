"use server";

import { createClient } from "@/lib/supabase/server";

export const getParkingSpaces = async () => {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("parking_spaces")
    .select(
      `
      id,
      space_number,
      area,
      status,
      status_note,
      resident_id,
      resident:residents (
        name
      ),
      assignment_start_date
      `,
    )
    .order("area")
    .order("space_number");

  if (error) {
    console.error("Error fetching parking spaces:", error);
    throw new Error("Kunde inte hämta parkeringsplatser.");
  }

return data.map(space => {
  const resident = Array.isArray(space.resident)
    ? space.resident[0]
    : space.resident;

  return {
    id: space.id,
    spaceNumber: space.space_number,
    area: space.area,
    resident: resident?.name ?? null,
    residentId: space.resident_id,
    status: space.status,
    statusNote: space.status_note,
    assignmentStartDate: space.assignment_start_date,
  };
});
};

export const getResidents = async () => {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("residents")
    .select(
      `
      id,
      name,
      apartment_number,
      parking_spaces (
        space_number,
        area
      )
    `,
    )
    .order("name");

  if (error) {
    console.error("Error fetching residents:", error);
    throw new Error("Kunde inte hämta boende.");
  }

  return data.map(resident => ({
    id: resident.id,
    name: resident.name,
    apartmentNumber: resident.apartment_number,
    parkingSpaces: resident.parking_spaces.map(space => `${space.area} – ${space.space_number}`),
  }));
};
