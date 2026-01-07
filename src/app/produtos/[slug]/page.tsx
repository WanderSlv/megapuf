import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'
import prisma from '../../../lib/prisma'
import { buildWhatsAppLink } from '../../../lib/whatsapp'

type Params = { params: { slug: string } }

export default async function ProdutoPage({ params }: Params) {
  const slug = params.slug
  const product = await prisma.product.findUnique({ where: { slug }, include: { images: true, reviews: true } })
  if (!product) return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-5xl mx-auto p-6 flex-1">Produto não encontrado</main>
      <Footer />
    </div>
  )

  const whatsapp = buildWhatsAppLink('5511999999999', `Olá, tenho interesse no produto ${product.name} (slug: ${product.slug})`)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-3xl mx-auto p-6 flex-1">
        <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
        <p className="text-sm text-gray-600 mb-4">{product.description}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            {product.images?.map((img) => (
              // @ts-ignore
              <img key={img.id} src={img.url} alt={img.alt ?? product.name} className="w-full h-48 object-cover mb-2" />
            ))}
          </div>
          <div>
            <p className="font-semibold">Preço: {product.price ? `R$ ${product.price}` : product.priceLabel ?? '—'}</p>
            <p>Material: {product.material}</p>
            <p>Tamanho: {product.size}</p>
            <p>Cor: {product.color}</p>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-block mt-4 bg-green-600 text-white px-4 py-2 rounded">Pedir orçamento no WhatsApp</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
