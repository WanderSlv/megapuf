import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function SobrePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-4xl mx-auto p-6 flex-1">
        <h1 className="text-2xl font-bold mb-4">Sobre a Mega Puf</h1>
        <p>História da empresa, diferencial, fotos da fábrica e conteúdo humano.</p>
      </main>
      <Footer />
    </div>
  )
}
