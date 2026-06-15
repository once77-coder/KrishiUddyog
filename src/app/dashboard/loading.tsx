export default function DashboardLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-green-500 border-t-transparent animate-spin" />
        <p className="text-sm font-medium text-gray-400">Loading dashboard…</p>
      </div>
    </div>
  );
}
