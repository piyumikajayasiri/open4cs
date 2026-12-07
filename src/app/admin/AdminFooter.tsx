export default function AdminFooter() {
  return (
    <footer className="mt-auto border-t border-[#E4DDD1] bg-[#FAF8F4]">
      <div className="flex flex-col gap-2 px-6 lg:px-8 py-5 text-xs text-[#5B6474] sm:flex-row sm:items-center sm:justify-between">
        <p className="font-medium text-[#3B4252]">Open 4Cs · CAGS Administration Console</p>

        <div className="flex items-center gap-4">
          <span>Deterministic rule-based evaluation</span>
          <span>•</span>
          <span>© {new Date().getFullYear()} Open 4Cs</span>
        </div>
      </div>
    </footer>
  );
}
