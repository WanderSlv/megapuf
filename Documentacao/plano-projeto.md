# Plano do Projeto — Mega Puf Design

## 1️⃣ O QUE COLOCAR NO SITE (FUNCIONALIDADES)

Pensando na Mega Puf Design (vende, fabrica e reforma pufs), o site deve ter 3 objetivos claros:

🎯 Objetivo principal

➡️ Gerar contato e venda (WhatsApp, Instagram, formulário)

🎯 Objetivo secundário

➡️ Mostrar qualidade, variedade e confiança

🎯 Objetivo futuro

➡️ Permitir crescer (mais produtos, avaliações, SEO, etc.)

### Funcionalidades essenciais (MVP)

🛋️ Catálogo de Pufs

- Lista de pufs
- Fotos (múltiplas)
- Nome
- Tipo (redondo, quadrado, gamer, infantil…)
- Tamanho
- Material
- Cor
- Preço (ou “sob consulta”)
- Botão “Pedir orçamento no WhatsApp”

🔍 Filtro de produtos

- Tipo
- Material
- Faixa de preço
- Tamanho

Isso já diferencia MUITO do Webnode.

🛠️ Reforma de Pufs (muito importante)

Uma página dedicada:

- Antes e depois (galeria)
- Explicação do processo
- Tipos de reforma:
  - Troca de tecido
  - Troca de enchimento
  - Conserto estrutural
- CTA forte: “Envie foto do seu puf no WhatsApp”

⭐ Avaliações / Depoimentos

- Nome do cliente
- Comentário
- Nota (1–5)
- (Opcional) foto

Mesmo poucas avaliações já passam confiança.

📞 Contato

- WhatsApp (principal)
- Instagram
- Endereço (se houver)
- Horário de atendimento

Formulário simples:

- Nome
- Telefone
- Mensagem


## 2️⃣ ESTRUTURA DO SITE (PÁGINAS)

🌐 Estrutura de páginas (simples e eficiente)

/
├── Home
├── Produtos
│   └── [slug]
├── Reforma de Pufs
├── Sobre a Mega Puf
├── Avaliações
├── Contato

### 🏠 HOME

Deve ser curta e impactante. Seções sugeridas:

- Hero: “Pufs de qualidade, feitos para durar” — Botão: Ver modelos | Pedir orçamento
- Destaques: Fabricação própria, Reforma especializada, Materiais de qualidade
- Pufs mais vendidos
- Antes e depois (reforma)
- Avaliações
- CTA final (WhatsApp)

### 🛋️ PRODUTOS

- Grid de pufs
- Filtros laterais
- Cada puf leva para uma página individual

Página do produto:

- Galeria de imagens
- Descrição
- Especificações
- Avaliações
- Botão WhatsApp já com mensagem pronta

### 🛠️ REFORMA DE PUFS

Página 100% focada em conversão:

- Fotos reais
- Explicação clara
- Benefícios
- CTA forte

### 🧱 SOBRE

Conteúdo humano:

- História da empresa
- Diferencial (qualidade, feito à mão, experiência)
- Fotos da fábrica (se tiver)


## 3️⃣ ESTRUTURA TÉCNICA (NEXT + POSTGRES)

Agora a parte que vai te dar nível profissional 🚀

### 🧠 Stack sugerido

- Next.js (App Router)
- PostgreSQL
- Prisma ORM
- Tailwind CSS
- NextAuth (futuro, se tiver admin)
- Upload de imagens: Cloudinary ou S3

### 🗃️ Modelagem básica do banco (exemplo)

Product
- id
- name
- slug
- description
- price
- category
- material
- size
- createdAt

ProductImage
- id
- productId
- url

Review
- id
- name
- rating
- comment
- createdAt

ContactMessage
- id
- name
- phone
- message
- createdAt


### 📂 Estrutura do projeto Next (sugerida)

src/
├── app/
│   ├── page.tsx (Home)
│   ├── produtos/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── reforma/
│   ├── sobre/
│   ├── contato/
│   └── avaliacoes/
├── components/
│   ├── ProductCard.tsx
│   ├── Filter.tsx
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/
│   ├── prisma.ts
│   └── whatsapp.ts


---

### Próximos passos sugeridos

1. Definir campos mínimos para o MVP (quantos produtos iniciais, fotos, categorias).
2. Criar esquema Prisma e migração inicial.
3. Implementar páginas Home, Produtos e Reforma com placeholders de conteúdo.
4. Integrar botão WhatsApp com mensagem pronta.
5. Planejar deploy (Vercel) e host de imagens (Cloudinary/S3).
