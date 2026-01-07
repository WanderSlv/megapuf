"use client"
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="w-full border-b py-4 px-6 flex items-center justify-between">
      <div className="text-xl font-bold">Mega Puf</div>
      <div className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/produtos">Produtos</Link>
        <Link href="/reforma">Reforma</Link>
        <Link href="/sobre">Sobre</Link>
        <Link href="/contato">Contato</Link>
      </div>
    </nav>
  )
}
