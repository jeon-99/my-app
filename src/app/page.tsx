import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Applications</h1>
          <p className="mt-2 text-gray-600">
            Keep your job applications organized in one place.
          </p>
        </div>
        <Link
          href="/add"
          className="w-fit rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          Add application
        </Link>
      </div>

      <section
        aria-label="Application list"
        className="mt-8 rounded-lg border border-dashed border-gray-300 p-8 text-center"
      >
        <h2 className="text-lg font-semibold">No applications yet</h2>
        <p className="mt-2 text-gray-600">
          Your application list will show here once you start adding entries.
        </p>
      </section>
    </main>
  );
}
