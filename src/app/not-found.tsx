import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F3F6F0] text-[#0F2E12]">
      <header className="border-b border-[#1D461E] bg-[#0F2E12] text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="text-lg font-bold tracking-[0.12em] text-white">
              PSYCH
            </span>
            <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#B5C99A]">
              College of Arts &amp; Sciences
            </span>
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-[#ddead1] bg-white p-8 text-center shadow-card">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ddead1] font-serif text-xl font-bold text-[#245A1F]">
            404
          </span>
          <h1 className="mt-5 font-serif text-2xl sm:text-3xl font-bold text-[#0F2E12]">
            Page Not Found
          </h1>
          <div className="mx-auto my-3.5 h-1 w-12 rounded-full bg-[#3F7A2E]" />
          <p className="text-sm leading-relaxed text-[#4b6043]">
            The page you requested does not exist or is not available.
          </p>
          <div className="mt-7">
            <Link
              href="/"
              className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center rounded-full bg-[#245A1F] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3F7A2E]"
            >
              ← Return to Dashboard
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
