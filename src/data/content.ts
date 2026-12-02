import { Globe, LayoutDashboard, Bot, Workflow, FileX, Clock, Users, MessageSquareOff, Unplug, Lightbulb, type LucideIcon } from 'lucide-react'
import { msgs } from '../config/site'

export const problems: { icon: LucideIcon; text: string }[] = [
  { icon: FileX, text: 'Sua empresa ainda não tem um site profissional?' },
  { icon: Clock, text: 'Você perde horas em tarefas manuais e repetitivas?' },
  { icon: Users, text: 'Pedidos, clientes e informações estão espalhados?' },
  { icon: MessageSquareOff, text: 'Seus clientes esperam muito para ser atendidos?' },
  { icon: Unplug, text: 'Suas ferramentas não conversam entre si?' },
  { icon: Lightbulb, text: 'Tem uma ideia de sistema, mas não sabe por onde começar?' },
]

export const services = [
  { icon: Globe, title: 'Sites e presença digital', msg: msgs.site, cta: 'Quero desenvolver meu site',
    items: ['Sites institucionais', 'Landing pages', 'Catálogos digitais', 'Páginas de divulgação de serviços'],
    benefit: 'Transmita profissionalismo e facilite o contato dos clientes.' },
  { icon: LayoutDashboard, title: 'Sistemas personalizados', msg: msgs.system, cta: 'Preciso de um sistema',
    items: ['Sistemas de gestão', 'Controle de pedidos e clientes', 'Painéis administrativos', 'Feito conforme a sua operação'],
    benefit: 'Centralize informações e reduza o trabalho manual.' },
  { icon: Bot, title: 'Inteligência artificial', msg: msgs.ai, cta: 'Quero um agente de IA',
    items: ['Agentes e assistentes virtuais', 'Chatbots', 'Atendimento automatizado', 'IA integrada a sistemas existentes'],
    benefit: 'Responda mais rápido e libere tempo da sua equipe.' },
  { icon: Workflow, title: 'Automações e integrações', msg: msgs.auto, cta: 'Quero automatizar meu negócio',
    items: ['Automação de tarefas', 'Integração entre plataformas', 'Fluxos e notificações automáticas', 'Conexão entre sistemas'],
    benefit: 'Acabe com o retrabalho e deixe os processos mais ágeis.' },
]

export type Category = 'Sites' | 'Sistemas' | 'Automações' | 'Inteligência artificial'
export interface ProjectImage {
  src: string
  label: string
}
export interface Project {
  name: string; category: Category; tagline?: string; description: string; problem: string; solution: string
  features: string[]; tech: string[]; image?: string; images?: ProjectImage[]; link?: { href: string; label: string }; placeholder?: boolean
}
// ➜ Para adicionar um projeto: adicione um item abaixo e substitua o href do link pela URL publicada quando estiver no ar.
export const projects: Project[] = [
  {
    name: 'Allsprot Orders',
    category: 'Sistemas',
    tagline: 'Gestão de pedidos e emissão de recibos',
    description: 'Sistema próprio de gestão de pedidos e geração de recibos para um negócio familiar.',
    problem: 'Organizar pedidos, clientes, preços diferenciados e recibos de uma operação familiar em um só lugar.',
    solution: 'Painel web com visão geral, cadastro de clientes e produtos, histórico com busca, preços por cliente e impressão de recibos.',
    features: ['Dashboard com visão geral', 'Histórico e busca de pedidos', 'Clientes e produtos', 'Preços por cliente', 'Impressão de recibos'],
    tech: ['React', 'TypeScript', 'Painel Web'],
    image: '/projects/allsprot-orders/allsprot-orders-dashboard.png',
    images: [
      { src: '/projects/allsprot-orders/allsprot-orders-pedidos.png', label: 'Histórico de pedidos' },
      { src: '/projects/allsprot-orders/allsprot-orders-dashboard.png', label: 'Dashboard' },
      { src: '/projects/allsprot-orders/allsprot-orders-detalhes-pedido.png', label: 'Detalhes e recibo' },
    ],
    link: { href: 'https://allsprot-orders.vercel.app/', label: 'Ver site no ar' },
  },
  {
    name: 'Studio Aura',
    category: 'Sites',
    tagline: 'Design de interiores de alto padrão',
    description: 'Landing page editorial desenvolvida para estúdio de arquitetura e design de interiores.',
    problem: 'Transmitir sofisticação, autoridade e curadoria visual para atrair clientes interessados em projetos residenciais exclusivos.',
    solution: 'Site institucional com hero imersiva, galeria de projetos selecionados, história do estúdio, depoimentos e formulário de consultoria.',
    features: ['Hero imersiva de alto impacto', 'Galeria de projetos selecionados', 'Apresentação e métricas', 'Depoimentos de clientes', 'Formulário de consultoria'],
    tech: ['React', 'Tailwind CSS', 'Landing Page'],
    image: '/projects/studio-aura/studio-aura-hero.png',
    images: [
      { src: '/projects/studio-aura/studio-aura-landing-page-full.png', label: 'Página completa' },
      { src: '/projects/studio-aura/studio-aura-hero.png', label: 'Tela inicial' },
      { src: '/projects/studio-aura/studio-aura-portifolio.png', label: 'Portfólio' },
    ],
    link: { href: 'https://wendel-dev-one.github.io/aura-studio/', label: 'Ver site no ar' },
  },
  {
    name: 'SyntaxWear',
    category: 'Sites',
    tagline: 'E-commerce e vitrine de moda urbana',
    description: 'Loja virtual e catálogo digital de calçados e streetwear com navegação por estilos.',
    problem: 'Apresentar lançamentos, categorias de estilo e catálogo de produtos de forma moderna, clara e pronta para compra.',
    solution: 'Vitrine digital com hero de campanha, seleção por estilos (Casual, Esporte, Moderno, Futurista), catálogo com preços e página de lojas.',
    features: ['Vitrine de lançamentos', 'Navegação por estilos', 'Catálogo com preços', 'Página de lojas físicas', 'Layout responsivo'],
    tech: ['HTML5', 'CSS3', 'E-commerce UI'],
    image: '/projects/syntax-wear/syntaxWear-inical-page.png',
    images: [
      { src: '/projects/syntax-wear/syntaxWear-produtos.png', label: 'Lista de produtos' },
      { src: '/projects/syntax-wear/syntaxWear-nossas-lojas.png', label: 'Nossas lojas' },
      { src: '/projects/syntax-wear/syntaxWear-inical-page.png', label: 'Página inicial' },
    ],
    link: { href: 'https://syntax-wear-app-q139.vercel.app/', label: 'Ver site no ar' },
  },
  {
    name: 'King Burger',
    category: 'Sites',
    tagline: 'Site promocional e cardápio interativo',
    description: 'Página comercial de alta conversão com campanhas promocionais e cardápio filtrável.',
    problem: 'Dar destaque visual a combos promocionais, qualidade dos ingredientes e cardápio completo de maneira rápida no celular e no desktop.',
    solution: 'Landing page com banners de ofertas, seção de ingredientes premium, campanhas temáticas, menu com filtro por categoria e divulgação do app.',
    features: ['Banners de ofertas e combos', 'Menu com filtro por categoria', 'Vitrine de ingredientes', 'Campanha Kids Menu', 'Divulgação de aplicativo'],
    tech: ['React', 'Tailwind CSS', 'Cardápio Digital'],
    image: '/projects/king-burguer/king-burguer-promo.png',
    images: [
      { src: '/projects/king-burguer/king-burguer-full-page.png', label: 'Página completa' },
      { src: '/projects/king-burguer/king-burguer-promo.png', label: 'Promoções' },
      { src: '/projects/king-burguer/king-burguer-menu.png', label: 'Cardápio' },
    ],
    link: { href: 'https://wendel-dev-one.github.io/king-burguer-project/', label: 'Ver site no ar' },
  },
]

