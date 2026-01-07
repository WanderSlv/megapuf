import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import prisma from '../lib/prisma'

export default async function Home() {
  const products = await prisma.product.findMany({ take: 4, include: { images: true } })
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-5xl mx-auto p-6 flex-1">
        <section className="mb-8">
          <h1 className="text-3xl font-bold">Pufs de qualidade, feitos para durar</h1>
          <p className="mt-2 text-gray-700">Fabricação própria · Reforma especializada · Materiais de qualidade</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Pufs mais vendidos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {products.map((p) => (
              // @ts-ignore
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
