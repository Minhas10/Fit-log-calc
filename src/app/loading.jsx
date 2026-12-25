const loading = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-white/10 border-t-brand" />
        <p className="text-sm text-gray-400">Loading workouts…</p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-[#15171d]"
          >
            <div className="h-48 bg-white/5" />
            <div className="space-y-3 p-5">
              <div className="h-4 w-24 rounded bg-white/10" />
              <div className="h-5 w-3/4 rounded bg-white/10" />
              <div className="h-4 w-1/2 rounded bg-white/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default loading;
