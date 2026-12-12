import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Stat } from '@/types';

const StatsCard = ({
  label,
  value,
  description,
  icon,
  color,
  background,
}: Stat) => {
  return (
    <div className="rounded-xl border border-gray bg-white p-5">
      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-lg ${background} ${color}`}>
        <FontAwesomeIcon icon={icon} className="text-lg" />
      </div>
      <p className="text-lg text-text-secondary">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-brand">{value}</p>
      <p className="mt-1 text-md text-text-secondary">{description}</p>
    </div>
  );
};

export default StatsCard;