export const steps = [
  ['Conversa inicial', 'Você apresenta a necessidade, a ideia ou o problema.'],
  ['Planejamento', 'Analiso o caso e defino a melhor solução, o escopo e as funcionalidades.'],
  ['Desenvolvimento', 'A solução é construída conforme o combinado, com você acompanhando o andamento.'],
  ['Entrega', 'Apresentação, testes e entrega do projeto.'],
  ['Suporte', 'Orientação e suporte conforme as condições acordadas em cada projeto.'],
]

export const differentials = [
  ['Atendimento direto', 'Contato próximo durante todo o desenvolvimento.'],
  ['Soluções personalizadas', 'Cada projeto parte das necessidades do seu negócio.'],
  ['Comunicação clara', 'Explicações sem complicação técnica.'],
  ['Foco em resolver problemas', 'Tecnologia aplicada a necessidades reais.'],
  ['Responsividade', 'Soluções preparadas para celular, tablet e computador.'],
  ['Compromisso com a entrega', 'Desenvolvimento organizado e alinhado ao escopo.'],
]

export const faq = [
  ['Quanto custa um site ou sistema?', 'Depende do que você precisa: tamanho, funcionalidades e integrações. Cada projeto recebe um orçamento sob medida, depois de entender sua necessidade. Chame no WhatsApp e explique sua ideia.'],
  ['Qual é o prazo de desenvolvimento?', 'O prazo varia com a complexidade. Depois da conversa inicial, defino o escopo e informo uma estimativa realista antes de começarmos.'],
  ['Você desenvolve soluções personalizadas?', 'Sim. Trabalho com projetos sob medida, pensados para a rotina e os objetivos do seu negócio.'],
  ['O site funciona em celulares?', 'Sim. Os projetos são responsivos e se adaptam a celulares, tablets e computadores.'],
  ['Como funciona a hospedagem e o domínio?', 'Posso orientar na escolha e na configuração de hospedagem e domínio para o projeto entrar no ar. As condições são combinadas em cada caso.'],
  ['Posso pedir alterações depois da entrega?', 'Sim. Ajustes e novas funcionalidades podem ser combinados conforme o que foi acordado no projeto.'],
  ['Você desenvolve agentes de inteligência artificial?', 'Sim: assistentes virtuais, chatbots e atendimento automatizado, inclusive integrados a sistemas que você já usa.'],
  ['Dá para automatizar processos que minha empresa já usa?', 'Em muitos casos, sim. Avalio suas ferramentas e rotinas e digo o que pode ser automatizado ou integrado.'],
  ['Como funciona o suporte após a entrega?', 'O suporte é definido junto com o projeto: orientação de uso e atendimento de dúvidas, conforme o combinado.'],
]
