import { useEffect, useRef, type ReactNode } from 'react'
import { MessageCircle } from 'lucide-react'
import { wa } from '../config/site'

export const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
)

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}

export function SectionTitle({ title, text, dark = false }: { title: string; text?: string; dark?: boolean }) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-14">
      <h2 className={`font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg ${dark ? 'text-white/70' : 'text-muted'}`}>{text}</p>}
    </div>
  )
}

export function Button({ href, children, variant = 'primary', whatsapp = false, className = '' }:
  { href: string; children: ReactNode; variant?: 'primary' | 'ghost' | 'ghostDark'; whatsapp?: boolean; className?: string }) {
  const styles = {
    primary: 'bg-cobalt text-white hover:bg-cobalt-dark shadow-[0_10px_30px_-12px_rgba(47,91,255,.9)]',
    ghost: 'border border-line bg-white text-ink hover:border-cobalt hover:text-cobalt',
    ghostDark: 'border border-white/25 text-white hover:bg-white/10',
  }[variant]
  const ext = href.startsWith('http')
  return (
    <a href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-bold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 ${styles} ${className}`}>
      {whatsapp && <MessageCircle size={19} aria-hidden />}{children}
    </a>
  )
}
export const WaButton = ({ msg, children, variant, className }: { msg?: string; children: ReactNode; variant?: 'primary' | 'ghost' | 'ghostDark'; className?: string }) => (
  <Button href={wa(msg)} whatsapp variant={variant} className={className}>{children}</Button>
)
