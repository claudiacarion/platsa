import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen, faTrash } from "@fortawesome/free-solid-svg-icons";
import ParkingStatus from "@/components/ParkingStatus";
import type { ParkingTableProps } from "@/types";

const ParkingTable = ({ spaces, onEdit, onDelete }: ParkingTableProps) => {
  return (
    <div className="hidden md:block">
      <table className="w-full text-left text-md table-fixed">
        <colgroup>
          <col className="w-[12%]" />
          <col className="w-[18%]" />
          <col className="w-[16%]" />
          <col className="w-[18%]" />
          <col className="w-[14%]" />
          <col className="w-[22%]" />
        </colgroup>
        <thead className="bg-background text-xs font-semibold uppercase tracking-wide text-text-secondary">
          <tr>
            <th className="px-5 py-4">Platsnummer</th>
            <th className="px-5 py-4 truncate">Område</th>
            <th className="px-5 py-4 truncate">Tilldelad till</th>
            <th className="px-6 py-3">Tilldelningsdatum</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Åtgärder</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray">
          {spaces.map(space => (
            <tr key={space.id} className="transition-colors hover:bg-background">
              <td className="px-5 py-4 font-semibold text-black">{space.spaceNumber}</td>
              <td className="px-5 py-4 text-text-secondary">{space.area}</td>
              <td className="px-5 py-4 text-text-secondary">{space.resident ?? "—"}</td>
              <td className="px-6 py-4 text-text-secondary">
                {space.assignmentStartDate
                  ? new Date(`${space.assignmentStartDate}T00:00:00`).toLocaleDateString("sv-SE")
                  : "—"}
              </td>
              <td className="px-5 py-4">
                <ParkingStatus
                  status={space.status}
                  occupied={space.residentId !== null}
                  statusNote={space.statusNote}
                />
              </td>
              <td className="px-5 py-4 text-right">
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => onEdit(space)}
                    className="whitespace-nowrap inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-brand transition hover:bg-primary-light/30">
                    <FontAwesomeIcon icon={faPen} />
                    Redigera
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(space)}
                    className="whitespace-nowrap inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-danger-text transition hover:bg-danger-light/30 disabled:cursor-not-allowed disabled:opacity-40">
                    <FontAwesomeIcon icon={faTrash} />
                    Ta bort
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {spaces.length === 0 && (
            <tr>
              <td colSpan={6} className="px-5 py-12 text-center text-base text-text-secondary">
                Inga parkeringsplatser hittades.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ParkingTable;
