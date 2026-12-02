import { useState } from 'react'
import { ArrowRight, Check, ChevronDown, Github, Linkedin, Mail, Sparkles, UserRound } from 'lucide-react'
import { site, wa, msgs } from '../config/site'
import { problems, services, projects, steps, differentials, faq, type Category } from '../data/content'
import { Container, Reveal, SectionTitle, Button, WaButton } from '../components/ui'
import HeroVisual from '../components/HeroVisual'
import ProjectsCoverflow from '../components/ProjectsCoverflow'

const heroHighlights = [
  ['Sob medida', 'Projetos feitos para a sua operação'],
  ['Atendimento direto', 'Contato próximo do início à entrega'],
  ['Foco em resultado', 'Mais agilidade e menos retrabalho'],
] as const

export const Hero = () => (
  <section
    id="inicio"
    className="relative flex min-h-screen min-h-[100svh] flex-col justify-between overflow-hidden bg-ink pt-20 pb-3 sm:pt-[84px] sm:pb-4 xl:pb-6"
  >
    {/* Background atmosphere */}
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div className="hero-grid absolute inset-0" />
      <div className="absolute -left-32 -top-24 h-[520px] w-[520px] rounded-full bg-cobalt/20 blur-[130px]" />
      <div className="absolute -bottom-32 right-0 h-[440px] w-[440px] rounded-full bg-[#38BDF8]/10 blur-[140px]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </div>

    <Container className="relative z-10 my-auto grid items-center gap-8 py-2 sm:py-3 lg:grid-cols-[1.12fr_.88fr] lg:gap-12 xl:gap-14">
      <div className="rise min-w-0">
        <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-cobalt/35 bg-cobalt/10 px-3 py-1 text-[11px] font-medium text-blue-200 backdrop-blur-sm sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[13px]">
          <Sparkles size={14} className="shrink-0 text-[#60A5FA]" aria-hidden />
          <span>Sites • Sistemas • Automações • IA</span>
        </div>

        <h1 className="font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[2.95rem] xl:text-[3.65rem]">
          Transformo ideias e desafios do seu negócio em{' '}
          <span className="bg-gradient-to-r from-[#6B8FFF] via-[#3B82F6] to-[#7DD3FC] bg-clip-text text-transparent">
            soluções digitais.
          </span>
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 xl:mt-5 xl:text-lg">
          Desenvolvimento de sites, sistemas personalizados e soluções com inteligência artificial para empresas que querem crescer, automatizar processos e aproveitar melhor a tecnologia.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row xl:mt-7">
          <WaButton className="shadow-[0_14px_34px_-10px_rgba(47,91,255,0.95)]">Solicitar um orçamento</WaButton>
          <Button href="#projetos" variant="ghostDark" className="border-white/20 bg-white/[0.04] backdrop-blur-sm hover:border-white/35">
            Conhecer meus projetos
            <ArrowRight size={17} aria-hidden />
          </Button>
        </div>

        <dl className="mt-6 grid gap-4 border-t border-white/10 pt-4 sm:grid-cols-3 xl:mt-8 xl:pt-6">
          {heroHighlights.map(([title, desc]) => (
            <div key={title}>
              <dt className="font-display text-sm font-bold text-white">{title}</dt>
              <dd className="mt-0.5 text-xs text-white/55">{desc}</dd>
            </div>
          ))}
        </dl>
      </div>

      <HeroVisual />
    </Container>

    {/* Scroll cue */}
    <div className="relative z-10 flex justify-center pt-1">
      <a
        href="#problemas"
        className="group inline-flex flex-col items-center gap-0.5 rounded-full px-4 py-1 text-xs font-medium text-white/55 transition hover:text-white"
      >
        <span>Role para explorar</span>
        <ChevronDown size={15} className="transition-transform duration-300 group-hover:translate-y-1" aria-hidden />
      </a>
    </div>
  </section>
)

