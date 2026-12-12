import Sidebar from "@/components/Sidebar";
import ParkingSpaces from "@/components/ParkingSpaces";

const ParkingPage = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background md:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1 px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
        <ParkingSpaces />
      </main>
    </div>
  );
};

export default ParkingPage;