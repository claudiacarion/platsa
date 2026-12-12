import Sidebar from "@/components/Sidebar";
import StatsOverview from "@/components/StatsOverview";
import AreaAvailability from "@/components/AreaAvailability";
import { getParkingSpaces } from "@/lib/supabase/queries";
import { faCar, faCarSide, faSquareParking } from "@fortawesome/free-solid-svg-icons";

const DashboardPage = async () => {
  let spaces;

  try {
    spaces = await getParkingSpaces();
  } catch {
    return (
      <div className="flex min-h-screen flex-col bg-background md:flex-row">
        <Sidebar />
        <main className="min-w-0 flex-1 px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
          <header className="mb-8">
            <h1 className="text-2xl font-semibold text-brand">Översikt</h1>
          </header>

          <div className="rounded-xl border border-danger-light bg-danger-light/20 p-5">
            <p className="font-medium text-danger-text">Kunde inte hämta parkeringsinformation.</p>
            <p className="mt-1 text-sm text-danger-text">Kontrollera anslutningen och försök igen.</p>
          </div>
        </main>
      </div>
    );
  }

  const totalSpaces = spaces.filter(space => space.status !== "removed").length;

  const occupiedSpaces = spaces.filter(space => space.status === "active" && space.residentId !== null).length;

  const availableSpaces = spaces.filter(space => space.status === "active" && space.residentId === null).length;

  const stats = [
    {
      label: "Totalt antal platser",
      value: totalSpaces,
      description: "Registrerade parkeringsplatser",
      icon: faSquareParking,
      color: "text-brand",
      background: "bg-primary-light/30",
    },
    {
      label: "Upptagna platser",
      value: occupiedSpaces,
      description: "Platser med tilldelning",
      icon: faCar,
      color: "text-danger-text",
      background: "bg-danger-light",
    },
    {
      label: "Lediga platser",
      value: availableSpaces,
      description: "Tillgängliga för tilldelning",
      icon: faCarSide,
      color: "text-success-text",
      background: "bg-success-light",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background md:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1 px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
        <header className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-brand sm:text-3xl">Översikt</h1>
          <p className="mt-2 max-w-2xl text-base text-text-secondary">
            Välkommen till Platsa. Här får du en överblick över föreningens parkeringsplatser.
          </p>
        </header>
        <StatsOverview stats={stats} />
        <AreaAvailability spaces={spaces} />
      </main>
    </div>
  );
};

export default DashboardPage;
