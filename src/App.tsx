import { Header, Footer, FloatingWhatsApp } from './components/Layout'
import { Hero, Problems, Services, Projects, Process, About, Faq, Contact } from './sections'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero /><Problems /><Services /><Projects /><Process /><About /><Faq /><Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
