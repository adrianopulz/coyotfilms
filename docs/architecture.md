# Arquitetura e convenções

Padrão de **site PulzLab + TuPanel** (piloto: Mundo Car). Esta estrutura se repete em todos os sites.

## Stack

- **Next.js 16** (App Router, Turbopack), **React 19**, **TypeScript**.
  - Leia `node_modules/next/dist/docs/` antes de usar uma API, porque muita coisa mudou.
- **Tailwind v4**, configurado por CSS (`@theme` em `app/globals.css`), sem `tailwind.config` e sem PostCSS.
- **`next/font/google`**: fontes com `display: 'swap'`, expostas como variáveis CSS.
- **`@adrianopulz/next-cms-core`**: conexão com o TuPanel (ver [tupanel.md](tupanel.md)).

## Pastas

```
app/                  rotas. Páginas são Server Components e só montam seções
  layout.tsx          html/body, fontes, metadata padrão, JSON-LD do site, Header/Footer
  robots.ts, sitemap.ts
  icon1.svg, icon2.png, apple-icon.png
components/
  layout/             Header, Footer, NavLinks (menu), TopBar, botões flutuantes
  sections/           uma seção de página = um componente (Hero, ServicesGrid, PageHeader…)
                      → no TuPanel, cada uma corresponde a um tipo de Paragraph
  ui/                 primitivos sem conteúdo: Button, Container, Reveal, Breadcrumbs, icons
  seo/                JsonLd
  <domínio>/          ilhas client de uma funcionalidade (cart/, catalog/…)
data/                 conteúdo estático tipado: o "contrato" do que virá do TuPanel
  site.ts             dados globais (nome, telefone, endereço, redes, SEO padrão, menu)
  pages.ts            uma entrada por página: título, descrição, imagem, campos de SEO
  content.ts          conteúdo das seções (fallback quando o TuPanel não responde)
lib/                  acesso a dados e helpers
  cms.ts              TuPanel: getCmsSite (cacheado), helpers e getters por seção (getHomeHero…)
  catalog.ts          (sites com produtos) getProducts/getProduct ← endpoint de produtos
  seo.ts              buildMetadata, JSON-LD builders
  format.ts           formatGs, normalize
docs/                 esta documentação
scripts/              seo-check.mjs
```

## Regras

1. **Server Components por padrão.** `'use client'` só nas ilhas interativas (menu, carrinho, filtros, galeria, slides). A página e as seções são renderizadas no servidor, então todo o conteúdo já está no HTML inicial (SEO).
2. **Os componentes não buscam dados.** A página busca dados (via `lib/*` ou `data/*`) e passa tudo por props. A seção não sabe se o dado veio do mock ou do TuPanel.
3. **O tipo em `data/` é o contrato.** Ao integrar uma seção, o dado do TuPanel é convertido para esse mesmo tipo, e o componente não muda.
4. **Um único `<h1>` por página.** Fica no `Hero` (home), no `PageHeader` (páginas internas) ou no título do produto. Seções usam `<h2>`; cards usam `<h3>`.
5. **Metadata só via `lib/seo.ts`.** Ver [seo.md](seo.md).
6. **Textos do site em espanhol do Paraguai** (voseo: "escribinos", "visitá"); `lang="es-PY"`, `es_PY` no OG e preços em guaraníes (`formatGs`).
7. **Comentários de código em inglês; documentação em português.**

## Next 16 com `cacheComponents`: o que muda

- **Dados são dinâmicos por padrão.** Para cachear, use uma função `async` com `'use cache'` e `cacheLife(...)`; para invalidar sob demanda, `cacheTag(...)`. Evite também o cache próprio do `fetch` (`next.revalidate`): ele grava em `.next/cache/fetch-cache`, sobrevive entre builds e faz o build sair com dados velhos. Prefira um único cache, o `'use cache'`.
- **`new Date()`, `Math.random()` e `Date.now()`** fora de `'use cache'` tornam a rota dinâmica e geram aviso. Para o ano no rodapé, isole num componente com `'use cache'` ou fixe o valor.
- **`useSearchParams`** em client component precisa estar dentro de `<Suspense>`. O fallback deve ser a versão completa e rastreável.
- **`generateStaticParams` precisa retornar ao menos 1 item**, e `dynamicParams` não existe.
  - Um slug fora do build é renderizado na hora. Se não existir, o `notFound()` responde **200 + `noindex`** (o streaming já começou), em vez de 404. O Google respeita o `noindex`; é o comportamento documentado.
- **`next/image`:** `preload` (não mais `priority`) + `fetchPriority="high"` só na imagem LCP do topo. As demais imagens já são lazy por padrão.
- **Ícones do app:** `app/icon1.svg`, `app/icon2.png`, `app/apple-icon.png`. Os arquivos numerados permitem ter vários ícones.

## Design system

- **Tokens em `app/globals.css` (`@theme`):** `brand`, `brand-strong` e `brand-stronger` (botões com texto branco), superfícies e `muted`. Cores do cliente entram aqui, nunca hex solto nos componentes.
- **Contraste WCAG AA (4,5:1)** em todo par texto/fundo. Cores claras (verde, azul claro, amarelo) levam texto preto; para texto branco, use as variações `-strong`.
- **Fotos de produto de fornecedor** (fundo branco) ficam em tile claro com `mix-blend-multiply`. Assim não é preciso PNG transparente no TuPanel.
- **Animações** como tokens (`--animate-*`). O bloco `prefers-reduced-motion` zera duração **e** `animation-delay`.
- O `cursor: pointer` global de `button` fica em `globals.css`, porque o Tailwind v4 o removeu.
- **Rodapé:** última linha com `<PulzLabCredit />` ("Desarrollado por PulzLab", discreto). O SVG branco é para fundo escuro.
