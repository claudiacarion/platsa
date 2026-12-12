import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen, faTrash } from "@fortawesome/free-solid-svg-icons";
import type { Resident } from "@/types";

type ResidentTableProps = {
  residents: Resident[];
  onEdit: (resident: Resident) => void;
  onDelete: (resident: Resident) => void;
};

const ResidentTable = ({ residents, onEdit, onDelete }: ResidentTableProps) => {
  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full text-left text-md">
        <thead className="bg-background text-xs font-semibold uppercase tracking-wide text-text-secondary">
          <tr>
            <th className="px-5 py-4">Namn</th>
            <th className="px-5 py-4">Lägenhetsnummer</th>
            <th className="px-5 py-4">Parkeringsplats 1</th>
            <th className="px-5 py-4">Parkeringsplats 2</th>
            <th className="px-5 py-4 text-right">Åtgärder</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray">
          {residents.map(resident => (
            <tr key={resident.id} className="transition-colors hover:bg-background">
              <td className="px-5 py-4 font-semibold text-black">{resident.name}</td>
              <td className="px-5 py-4 text-text-secondary">{resident.apartmentNumber}</td>
              <td className="px-5 py-4 text-text-secondary">{resident.parkingSpaces[0] ?? "—"}</td>
              <td className="px-5 py-4 text-text-secondary">{resident.parkingSpaces[1] ?? "—"}</td>
              <td className="px-5 py-4 text-right">
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => onEdit(resident)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-brand transition hover:bg-primary-light/30">
                    <FontAwesomeIcon icon={faPen} />
                    Redigera
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(resident)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-danger-text transition hover:bg-danger-light/30">
                    <FontAwesomeIcon icon={faTrash} />
                    Ta bort
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {residents.length === 0 && (
            <tr>
              <td colSpan={5} className="px-5 py-12 text-center text-base text-text-secondary">
                Inga boende hittades.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ResidentTable;