export const Problems = () => (
  <section id="problemas" className="bg-paper py-16 sm:py-24">
    <Container>
      <SectionTitle title="Algum destes problemas faz parte da sua rotina?" text="Se você se reconheceu em algum deles, existe uma solução digital para resolver." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {problems.map(({ icon: I, text }) => (
          <Reveal key={text}>
            <div className="flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-1 hover:border-cobalt">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cobalt-soft text-cobalt"><I size={22} /></span>
              <p className="pt-1.5 font-medium">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-10 font-display text-xl font-bold sm:text-2xl">Para cada um deles, existe uma solução digital sob medida.</p>
    </Container>
  </section>
)

export const Services = () => (
  <section id="servicos" className="py-16 sm:py-24">
    <Container>
      <SectionTitle title="Como posso ajudar o seu negócio" text="Soluções pensadas pelo resultado que entregam, não pela tecnologia por trás." />
      <div className="grid gap-5 md:grid-cols-2">
        {services.map(s => (
          <Reveal key={s.title}>
            <article className="flex h-full flex-col rounded-2xl border border-line p-6 transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(10,15,31,.35)] sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-white"><s.icon size={24} /></span>
              <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
              <ul className="mt-4 grid gap-2 text-muted">{s.items.map(i => <li key={i} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-cobalt" />{i}</li>)}</ul>
              <p className="mt-5 rounded-xl bg-paper p-4 text-sm"><strong>Para você:</strong> {s.benefit}</p>
              <a href={wa(s.msg)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-bold text-cobalt hover:gap-3 transition-all">{s.cta} <ArrowRight size={18} /></a>
            </article>
          </Reveal>
        ))}
      </div>
    </Container>
  </section>
)

export function Projects() {
  const [cat, setCat] = useState<'Todos' | Category>('Todos')
  const realProjects = projects.filter(p => !p.placeholder)
  const showFilter = realProjects.length >= site.minProjectsForFilter
  const cats: Category[] = (['Sites', 'Sistemas', 'Automações', 'Inteligência artificial'] as Category[]).filter(c =>
    realProjects.some(p => p.category === c)
  )
  const list = realProjects.filter(p => cat === 'Todos' || p.category === cat)

  return (
    <section id="projetos" className="bg-paper py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="[&>div]:mb-0">
            <SectionTitle title="Projetos desenvolvidos" text="O que construí e o valor que cada solução entrega ao negócio." />
          </div>
          {showFilter && cats.length > 1 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar projetos">
              {(['Todos', ...cats] as const).map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  aria-pressed={cat === c}
                  className={`min-h-[44px] rounded-full border px-4 text-sm font-medium transition ${
                    cat === c ? 'border-cobalt bg-cobalt text-white shadow-sm' : 'border-line bg-white hover:border-cobalt'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10">
          <Reveal>
            <ProjectsCoverflow projects={list} />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export const Process = () => (
  <section className="bg-ink py-16 text-white sm:py-24">
    <Container>
      <SectionTitle dark title="Como funciona o desenvolvimento" text="Um processo simples, do primeiro contato ao suporte." />
      <ol className="grid gap-6 md:grid-cols-5">
        {steps.map(([t, d], i) => (
          <li key={t} className="relative border-l border-white/20 pl-5 md:border-l-0 md:border-t md:pl-0 md:pt-5">
            <span className="absolute -left-[13px] top-0 grid h-6 w-6 place-items-center rounded-full bg-cobalt text-xs font-bold md:-top-3 md:left-0">{i + 1}</span>
            <h3 className="font-display font-bold md:mt-2">{t}</h3>
            <p className="mt-2 text-sm text-white/65">{d}</p>
          </li>
        ))}
      </ol>
    </Container>
  </section>
)

export const About = () => (
  <section id="sobre" className="py-16 sm:py-24">
    <Container className="grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div className="mx-auto w-full max-w-sm">
        {site.photo
          ? <img src={site.photo} alt={`Foto de ${site.name}`} className="aspect-[4/5] w-full rounded-2xl object-cover border-2 border-gray-400" />
          : <div className="grid aspect-[4/5] place-items-center rounded-2xl bg-paper text-muted"><div className="text-center"><UserRound className="mx-auto" size={48} /><p className="mt-2 text-sm">Adicione sua foto em site.ts</p></div></div>}
      </div>
      <div>
        <SectionTitle title={`Olá, eu sou ${site.name.split(' ')[0]}`} />
        <p className="-mt-6 text-lg text-muted">
          Desenvolvo soluções digitais personalizadas para empresas e empreendedores: sites, sistemas, automações e agentes de IA. Acredito que tecnologia boa é a que resolve um problema real, e por isso começo sempre ouvindo a sua necessidade antes de escrever a primeira linha de código.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {differentials.map(([t, d]) => (
            <div key={t} className="rounded-xl border border-line p-4"><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></div>
          ))}
        </div>
      </div>
    </Container>
  </section>
)

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="bg-paper py-16 sm:py-24">
      <Container className="max-w-3xl">
        <SectionTitle title="Perguntas frequentes" />
        <div className="grid gap-3">
          {faq.map(([q, a], i) => (
            <div key={q} className="rounded-xl border border-line bg-white">
              <h3><button id={`q${i}`} aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => setOpen(open === i ? null : i)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 text-left font-bold">{q}
                <ChevronDown className={`shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} /></button></h3>
              <div id={`a${i}`} role="region" aria-labelledby={`q${i}`} className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <p className="overflow-hidden px-5 text-muted"><span className="block pb-5">{a}</span></p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export const Contact = () => (
  <section id="contato" className="bg-ink py-20 text-white sm:py-28">
    <Container className="max-w-3xl text-center">
      <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-5xl">Seu próximo projeto pode começar com uma conversa.</h2>
      <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">Conte um pouco sobre sua empresa, sua ideia ou o problema que deseja resolver. Vamos encontrar juntos uma solução tecnológica adequada para o seu negócio.</p>
      <div className="mt-9 flex justify-center"><WaButton msg={msgs.talk}>Conversar pelo WhatsApp</WaButton></div>
      <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/75">
        <a className="inline-flex min-h-[44px] items-center gap-2 hover:text-white" href={`mailto:${site.email}`}><Mail size={16} />{site.email}</a>
        <a className="inline-flex min-h-[44px] items-center gap-2 hover:text-white" href={site.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} />LinkedIn</a>
        <a className="inline-flex min-h-[44px] items-center gap-2 hover:text-white" href={site.github} target="_blank" rel="noopener noreferrer"><Github size={16} />GitHub</a>
      </div>
    </Container>
  </section>
)
