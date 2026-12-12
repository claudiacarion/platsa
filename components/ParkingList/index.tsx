import ParkingStatus from "@/components/ParkingStatus";
import type { ParkingListProps } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen, faTrash } from "@fortawesome/free-solid-svg-icons";

type ParkingListPropsWithDelete = ParkingListProps & {
  onDelete: (space: ParkingListProps["spaces"][number]) => void;
};

const ParkingList = ({ spaces, onEdit, onDelete }: ParkingListPropsWithDelete) => {
  return (
    <div className="divide-y divide-gray md:hidden">
      {spaces.map(space => (
        <div key={space.id} className="p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="text-lg font-semibold text-brand">Plats {space.spaceNumber}</span>

            <ParkingStatus status={space.status} occupied={space.resident !== null} statusNote={space.statusNote} />
          </div>

          <div className="grid grid-cols-2 gap-3 text-md">
            <div>
              <p className="mb-1 text-text-secondary">Område</p>
              <p className="font-medium text-black">{space.area}</p>
            </div>

            <div>
              <p className="mb-1 text-text-secondary">Tilldelad till</p>
              <p className="font-medium text-black">{space.resident ?? "—"}</p>
            </div>

            <div>
              <p className="mb-1 text-text-secondary">Tilldelningsdatum</p>
              <p className="font-medium text-black">
                {space.assignmentStartDate
                  ? new Date(`${space.assignmentStartDate}T00:00:00`).toLocaleDateString("sv-SE")
                  : "—"}
              </p>
            </div>
          </div>

          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => onEdit(space)}
              aria-label={`Redigera plats ${space.spaceNumber}`}
              className="flex size-10 items-center justify-center rounded-lg text-brand transition hover:bg-primary-light/30">
              <FontAwesomeIcon icon={faPen} />
            </button>

            <button
              type="button"
              onClick={() => onDelete(space)}
              aria-label={`Ta bort plats ${space.spaceNumber}`}
              className="flex size-10 items-center justify-center rounded-lg text-danger-text transition hover:bg-danger-light/30 disabled:cursor-not-allowed disabled:opacity-40">
              <FontAwesomeIcon icon={faTrash} />
            </button>
          </div>
        </div>
      ))}

      {spaces.length === 0 && (
        <p className="px-4 py-12 text-center text-base text-text-secondary">Inga parkeringsplatser hittades.</p>
      )}
    </div>
  );
};

export default ParkingList;
