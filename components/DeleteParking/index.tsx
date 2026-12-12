import type { ParkingSpace } from "@/types";

type DeleteParkingProps = {
  space: ParkingSpace;
  saveError: string;
  saving: boolean;
  onClose: () => void;
  onDelete: () => void;
};

const DeleteParking = ({ space, saveError, saving, onClose, onDelete }: DeleteParkingProps) => {
  const isAssigned = space.residentId !== null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-brand">Ta bort parkeringsplats</h2>

        <p className="mt-3 text-sm text-text-secondary">
          Är du säker på att du vill ta bort plats {space.spaceNumber} i {space.area}?
        </p>

        {isAssigned && (
          <p className="mt-3 rounded-lg bg-danger-light p-3 text-sm text-danger-text">
            Parkeringsplatsen är tilldelad en boende och kan därför inte tas bort. Ta bort tilldelningen först.
          </p>
        )}

        {!isAssigned && <p className="mt-3 text-sm text-text-secondary">Åtgärden kan inte ångras.</p>}

        {saveError && (
          <p role="alert" className="mt-3 text-sm text-danger-text">
            {saveError}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg px-4 py-2 text-sm font-medium text-text-secondary hover:bg-background disabled:opacity-50">
            Avbryt
          </button>

          <button
            type="button"
            onClick={onDelete}
            disabled={saving || isAssigned}
            className="rounded-lg bg-danger px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50">
            {saving ? "Tar bort..." : "Ta bort"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteParking;
