// src/app/test/page.tsx
import prisma from '../../lib/prisma'

export default async function TestPage() {
  const products = await prisma.product.findMany()
  return <pre>{JSON.stringify(products, null, 2)}</pre>
}