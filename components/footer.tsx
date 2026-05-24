export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row gap-3 items-center justify-between text-sm">
        <div className="font-mono text-zinc-500">
          © {new Date().getFullYear()} Ekeshwar Jhode · Built with Next.js
        </div>
        <div className="font-mono text-xs text-zinc-600">
          {/* Discipline compounds. */}
          <span className="text-iron-400/60">{"//"}</span> discipline compounds.
        </div>
      </div>
    </footer>
  );
}
