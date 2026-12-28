// ÚNICO lugar para editar contatos, links e mensagens de WhatsApp.
export const site = {
  name: 'Wendel Silva',
  role: 'Soluções digitais sob medida',
  whatsapp: '5511914608640',
  formspreeEndpoint: 'https://formspree.io/f/maejwzlo',
  email: 'wendelsilva.devtech@gmail.com',
  github: 'https://github.com/Wendel-dev-one',
  linkedin: 'https://www.linkedin.com/in/wendel-silva-099400450/',
  photo: '/foto.jpeg', // ex.: '/foto.jpg' (coloque o arquivo em /public)
  minProjectsForFilter: 4, // filtro por categoria só aparece com X projetos reais
}
export const msgs = {
  default: 'Olá, Wendel! Vi seu portfólio e gostaria de solicitar um orçamento.',
  site: 'Olá, Wendel! Quero desenvolver meu site.',
  system: 'Olá, Wendel! Preciso de um sistema para o meu negócio.',
  auto: 'Olá, Wendel! Quero automatizar processos do meu negócio.',
  ai: 'Olá, Wendel! Tenho interesse em um agente de IA / chatbot.',
  talk: 'Olá, Wendel! Vamos conversar sobre meu projeto?',
}
export const wa = (m: string = msgs.default) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(m)}`

