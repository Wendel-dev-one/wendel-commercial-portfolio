import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, Layers, Maximize2, X } from 'lucide-react'
import type { Project } from '../data/content'

interface Props {
  projects: Project[]
}

function getSignedOffset(index: number, active: number, total: number): number {
  if (total <= 1) return 0
  if (total === 2) return index === active ? 0 : 1
  let offset = index - active
  if (offset > total / 2) offset -= total
  if (offset < -total / 2) offset += total
  return offset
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
    if (e.key === 'ArrowRight') { e.preventDefault(); go(safeActive + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(safeActive - 1) }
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
    <div className="space-y-6">
      {/* 3D Coverflow Stage (adaptado do 3D Coverflow Carousel para a paleta ink + cobalt) */}
      <div
        role="region"
        aria-roledescription="carrossel"
        aria-label="Projetos em destaque"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { swipeRef.current = null }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink px-3 pb-8 pt-8 text-white shadow-[0_30px_80px_-25px_rgba(10,15,31,0.7)] outline-none focus-visible:ring-2 focus-visible:ring-cobalt sm:px-8 sm:pb-10 sm:pt-10"
      >
        {/* Ambient lighting + subtle grid */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="hero-grid absolute inset-0 opacity-60" />
          <div className="absolute left-1/2 top-1/2 h-[360px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cobalt/25 blur-[110px]" />
        </div>

        {/* Eyebrow */}
        <div className="relative z-10 mb-6 flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-200/80 sm:mb-8">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-cobalt/70" aria-hidden />
          <span>Projetos em destaque</span>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-cobalt/70" aria-hidden />
        </div>

        {/* 3D Perspective Stage */}
        <div
          className="relative z-10 mx-auto flex h-[330px] w-full max-w-4xl select-none items-center justify-center sm:h-[380px]"
          style={{ perspective: '1200px' }}
        >
          <div className="relative flex h-full w-full items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
            {projects.map((proj, i) => {
              const offset = getSignedOffset(i, safeActive, total)
              const isCenter = offset === 0
              const abs = Math.abs(offset)

              let transform = 'translateX(0%) translateZ(0px) rotateY(0deg) scale(1)'
              let opacity = 1
              let zIndex = 30
              let pointerEvents: 'auto' | 'none' = 'auto'

              if (offset === -1) {
                transform = 'translateX(-72%) translateZ(-120px) rotateY(22deg) scale(0.85)'
                opacity = 0.72
                zIndex = 20
              } else if (offset === 1) {
                transform = 'translateX(72%) translateZ(-120px) rotateY(-22deg) scale(0.85)'
                opacity = 0.72
                zIndex = 20
              } else if (abs >= 2) {
                transform = `translateX(${offset > 0 ? 96 : -96}%) translateZ(-240px) rotateY(${offset > 0 ? -34 : 34}deg) scale(0.68)`
                opacity = total <= 4 ? 0 : 0.28
                zIndex = 10
                pointerEvents = total <= 4 ? 'none' : 'auto'
              }

              const cover = proj.images?.[0]?.src ?? proj.image

              return (
                <button
                  key={proj.name}
                  type="button"
                  onClick={() => (isCenter ? setLightboxOpen(true) : setActive(i))}
                  aria-label={isCenter ? `Ampliar telas de ${proj.name}` : `Selecionar projeto ${proj.name}`}
                  aria-current={isCenter ? 'true' : undefined}
                  style={{
                    transform,
                    opacity,
                    zIndex,
                    pointerEvents,
                    transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, box-shadow 420ms ease',
                  }}
                  className={`group absolute h-[310px] w-[240px] overflow-hidden rounded-2xl border text-left sm:h-[360px] sm:w-[300px] md:w-[340px] ${
                    isCenter
                      ? 'border-white/25 bg-ink2 shadow-[0_26px_65px_-16px_rgba(47,91,255,0.55)] ring-1 ring-cobalt/40'
                      : 'border-white/10 bg-ink2/80 shadow-xl hover:opacity-90'
                  }`}
                >
                  {cover && (
                    <img
                      src={cover}
                      alt={`Prévia do projeto ${proj.name}`}
                      draggable={false}
                      className={`h-full w-full object-cover object-top transition duration-500 ${
                        isCenter ? 'group-hover:scale-[1.03]' : 'brightness-75'
                      }`}
                    />
                  )}

                  {/* Dark gradient overlay for legibility */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913] via-[#060913]/75 to-black/25" />

                  {/* Top badge */}
                  <div className="absolute right-3.5 top-3.5 rounded-full border border-white/15 bg-ink/75 px-3 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-md">
                    #{proj.category}
                  </div>

                  {/* Bottom card info */}
                  <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                    <p className="font-display text-lg font-extrabold uppercase tracking-tight text-white sm:text-xl">
                      {proj.name}
                    </p>
                    {proj.tagline && (
                      <p className="mt-1 line-clamp-2 text-xs text-white/75">{proj.tagline}</p>
                    )}
                    <div className="mx-auto my-3 h-0.5 w-8 rounded-full bg-cobalt/80" />
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider transition ${
                        isCenter
                          ? 'bg-cobalt text-white shadow-[0_8px_20px_-6px_rgba(47,91,255,0.9)]'
                          : 'border border-white/20 bg-white/10 text-white/85'
                      }`}
                    >
                      {isCenter ? (
                        <>
                          <Layers size={12} aria-hidden />
                          {proj.images?.length ?? 1} telas • Ativo
                        </>
                      ) : (
                        'Ver projeto'
                      )}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Left & Right navigation arrows */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(safeActive - 1)}
                aria-label="Projeto anterior"
                className="absolute left-0 top-1/2 z-40 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink/85 text-white shadow-lg backdrop-blur-md transition hover:border-cobalt hover:bg-cobalt sm:left-2"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => go(safeActive + 1)}
                aria-label="Próximo projeto"
                className="absolute right-0 top-1/2 z-40 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink/85 text-white shadow-lg backdrop-blur-md transition hover:border-cobalt hover:bg-cobalt sm:right-2"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        {/* Pagination dots */}
        {total > 1 && (
          <div className="relative z-10 mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Selecionar projeto">
            {projects.map((p, i) => {
              const isCurrent = i === safeActive
              return (
                <button
                  key={p.name}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Ir para ${p.name}`}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isCurrent ? 'w-8 bg-cobalt shadow-[0_0_12px_rgba(47,91,255,0.8)]' : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              )
            })}
          </div>
        )}
      </div>

      {/* Detalhes do projeto selecionado + galeria de telas da pasta */}
      <article className="grid overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-32px_rgba(10,15,31,0.22)] lg:grid-cols-[1fr_1.05fr]">
        <div className="p-6 sm:p-8">
          <span className="rounded-full bg-cobalt-soft px-3 py-1 text-xs font-bold text-cobalt">{current.category}</span>
          <h3 className="mt-3 font-display text-xl font-bold">{current.name}</h3>
          <p className="mt-2 text-muted">{current.description}</p>
          <dl className="mt-5 grid gap-3 text-sm">
            <div><dt className="font-bold">Problema</dt><dd className="text-muted">{current.problem}</dd></div>
            <div><dt className="font-bold">Solução</dt><dd className="text-muted">{current.solution}</dd></div>
          </dl>
          <ul className="mt-4 flex flex-wrap gap-2">
            {current.features.map(f => (
              <li key={f} className="rounded-lg bg-paper px-3 py-1.5 text-xs">{f}</li>
            ))}
          </ul>
          {current.tech.length > 0 && (
            <p className="mt-4 text-xs text-muted">Tecnologias: {current.tech.join(', ')}</p>
          )}
          {current.link && (
            <a
              href={current.link.href}
              {...(isExternalLink ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-bold text-cobalt transition hover:gap-3"
            >
              {current.link.label} <ExternalLink size={16} />
            </a>
          )}
        </div>

        {/* Multi-screen gallery for the selected project */}
        {activeImg && (
          <div className="flex flex-col justify-between border-t border-line bg-[#F8FAFC] p-5 sm:p-7 lg:border-l lg:border-t-0">
            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">
                  Telas do projeto • {activeImg.label}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-2.5 py-1.5 text-xs font-semibold text-ink transition hover:border-cobalt hover:text-cobalt"
                >
                  <Maximize2 size={13} aria-hidden />
                  Ampliar tela
                </button>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Ampliar imagem ${activeImg.label} de ${current.name}`}
                className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-white text-left shadow-sm"
              >
                <img
                  src={activeImg.src}
                  alt={`Tela ${activeImg.label} do projeto ${current.name}`}
                  className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                />
                <span className="pointer-events-none absolute bottom-3 right-3 rounded-lg bg-ink/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                  Clique para ampliar
                </span>
              </button>
            </div>

            {gallery.length > 1 && (
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {gallery.map((img, idx) => {
                  const selected = idx === safeImgIndex
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setImgIndex(idx)}
                      aria-pressed={selected}
                      className={`group overflow-hidden rounded-xl border bg-white text-left transition ${
                        selected
                          ? 'border-cobalt ring-2 ring-cobalt/20'
                          : 'border-line opacity-75 hover:border-cobalt/50 hover:opacity-100'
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
                      <span className={`block truncate px-2 py-1.5 text-[11px] font-medium ${selected ? 'text-cobalt font-bold' : 'text-muted'}`}>
                        {img.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </article>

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
                <p className="text-xs text-white/60">{activeImg.label} ({safeImgIndex + 1}/{gallery.length})</p>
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
    </div>
  )
}
