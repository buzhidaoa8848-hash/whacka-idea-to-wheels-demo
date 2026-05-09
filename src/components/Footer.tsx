export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-12">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-white/20 text-xs text-center md:text-left">
          <p>
            Built with ❤️ as a Whacka product engineering demo.
          </p>
          <p className="mt-0.5">
            适合录屏展示和投递 AI / 数据科学实习岗位。
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-white/30">
          <span>Vite + React + TS</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span>Tailwind CSS</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span>Mock Data</span>
        </div>
      </div>
    </footer>
  );
}
