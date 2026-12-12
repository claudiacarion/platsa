
import type { FormEvent } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

type EditResidentProps = {
  name: string;
  apartmentNumber: string;
  saveError: string;
  setName: (value: string) => void;
  setApartmentNumber: (value: string) => void;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

const EditResident = ({
  name,
  apartmentNumber,
  saveError,
  setName,
  setApartmentNumber,
  onClose,
  onSubmit,
}: EditResidentProps) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-brand">Redigera boende</h2>

        <button
          type="button"
          onClick={onClose}
          aria-label="Stäng"
          className="text-text-secondary hover:text-brand"
        >
          <FontAwesomeIcon icon={faXmark} className="text-xl" />
        </button>
      </div>

      <form onSubmit={onSubmit}>
        <div className="space-y-4">
          <div>
            <label htmlFor="resident-name" className="mb-2 block text-sm font-medium text-brand">
              Namn
            </label>
            <input
              id="resident-name"
              type="text"
              value={name}
              onChange={event => setName(event.target.value)}
              required
              className="w-full rounded-lg border border-gray px-3 py-2 text-brand outline-none focus:border-primary"
              placeholder="För- och efternamn"
            />
          </div>

          <div>
            <label htmlFor="resident-apartment" className="mb-2 block text-sm font-medium text-brand">
              Lägenhetsnummer
            </label>
            <input
              id="resident-apartment"
              type="text"
              value={apartmentNumber}
              onChange={event => setApartmentNumber(event.target.value)}
              required
              className="w-full rounded-lg border border-gray px-3 py-2 text-brand outline-none focus:border-primary"
              placeholder="Lägenhetsnummer"
            />
          </div>
        </div>

        {saveError && <p className="mt-3 text-sm text-danger-text">{saveError}</p>}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray px-4 py-2 text-sm text-brand hover:bg-background"
          >
            Avbryt
          </button>

          <button
            type="submit"
            className="rounded-lg bg-brand px-4 py-2 text-sm text-white hover:bg-primary"
          >
            Spara ändringar
          </button>
        </div>
      </form>
    </div>
  </div>
);

export default EditResident;
