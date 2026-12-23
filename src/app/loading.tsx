export default function Loading() {
  return (
    <div className="gutter min-h-svh pt-40" role="status" aria-label="Loading">
      <div className="h-24 w-2/3 max-w-xl animate-pulse rounded-lg bg-panel" />
      <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="aspect-2/3 animate-pulse rounded-lg bg-panel" />
        ))}
      </div>
    </div>
  );
}
