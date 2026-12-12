import type { ParkingStatusProps } from "@/types";

const ParkingStatus = ({ status, occupied, statusNote }: ParkingStatusProps) => {
  const statusLabel =
    status === "removed"
      ? "Borttagen"
      : status === "out_of_service"
        ? "Avstängd"
        : occupied
          ? "Upptagen"
          : "Ledig";

  const statusStyle =
    status === "removed"
      ? "bg-gray text-text-secondary"
      : status === "out_of_service"
        ? "bg-primary-light text-brand"
        : occupied
          ? "bg-danger text-white"
          : "bg-success text-white";

  return (
    <div className="flex flex-col items-start gap-1">
      <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${statusStyle}`}>
        {statusLabel}
      </span>

      {statusNote && <span className="text-xs text-text-secondary">{statusNote}</span>}
    </div>
  );
};

export default ParkingStatus;
