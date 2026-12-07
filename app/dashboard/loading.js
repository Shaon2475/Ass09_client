// shown while any dashboard route is loading
export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <div className="skeleton h-32 w-full" />
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 4 }, (_, i) => <div key={i} className="skeleton h-24" />)}
      </div>
      <div className="skeleton h-64 w-full" />
    </div>
  );
}
