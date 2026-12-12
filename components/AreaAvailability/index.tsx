import type { AreaAvailabilityProps } from "@/types";

const AreaAvailability = ({ spaces }: AreaAvailabilityProps) => {
  const areas = Array.from(new Set(spaces.map(space => space.area)));

  const areaStats = areas.map(area => {
    const areaSpaces = spaces.filter(space => space.area === area && space.status !== "removed");
    const total = areaSpaces.length;
    const occupied = areaSpaces.filter(space => space.status === "active" && space.residentId !== null).length;
    const available = areaSpaces.filter(space => space.status === "active" && space.residentId === null).length;
    const outOfService = areaSpaces.filter(space => space.status === "out_of_service").length;
    return { area, total, occupied, available, outOfService };
  });

  return (
    <section className="rounded-xl border border-gray bg-white p-5 sm:p-6 mt-8">
      <h2 className="mb-5 text-lg font-semibold text-brand">Parkeringsplatser per område</h2>

      <div className="space-y-5">
        {areaStats.map(area => {
          const occupiedPercentage = area.total > 0 ? (area.occupied / area.total) * 100 : 0;
          return (
            <div key={area.area} className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-medium text-black">{area.area}</h3>
                <span className="text-sm text-text-secondary">
                  {area.available} lediga av {area.total}
                </span>
              </div>
              <div className="flex h-2 overflow-hidden rounded-full bg-gray">
                <div className="h-full bg-success" style={{ width: `${occupiedPercentage}%` }} />
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-secondary">
                <span>{area.occupied} upptagna</span>
                <span>{area.available} lediga</span>
                <span>{area.outOfService} avstängda</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AreaAvailability;
