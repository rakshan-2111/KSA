export default function Loading() {
  return (
    <div
      className="mx-auto max-w-7xl animate-pulse px-4 py-16 sm:px-6 lg:px-8"
      aria-busy="true"
      aria-label="Loading page content"
    >
      <div className="h-8 w-44 rounded-full bg-[#E5DFD3]" />
      <div className="mt-4 h-12 w-3/4 max-w-xl rounded-2xl bg-[#E5DFD3]" />
      <div className="mt-3 h-5 w-2/3 max-w-lg rounded-xl bg-[#F3EFE6]" />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-3xl border border-[#E5DFD3] bg-white p-5"
          >
            <div className="aspect-[16/10] w-full rounded-2xl bg-[#F3EFE6]" />
            <div className="mt-4 h-6 w-3/4 rounded-lg bg-[#E5DFD3]" />
            <div className="mt-2 h-4 w-1/2 rounded-lg bg-[#F3EFE6]" />
            <div className="mt-6 flex items-center justify-between">
              <div className="h-7 w-24 rounded-lg bg-[#E5DFD3]" />
              <div className="h-10 w-28 rounded-xl bg-[#F3EFE6]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
