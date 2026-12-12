import type { ResidentFiltersProps } from "@/types";

const ResidentFilters = ({
  search,
  onSearchChange,
  selectedAssignment,
  onAssignmentChange,
  selectedSpaceCount,
  onSpaceCountChange,
}: ResidentFiltersProps) => {
  return (
    <div className="flex flex-col gap-4 border-b border-gray p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h2 className="text-lg font-semibold text-brand">Alla boende</h2>
      </div>

      <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
        <input
          type="search"
          aria-label="Sök boende"
          placeholder="Sök namn eller lägenhetsnummer..."
          value={search}
          onChange={event => onSearchChange(event.target.value)}
          className="min-h-11 w-full rounded-lg border border-gray bg-white px-4 py-2.5 text-base text-black outline-none transition placeholder:text-text-secondary focus:border-primary sm:min-w-0 lg:w-76"
        />

        <select
          aria-label="Filtrera efter parkeringsplats"
          value={selectedAssignment}
          onChange={event => onAssignmentChange(event.target.value)}
          className="min-h-11 w-full rounded-lg border border-gray bg-white px-4 py-2.5 text-base text-black outline-none transition focus:border-primary sm:min-w-0 lg:w-48">
          <option value="all">Alla boende</option>
          <option value="assigned">Har parkeringsplats</option>
          <option value="unassigned">Saknar parkeringsplats</option>
        </select>

        <select
          aria-label="Filtrera efter antal parkeringsplatser"
          value={selectedSpaceCount}
          onChange={event => onSpaceCountChange(event.target.value)}
          className="min-h-11 w-full rounded-lg border border-gray bg-white px-4 py-2.5 text-base text-black outline-none transition focus:border-primary sm:min-w-0 lg:w-48">
          <option value="all">Alla antal</option>
          <option value="one">En parkeringsplats</option>
          <option value="two">Två parkeringsplatser</option>
        </select>
      </div>
    </div>
  );
};

export default ResidentFilters;
