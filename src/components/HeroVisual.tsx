import { Bot, CheckCircle2, Sparkles, Workflow } from 'lucide-react'
import { Reveal, Stagger } from './motion'

const metrics = [
  { label: 'Pedidos', value: '148', delta: '+24%', bars: [38, 68, 52, 92, 74] },
  { label: 'Clientes', value: '64', delta: '+12%', bars: [34, 58, 48, 80, 66] },
  { label: 'Produtos', value: '92', delta: 'Ativo', bars: [45, 52, 68, 72, 86] },
]

const rows = [
  ['#001', 'Concluído', 'bg-emerald-400', 'text-emerald-300 bg-emerald-400/10 border-emerald-400/20'],
  ['#002', 'Concluído', 'bg-emerald-400', 'text-emerald-300 bg-emerald-400/10 border-emerald-400/20'],
  ['#003', 'Em preparo', 'bg-amber-400', 'text-amber-200 bg-amber-400/10 border-amber-400/20'],
]

export default function HeroVisual() {
  return (
    <Reveal
      direction="left"
      distance={28}
      scale={0.95}
      duration={0.65}
      delay={0.14}
      className="relative mx-auto w-full min-w-0 max-w-[540px] pb-12 pt-5 lg:ml-auto"
    >
      <div aria-hidden>
        {/* Ambient cobalt/cyan aura behind mockup */}
        <div className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-cobalt/25 blur-[70px]" />

        {/* Main dashboard card */}
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-ink2/95 to-[#0D1326]/95 p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-5">
          {/* Subtle top highlight */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          {/* Window bar */}
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-1.5">
              {[0, 1, 2].map(i => (
                <span key={i} className="h-2.5 w-2.5 rounded-full bg-white/25" />
              ))}
              <span className="ml-2 text-[11px] font-medium text-white/65">Painel de Operações</span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Sincronizado
            </span>
          </div>

          {/* KPI grid */}
          <Stagger
            className="grid grid-cols-3 gap-2 sm:gap-3"
            direction="up"
            distance={10}
            duration={0.4}
            delayChildren={0.28}
            staggerDelay={0.07}
          >
            {metrics.map(m => (
              <div key={m.label} className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2.5 sm:p-3">
                <div className="flex items-center justify-between gap-1">
                  <p className="text-[11px] font-medium text-white/70">{m.label}</p>
                  <span className="text-[10px] font-semibold text-blue-300">{m.delta}</span>
                </div>
                <p className="mt-1 font-display text-base font-bold text-white">{m.value}</p>
                <div className="mt-2.5 flex h-8 items-end gap-1">
                  {m.bars.map((h, j) => (
                    <span
                      key={j}
                      className="w-full rounded-sm bg-gradient-to-t from-cobalt/70 to-[#60A5FA]/90"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </Stagger>

          {/* Recent orders */}
          <Stagger
            className="mt-3.5 divide-y divide-white/[0.07] rounded-xl border border-white/[0.08] bg-white/[0.03] text-xs text-white/85"
            direction="up"
            distance={8}
            duration={0.38}
            delayChildren={0.42}
            staggerDelay={0.06}
          >
            {rows.map(([n, s, dot, pill]) => (
              <div key={n} className="flex items-center justify-between px-3.5 py-2.5">
                <span className="font-medium text-white/90">Pedido {n}</span>
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${pill}`}>
                  <i className={`h-1.5 w-1.5 rounded-full ${dot}`} />
                  {s}
                </span>
              </div>
            ))}
          </Stagger>

          {/* Integration footer strip */}
          <Reveal direction="none" duration={0.4} delay={0.55}>
            <div className="mt-3.5 flex items-center justify-end gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-2 text-[11px] text-white/75">
              <CheckCircle2 size={13} className="text-cobalt" />
              <span>WhatsApp • Planilhas • IA</span>
            </div>
          </Reveal>
        </div>

        {/* Floating AI Assistant bubble */}
        <div className="float absolute bottom-0 left-0 flex max-w-[248px] items-start gap-2.5 rounded-2xl rounded-bl-sm border border-white/80 bg-white p-3 text-ink shadow-[0_20px_45px_-12px_rgba(0,0,0,0.65)] sm:-left-5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-cobalt-soft text-cobalt">
            <Bot size={17} />
          </span>
          <div className="leading-snug">
            <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-cobalt">
              <Sparkles size={10} /> Agente de IA
            </span>
            <p className="mt-0.5 text-xs font-medium text-ink">Olá! Posso ajudar com o seu pedido?</p>
          </div>
        </div>

        {/* Floating Automation workflow badge */}
        <div
          className="float absolute right-0 top-0 flex items-center gap-2 rounded-xl border border-white/15 bg-ink/95 px-3.5 py-2.5 text-xs font-medium text-white shadow-[0_16px_40px_-10px_rgba(0,0,0,0.75)] backdrop-blur-md sm:-right-4"
          style={{ animationDelay: '1.5s' }}
        >
          <span className="grid h-6 w-6 place-items-center rounded-lg bg-cobalt/20 text-cobalt">
            <Workflow size={14} />
          </span>
          <span>Pedido → Aviso → Planilha</span>
        </div>
      </div>
    </Reveal>
  )
}
