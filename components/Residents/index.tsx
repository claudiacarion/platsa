"use client";

import { useMemo, useState, useEffect } from "react";
import StatsOverview from "@/components/StatsOverview";
import ResidentTable from "@/components/ResidentTable";
import ResidentList from "@/components/ResidentList";
import AddResident from "@/components/AddResident";
import EditResident from "@/components/EditResident";
import DeleteResident from "@/components/DeleteResident";
import ResidentFilters from "@/components/ResidentFilters";
import { getResidents } from "@/lib/supabase/queries";
import { addResident } from "@/actions/addResident-action";
import { updateResident } from "@/actions/updateResident-action";
import { deleteResident } from "@/actions/deleteResident-action";
import type { Resident, ModalMode } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUsers, faCar, faCarSide, faPlus } from "@fortawesome/free-solid-svg-icons";

const Residents = () => {
  const [residents, setResidents] = useState<Resident[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedResident, setSelectedResident] = useState<Resident | null>(null);
  const [name, setName] = useState("");
  const [apartmentNumber, setApartmentNumber] = useState("");
  const [selectedAssignment, setSelectedAssignment] = useState("all");
  const [selectedSpaceCount, setSelectedSpaceCount] = useState("all");

  const pageSize = 10;

  const filteredResidents = useMemo(() => {
    const searchTerm = search.toLowerCase().trim();

    return residents.filter(resident => {
      const matchesSearch =
        resident.name.toLowerCase().includes(searchTerm) || resident.apartmentNumber.toLowerCase().includes(searchTerm);

      const spaceCount = resident.parkingSpaces.length;

      const matchesAssignment =
        selectedAssignment === "all" ||
        (selectedAssignment === "assigned" && spaceCount > 0) ||
        (selectedAssignment === "unassigned" && spaceCount === 0);

      const matchesSpaceCount =
        selectedSpaceCount === "all" ||
        (selectedSpaceCount === "one" && spaceCount === 1) ||
        (selectedSpaceCount === "two" && spaceCount === 2);

      return matchesSearch && matchesAssignment && matchesSpaceCount;
    });
  }, [residents, search, selectedAssignment, selectedSpaceCount]);

  const totalPages = Math.max(1, Math.ceil(filteredResidents.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedResidents = filteredResidents.slice((safeCurrentPage - 1) * pageSize, safeCurrentPage * pageSize);
  const totalResidents = residents.length;
  const totalAssignments = residents.reduce((total, resident) => total + resident.parkingSpaces.length, 0);
  const residentsWithMultipleSpaces = residents.filter(resident => resident.parkingSpaces.length > 1).length;

  const stats = [
    {
      label: "Totalt antal boende",
      value: totalResidents,
      description: "Registrerade boende",
      icon: faUsers,
      color: "text-brand",
      background: "bg-primary-light/30",
    },
    {
      label: "Upptagna platser",
      value: totalAssignments,
      description: "Parkeringsplatser med tilldelning",
      icon: faCar,
      color: "text-success-text",
      background: "bg-success-light",
    },
    {
      label: "Flera parkeringsplatser",
      value: residentsWithMultipleSpaces,
      description: "Boende med mer än en plats",
      icon: faCarSide,
      color: "text-danger-text",
      background: "bg-danger-light",
    },
  ];

  const openAddModal = () => {
    setSelectedResident(null);
    setName("");
    setApartmentNumber("");
    setModalMode("add");
    setSaveError("");
  };

  const openEditModal = (resident: Resident) => {
    setSelectedResident(resident);
    setName(resident.name);
    setApartmentNumber(resident.apartmentNumber);
    setModalMode("edit");
    setSaveError("");
  };

  const openDeleteModal = (resident: Resident) => {
    setSelectedResident(resident);
    setModalMode("delete");
    setSaveError("");
  };

  const closeModal = () => {
    setModalMode(null);
    setSelectedResident(null);
    setName("");
    setApartmentNumber("");
    setSaveError("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !apartmentNumber.trim()) return;
    setSaveError("");
    try {
      if (modalMode === "add") {
        const result = await addResident({
          name,
          apartmentNumber,
        });
        if (result.error !== undefined) {
          setSaveError(result.error);
          return;
        }
        setResidents(previous => [...previous, result.data]);
      }
      if (modalMode === "edit" && selectedResident) {
        const result = await updateResident(selectedResident.id, {
          name,
          apartmentNumber,
        });
        if (result.error !== undefined) {
          setSaveError(result.error);
          return;
        }
        setResidents(previous =>
          previous.map(resident => (resident.id === selectedResident.id ? result.data : resident)),
        );
      }
      setCurrentPage(1);
      closeModal();
    } catch (error) {
      console.error("Error saving resident:", error);
      setSaveError("Ett fel uppstod. Försök igen.");
    }
  };

  const handleDelete = async () => {
    if (!selectedResident || selectedResident.parkingSpaces.length > 0) return;
    setSaveError("");
    try {
      const result = await deleteResident(selectedResident.id);
      if (result.error) {
        setSaveError(result.error);
        return;
      }
      setResidents(previous => previous.filter(resident => resident.id !== selectedResident.id));
      closeModal();
    } catch (error) {
      console.error("Error deleting resident:", error);
      setSaveError("Ett fel uppstod. Försök igen.");
    }
  };

  useEffect(() => {
    const fetchResidents = async () => {
      try {
        const data = await getResidents();
        setResidents(data);
      } catch (error) {
        console.error("Error fetching residents:", error);
        setLoadError("Kunde inte hämta boende. Kontrollera anslutningen och försök igen.");
      } finally {
        setLoading(false);
      }
    };
    fetchResidents();
  }, []);

  return (
    <div>
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-brand sm:text-3xl">Boende</h1>
          <p className="mt-2 text-base text-text-secondary">Se och hantera boende som hyr en parkeringsplats.</p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg bg-brand px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary sm:self-auto">
          <FontAwesomeIcon icon={faPlus} />
          Lägg till boende
        </button>
      </header>
      <section className="mb-8">
        <StatsOverview stats={stats} />
      </section>
      <section className="overflow-hidden rounded-xl border border-gray bg-white shadow-sm">
        <ResidentFilters
          search={search}
          onSearchChange={value => {
            setSearch(value);
            setCurrentPage(1);
          }}
          selectedAssignment={selectedAssignment}
          onAssignmentChange={value => {
            setSelectedAssignment(value);
            setCurrentPage(1);
          }}
          selectedSpaceCount={selectedSpaceCount}
          onSpaceCountChange={value => {
            setSelectedSpaceCount(value);
            setCurrentPage(1);
          }}
        />

        <div className="border-b border-gray px-4 py-3 sm:px-5">
          <p className="text-sm text-text-secondary">{filteredResidents.length} boende visas</p>
        </div>

        {loading && <p className="px-5 py-12 text-center text-sm text-text-secondary">Hämtar boende...</p>}
        {loadError && <p className="px-5 py-4 text-sm text-danger-text">{loadError}</p>}
        {!loading && !loadError && (
          <>
            <ResidentTable residents={paginatedResidents} onEdit={openEditModal} onDelete={openDeleteModal} />
            <ResidentList residents={paginatedResidents} onEdit={openEditModal} onDelete={openDeleteModal} />
            {filteredResidents.length === 0 && (
              <p className="px-4 py-12 text-center text-base text-text-secondary">Inga boende hittades.</p>
            )}
          </>
        )}

        <div className="flex flex-col gap-4 border-t border-gray px-4 py-4 sm:px-5 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-text-secondary">
            Visar {filteredResidents.length === 0 ? 0 : (safeCurrentPage - 1) * pageSize + 1}–
            {Math.min(safeCurrentPage * pageSize, filteredResidents.length)} av {filteredResidents.length} boende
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
              disabled={safeCurrentPage === totalPages || filteredResidents.length === 0}
              className="min-h-11 rounded-lg border border-gray px-4 py-2 text-sm font-medium text-brand transition hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-40">
              Nästa
            </button>
          </div>
        </div>
      </section>
      {modalMode === "add" && (
        <AddResident
          name={name}
          apartmentNumber={apartmentNumber}
          saveError={saveError}
          setName={setName}
          setApartmentNumber={setApartmentNumber}
          onClose={closeModal}
          onSubmit={handleSubmit}
        />
      )}
      {modalMode === "edit" && (
        <EditResident
          name={name}
          apartmentNumber={apartmentNumber}
          saveError={saveError}
          setName={setName}
          setApartmentNumber={setApartmentNumber}
          onClose={closeModal}
          onSubmit={handleSubmit}
        />
      )}
      {modalMode === "delete" && selectedResident && (
        <DeleteResident
          resident={selectedResident}
          saveError={saveError}
          onClose={closeModal}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default Residents;
