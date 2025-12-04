function Hero() {
  return (
    <section id="inicio" className="pt-32 md:pt-40 pb-20 px-4 md:px-6">
      <div className="container mx-auto max-w-5xl">
        {/* Badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center space-x-2 bg-slate-800/50 backdrop-blur-sm px-4 py-2 rounded-full border border-cyan-500/20">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <span className="text-slate-300 text-xs md:text-sm">Desenvolvimento Mobile & Web</span>
          </div>
        </div>

        {/* Main Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight px-4">
            <span className="text-white">Construímos o </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
              futuro digital
            </span>
            <br />
            <span className="text-white">da sua empresa</span>
          </h1>

          <p className="text-slate-400 text-base md:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed px-4">
            Somos especialistas em criar aplicações web e mobile que impulsionam
            negócios. Do conceito à execução, entregamos soluções de alta qualidade.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 px-4">
          <button className="w-full sm:w-auto group bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/25 flex items-center justify-center space-x-2">
            <span>Iniciar Projeto</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
          <button className="w-full sm:w-auto bg-slate-800/50 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 border border-slate-700">
            Ver Serviços
          </button>
        </div>

        {/* Services Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto px-4">
          <div className="flex items-center space-x-3 bg-slate-900/50 backdrop-blur-sm px-6 py-4 rounded-xl border border-slate-800/50 hover:border-cyan-500/30 transition-all">
            <div className="text-cyan-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <span className="text-slate-300 font-medium">Web Apps</span>
          </div>
          <div className="flex items-center space-x-3 bg-slate-900/50 backdrop-blur-sm px-6 py-4 rounded-xl border border-slate-800/50 hover:border-cyan-500/30 transition-all">
            <div className="text-cyan-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="text-slate-300 font-medium">Mobile Apps</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero