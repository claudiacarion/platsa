"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import type { AddParkingProps, ParkingSpace } from "@/types";

const getNextNumber = (spaces: ParkingSpace[], area: string) => {
  const usedNumbers = new Set(
    spaces
      .filter(space => space.area === area)
      .map(space => Number(space.spaceNumber))
      .filter(number => Number.isInteger(number) && number > 0),
  );

  let nextNumber = 1;

  while (usedNumbers.has(nextNumber)) {
    nextNumber++;
  }

  return String(nextNumber).padStart(3, "0");
};

const AddParking = ({ areas, spaces, onClose, onSave }: AddParkingProps) => {
  const [area, setArea] = useState(areas[0] ?? "");
  const [spaceNumber, setSpaceNumber] = useState(getNextNumber(spaces, areas[0] ?? ""));
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleAreaChange = (value: string) => {
    setArea(value);
    setSpaceNumber(getNextNumber(spaces, value));
    setSaveError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!area || !spaceNumber.trim()) return;

    setSaving(true);
    setSaveError("");

    try {
      await onSave(area, spaceNumber.trim());
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Kunde inte lägga till parkeringsplatsen.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-parking-space-title"
        className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl sm:p-7">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 id="add-parking-space-title" className="text-xl font-semibold text-brand">
              Lägg till parkeringsplats
            </h2>
            <p className="mt-1 text-sm text-text-secondary">Registrera en ny parkeringsplats.</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Stäng"
            className="flex size-10 shrink-0 items-center justify-center rounded-lg text-text-secondary transition hover:bg-background hover:text-brand disabled:opacity-40">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="parking-area" className="mb-2 block text-sm font-medium text-black">
              Område
            </label>

            <select
              id="parking-area"
              value={area}
              onChange={e => handleAreaChange(e.target.value)}
              required
              className="min-h-11 w-full rounded-lg border border-gray bg-white px-4 py-2.5 text-base text-black outline-none transition focus:border-primary">
              {areas.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="parking-number" className="mb-2 block text-sm font-medium text-black">
              Platsnummer
            </label>

            <input
              id="parking-number"
              type="text"
              value={spaceNumber}
              onChange={e => setSpaceNumber(e.target.value)}
              required
              className="min-h-11 w-full rounded-lg border border-gray bg-white px-4 py-2.5 text-base text-black outline-none transition focus:border-primary"
            />

            <p className="mt-1 text-sm text-text-secondary">
              Föreslaget nästa lediga nummer. Du kan ändra det manuellt.
            </p>
          </div>

          {saveError && (
            <p role="alert" className="rounded-lg bg-danger-light/30 p-3 text-sm text-danger-text">
              {saveError}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="min-h-11 rounded-lg border border-gray px-5 py-2.5 text-sm font-medium text-brand transition hover:bg-background disabled:opacity-40">
              Avbryt
            </button>

            <button
              type="submit"
              disabled={saving || !area || !spaceNumber.trim()}
              className="min-h-11 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary disabled:cursor-not-allowed disabled:opacity-40">
              {saving ? "Sparar..." : "Lägg till"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddParking;
