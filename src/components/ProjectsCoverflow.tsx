import { useEffect, useRef, useState } from 'react'
import { AlertCircle, Check, ChevronLeft, ChevronRight, ExternalLink, Maximize2, Sparkles, X } from 'lucide-react'
import type { Project } from '../data/content'
import { Reveal, Stagger } from './motion'

interface Props {
  projects: Project[]
}

export default function ProjectsCoverflow({ projects }: Props) {
  const [active, setActive] = useState(0)
  const [imgIndex, setImgIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const swipeRef = useRef<{ x: number; y: number } | null>(null)

  const total = projects.length
  const safeActive = total > 0 ? Math.min(active, total - 1) : 0
  const current = projects[safeActive]
  const gallery = current?.images?.length
    ? current.images
    : current?.image
      ? [{ src: current.image, label: current.name }]
      : []
  const safeImgIndex = gallery.length > 0 ? Math.min(imgIndex, gallery.length - 1) : 0
  const activeImg = gallery[safeImgIndex]

  useEffect(() => {
    setActive(0)
    setImgIndex(0)
  }, [total])

  useEffect(() => {
    setImgIndex(0)
  }, [safeActive])

  useEffect(() => {
    if (!lightboxOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight' && gallery.length > 1) setImgIndex(i => (i + 1) % gallery.length)
      if (e.key === 'ArrowLeft' && gallery.length > 1) setImgIndex(i => (i - 1 + gallery.length) % gallery.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxOpen, gallery.length])

  if (!current) return null

  const go = (next: number) => {
    if (total <= 1) return
    setActive(((next % total) + total) % total)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(safeActive + 1)
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(safeActive - 1)
    }
  }

  const onPointerDown = (e: React.PointerEvent) => {
    swipeRef.current = { x: e.clientX, y: e.clientY }
  }

  const onPointerUp = (e: React.PointerEvent) => {
    const start = swipeRef.current
    swipeRef.current = null
    if (!start) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      go(dx < 0 ? safeActive + 1 : safeActive - 1)
    }
  }

  const isExternalLink = Boolean(current.link?.href.startsWith('http'))

  return (
    <>
      <Reveal direction="up" distance={18} duration={0.55}>
        <div
          role="region"
          aria-roledescription="carrossel"
          aria-label="Projetos desenvolvidos"
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="overflow-hidden rounded-3xl border border-line/90 bg-white shadow-[0_28px_70px_-34px_rgba(10,15,31,0.22)] outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
        >
          {/* 1. Barra integrada de indicação e navegação entre projetos */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-gradient-to-r from-ink via-ink2 to-ink px-4 py-3.5 text-white sm:px-7 sm:py-4">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <span className="inline-flex shrink-0 items-center rounded-full border border-cobalt/40 bg-cobalt/20 px-2.5 py-1 font-display text-xs font-bold tracking-wider text-blue-200">
                {String(safeActive + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>

              {/* Seletor direto por nome no desktop/tablet */}
              {total > 1 && (
                <div className="hidden items-center gap-1.5 md:flex" role="tablist" aria-label="Selecionar projeto">
                  {projects.map((p, i) => {
                    const isCurrent = i === safeActive
                    return (
                      <button
                        key={p.name}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        onClick={() => setActive(i)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-cobalt ${
                          isCurrent
                            ? 'bg-cobalt text-white shadow-[0_6px_16px_-4px_rgba(47,91,255,0.85)]'
                            : 'text-white/70 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {p.name}
                      </button>
                    )
                  })}
                </div>
              )}

              {/* Nome resumido no mobile */}
              <span className="truncate font-display text-sm font-bold text-white md:hidden">
                {current.name}
              </span>
            </div>

            {/* Controles anterior / próximo + dots no mobile */}
            {total > 1 && (
              <div className="flex items-center gap-2">
                <div className="mr-1 flex items-center gap-1.5 md:hidden" aria-hidden>
                  {projects.map((p, i) => (
                    <span
                      key={p.name}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === safeActive ? 'w-5 bg-cobalt' : 'w-1.5 bg-white/30'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => go(safeActive - 1)}
                  aria-label="Projeto anterior"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/[0.06] text-white transition duration-200 hover:scale-105 hover:border-cobalt hover:bg-cobalt active:scale-95 focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => go(safeActive + 1)}
                  aria-label="Próximo projeto"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/[0.06] text-white transition duration-200 hover:scale-105 hover:border-cobalt hover:bg-cobalt active:scale-95 focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>

          {/* 2. Composição principal integrada: Imagem (esquerda) + Informações (direita) */}
          <article className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Coluna esquerda (desktop) / 2º bloco (mobile): Imagem e galeria */}
            {activeImg && (
              <div
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => { swipeRef.current = null }}
                className="flex min-w-0 flex-col justify-between border-b border-line/80 bg-gradient-to-b from-[#F8FAFC] to-[#F1F5F9] p-4 sm:p-6 lg:border-b-0 lg:border-r lg:p-7"
              >
                <Reveal direction="none" scale={0.96} duration={0.55} delay={0.08} className="min-w-0">
                  <div className="overflow-hidden rounded-2xl border border-line/90 bg-white shadow-[0_20px_48px_-22px_rgba(10,15,31,0.28)]">
                    {/* Barra de janela do mockup */}
                    <div className="flex items-center justify-between gap-2 border-b border-line/80 bg-[#F8FAFC] px-3 py-2.5 sm:px-3.5">
                      <div className="flex shrink-0 items-center gap-1.5" aria-hidden>
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      </div>
                      <span className="min-w-0 flex-1 truncate px-1 text-center text-[11px] font-medium text-muted sm:px-2">
                        {current.name} • {activeImg.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold text-ink/75 transition hover:bg-cobalt-soft hover:text-cobalt focus-visible:ring-2 focus-visible:ring-cobalt"
                      >
                        <Maximize2 size={12} aria-hidden />
                        Ampliar
                      </button>
                    </div>

                    {/* Captura principal com transição suave na troca */}
                    <button
                      key={`${current.name}-${activeImg.src}`}
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={`Ampliar imagem ${activeImg.label} de ${current.name}`}
                      className="project-fade group relative block aspect-[16/10] w-full overflow-hidden bg-white text-left"
                    >
                      <img
                        src={activeImg.src}
                        alt={`Tela ${activeImg.label} do projeto ${current.name}`}
                        draggable={false}
                        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                      />
                      <span className="pointer-events-none absolute bottom-3 right-3 rounded-lg bg-ink/85 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition duration-200 group-hover:opacity-100">
                        Clique para ampliar
                      </span>
                    </button>
                  </div>
                </Reveal>

                {/* Miniaturas das telas do projeto */}
                {gallery.length > 1 && (
                  <div className="mt-3.5 grid grid-cols-3 gap-2 sm:gap-2.5">
                    {gallery.map((img, idx) => {
                      const selected = idx === safeImgIndex
                      return (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setImgIndex(idx)}
                          aria-pressed={selected}
                          className={`group min-w-0 overflow-hidden rounded-xl border bg-white text-left transition-all duration-200 focus-visible:ring-2 focus-visible:ring-cobalt ${
                            selected
                              ? 'border-cobalt shadow-[0_6px_16px_-8px_rgba(47,91,255,0.45)] ring-2 ring-cobalt/20'
                              : 'border-line opacity-80 hover:border-cobalt/50 hover:opacity-100'
                          }`}
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden border-b border-line bg-paper">
                            <img
                              src={img.src}
                              alt={img.label}
                              loading="lazy"
                              className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                            />
                          </div>
                          <span className={`block truncate px-2.5 py-1.5 text-[11px] font-medium ${selected ? 'font-bold text-cobalt' : 'text-muted'}`}>
                            {img.label}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Coluna direita (desktop) / Blocos 3..7 (mobile): Detalhes do projeto */}
            <Stagger
              key={current.name}
              delayChildren={0.04}
              staggerDelay={0.05}
              direction="up"
              distance={10}
              duration={0.4}
              className="flex min-w-0 flex-col justify-between p-5 sm:p-7 lg:p-8"
            >
              {/* 3. Nome e categoria */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-cobalt/20 bg-cobalt-soft px-3 py-1 text-xs font-bold text-cobalt">
                    {current.category}
                  </span>
                  {current.tagline && (
                    <span className="text-xs font-medium text-muted">{current.tagline}</span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-[1.7rem]">
                  {current.name}
                </h3>
              </div>

              {/* 4. Descrição + contexto Problema & Solução */}
              <div className="mt-3.5 space-y-3">
                <p className="text-[15px] leading-relaxed text-ink/85">{current.description}</p>

                <dl className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div className="rounded-xl border border-line/80 bg-paper/75 p-3">
                    <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink">
                      <AlertCircle size={12} className="text-cobalt" aria-hidden />
                      <span>Problema</span>
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-muted">{current.problem}</dd>
                  </div>
                  <div className="rounded-xl border border-cobalt/15 bg-[#F5F7FF] p-3">
                    <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink">
                      <Sparkles size={12} className="text-cobalt" aria-hidden />
                      <span>Solução</span>
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-ink/80">{current.solution}</dd>
                  </div>
                </dl>
              </div>

              {/* 5. Principais funcionalidades */}
              <div className="mt-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                  Principais funcionalidades
                </p>
                <ul className="mt-2 grid gap-x-3 gap-y-1.5 sm:grid-cols-2">
                  {current.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-xs leading-relaxed text-ink/85 sm:text-[13px]">
                      <Check size={14} strokeWidth={2.3} className="mt-0.5 shrink-0 text-cobalt" aria-hidden />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 6. Tecnologias */}
              {current.tech.length > 0 && (
                <div className="mt-4 border-t border-line/80 pt-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                    Tecnologias utilizadas
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {current.tech.map(t => (
                      <li
                        key={t}
                        className="rounded-full border border-cobalt/15 bg-cobalt-soft/60 px-2.5 py-1 text-xs font-semibold text-cobalt"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 7. Botões de ação */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {current.link && (
                  <a
                    href={current.link.href}
                    {...(isExternalLink ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group/btn inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-cobalt px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_26px_-10px_rgba(47,91,255,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cobalt-dark active:translate-y-0 sm:flex-none"
                  >
                    <span>{current.link.label}</span>
                    <ExternalLink
                      size={15}
                      className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      aria-hidden
                    />
                  </a>
                )}
                {activeImg && (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-all duration-200 hover:border-cobalt/50 hover:text-cobalt focus-visible:ring-2 focus-visible:ring-cobalt"
                  >
                    <Maximize2 size={15} aria-hidden />
                    <span>Ampliar telas</span>
                  </button>
                )}
              </div>
            </Stagger>
          </article>
        </div>
      </Reveal>

      {/* Lightbox modal for full inspection */}
      {lightboxOpen && activeImg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${current.name} - ${activeImg.label}`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-ink2 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
              <div>
                <p className="font-display text-sm font-bold sm:text-base">{current.name}</p>
                <p className="text-xs text-white/60">
                  {activeImg.label} ({safeImgIndex + 1}/{gallery.length})
                </p>
              </div>
              <div className="flex items-center gap-2">
                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setImgIndex(i => (i - 1 + gallery.length) % gallery.length)}
                      aria-label="Tela anterior"
                      className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 text-white/80 transition hover:bg-white/10 hover:text-white"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setImgIndex(i => (i + 1) % gallery.length)}
                      aria-label="Próxima tela"
                      className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 text-white/80 transition hover:bg-white/10 hover:text-white"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Fechar visualização"
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto bg-[#070B16] p-3 sm:p-5">
              <img
                src={activeImg.src}
                alt={`Tela ${activeImg.label} do projeto ${current.name}`}
                className="mx-auto h-auto w-full rounded-lg border border-white/10"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
