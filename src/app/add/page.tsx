export default function AddApplicationPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-10">
      <h1 className="text-3xl font-bold tracking-tight">Add application</h1>
      <p className="mt-2 text-gray-600">
        This form is a starting point. Saving applications will be added next.
      </p>

      <form className="mt-8 space-y-5">
        <div>
          <label htmlFor="company" className="mb-1 block font-medium">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="position" className="mb-1 block font-medium">
            Position
          </label>
          <input
            id="position"
            name="position"
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="status" className="mb-1 block font-medium">
            Status
          </label>
          <select
            id="status"
            name="status"
            defaultValue="Applied"
            className="w-full rounded-md border border-gray-300 px-3 py-2"
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
          </select>
        </div>

        <div>
          <label htmlFor="appliedDate" className="mb-1 block font-medium">
            Applied date
          </label>
          <input
            id="appliedDate"
            name="appliedDate"
            type="date"
            className="w-full rounded-md border border-gray-300 px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="notes" className="mb-1 block font-medium">
            Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={4}
            className="w-full rounded-md border border-gray-300 px-3 py-2"
          />
        </div>

        <button
          type="button"
          disabled
          className="cursor-not-allowed rounded-md bg-gray-300 px-4 py-2 font-medium text-gray-600"
        >
          Save application (coming next)
        </button>
      </form>
    </main>
  );
}
