function Navbar() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-lg border-b border-slate-800/50 z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-24">
          {/* Logo - Esquerda */}
          <button 
            onClick={scrollToTop}
            className="group"
          >
            <span className="text-white font-bold text-3xl tracking-tight hover:text-cyan-400 transition-colors">
              ASYNC CODE
            </span>
          </button>

          {/* Menu - CENTRALIZADO sem animação */}
          <div className="hidden md:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2">
            <button 
              onClick={scrollToTop}
              className="text-slate-300 hover:text-white px-5 py-2.5 rounded-lg transition-colors duration-200 text-lg font-medium"
            >
              Início
            </button>
            
            <button 
              onClick={() => scrollToSection('sobre')}
              className="text-slate-300 hover:text-white px-5 py-2.5 rounded-lg transition-colors duration-200 text-lg font-medium"
            >
              Sobre Nós
            </button>
            
            <button 
              onClick={() => scrollToSection('produtos')}
              className="text-slate-300 hover:text-white px-5 py-2.5 rounded-lg transition-colors duration-200 text-lg font-medium"
            >
              Produtos
            </button>
            
            <button 
              onClick={() => scrollToSection('contato')}
              className="text-slate-300 hover:text-white px-5 py-2.5 rounded-lg transition-colors duration-200 text-lg font-medium"
            >
              Contato
            </button>
          </div>

          {/* Theme Toggle - Direita */}
          <button 
            className="w-12 h-12 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-cyan-500/50 flex items-center justify-center transition-all duration-200"
            aria-label="Trocar tema"
          >
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar