import type { ParkingFiltersProps } from "@/types";

const ParkingFilters = ({
  search,
  onSearchChange,
  selectedArea,
  onAreaChange,
  areas,
  selectedStatus,
  onStatusChange,
}: ParkingFiltersProps) => {
  return (
    <div className="flex flex-col gap-4 border-b border-gray p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h2 className="text-lg font-semibold text-brand">Parkeringsplatser</h2>
      </div>

      <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
        <input
          type="search"
          aria-label="Sök parkeringsplats eller boende"
          placeholder="Sök plats eller boende..."
          value={search}
          onChange={event => onSearchChange(event.target.value)}
          className="min-h-11 w-full rounded-lg border border-gray bg-white px-4 py-2.5 text-base text-black outline-none transition placeholder:text-text-secondary focus:border-primary sm:min-w-0 lg:w-64"
        />

        <select
          aria-label="Filtrera efter område"
          value={selectedArea}
          onChange={event => onAreaChange(event.target.value)}
          className="min-h-11 w-full rounded-lg border border-gray bg-white px-4 py-2.5 text-base text-black outline-none transition focus:border-primary sm:min-w-0 lg:w-56">
          <option value="Alla områden">Alla områden</option>
          {areas.map(area => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>

        <select
          aria-label="Filtrera efter status"
          value={selectedStatus}
          onChange={event => onStatusChange(event.target.value)}
          className="min-h-11 w-full rounded-lg border border-gray bg-white px-4 py-2.5 text-base text-black outline-none transition focus:border-primary sm:min-w-0 lg:w-48">
          <option value="all">Alla statusar</option>
          <option value="available">Lediga</option>
          <option value="occupied">Upptagna</option>
          <option value="out_of_service">Avstängda</option>
          <option value="removed">Borttagna</option>
        </select>
      </div>
    </div>
  );
};

export default ParkingFilters;
