function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-8 drop-shadow-2xl">
          🎉 TAILWIND WORKS!
        </h1>
        <p className="text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed mb-12">
          Vite + React + TypeScript + Tailwind CSS + Framer Motion
        </p>
        <div className="inline-flex gap-4 p-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50">
          <span className="px-6 py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-all duration-200 cursor-pointer">
            Primary Button
          </span>
          <span className="px-6 py-3 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-yellow-600 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl">
            Secondary Button
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;
