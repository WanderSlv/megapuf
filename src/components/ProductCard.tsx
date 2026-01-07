import Link from 'next/link'

type Product = {
  id: number
  name: string
  slug: string
  price?: string | null
  priceLabel?: string | null
  images?: { url: string }[]
}

export default function ProductCard({ product }: { product: Product }) {
  const img = product.images && product.images[0]?.url
  return (
    <article className="border rounded p-4">
      {img ? <img src={img} alt={product.name} className="w-full h-40 object-cover mb-2" /> : null}
      <h3 className="font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-600">{product.price ? `R$ ${product.price}` : product.priceLabel ?? ''}</p>
      <Link href={`/produtos/${product.slug}`} className="text-blue-600 text-sm mt-2 inline-block">
        Ver produto
      </Link>
    </article>
  )
}
