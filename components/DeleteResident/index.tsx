import type { Resident } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

type DeleteResidentProps = {
  resident: Resident;
  saveError: string;
  onClose: () => void;
  onDelete: () => void;
};

const DeleteResident = ({ resident, saveError, onClose, onDelete }: DeleteResidentProps) => {
  const hasParkingSpaces = resident.parkingSpaces.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-brand">Ta bort boende</h2>

          <button type="button" onClick={onClose} aria-label="Stäng" className="text-text-secondary hover:text-brand">
            <FontAwesomeIcon icon={faXmark} className="text-xl" />
          </button>
        </div>

        <p className="text-text-secondary">
          Är du säker på att du vill ta bort <span className="font-semibold text-brand">{resident.name}</span>?
        </p>

        {hasParkingSpaces && (
          <p className="mt-3 rounded-lg bg-danger-light p-3 text-sm text-danger-text">
            Den här personen har tilldelade parkeringsplatser och kan därför inte tas bort. Ta bort tilldelningarna
            först.
          </p>
        )}

        {saveError && <p className="mt-3 text-sm text-danger-text">{saveError}</p>}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray px-4 py-2 text-sm text-brand hover:bg-background">
            Avbryt
          </button>

          <button
            type="button"
            onClick={onDelete}
            disabled={hasParkingSpaces}
            className="rounded-lg bg-danger px-4 py-2 text-sm text-white hover:bg-danger-text disabled:cursor-not-allowed disabled:opacity-50">
            Ta bort
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteResident;
