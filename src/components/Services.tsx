import { Globe, Smartphone, Database, Cloud, Palette, Lightbulb } from 'lucide-react'

interface ServiceCardProps {
  icon: React.ReactNode
  title: string
  description: string
  tags: string[]
  highlighted?: boolean
}

function ServiceCard({ icon, title, description, tags, highlighted = false }: ServiceCardProps) {
  return (
    <div className={`group bg-slate-900/50 backdrop-blur-sm p-6 md:p-8 rounded-2xl border transition-all duration-300 ${
      highlighted 
        ? 'border-cyan-500/50 bg-gradient-to-br from-cyan-500/10 to-blue-600/10' 
        : 'border-slate-800/50 hover:border-cyan-500/30'
    }`}>
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 mx-auto md:mx-0 ${
        highlighted 
          ? 'bg-gradient-to-br from-cyan-500 to-blue-600' 
          : 'bg-slate-800/50'
      }`}>
        <div className={highlighted ? 'text-white' : 'text-cyan-400'}>
          {icon}
        </div>
      </div>
      
      <h3 className="text-white font-bold text-xl md:text-2xl mb-3 text-center md:text-left">
        {title}
      </h3>
      
      <p className="text-slate-400 leading-relaxed mb-6 text-sm md:text-base text-center md:text-left">
        {description}
      </p>
      
      <div className="flex flex-wrap gap-2 justify-center md:justify-start">
        {tags.map((tag, index) => (
          <span 
            key={index}
            className="px-3 py-1 bg-slate-800/50 text-slate-300 text-xs md:text-sm rounded-lg border border-slate-700/50"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

function Services() {
  const services = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Desenvolvimento Web",
      description: "Sites e aplicações web modernas, responsivas e otimizadas para performance.",
      tags: ["React / Next.js", "TypeScript", "APIs REST/GraphQL"]
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Aplicativos Mobile",
      description: "Apps nativos e híbridos para iOS e Android com experiência de usuário excepcional.",
      tags: ["React Native", "Flutter", "Apps Nativos"]
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Backend & APIs",
      description: "Arquiteturas escaláveis e seguras para suportar suas aplicações.",
      tags: ["Node.js", "PostgreSQL", "MongoDB"]
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "Cloud & DevOps",
      description: "Infraestrutura na nuvem com deploy automatizado e monitoramento.",
      tags: ["AWS / GCP", "Docker", "CI/CD"]
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "UI/UX Design",
      description: "Design de interfaces intuitivas e experiências memoráveis.",
      tags: ["Figma", "Prototipagem", "Design System"]
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Consultoria Tech",
      description: "Orientação estratégica para decisões técnicas do seu negócio.",
      tags: ["Arquitetura", "Code Review", "Mentoria"],
      highlighted: true
    }
  ]

  return (
    <section id="produtos" className="py-20 px-4 md:px-6 bg-slate-950">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-white">Nossos </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
              Serviços
            </span>
          </h2>
          <p className="text-slate-400 text-base md:text-lg max-w-3xl mx-auto px-4">
            Oferecemos soluções completas para transformar sua visão em realidade digital.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              tags={service.tags}
              highlighted={service.highlighted}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services