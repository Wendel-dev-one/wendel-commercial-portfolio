import { useState, type FormEvent } from 'react'
import { AlertCircle, ArrowRight, Bot, Check, CheckCircle2, ChevronDown, ClipboardList, Code2, Github, Globe, LayoutDashboard, LifeBuoy, Linkedin, Loader2, Mail, MessageCircle, Rocket, ShieldCheck, Sparkles, UserRound, Workflow } from 'lucide-react'
import { site, wa, msgs } from '../config/site'
import { problems, services, projects, steps, differentials, faq, type Category } from '../data/content'
import { Container, Reveal, Stagger, SectionTitle, Button, WaButton } from '../components/ui'
import { useInView, useReducedMotion } from '../components/motion'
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

    <Container className="relative z-10 my-auto grid items-center gap-10 py-2 sm:py-3 lg:grid-cols-[1.12fr_.88fr] lg:gap-12 xl:gap-16">
      <div className="min-w-0">
        <Reveal direction="none" duration={0.45} delay={0}>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cobalt/40 bg-cobalt/15 px-3.5 py-1.5 text-[11px] font-medium text-blue-100 backdrop-blur-sm sm:text-[13px]">
            <Sparkles size={14} className="shrink-0 text-[#60A5FA]" aria-hidden />
            <span>Sites • Sistemas • Automações • IA</span>
          </div>
        </Reveal>

        <Reveal direction="up" distance={18} duration={0.55} delay={0.06}>
          <h1 className="font-display text-[2rem] font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.1rem] xl:text-[3.8rem]">
            Transformo ideias e desafios do seu negócio em{' '}
            <span className="bg-gradient-to-r from-[#7DA0FF] via-[#4B8DFF] to-[#7DD3FC] bg-clip-text text-transparent">
              soluções digitais.
            </span>
          </h1>
        </Reveal>

        <Reveal direction="up" distance={14} duration={0.5} delay={0.14}>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 xl:mt-5 xl:text-lg">
            Desenvolvimento de sites, sistemas personalizados e soluções com inteligência artificial para empresas que querem crescer, automatizar processos e aproveitar melhor a tecnologia.
          </p>
        </Reveal>

        <Stagger
          direction="up"
          distance={12}
          duration={0.45}
          delayChildren={0.2}
          staggerDelay={0.08}
          className="mt-6 flex flex-col gap-3 sm:flex-row xl:mt-7"
        >
          <WaButton className="w-full shadow-[0_16px_38px_-8px_rgba(47,91,255,0.95)] ring-1 ring-white/15 sm:w-auto">
            Solicitar um orçamento
          </WaButton>
          <Button
            href="#projetos"
            variant="ghostDark"
            className="w-full border-white/20 bg-white/[0.04] text-white/90 backdrop-blur-sm hover:border-white/40 hover:bg-white/[0.08] sm:w-auto"
          >
            Conhecer meus projetos
            <ArrowRight size={17} aria-hidden />
          </Button>
        </Stagger>

        <Reveal direction="up" distance={10} duration={0.45} delay={0.34}>
          <dl className="mt-7 grid gap-4 border-t border-white/15 pt-5 sm:grid-cols-3 xl:mt-8 xl:pt-6">
            {heroHighlights.map(([title, desc]) => (
              <div key={title}>
                <dt className="font-display text-sm font-bold text-white">{title}</dt>
                <dd className="mt-0.5 text-xs leading-relaxed text-white/70">{desc}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <HeroVisual />
    </Container>

    {/* Scroll cue */}
    <Reveal direction="up" distance={10} duration={0.5} delay={0.45} className="relative z-10 flex justify-center pt-2">
      <a
        href="#problemas"
        className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium tracking-wide text-white/75 backdrop-blur-md transition-all duration-300 hover:border-cobalt/50 hover:bg-cobalt/15 hover:text-white focus-visible:ring-2 focus-visible:ring-cobalt"
      >
        <span
          className="flex h-5 w-3.5 justify-center rounded-full border border-white/35 pt-1 transition-colors duration-300 group-hover:border-blue-300"
          aria-hidden
        >
          <span className="scroll-dot h-1.5 w-1 rounded-full bg-blue-300" />
        </span>
        <span>Role para explorar</span>
        <ChevronDown
          size={14}
          className="text-blue-300/80 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-white"
          aria-hidden
        />
      </a>
    </Reveal>
  </section>
)

export const Problems = () => (
  <section id="problemas" className="relative overflow-hidden bg-gradient-to-b from-paper via-[#F5F7FD] to-paper py-16 sm:py-24">
    {/* Subtle soft blue & lilac ambient accents */}
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-cobalt/[0.05] blur-[90px]" />
      <div className="absolute -right-24 bottom-8 h-72 w-72 rounded-full bg-[#8B5CF6]/[0.05] blur-[90px]" />
    </div>

    <Container className="relative z-10">
      <div className="mb-10 max-w-2xl sm:mb-14">
        <Reveal direction="up" distance={18} duration={0.55}>
          <h2 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[2.5rem]">
            Algum destes problemas faz parte da sua rotina?
          </h2>
        </Reveal>
        <Reveal direction="up" distance={14} duration={0.5} delay={0.1}>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Se você se reconheceu em algum deles, existe uma solução digital para resolver.
          </p>
        </Reveal>
      </div>

      <Stagger
        className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        direction="up"
        distance={16}
        duration={0.5}
        delayChildren={0.12}
        staggerDelay={0.07}
      >
        {problems.map(({ icon: I, text }) => (
          <div
            key={text}
            className="group flex h-full items-start gap-4 rounded-2xl border border-line/90 bg-white p-5 shadow-[0_2px_12px_-6px_rgba(10,15,31,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/45 hover:shadow-[0_14px_32px_-16px_rgba(47,91,255,0.22)] sm:p-6"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cobalt/15 bg-gradient-to-br from-cobalt-soft to-[#EEF0FF] text-cobalt transition-colors duration-300 group-hover:border-cobalt/30 group-hover:from-cobalt group-hover:to-[#4F46E5] group-hover:text-white">
              <I size={20} strokeWidth={2} aria-hidden />
            </span>
            <p className="pt-1 text-[15px] font-medium leading-relaxed text-ink/90 sm:text-base">
              {text}
            </p>
          </div>
        ))}
      </Stagger>

      <Reveal direction="up" distance={14} duration={0.5} delay={0.35}>
        <div className="mt-10 flex items-center gap-3.5 rounded-2xl border border-cobalt/20 bg-gradient-to-r from-white via-[#F5F7FF] to-[#F5F3FF] px-5 py-4 shadow-[0_6px_24px_-12px_rgba(47,91,255,0.16)] sm:mt-12 sm:px-7 sm:py-5">
          <span className="hidden h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-br from-cobalt to-[#6366F1] sm:block" aria-hidden />
          <p className="font-display text-lg font-bold leading-snug tracking-tight text-ink sm:text-xl lg:text-2xl">
            Para cada um deles, existe uma{' '}
            <span className="text-cobalt">solução digital sob medida.</span>
          </p>
        </div>
      </Reveal>
    </Container>
  </section>
)

const serviceStyles = [
  {
    accentBar: 'from-cobalt to-[#60A5FA]',
    iconBox: 'border-cobalt/20 bg-cobalt-soft text-cobalt group-hover:bg-cobalt group-hover:text-white group-hover:border-cobalt',
    checkColor: 'text-cobalt',
    hoverBorder: 'hover:border-cobalt/45',
    ctaColor: 'text-cobalt hover:text-cobalt-dark',
    direction: 'up' as const,
  },
  {
    accentBar: 'from-[#1E293B] to-[#4F46E5]',
    iconBox: 'border-[#4F46E5]/20 bg-[#EEF2FF] text-[#4338CA] group-hover:bg-[#4338CA] group-hover:text-white group-hover:border-[#4338CA]',
    checkColor: 'text-[#4338CA]',
    hoverBorder: 'hover:border-[#4F46E5]/40',
    ctaColor: 'text-[#4338CA] hover:text-[#3730A3]',
    direction: 'left' as const,
  },
  {
    accentBar: 'from-[#6366F1] to-[#8B5CF6]',
    iconBox: 'border-[#7C3AED]/20 bg-[#F3E8FF] text-[#6D28D9] group-hover:bg-[#6D28D9] group-hover:text-white group-hover:border-[#6D28D9]',
    checkColor: 'text-[#6D28D9]',
    hoverBorder: 'hover:border-[#7C3AED]/40',
    ctaColor: 'text-[#6D28D9] hover:text-[#5B21B6]',
    direction: 'right' as const,
  },
  {
    accentBar: 'from-[#0284C7] to-cobalt',
    iconBox: 'border-[#0284C7]/20 bg-[#E0F2FE] text-[#0369A1] group-hover:bg-[#0369A1] group-hover:text-white group-hover:border-[#0369A1]',
    checkColor: 'text-[#0369A1]',
    hoverBorder: 'hover:border-[#0284C7]/40',
    ctaColor: 'text-[#0369A1] hover:text-[#075985]',
    direction: 'up' as const,
  },
] as const

export const Services = () => (
  <section id="servicos" className="overflow-hidden bg-white py-16 sm:py-24">
    <Container>
      <div className="mb-10 max-w-2xl sm:mb-14">
        <Reveal direction="up" distance={18} duration={0.55}>
          <h2 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[2.5rem]">
            Como posso ajudar o seu negócio
          </h2>
        </Reveal>
        <Reveal direction="up" distance={14} duration={0.5} delay={0.1}>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Soluções pensadas pelo resultado que entregam, não pela tecnologia por trás.
          </p>
        </Reveal>
      </div>

      <Stagger
        className="grid gap-6 md:grid-cols-2"
        delayChildren={0.1}
        staggerDelay={0.09}
        distance={16}
        duration={0.55}
      >
        {services.map((s, index) => {
          const theme = serviceStyles[index % serviceStyles.length]
          return (
            <Reveal key={s.title} direction={theme.direction} distance={16} duration={0.55}>
              <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line/90 bg-white p-6 shadow-[0_2px_14px_-6px_rgba(10,15,31,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_42px_-22px_rgba(10,15,31,0.18)] sm:p-8 ${theme.hoverBorder}`}
              >
                <div className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r opacity-75 transition-opacity duration-300 group-hover:opacity-100 ${theme.accentBar}`} />

                <div className="flex items-center justify-between gap-4">
                  <Reveal direction="none" scale={0.82} duration={0.45} delay={0.12}>
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-xl border transition-all duration-300 group-hover:scale-105 ${theme.iconBox}`}
                    >
                      <s.icon size={22} strokeWidth={1.9} aria-hidden />
                    </span>
                  </Reveal>
                  <span className="font-display text-xs font-bold tracking-widest text-muted/45 transition-colors duration-300 group-hover:text-muted/75">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink sm:text-[1.35rem]">
                  {s.title}
                </h3>

                <ul className="mt-4 grid gap-2.5 text-[15px] text-muted">
                  {s.items.map(i => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check size={17} strokeWidth={2.2} className={`mt-0.5 shrink-0 ${theme.checkColor}`} aria-hidden />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <p className="rounded-xl border border-line/80 bg-paper/85 p-4 text-sm leading-relaxed text-ink/85 transition-colors duration-300 group-hover:bg-paper">
                    <strong className="font-semibold text-ink">Para você:</strong> {s.benefit}
                  </p>

                  <a
                    href={wa(s.msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group/cta mt-5 inline-flex min-h-[44px] items-center gap-2 font-bold transition-colors duration-200 ${theme.ctaColor}`}
                  >
                    <span>{s.cta}</span>
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-200 group-hover/cta:translate-x-1"
                      aria-hidden
                    />
                  </a>
                </div>
              </article>
            </Reveal>
          )
        })}
      </Stagger>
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
          <div className="max-w-2xl">
            <Reveal direction="up" distance={18} duration={0.55}>
              <h2 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[2.5rem]">
                Projetos desenvolvidos
              </h2>
            </Reveal>
            <Reveal direction="up" distance={14} duration={0.5} delay={0.08}>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                O que construí e o valor que cada solução entrega ao negócio.
              </p>
            </Reveal>
          </div>
          {showFilter && cats.length > 1 && (
            <Reveal direction="up" distance={12} duration={0.45} delay={0.14}>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar projetos">
                {(['Todos', ...cats] as const).map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCat(c)}
                    aria-pressed={cat === c}
                    className={`min-h-[44px] rounded-full border px-4 text-sm font-semibold transition-all duration-200 ${
                      cat === c
                        ? 'border-cobalt bg-cobalt text-white shadow-[0_8px_20px_-8px_rgba(47,91,255,0.75)]'
                        : 'border-line bg-white text-ink/80 hover:border-cobalt/50 hover:text-cobalt'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </Reveal>
          )}
        </div>

        <div className="mt-8 sm:mt-10">
          <ProjectsCoverflow projects={list} />
        </div>
      </Container>
    </section>
  )
}

const stepIcons = [MessageCircle, ClipboardList, Code2, Rocket, LifeBuoy] as const

export function Process() {
  const reducedMotion = useReducedMotion()
  const { ref: timelineRef, inView: timelineInView } = useInView<HTMLDivElement>({
    once: true,
    threshold: 0.12,
    disabled: reducedMotion,
  })
  const lineFilled = reducedMotion || timelineInView

  return (
    <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-24">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="hero-grid absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-1/3 h-80 w-[520px] -translate-x-1/2 rounded-full bg-cobalt/15 blur-[130px]" />
      </div>

      <Container className="relative z-10">
        <div className="mb-12 max-w-2xl sm:mb-16">
          <Reveal direction="up" distance={18} duration={0.55}>
            <h2 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.5rem]">
              Como funciona o desenvolvimento
            </h2>
          </Reveal>
          <Reveal direction="up" distance={14} duration={0.5} delay={0.1}>
            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              Um processo simples, do primeiro contato ao suporte.
            </p>
          </Reveal>
        </div>

        <div ref={timelineRef} className="relative">
          {/* Desktop horizontal connecting line */}
          <div className="pointer-events-none absolute left-[10%] right-[10%] top-6 hidden h-[2px] overflow-hidden rounded-full bg-white/10 md:block" aria-hidden>
            <div
              className={`h-full w-full origin-left bg-gradient-to-r from-cobalt via-[#60A5FA] to-cobalt ${
                reducedMotion ? '' : 'transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
              }`}
              style={{ transform: lineFilled ? 'scaleX(1)' : 'scaleX(0)' }}
            />
          </div>

          {/* Mobile vertical connecting line */}
          <div className="pointer-events-none absolute bottom-6 left-6 top-6 w-[2px] overflow-hidden rounded-full bg-white/10 md:hidden" aria-hidden>
            <div
              className={`h-full w-full origin-top bg-gradient-to-b from-cobalt via-[#60A5FA] to-cobalt ${
                reducedMotion ? '' : 'transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
              }`}
              style={{ transform: lineFilled ? 'scaleY(1)' : 'scaleY(0)' }}
            />
          </div>

          <Stagger
            as="ol"
            className="relative grid gap-6 md:grid-cols-5 md:gap-4 lg:gap-5"
            delayChildren={0.15}
            staggerDelay={0.22}
            direction="up"
            distance={16}
            duration={0.7}
          >
            {steps.map(([t, d], i) => {
              const Icon = stepIcons[i] ?? Rocket
              const stepOffset = i * 0.22
              return (
                <li key={t} className="group relative flex items-start gap-4 md:block">
                  {/* Step node with icon + number */}
                  <Reveal
                    direction="none"
                    scale={0.78}
                    duration={0.6}
                    delay={0.16 + stepOffset}
                    className="relative z-10 shrink-0"
                  >
                    <div className="relative grid h-12 w-12 place-items-center rounded-2xl border border-cobalt/45 bg-ink2 text-blue-300 shadow-[0_10px_24px_-10px_rgba(47,91,255,0.65)] transition-colors duration-300 group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">
                      <Icon size={20} strokeWidth={1.9} aria-hidden />
                      <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-cobalt font-display text-[10px] font-extrabold text-white ring-2 ring-ink">
                        {i + 1}
                      </span>
                    </div>
                  </Reveal>

                  {/* Step content card */}
                  <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors duration-300 group-hover:border-cobalt/45 group-hover:bg-white/[0.06] md:mt-5 md:p-5">
                    <Reveal direction="up" distance={10} duration={0.55} delay={0.22 + stepOffset}>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-blue-300/80">
                        Etapa {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-1 font-display text-base font-bold tracking-tight text-white sm:text-lg">
                        {t}
                      </h3>
                    </Reveal>

                    <Reveal direction="up" distance={8} duration={0.55} delay={0.34 + stepOffset}>
                      <p className="mt-2 text-sm leading-relaxed text-white/75">{d}</p>
                    </Reveal>
                  </div>
                </li>
              )
            })}
          </Stagger>
        </div>
      </Container>
    </section>
  )
}

export const About = () => (
  <section id="sobre" className="overflow-hidden bg-white py-16 sm:py-24">
    <Container className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
      <Reveal direction="none" scale={0.95} duration={0.6} className="mx-auto w-full max-w-sm lg:mx-0">
        <div className="group relative">
          <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[28px] bg-gradient-to-br from-cobalt/10 via-paper to-[#EEF2FF] opacity-80" aria-hidden />
          <div className="overflow-hidden rounded-3xl border border-line/90 bg-white p-2 shadow-[0_24px_54px_-28px_rgba(10,15,31,0.22)] transition-shadow duration-300 group-hover:shadow-[0_28px_60px_-26px_rgba(47,91,255,0.22)]">
            {site.photo ? (
              <img
                src={site.photo}
                alt={`Foto de ${site.name}`}
                className="aspect-[4/5] w-full rounded-2xl object-cover transition duration-500 group-hover:scale-[1.015]"
              />
            ) : (
              <div className="grid aspect-[4/5] place-items-center rounded-2xl bg-paper text-muted">
                <div className="text-center">
                  <UserRound className="mx-auto" size={48} />
                  <p className="mt-2 text-sm">Adicione sua foto em site.ts</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Reveal>

      <div className="min-w-0">
        <Reveal direction="left" distance={22} duration={0.55} delay={0.08}>
          <h2 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[2.5rem]">
            Olá, eu sou {site.name.split(' ')[0]}
          </h2>
        </Reveal>

        <Reveal direction="left" distance={18} duration={0.55} delay={0.16}>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Desenvolvo soluções digitais personalizadas para empresas e empreendedores: sites, sistemas, automações e agentes de IA. Acredito que tecnologia boa é a que resolve um problema real, e por isso começo sempre ouvindo a sua necessidade antes de escrever a primeira linha de código.
          </p>
        </Reveal>

        <Stagger
          className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5"
          direction="up"
          distance={14}
          duration={0.45}
          delayChildren={0.22}
          staggerDelay={0.07}
        >
          {differentials.map(([t, d]) => (
            <div
              key={t}
              className="group flex h-full items-start gap-3.5 rounded-2xl border border-line/90 bg-white p-4 shadow-[0_2px_12px_-6px_rgba(10,15,31,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cobalt/40 hover:shadow-[0_12px_28px_-16px_rgba(47,91,255,0.18)] sm:p-5"
            >
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-cobalt-soft text-cobalt transition-colors duration-300 group-hover:bg-cobalt group-hover:text-white">
                <Check size={15} strokeWidth={2.4} aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-[15px] font-bold text-ink">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            </div>
          ))}
        </Stagger>
      </div>
    </Container>
  </section>
)

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="bg-paper py-16 sm:py-24">
      <Container className="max-w-3xl">
        <div className="mb-10 sm:mb-12">
          <Reveal direction="up" distance={16} duration={0.55}>
            <h2 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[2.5rem]">
              Perguntas frequentes
            </h2>
          </Reveal>
        </div>

        <Stagger
          className="grid gap-3.5 sm:gap-4"
          delayChildren={0.08}
          staggerDelay={0.05}
          direction="up"
          distance={12}
          duration={0.45}
        >
          {faq.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <div
                key={q}
                className={`rounded-2xl border bg-white transition-all duration-300 ${
                  isOpen
                    ? 'border-cobalt/45 shadow-[0_14px_32px_-18px_rgba(47,91,255,0.22)] ring-1 ring-cobalt/15'
                    : 'border-line/90 shadow-[0_2px_10px_-6px_rgba(10,15,31,0.05)] hover:border-cobalt/35'
                }`}
              >
                <h3>
                  <button
                    id={`q${i}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex min-h-[60px] w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left font-display text-[15px] font-bold leading-snug text-ink transition-colors duration-200 sm:px-6 sm:text-base"
                  >
                    <span className={isOpen ? 'text-cobalt' : 'transition-colors duration-200 group-hover:text-cobalt'}>
                      {q}
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors duration-300 ${
                        isOpen
                          ? 'bg-cobalt text-white'
                          : 'bg-paper text-muted group-hover:bg-cobalt-soft group-hover:text-cobalt'
                      }`}
                      aria-hidden
                    >
                      <ChevronDown
                        size={17}
                        strokeWidth={2.2}
                        className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={`a${i}`}
                  role="region"
                  aria-labelledby={`q${i}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <p className="overflow-hidden px-5 text-[15px] leading-relaxed text-ink/80 sm:px-6">
                    <span className="block border-t border-line/70 pb-5 pt-3.5">{a}</span>
                  </p>
                </div>
              </div>
            )
          })}
        </Stagger>
      </Container>
    </section>
  )
}

