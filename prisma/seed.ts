import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient()

async function main() {
  const products = [
    {
      name: 'Puf Clássico Grande',
      slug: 'puf-classico-grande',
      description:
        'Puf clássico estofado com base reforçada, acabamento em costura dupla e enchimento confortável. Ideal para salas de estar e varandas.',
      price: '299.90',
      category: 'Clássico',
      material: 'Veludo',
      size: 'Grande',
      color: 'Rosa',
      images: [
        { url: 'https://example.com/images/puf-classico-1.jpg', alt: 'Puf clássico vista frontal' },
        { url: 'https://example.com/images/puf-classico-2.jpg', alt: 'Detalhe do tecido e costura' }
      ]
    },
    {
      name: 'Puf Redondo Infantil',
      slug: 'puf-redondo-infantil',
      description:
        'Puf redondo com espuma macia, perfeito para quartos infantis. Tecido resistente e lavável.',
      price: '149.90',
      category: 'Infantil',
      material: 'Algodão',
      size: 'Médio',
      color: 'Azul',
      images: [
        { url: 'https://example.com/images/puf-infantil-1.jpg', alt: 'Puf redondo infantil' },
        { url: 'https://example.com/images/puf-infantil-2.jpg', alt: 'Puf infantil no quarto' }
      ]
    },
    {
      name: 'Puf Gamer Retangular',
      slug: 'puf-gamer-retangular',
      description:
        'Puf com design ergonômico para sessões de jogos. Forro resistente, costura reforçada e enchimento de alta densidade.',
      price: '399.00',
      category: 'Gamer',
      material: 'Poliéster',
      size: 'Grande',
      color: 'Preto',
      images: [
        { url: 'https://example.com/images/puf-gamer-1.jpg', alt: 'Puf gamer frontal' },
        { url: 'https://example.com/images/puf-gamer-2.jpg', alt: 'Puf gamer lateral' },
        { url: 'https://example.com/images/puf-gamer-3.jpg', alt: 'Detalhe do enchimento' }
      ]
    },
    {
      name: 'Puf Sob Consulta - Personalizado',
      slug: 'puf-personalizado-sob-consulta',
      description:
        'Puf sob medida: escolha tecido, enchimento e medidas. Ideal para projetos personalizados e reformas.',
      price: null,
      priceLabel: 'Sob consulta',
      category: 'Personalizado',
      material: 'Personalizável',
      size: 'Sob medida',
      color: 'Variável',
      images: [
        { url: 'https://example.com/images/puf-personalizado-1.jpg', alt: 'Puf personalizado exemplo 1' },
        { url: 'https://example.com/images/puf-personalizado-2.jpg', alt: 'Opções de tecido' }
      ]
    }
  ]

  for (const p of products) {
    await prisma.product.create({
      data: {
        name: p.name,
        slug: p.slug,
        description: p.description,
        price: p.price ? new Prisma.Decimal(p.price) : null,
        priceLabel: p.priceLabel ?? null,
        category: p.category,
        material: p.material,
        size: p.size,
        color: p.color,
        images: {
          create: p.images.map((i: { url: string; alt?: string }) => ({ url: i.url, alt: i.alt }))
        }
      }
    })
  }

  console.log('Seed concluído: inseridos', products.length, 'produtos')
}

main()
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
