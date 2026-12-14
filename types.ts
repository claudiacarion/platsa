export type ParkingSpace = {
  id: string;
  spaceNumber: string;
  area: string;
  resident: string | null;
  residentId: string | null;
  status: "active" | "out_of_service" | "removed";
  statusNote: string | null;
  assignmentStartDate: string | null;
};

export type Resident = {
  id: string;
  name: string;
  apartmentNumber: string;
  parkingSpaces: string[];
};

export type ModalMode = "add" | "edit" | "delete" | null;

import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

export type Stat = {
  label: string;
  value: number | string;
  description: string;
  icon: IconDefinition;
  color: string;
  background: string;
};

export type StatsOverviewProps = {
  stats: Stat[];
};

export type ParkingListProps = {
  spaces: ParkingSpace[];
  onEdit: (space: ParkingSpace) => void;
};

export type ParkingListPropsWithDelete = ParkingListProps & {
  onDelete: (space: ParkingListProps["spaces"][number]) => void;
};

export type ParkingStatusProps = {
  status: ParkingSpace["status"];
  occupied: boolean;
  statusNote: string | null;
};

export type ParkingFiltersProps = {
  search: string;
  onSearchChange: (value: string) => void;
  selectedArea: string;
  onAreaChange: (value: string) => void;
  areas: string[];
  selectedStatus: string;
  onStatusChange: (value: string) => void;
};

export type EditParkingProps = {
  space: ParkingSpace;
  residents: Resident[];
  onClose: () => void;
  onSave: (
    status: ParkingSpace["status"],
    statusNote: string | null,
    residentId: string | null,
    assignmentStartDate: string | null,
  ) => void;
};

export type UpdateParkingInput = {
  id: string;
  status: ParkingSpace["status"];
  statusNote: string | null;
  residentId: string | null;
  assignmentStartDate: string | null;
};

export type AddParkingSpaceInput = {
  area: string;
  spaceNumber: string;
};

export type AddParkingProps = {
  areas: string[];
  spaces: ParkingSpace[];
  onClose: () => void;
  onSave: (area: string, spaceNumber: string) => Promise<void>;
};

export type ResidentListProps = {
  residents: Resident[];
  onEdit: (resident: Resident) => void;
  onDelete: (resident: Resident) => void;
};

import type { FormEvent } from "react";

export type ResidentModalProps = {
  mode: "add" | "edit" | "delete";
  selectedResident: Resident | null;
  name: string;
  apartmentNumber: string;
  saveError: string;
  setName: (value: string) => void;
  setApartmentNumber: (value: string) => void;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onDelete: () => void;
};

export type AreaAvailabilityProps = {
  spaces: ParkingSpace[];
};

export type ResidentFiltersProps = {
  search: string;
  onSearchChange: (value: string) => void;
  selectedAssignment: string;
  onAssignmentChange: (value: string) => void;
  selectedSpaceCount: string;
  onSpaceCountChange: (value: string) => void;
};

export type ParkingTableProps = {
  spaces: ParkingSpace[];
  onEdit: (space: ParkingSpace) => void;
  onDelete: (space: ParkingSpace) => void;
};

export type AddResidentProps = {
  name: string;
  apartmentNumber: string;
  saveError: string;
  setName: (value: string) => void;
  setApartmentNumber: (value: string) => void;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export type DeleteParkingProps = {
  space: ParkingSpace;
  saveError: string;
  saving: boolean;
  onClose: () => void;
  onDelete: () => void;
};

export type DeleteResidentProps = {
  resident: Resident;
  saveError: string;
  onClose: () => void;
  onDelete: () => void;
};

export type EditResidentProps = {
  name: string;
  apartmentNumber: string;
  saveError: string;
  setName: (value: string) => void;
  setApartmentNumber: (value: string) => void;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export type ResidentTableProps = {
  residents: Resident[];
  onEdit: (resident: Resident) => void;
  onDelete: (resident: Resident) => void;
};