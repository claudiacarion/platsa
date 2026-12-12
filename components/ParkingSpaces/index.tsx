"use client";

import { useEffect, useMemo, useState } from "react";
import { getParkingSpaces, getResidents } from "@/lib/supabase/queries";
import StatsOverview from "@/components/StatsOverview";
import ParkingFilters from "@/components/ParkingFilters";
import ParkingTable from "@/components/ParkingTable";
import ParkingList from "@/components/ParkingList";
import AddParking from "@/components/AddParking";
import EditParking from "@/components/EditParking";
import DeleteParking from "@/components/DeleteParking";
import { addParking } from "@/actions/addParking-action";
import { updateParking } from "@/actions/updateParking-action";
import { deleteParking } from "@/actions/deleteParking-action";
import type { ParkingSpace, Resident } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquareParking, faCar, faCarSide, faPlus } from "@fortawesome/free-solid-svg-icons";

const ParkingSpaces = () => {
  const [spaces, setSpaces] = useState<ParkingSpace[]>([]);
  const [residents, setResidents] = useState<Resident[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [selectedSpace, setSelectedSpace] = useState<ParkingSpace | null>(null);
  const [selectedArea, setSelectedArea] = useState("Alla områden");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [saving, setSaving] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [spaceToDelete, setSpaceToDelete] = useState<ParkingSpace | null>(null);
  const [selectedStatus, setSelectedStatus] = useState("all");

  const pageSize = 25;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [parkingData, residentData] = await Promise.all([getParkingSpaces(), getResidents()]);
        setSpaces(parkingData);
        setResidents(residentData);
      } catch (error) {
        console.error("Error fetching parking data:", error);
        setLoadError("Kunde inte hämta information. Försök igen.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const areas = useMemo(() => [...new Set(spaces.map(space => space.area))], [spaces]);
  const filteredSpaces = useMemo(() => {
    return spaces.filter(space => {
      const matchesArea = selectedArea === "Alla områden" || space.area === selectedArea;

      const searchTerm = search.toLowerCase().trim();
      const matchesSearch =
        space.spaceNumber.toLowerCase().includes(searchTerm) ||
        space.area.toLowerCase().includes(searchTerm) ||
        (space.resident?.toLowerCase().includes(searchTerm) ?? false);

      const matchesStatus =
        selectedStatus === "all" ||
        (selectedStatus === "available" && space.status === "active" && space.residentId === null) ||
        (selectedStatus === "occupied" && space.status === "active" && space.residentId !== null) ||
        (selectedStatus === "out_of_service" && space.status === "out_of_service") ||
        (selectedStatus === "removed" && space.status === "removed");

      return matchesArea && matchesSearch && matchesStatus;
    });
  }, [spaces, selectedArea, search, selectedStatus]);

  const totalPages = Math.max(1, Math.ceil(filteredSpaces.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedSpaces = filteredSpaces.slice((safeCurrentPage - 1) * pageSize, safeCurrentPage * pageSize);
  const totalSpaces = spaces.filter(space => space.status !== "removed").length;
  const occupiedSpaces = spaces.filter(space => space.status === "active" && space.resident !== null).length;
  const availableSpaces = spaces.filter(space => space.status === "active" && space.resident === null).length;

  const stats = [
    {
      label: "Totalt antal platser",
      value: totalSpaces,
      description: "Platser som ingår i anläggningen",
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

  const handleEdit = (space: ParkingSpace) => {
    setSaveError("");
    setSelectedSpace(space);
  };

  const handleClose = () => {
    if (!saving) {
      setSelectedSpace(null);
      setSaveError("");
    }
  };

  const handleSave = async (
    status: ParkingSpace["status"],
    statusNote: string | null,
    residentId: string | null,
    assignmentStartDate: string | null,
  ) => {
    if (!selectedSpace || saving) return;

    setSaving(true);
    setSaveError("");

    try {
      const result = await updateParking({
        id: selectedSpace.id,
        status,
        statusNote,
        residentId,
        assignmentStartDate,
      });

      if (!result.success) {
        setSaveError(result.error ?? "Kunde inte uppdatera parkeringsplatsen.");
        return;
      }

      const assignedResident = residents.find(resident => resident.id === residentId);

      setSpaces(currentSpaces =>
        currentSpaces.map(space =>
          space.id === selectedSpace.id
            ? {
                ...space,
                status,
                statusNote,
                residentId,
                assignmentStartDate,
                resident: assignedResident?.name ?? null,
              }
            : space,
        ),
      );

      setSelectedSpace(null);
    } catch (error) {
      console.error("Error updating parking space:", error);
      setSaveError("Ett fel uppstod. Försök igen.");
    } finally {
      setSaving(false);
    }
  };

  const handleAddParkingSpace = async (area: string, spaceNumber: string) => {
    const result = await addParking({ area, spaceNumber });
    if (!result.success) {
      throw new Error(result.error);
    }
    const updatedSpaces = await getParkingSpaces();
    setSpaces(updatedSpaces);
    setShowAddModal(false);
  };

  const handleDeleteParking = async () => {
    if (!spaceToDelete) return;
    setSaving(true);
    setSaveError("");
    try {
      const result = await deleteParking(spaceToDelete.id);
      if (result.error) {
        setSaveError(result.error);
        return;
      }
      setSpaces(currentSpaces => currentSpaces.filter(space => space.id !== spaceToDelete.id));
      setSpaceToDelete(null);
    } catch {
      setSaveError("Kunde inte ta bort parkeringsplatsen. Försök igen.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-brand sm:text-3xl">Parkeringsplatser</h1>
          <p className="mt-2 text-base text-text-secondary">Se och hantera alla registrerade parkeringsplatser.</p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg bg-brand px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary sm:self-auto">
          <FontAwesomeIcon icon={faPlus} />
          Lägg till plats
        </button>
      </header>
      <section className="mb-8">
        <StatsOverview stats={stats} />
      </section>
      <section className="overflow-hidden rounded-xl border border-gray bg-white shadow-sm">
        <ParkingFilters
          search={search}
          onSearchChange={value => {
            setSearch(value);
            setCurrentPage(1);
          }}
          selectedArea={selectedArea}
          onAreaChange={value => {
            setSelectedArea(value);
            setCurrentPage(1);
          }}
          areas={areas}
          selectedStatus={selectedStatus}
          onStatusChange={value => {
            setSelectedStatus(value);
            setCurrentPage(1);
          }}
        />

        <div className="border-b border-gray px-4 py-3 sm:px-5">
          <p className="text-sm text-text-secondary">{filteredSpaces.length} platser visas</p>
        </div>

        {loading && <p className="px-5 py-12 text-center text-sm text-text-secondary">Hämtar parkeringsplatser...</p>}

        {loadError && <p className="px-5 py-4 text-sm text-danger-text">{loadError}</p>}

        {!loading && !loadError && (
          <>
            <ParkingTable spaces={paginatedSpaces} onEdit={handleEdit} onDelete={setSpaceToDelete} />
            <ParkingList spaces={paginatedSpaces} onEdit={handleEdit} onDelete={setSpaceToDelete} />
          </>
        )}

        <div className="flex flex-col gap-4 border-t border-gray px-4 py-4 sm:px-5 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-text-secondary">
            Visar {filteredSpaces.length === 0 ? 0 : (safeCurrentPage - 1) * pageSize + 1}–
            {Math.min(safeCurrentPage * pageSize, filteredSpaces.length)} av {filteredSpaces.length} platser
          </p>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <button
              onClick={() => setCurrentPage(page => Math.max(1, page - 1))}
              disabled={safeCurrentPage === 1}
              className="min-h-11 rounded-lg border border-gray px-4 py-2 text-sm font-medium text-brand transition hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-40">
              Föregående
            </button>

            <div className="flex items-center gap-2 whitespace-nowrap text-sm text-text-secondary">
              <label htmlFor="page-number">Sida</label>
              <input
                id="page-number"
                type="number"
                min={1}
                max={totalPages}
                value={currentPage}
                onChange={event => {
                  const value = Number(event.target.value);

                  if (value >= 1 && value <= totalPages) {
                    setCurrentPage(value);
                  }
                }}
                className="h-10 w-16 rounded-lg border border-gray text-center text-brand outline-none focus:border-primary"
              />
              <span>av {totalPages}</span>
            </div>

            <button
              onClick={() => setCurrentPage(page => Math.min(totalPages, page + 1))}
              disabled={safeCurrentPage === totalPages || filteredSpaces.length === 0}
              className="min-h-11 rounded-lg border border-gray px-4 py-2 text-sm font-medium text-brand transition hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-40">
              Nästa
            </button>
          </div>
        </div>
      </section>
      {selectedSpace && (
        <EditParking space={selectedSpace} residents={residents} onClose={handleClose} onSave={handleSave} />
      )}
      {showAddModal && (
        <AddParking
          areas={areas}
          spaces={spaces}
          onClose={() => setShowAddModal(false)}
          onSave={handleAddParkingSpace}
        />
      )}
      {saveError && (
        <p role="alert" className="mt-4 text-sm text-danger-text">
          {saveError}
        </p>
      )}
      {spaceToDelete && (
        <DeleteParking
          space={spaceToDelete}
          saveError={saveError}
          saving={saving}
          onClose={() => {
            setSpaceToDelete(null);
            setSaveError("");
          }}
          onDelete={handleDeleteParking}
        />
      )}
    </div>
  );
};

export default ParkingSpaces;
