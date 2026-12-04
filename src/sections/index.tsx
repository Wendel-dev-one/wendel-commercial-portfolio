import { useState, type FormEvent } from 'react'
import { ArrowRight, Bot, Check, ChevronDown, Github, Globe, LayoutDashboard, Linkedin, Mail, MessageCircle, ShieldCheck, Sparkles, UserRound, Workflow } from 'lucide-react'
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

  return (
    <section id="contato" className="bg-ink py-16 text-white sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-14">
        <div>
          <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl xl:text-5xl">
            Vamos tirar seu projeto <span className="text-blue-300">do papel.</span>
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed text-white/70">
            Atendimento consultivo para entender a operação do seu negócio, identificar oportunidades e desenhar a solução digital ideal.
          </p>

          <div className="mt-7 grid gap-3">
            <a href={wa(msgs.talk)} target="_blank" rel="noopener noreferrer"
              className="group flex min-h-[76px] items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cobalt/50 hover:bg-white/[0.07]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-cobalt/30 bg-cobalt/10 text-blue-300"><MessageCircle size={20} /></span>
              <span className="min-w-0">
                <span className="block font-bold">Conversar no WhatsApp</span>
                <span className="mt-1 block text-xs text-white/55">Resposta rápida para alinhar ideias e próximos passos</span>
              </span>
              <ArrowRight size={17} className="ml-auto shrink-0 text-white/40 transition group-hover:translate-x-1 group-hover:text-white" />
            </a>
            <a href={`mailto:${site.email}`}
              className="flex min-h-[68px] items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cobalt/50 hover:bg-white/[0.07]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-white/75"><Mail size={19} /></span>
              <span className="min-w-0">
                <span className="block text-xs text-white/55">E-mail comercial</span>
                <span className="mt-1 block break-all text-sm font-semibold">{site.email}</span>
              </span>
            </a>
          </div>

          <div className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div className="flex items-start gap-3">
              <ShieldCheck size={19} className="mt-0.5 shrink-0 text-blue-300" />
              <div><h3 className="text-sm font-bold">Orçamento sem compromisso</h3><p className="mt-1 text-xs leading-relaxed text-white/55">Receba uma estimativa clara de escopo, investimento e prazo.</p></div>
            </div>
            <div className="flex items-start gap-3">
              <UserRound size={19} className="mt-0.5 shrink-0 text-blue-300" />
              <div><h3 className="text-sm font-bold">Atendimento direto</h3><p className="mt-1 text-xs leading-relaxed text-white/55">Conversa técnica e estratégica do início à entrega.</p></div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/55">
            <a className="inline-flex min-h-[40px] items-center gap-2 transition hover:text-white" href={site.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} />LinkedIn</a>
            <a className="inline-flex min-h-[40px] items-center gap-2 transition hover:text-white" href={site.github} target="_blank" rel="noopener noreferrer"><Github size={16} />GitHub</a>
          </div>
        </div>

        <form onSubmit={submitContactForm} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-2xl sm:p-7">
          <h3 className="font-display text-xl font-bold">Conte sobre o seu projeto</h3>
          <p className="mt-1 text-sm text-white/55">Preencha os campos para enviar seu pedido de orçamento.</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-xs font-semibold text-white/80">
              <span>Nome <span className="text-blue-300">*</span></span>
              <input name="name" type="text" autoComplete="name" required placeholder="Seu nome completo"
                className="h-11 w-full rounded-xl border border-white/10 bg-black/20 px-3 text-sm font-normal text-white placeholder:text-white/35 focus:border-cobalt focus:outline-none" />
            </label>
            <label className="grid gap-2 text-xs font-semibold text-white/80">
              <span>Empresa ou Instagram / Site <span className="font-normal text-white/40">Opcional</span></span>
              <input name="company" type="text" placeholder="Ex.: suaempresa.com.br"
                className="h-11 w-full rounded-xl border border-white/10 bg-black/20 px-3 text-sm font-normal text-white placeholder:text-white/35 focus:border-cobalt focus:outline-none" />
            </label>
            <label className="grid gap-2 text-xs font-semibold text-white/80 sm:col-span-2">
              <span>WhatsApp ou e-mail para retorno <span className="text-blue-300">*</span></span>
              <input name="contact" type="text" required placeholder="(11) 99999-9999 ou nome@empresa.com"
                className="h-11 w-full rounded-xl border border-white/10 bg-black/20 px-3 text-sm font-normal text-white placeholder:text-white/35 focus:border-cobalt focus:outline-none" />
            </label>
          </div>

          <fieldset className="mt-5">
            <legend className="mb-2.5 text-xs font-semibold text-white/80">Tipo de solução <span className="text-blue-300">*</span></legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {contactSolutions.map(({ value, title, description, icon: Icon }) => {
                const selected = solution === value
                return (
                  <label key={value} className={`flex min-h-[76px] cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${selected ? 'border-cobalt bg-cobalt/10' : 'border-white/10 bg-black/10 hover:border-white/25'}`}>
                    <input className="sr-only" type="radio" name="solution" value={value} required checked={selected} onChange={() => setSolution(value)} />
                    <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${selected ? 'border-cobalt/50 bg-cobalt/20 text-blue-200' : 'border-white/10 bg-white/[0.04] text-white/55'}`}><Icon size={16} /></span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold">{title}</span>
                      <span className="mt-1 block text-[11px] leading-snug text-white/50">{description}</span>
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <label className="mt-5 grid gap-2 text-xs font-semibold text-white/80">
            <span>Resumo do projeto <span className="text-blue-300">*</span></span>
            <textarea name="summary" required maxLength={800} value={projectSummary} onChange={event => setProjectSummary(event.target.value)}
              placeholder="O que você precisa resolver ou construir?" rows={4}
              className="w-full resize-y rounded-xl border border-white/10 bg-black/20 px-3 py-3 text-sm font-normal leading-relaxed text-white placeholder:text-white/35 focus:border-cobalt focus:outline-none" />
            <span className="text-right text-[11px] font-normal text-white/40">{projectSummary.length} / 800</span>
          </label>

          <button type="submit" disabled={isSubmitting} className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-cobalt px-5 py-3 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgba(47,91,255,.9)] transition hover:-translate-y-0.5 hover:bg-cobalt-dark disabled:cursor-wait disabled:opacity-70">
            {isSubmitting ? 'Enviando...' : 'Solicitar orçamento personalizado'} {!isSubmitting && <ArrowRight size={17} />}
          </button>
          {submitStatus && (
            <p role={submitStatus.type === 'error' ? 'alert' : 'status'} className={`mt-3 text-center text-sm ${submitStatus.type === 'error' ? 'text-red-300' : 'text-blue-200'}`}>
              {submitStatus.message}
            </p>
          )}
          <p className="mt-3 text-center text-[11px] text-white/40">Seus dados serão usados apenas para responder à sua solicitação.</p>
        </form>
      </Container>
    </section>
  )
}
