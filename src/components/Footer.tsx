import { Github, Linkedin, Instagram, Mail } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/50 py-8 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 font-bold text-xl mb-2">
              Async Codeworks
            </h3>
            <p className="text-slate-400 text-sm">
              Transformando ideias em soluções digitais.
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <a href="#" aria-label="GitHub" className="w-10 h-10 bg-slate-900/50 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/50 rounded-lg flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-all">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" aria-label="LinkedIn" className="w-10 h-10 bg-slate-900/50 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/50 rounded-lg flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-all">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Instagram" className="w-10 h-10 bg-slate-900/50 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/50 rounded-lg flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Email" className="w-10 h-10 bg-slate-900/50 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/50 rounded-lg flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-all">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800/50 text-center">
          <p className="text-slate-500 text-sm">
            © 2025 Async Codeworks. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer