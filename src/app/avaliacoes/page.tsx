import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function AvaliacoesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-3xl mx-auto p-6 flex-1">
        <h1 className="text-2xl font-bold mb-4">Avaliações</h1>
        <p>Depoimentos de clientes — nome, comentário, nota e foto opcional.</p>
      </main>
      <Footer />
    </div>
  )
}
