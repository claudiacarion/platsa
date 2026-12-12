"use client";

import { useState } from "react";
import type { ParkingSpace, Resident, EditParkingProps } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

const getToday = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const EditParking = ({ space, residents, onClose, onSave }: EditParkingProps) => {
  const [status, setStatus] = useState<ParkingSpace["status"]>(space.status);
  const [statusNote, setStatusNote] = useState(space.statusNote ?? "");
  const [residentId, setResidentId] = useState(space.residentId ?? "");
  const [assignmentStartDate, setAssignmentStartDate] = useState(
    space.residentId ? (space.assignmentStartDate ?? getToday()) : "",
  );

  const hasInvalidAssignment = status !== "active" && residentId !== "";
  const requiresNote = status === "out_of_service";
  const hasValidNote = !requiresNote || statusNote.trim().length > 0;
  const hasValidDate = residentId === "" || assignmentStartDate !== "";
  const canAssign = status === "active";

  const handleResidentChange = (newResidentId: string) => {
    setResidentId(newResidentId);

    if (newResidentId === "") {
      setAssignmentStartDate("");
    } else if (newResidentId !== residentId) {
      setAssignmentStartDate(getToday());
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (hasInvalidAssignment || !hasValidNote || !hasValidDate) return;

    onSave(
      status,
      requiresNote ? statusNote.trim() : null,
      residentId || null,
      residentId ? assignmentStartDate : null,
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-parking-space-title"
        className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl sm:p-7">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 id="edit-parking-space-title" className="text-xl font-semibold text-brand">
              Redigera parkeringsplats
            </h2>
            <p className="mt-1 text-sm text-text-secondary">Ändra status och tilldelning för parkeringsplatsen.</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Stäng"
            className="flex size-10 shrink-0 items-center justify-center rounded-lg text-text-secondary transition hover:bg-background hover:text-brand">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="mb-1 text-sm text-text-secondary">Platsnummer</p>
              <p className="font-semibold text-black">{space.spaceNumber}</p>
            </div>

            <div>
              <p className="mb-1 text-sm text-text-secondary">Område</p>
              <p className="font-semibold text-black">{space.area}</p>
            </div>
          </div>

          <div>
            <label htmlFor="parking-space-status" className="mb-2 block text-sm font-medium text-black">
              Status
            </label>

            <select
              id="parking-space-status"
              value={status}
              onChange={e => setStatus(e.target.value as ParkingSpace["status"])}
              className="min-h-11 w-full rounded-lg border border-gray bg-white px-4 py-2.5 text-base text-black outline-none transition focus:border-primary">
              <option value="active">Aktiv</option>
              <option value="out_of_service">Avstängd</option>
              <option value="removed">Borttagen</option>
            </select>
          </div>

          {requiresNote && (
            <div>
              <label htmlFor="parking-space-note" className="mb-2 block text-sm font-medium text-black">
                Anledning
              </label>

              <textarea
                id="parking-space-note"
                value={statusNote}
                onChange={e => setStatusNote(e.target.value)}
                placeholder="Beskriv varför platsen inte kan användas..."
                rows={3}
                required
                className="w-full rounded-lg border border-gray bg-white px-4 py-3 text-base text-black outline-none transition placeholder:text-text-secondary focus:border-primary"
              />
            </div>
          )}

          <div>
            <label htmlFor="parking-space-resident" className="mb-2 block text-sm font-medium text-black">
              Tilldelad boende
            </label>

            <select
              id="parking-space-resident"
              value={residentId}
              onChange={e => handleResidentChange(e.target.value)}
              disabled={!canAssign}
              className="min-h-11 w-full rounded-lg border border-gray bg-white px-4 py-2.5 text-base text-black outline-none transition focus:border-primary disabled:cursor-not-allowed disabled:bg-background disabled:opacity-60">
              <option value="">Ingen tilldelning (ledig)</option>

              {residents.map((resident: Resident) => {
                const assignedSpaces = resident.parkingSpaces.length;
                const isCurrentResident = resident.id === space.residentId;
                const isAtLimit = assignedSpaces >= 2 && !isCurrentResident;

                return (
                  <option key={resident.id} value={resident.id} disabled={isAtLimit}>
                    {resident.name} – {resident.apartmentNumber}
                    {isAtLimit ? " (Max 2 platser)" : ""}
                  </option>
                );
              })}
            </select>

            <p className="mt-1 text-sm text-text-secondary">Varje hushåll kan ha högst två parkeringsplatser.</p>

            {!canAssign && (
              <p className="mt-1 text-sm text-text-secondary">
                Tilldelning kan endast göras när parkeringsplatsen har status Aktiv.
              </p>
            )}
          </div>

          {residentId !== "" && canAssign && (
            <div>
              <label htmlFor="assignment-start-date" className="mb-2 block text-sm font-medium text-black">
                Tilldelningsdatum
              </label>

              <input
                id="assignment-start-date"
                type="date"
                value={assignmentStartDate}
                onChange={e => setAssignmentStartDate(e.target.value)}
                required
                className="min-h-11 w-full rounded-lg border border-gray bg-white px-4 py-2.5 text-base text-black outline-none transition focus:border-primary"
              />
            </div>
          )}

          {(status === "removed" || status === "out_of_service") && residentId !== "" && (
            <p className="rounded-lg bg-danger-light/30 p-3 text-sm text-danger-text">
              Du kan inte markera en parkeringsplats som {status === "removed" ? "borttagen" : "avstängd"} när en boende
              är vald. Ta bort tilldelningen först.
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-11 rounded-lg border border-gray px-5 py-2.5 text-sm font-medium text-brand transition hover:bg-background">
              Avbryt
            </button>

            <button
              type="submit"
              disabled={hasInvalidAssignment || !hasValidNote || !hasValidDate}
              className="min-h-11 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary disabled:cursor-not-allowed disabled:opacity-40">
              Spara ändringar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditParking;
