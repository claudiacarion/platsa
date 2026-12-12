import StatsCard from "@/components/StatsCard";
import type { StatsOverviewProps } from "@/types";

const StatsOverview = ({ stats }: StatsOverviewProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map(stat => (
        <StatsCard key={stat.label} {...stat} />
      ))}
    </div>
  );
};

export default StatsOverview;
