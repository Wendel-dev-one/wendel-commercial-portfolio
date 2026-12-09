import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X, MessageCircle, Mail, Github, Linkedin } from 'lucide-react'
import { site, wa } from '../config/site'
import { Container, Reveal, Stagger } from './ui'

const links = [['Início', '#inicio'], ['Serviços', '#servicos'], ['Projetos', '#projetos'], ['Sobre mim', '#sobre'], ['Contato', '#contato']] as const

function BrandMark() {
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-ink2 shadow-[0_0_20px_-6px_rgba(47,91,255,0.6)] transition duration-300 group-hover:border-cobalt/60 group-hover:shadow-[0_0_24px_-4px_rgba(47,91,255,0.9)]">
      <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden>
        <path d="M7 10l4 12 5-9 5 9 4-12" fill="none" stroke="#4D74FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#inicio')

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      setScrolled(window.scrollY > 24)
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        setActive('#contato')
        return
      }
      let current = '#inicio'
      for (const [, href] of links) {
        const el = document.getElementById(href.slice(1))
        if (el && el.getBoundingClientRect().top <= 140) current = href
      }
      setActive(current)
    }
    const onScroll = () => { if (!raf) raf = window.requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-ink/85 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.75)] backdrop-blur-xl'
          : 'border-b border-white/[0.06] bg-ink/40 backdrop-blur-md'
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <a href="#inicio" className="group flex items-center gap-3 focus-visible:rounded-xl">
          <BrandMark />
          <div className="leading-tight">
            <span className="block font-display text-base font-bold tracking-tight text-white">{site.name}</span>
            <span className="hidden items-center gap-1.5 text-[11px] font-medium text-white/60 lg:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" aria-hidden />
              Disponível para projetos
            </span>
          </div>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex">
          {links.map(([l, h]) => {
            const isActive = active === h
            return (
              <a
                key={h}
                href={h}
                aria-current={isActive ? 'location' : undefined}
                className={`rounded-full px-3 py-1.5 text-[13px] font-medium transition-all duration-200 lg:px-4 lg:text-sm ${
                  isActive
                    ? 'bg-white/[0.12] text-white shadow-sm'
                    : 'text-white/70 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {l}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={wa()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-xl bg-cobalt px-4 py-2.5 text-sm font-bold text-white shadow-[0_8px_24px_-6px_rgba(47,91,255,0.75)] ring-1 ring-white/15 transition duration-200 hover:-translate-y-0.5 hover:bg-cobalt-dark md:inline-flex"
          >
            Solicitar orçamento
            <ArrowUpRight size={16} aria-hidden />
          </a>
          <button
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:bg-white/10 md:hidden"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>

      {open && (
        <nav aria-label="Menu móvel" className="border-t border-white/10 bg-ink/95 px-5 pb-6 pt-4 backdrop-blur-xl md:hidden">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/75">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
            Disponível para novos projetos
          </div>
          <div className="grid gap-1">
            {links.map(([l, h]) => (
              <a
                key={h}
                href={h}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium transition ${
                  active === h ? 'bg-white/10 text-white' : 'text-white/80 hover:bg-white/5 hover:text-white'
                }`}
              >
                {l}
                <ArrowUpRight size={16} className="text-white/40" aria-hidden />
              </a>
            ))}
          </div>
          <a
            href={wa()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-cobalt py-3.5 text-center font-bold text-white shadow-[0_8px_24px_-6px_rgba(47,91,255,0.75)]"
          >
            <MessageCircle size={18} aria-hidden />
            Solicitar orçamento
          </a>
        </nav>
      )}
    </header>
  )
}

export const FloatingWhatsApp = () => (
  <a href={wa()} target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp"
    className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-cobalt text-white shadow-xl transition hover:scale-105 hover:bg-cobalt-dark">
    <MessageCircle />
  </a>
)

export function Footer() {
  const ic =
    'grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/[0.03] text-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-cobalt/50 hover:bg-cobalt/15 hover:text-white focus-visible:ring-2 focus-visible:ring-cobalt'

  return (
    <footer className="border-t border-white/10 bg-[#070B17] py-12 text-white/75 sm:py-14">
      <Reveal direction="none" duration={0.5}>
        <Container>
          <Stagger
            className="grid gap-10 md:grid-cols-[1.25fr_0.9fr_0.85fr]"
            direction="up"
            distance={12}
            duration={0.45}
            delayChildren={0.05}
            staggerDelay={0.08}
          >
            {/* Marca e descrição */}
            <div>
              <a href="#inicio" className="group inline-flex items-center gap-3 focus-visible:rounded-xl">
                <BrandMark />
                <div className="leading-tight">
                  <span className="block font-display text-lg font-bold tracking-tight text-white">
                    {site.name}
                  </span>
                  <span className="block text-xs font-medium text-blue-300/80">{site.role}</span>
                </div>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
                Sites, sistemas personalizados, automações e agentes de inteligência artificial para empresas e empreendedores de pequenos e grandes negócios.
              </p>
            </div>

            {/* Navegação */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white/50">Navegação</p>
              <nav aria-label="Rodapé" className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
                {links.map(([l, h]) => (
                  <a
                    key={h}
                    href={h}
                    className="inline-flex py-1 text-white/75 transition-colors duration-200 hover:text-white"
                  >
                    {l}
                  </a>
                ))}
              </nav>
            </div>

            {/* Contato e redes sociais */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white/50">Contato e redes</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a className={ic} href={wa()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <MessageCircle size={19} aria-hidden />
                </a>
                <a className={ic} href={`mailto:${site.email}`} aria-label="E-mail">
                  <Mail size={19} aria-hidden />
                </a>
                <a className={ic} href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin size={19} aria-hidden />
                </a>
                <a className={ic} href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github size={19} aria-hidden />
                </a>
              </div>
              <a
                href={`mailto:${site.email}`}
                className="mt-4 inline-block break-all text-xs text-white/60 transition-colors duration-200 hover:text-white"
              >
                {site.email}
              </a>
            </div>
          </Stagger>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
            <a
              href="#inicio"
              className="inline-flex items-center gap-1 text-white/60 transition-colors duration-200 hover:text-white"
            >
              Voltar ao topo
              <ArrowUpRight size={14} aria-hidden />
            </a>
          </div>
        </Container>
      </Reveal>
    </footer>
  )
}
