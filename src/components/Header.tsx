export default function Header() {
  return (
    <header className="border-b border-white/10 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
            W
          </div>
          <div>
            <h1 className="text-white font-semibold text-lg leading-tight">Whacka</h1>
            <p className="text-white/40 text-xs">Idea → Wheels Copilot</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-white/30">产品工程助手</span>
          <div className="h-5 w-px bg-white/10" />
          <a
            href="#presets"
            className="text-white/50 hover:text-white/80 transition-colors"
          >
            预置案例
          </a>
        </div>
      </div>
    </header>
  );
}
