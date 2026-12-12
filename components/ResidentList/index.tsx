import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen, faTrash } from "@fortawesome/free-solid-svg-icons";
import type { ResidentListProps } from "@/types";

const ResidentList = ({ residents, onEdit, onDelete }: ResidentListProps) => {
  return (
    <div className="divide-y divide-gray md:hidden">
      {residents.map(resident => (
        <div key={resident.id} className="p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-lg font-semibold text-brand">{resident.name}</p>
              <p className="mt-1 text-sm text-text-secondary">Lägenhet {resident.apartmentNumber}</p>
            </div>

            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => onEdit(resident)}
                aria-label={`Redigera ${resident.name}`}
                className="flex size-10 items-center justify-center rounded-lg text-brand transition hover:bg-primary-light/30">
                <FontAwesomeIcon icon={faPen} />
              </button>

              <button
                type="button"
                onClick={() => onDelete(resident)}
                aria-label={`Ta bort ${resident.name}`}
                className="flex size-10 items-center justify-center rounded-lg text-danger-text transition hover:bg-danger-light/30">
                <FontAwesomeIcon icon={faTrash} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-md">
            <div>
              <p className="mb-1 text-text-secondary">Parkeringsplats 1</p>
              <p className="font-medium text-black">{resident.parkingSpaces[0] ?? "—"}</p>
            </div>

            <div>
              <p className="mb-1 text-text-secondary">Parkeringsplats 2</p>
              <p className="font-medium text-black">{resident.parkingSpaces[1] ?? "—"}</p>
            </div>
          </div>
        </div>
      ))}

      {residents.length === 0 && (
        <p className="px-4 py-12 text-center text-base text-text-secondary">Inga boende hittades.</p>
      )}
    </div>
  );
};

export default ResidentList;
