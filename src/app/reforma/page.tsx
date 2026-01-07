import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function ReformaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-4xl mx-auto p-6 flex-1">
        <h1 className="text-2xl font-bold mb-4">Reforma de Pufs</h1>
        <p className="mb-4">Antes e depois — Galeria de reformas reais, explicação do processo e CTA para enviar foto pelo WhatsApp.</p>
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="border p-4">Galeria: Antes</div>
          <div className="border p-4">Galeria: Depois</div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
