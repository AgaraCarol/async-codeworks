import { Target, Users, Zap, Award } from 'lucide-react'

function About() {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Foco em Resultados",
      description: "Cada linha de código é escrita pensando no sucesso do seu negócio."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Parceria Real",
      description: "Trabalhamos lado a lado com nossos clientes em cada etapa."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Agilidade",
      description: "Metodologias ágeis para entregas rápidas e incrementais."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Qualidade",
      description: "Código limpo, testado e seguindo as melhores práticas."
    }
  ]

  const stats = [
    {
      number: "50+",
      label: "Projetos Entregues"
    },
    {
      number: "30+",
      label: "Clientes Satisfeitos"
    },
    {
      number: "5+",
      label: "Anos de Experiência"
    },
    {
      number: "100%",
      label: "Comprometimento"
    }
  ]

  return (
    <section id="sobre" className="py-20 px-4 md:px-6 bg-slate-950">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-white">Sobre a </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
              Async Codeworks
            </span>
          </h2>
          <p className="text-slate-400 text-base md:text-lg max-w-3xl mx-auto leading-relaxed px-4">
            Somos uma startup apaixonada por tecnologia, especializada em desenvolvimento de aplicações
            web e mobile. Nossa missão é transformar ideias inovadoras em produtos digitais de alta
            performance que geram valor real para os negócios.
          </p>
        </div>

        {/* Values Grid - CENTRALIZADO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20 max-w-5xl mx-auto">
          {values.map((value, index) => (
            <div 
              key={index}
              className="group bg-slate-900/50 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-slate-800/50 hover:border-cyan-500/30 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform">
                {value.icon}
              </div>
              <h3 className="text-white font-bold text-xl md:text-2xl mb-3">
                {value.title}
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-2">
                {stat.number}
              </div>
              <div className="text-slate-400 text-xs md:text-sm lg:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About