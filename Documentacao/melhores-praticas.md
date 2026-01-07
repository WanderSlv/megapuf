# Melhores Práticas — Ferramentas e Arquitetura

Este documento reúne práticas recomendadas para as tecnologias propostas: Next.js, PostgreSQL, Prisma, Tailwind CSS, Cloudinary/S3, NextAuth e deploy.

## Next.js (App Router)

- Estruture rotas usando o `app/` (server components por padrão).
- Prefira Server Components para carregamento inicial e SEO; use Client Components apenas quando necessário (interatividade).
- Use `next/image` para imagens otimizadas (quando possível com host externo configurado).
- Gere páginas de produtos com `getStaticPaths`/`getStaticProps` (se muitos produtos, usar ISR ou renderização no servidor).
- Habilite headers e meta tags para SEO dinâmico por produto (Open Graph, title, description).

## PostgreSQL

- Use migrations versionadas (via Prisma Migrate).
- Modele índices em colunas frequentemente consultadas (`slug`, `category`, `material`).
- Use conexões pool (pg pool) e limites por ambiente.
- Planeje backups regulares e testes de restauração.

## Prisma ORM

- Mantenha o `schema.prisma` limpo e documentado.
- Use tipos corretos (ex.: `Decimal` para preço) e constraints (unique em `slug`).
- Execute `prisma migrate` a partir de CI para ambientes controlados.
- Use `prisma generate` no build.
- Trate erros de concorrência e falhas de transação com retries quando necessário.

## Upload de imagens (Cloudinary / S3)

- Armazene imagens originais + versões otimizadas (webp, diferentes tamanhos).
- Não salve imagens binárias no banco; armazene apenas URLs e metadados.
- Proteja credenciais via variáveis de ambiente e IAM roles (S3).
- Use upload direto do cliente para S3/Cloudinary quando possível (signed URLs) para reduzir custo do servidor.

## Tailwind CSS

- Use design tokens e classes utilitárias; mantenha componentes reutilizáveis.
- Purge/Optimizer ativado em produção para reduzir bundle.
- Documente componentes (Storybook ou exemplos) para consistência visual.

## Autenticação / Admin (NextAuth — futuro)

- Separe rota/admin protegida para gerenciar produtos e avaliações.
- Use providers simples (Google) ou email+senha com rate-limit.
- Proteja rotas de API com verificação de sessão e roles.

## SEO e Conteúdo

- Metatags por página/produto (title, description, OG image).
- Sitemap.xml e robots.txt.
- Schema.org (Product, Review) para rich snippets.

## Performance

- Minimizar requests: combine imagens, lazy-load e prefetch dados importantes.
- Ative compressão e HTTP caching (Cache-Control, ISR onde fizer sentido).
- Monitorar LCP, TTFB, CLS; otimizar imagens e fonts.

## Acessibilidade (a11y)

- Texto alternativo em todas as imagens.
- Contraste de cores adequado.
- Navegação por teclado e landmarks (header, main, footer).

## Segurança

- Nunca exponha chaves em código; use variáveis de ambiente.
- Valide todos os inputs do formulário no servidor e cliente.
- Proteja endpoints de upload e limitações por tamanho/taxa.

## Deploy e CI/CD

- Deploy: Vercel para Next.js (build automático). Alternativa: AWS + CloudFront.
- CI: rodar `lint`, `typecheck`, `prisma migrate deploy` (se aplicável) e testes automatizados.

## Banco de Dados — Migrations e Backups

- Mantenha migrações em controle de versão.
- Automatize backups (ex.: snapshots do RDS) e verifique restauração periodicamente.

## Logs, Observability e Erros

- Integre Sentry ou similar para erros em produção.
- Logs estruturados para API (request id, user id se aplicável).

## Testes

- Testes unitários para funções críticas (ex.: cálculo de preço, filtros).
- Testes e2e para fluxo de compra/contato (Cypress/Playwright).

## Boas práticas UX para conversão

- CTA visível e com ação clara (ex.: “Pedir orçamento no WhatsApp”).
- Mensagens pré-preenchidas no WhatsApp com modelo: produto, cor, tamanho, foto opcional.
- Formularios simples e com validação clara.

## Operação e Custos

- Escolha S3/Cloudinary conforme volume de imagens e orçamento.
- Monitore custos (banda, storage, imagens transformadas) e ajuste estratégias (CDN, compressão).

---

Se quiser, eu posso: gerar `schema.prisma` inicial, criar rotas de API básicas, ou montar componentes Tailwind para o MVP.
