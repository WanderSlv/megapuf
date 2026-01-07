import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function ContatoPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-2xl mx-auto p-6 flex-1">
        <h1 className="text-2xl font-bold mb-4">Contato</h1>
        <p>WhatsApp: (11) 99999-9999</p>
        <p>Instagram: @megapuf</p>
        <form className="mt-4 grid gap-2">
          <input placeholder="Nome" className="border p-2" />
          <input placeholder="Telefone" className="border p-2" />
          <textarea placeholder="Mensagem" className="border p-2" />
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Enviar</button>
        </form>
      </main>
      <Footer />
    </div>
  )
}
