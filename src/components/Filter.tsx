"use client"
import { useState } from 'react'

export default function Filter({ onChange }: { onChange?: (filters: any) => void }) {
  const [type, setType] = useState('')
  return (
    <div className="p-4 border rounded">
      <label className="block text-sm">Tipo</label>
      <select value={type} onChange={(e) => { setType(e.target.value); onChange?.({ type: e.target.value }) }} className="w-full mt-2">
        <option value="">Todos</option>
        <option value="Clássico">Clássico</option>
        <option value="Infantil">Infantil</option>
        <option value="Gamer">Gamer</option>
      </select>
    </div>
  )
}