const contactSolutions = [
  { value: 'Site ou landing page', title: 'Site / Landing page', description: 'Presença profissional e páginas de alta conversão', icon: Globe },
  { value: 'Sistema personalizado', title: 'Sistema sob medida', description: 'Painéis, gestão de pedidos, CRM e plataformas web', icon: LayoutDashboard },
  { value: 'Automação ou agente de IA', title: 'Automação / Agente de IA', description: 'WhatsApp inteligente, fluxos e integrações entre APIs', icon: Bot },
  { value: 'Outro projeto', title: 'Outro', description: 'Consultoria técnica ou projeto híbrido personalizado', icon: Workflow },
] as const

export function Contact() {
  const [solution, setSolution] = useState('')
  const [projectSummary, setProjectSummary] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  const submitContactForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    formData.set('_subject', 'Novo pedido de orçamento pelo portfólio')
    const contact = formData.get('contact')?.toString().trim() ?? ''
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) formData.set('_replyto', contact)

    setIsSubmitting(true)
    setSubmitStatus(null)
    try {
      const response = await fetch(site.formspreeEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      })

      if (!response.ok) {
        setSubmitStatus({ type: 'error', message: `Não foi possível enviar agora (erro ${response.status}). Tente novamente ou fale comigo pelo WhatsApp.` })
        return
      }

      form.reset()
      setSolution('')
      setProjectSummary('')
      setSubmitStatus({ type: 'success', message: 'Solicitação enviada! Obrigado pelo contato. Vou retornar assim que possível.' })
    } catch (error) {
      console.error('Erro ao enviar o formulário de contato:', error)
      setSubmitStatus({ type: 'error', message: 'Não foi possível conectar ao serviço de envio. Verifique sua conexão e tente novamente ou fale comigo pelo WhatsApp.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const fieldClass =
    'w-full rounded-xl border border-white/15 bg-[#070B16]/70 px-3.5 text-sm font-normal text-white placeholder:text-white/40 transition-all duration-200 hover:border-white/25 focus:border-cobalt focus:bg-[#070B16]/90 focus:outline-none focus:ring-2 focus:ring-cobalt/35'

  return (
    <section id="contato" className="relative overflow-hidden bg-ink py-16 text-white sm:py-24">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="hero-grid absolute inset-0 opacity-30" />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-cobalt/15 blur-[130px]" />
        <div className="absolute -right-24 top-12 h-80 w-80 rounded-full bg-[#38BDF8]/10 blur-[130px]" />
      </div>

      <Container className="relative z-10 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
        <div className="min-w-0">
          <Reveal direction="right" distance={22} duration={0.55}>
            <h2 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl xl:text-[2.85rem]">
              Vamos tirar seu projeto{' '}
              <span className="bg-gradient-to-r from-[#7DA0FF] via-[#60A5FA] to-[#7DD3FC] bg-clip-text text-transparent">
                do papel.
              </span>
            </h2>
          </Reveal>

          <Reveal direction="right" distance={18} duration={0.55} delay={0.08}>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/80">
              Atendimento consultivo para entender a operação do seu negócio, identificar oportunidades e desenhar a solução digital ideal.
            </p>
          </Reveal>

          <Stagger
            className="mt-7 grid gap-3"
            direction="right"
            distance={16}
            duration={0.45}
            delayChildren={0.14}
            staggerDelay={0.08}
          >
            <a
              href={wa(msgs.talk)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[76px] items-center gap-4 rounded-2xl border border-cobalt/30 bg-cobalt/10 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-cobalt/65 hover:bg-cobalt/15 focus-visible:ring-2 focus-visible:ring-cobalt"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cobalt/40 bg-cobalt/20 text-blue-200 transition-colors duration-200 group-hover:bg-cobalt group-hover:text-white">
                <MessageCircle size={20} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[15px] font-bold text-white">Conversar no WhatsApp</span>
                <span className="mt-1 block text-xs leading-relaxed text-white/70">
                  Resposta rápida para alinhar ideias e próximos passos
                </span>
              </span>
              <ArrowRight
                size={17}
                className="ml-auto shrink-0 text-blue-200/70 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white"
                aria-hidden
              />
            </a>

            <a
              href={`mailto:${site.email}`}
              className="group flex min-h-[68px] items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-cobalt/50 hover:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-cobalt"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/[0.05] text-white/80 transition-colors duration-200 group-hover:border-cobalt/40 group-hover:text-blue-200">
                <Mail size={19} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium text-white/65">E-mail comercial</span>
                <span className="mt-1 block break-all text-sm font-semibold text-white">{site.email}</span>
              </span>
            </a>
          </Stagger>

          <Reveal direction="up" distance={12} duration={0.45} delay={0.28}>
            <div className="mt-7 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-3.5">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-blue-300" aria-hidden />
                <div>
                  <h3 className="text-sm font-bold text-white">Orçamento sem compromisso</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    Receba uma estimativa clara de escopo, investimento e prazo.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-3.5">
                <UserRound size={18} className="mt-0.5 shrink-0 text-blue-300" aria-hidden />
                <div>
                  <h3 className="text-sm font-bold text-white">Atendimento direto</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    Conversa técnica e estratégica do início à entrega.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-white/75 transition duration-200 hover:border-cobalt/50 hover:bg-white/[0.07] hover:text-white"
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={16} aria-hidden />
                <span>LinkedIn</span>
              </a>
              <a
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-white/75 transition duration-200 hover:border-cobalt/50 hover:bg-white/[0.07] hover:text-white"
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} aria-hidden />
                <span>GitHub</span>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal direction="left" distance={24} duration={0.6} delay={0.12}>
          <form
            onSubmit={submitContactForm}
            className="rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.055] to-white/[0.025] p-6 shadow-[0_30px_80px_-25px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-8"
          >
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">Conte sobre o seu projeto</h3>
            <p className="mt-1.5 text-sm text-white/70">Preencha os campos para enviar seu pedido de orçamento.</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-xs font-semibold text-white/85">
                <span>
                  Nome <span className="text-blue-300">*</span>
                </span>
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Seu nome completo"
                  className={`h-11 ${fieldClass}`}
                />
              </label>
              <label className="grid gap-2 text-xs font-semibold text-white/85">
                <span>
                  Empresa ou Instagram / Site <span className="font-normal text-white/50">Opcional</span>
                </span>
                <input
                  name="company"
                  type="text"
                  placeholder="Ex.: suaempresa.com.br"
                  className={`h-11 ${fieldClass}`}
                />
              </label>
              <label className="grid gap-2 text-xs font-semibold text-white/85 sm:col-span-2">
                <span>
                  WhatsApp ou e-mail para retorno <span className="text-blue-300">*</span>
                </span>
                <input
                  name="contact"
                  type="text"
                  required
                  placeholder="(11) 99999-9999 ou nome@empresa.com"
                  className={`h-11 ${fieldClass}`}
                />
              </label>
            </div>

            <fieldset className="mt-5">
              <legend className="mb-2.5 text-xs font-semibold text-white/85">
                Tipo de solução <span className="text-blue-300">*</span>
              </legend>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {contactSolutions.map(({ value, title, description, icon: Icon }) => {
                  const selected = solution === value
                  return (
                    <label
                      key={value}
                      className={`flex min-h-[78px] cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all duration-200 focus-within:ring-2 focus-within:ring-cobalt ${
                        selected
                          ? 'border-cobalt bg-cobalt/15 shadow-[0_8px_22px_-12px_rgba(47,91,255,0.65)]'
                          : 'border-white/10 bg-black/20 hover:border-white/25 hover:bg-black/30'
                      }`}
                    >
                      <input
                        className="sr-only"
                        type="radio"
                        name="solution"
                        value={value}
                        required
                        checked={selected}
                        onChange={() => setSolution(value)}
                      />
                      <span
                        className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors duration-200 ${
                          selected
                            ? 'border-cobalt/60 bg-cobalt text-white'
                            : 'border-white/15 bg-white/[0.04] text-white/65'
                        }`}
                      >
                        <Icon size={16} aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-bold text-white">{title}</span>
                        <span className="mt-1 block text-[11px] leading-snug text-white/65">{description}</span>
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <label className="mt-5 grid gap-2 text-xs font-semibold text-white/85">
              <span>
                Resumo do projeto <span className="text-blue-300">*</span>
              </span>
              <textarea
                name="summary"
                required
                maxLength={800}
                value={projectSummary}
                onChange={event => setProjectSummary(event.target.value)}
                placeholder="O que você precisa resolver ou construir?"
                rows={4}
                className={`resize-y py-3 leading-relaxed ${fieldClass}`}
              />
              <span className="text-right text-[11px] font-normal text-white/50">{projectSummary.length} / 800</span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="group/submit mt-5 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-cobalt px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_34px_-10px_rgba(47,91,255,0.95)] ring-1 ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-cobalt-dark active:translate-y-0 active:scale-[0.99] disabled:cursor-wait disabled:opacity-75 disabled:hover:translate-y-0"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={17} className="animate-spin motion-reduce:animate-none" aria-hidden />
                  <span>Enviando solicitação...</span>
                </>
              ) : (
                <>
                  <span>Solicitar orçamento personalizado</span>
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-200 group-hover/submit:translate-x-1"
                    aria-hidden
                  />
                </>
              )}
            </button>

            {submitStatus && (
              <div
                role={submitStatus.type === 'error' ? 'alert' : 'status'}
                className={`project-fade mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm leading-relaxed ${
                  submitStatus.type === 'error'
                    ? 'border-red-400/35 bg-red-500/10 text-red-200'
                    : 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                }`}
              >
                {submitStatus.type === 'error' ? (
                  <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-300" aria-hidden />
                ) : (
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-300" aria-hidden />
                )}
                <span>{submitStatus.message}</span>
              </div>
            )}

            <p className="mt-3.5 text-center text-[11px] text-white/55">
              Seus dados serão usados apenas para responder à sua solicitação.
            </p>
          </form>
        </Reveal>
      </Container>
    </section>
  )
}
