# Integração com o TuPanel

## Modelo de conteúdo

| No TuPanel | No site |
|---|---|
| **Site / cliente** (dados globais) | `data/site.ts`: nome, telefone, WhatsApp, endereço, redes, horário, menu |
| **Node de página** (um por rota) | `data/pages.ts`: título, descrição, imagem e campos de SEO + a lista de seções da rota |
| **Paragraph** (um por seção do node) | um componente em `components/sections/` |
| **Endpoint de produtos** (lista + detalhe, sites com catálogo) | `lib/catalog.ts`: `getProducts`, `getProduct(slug)` |

Partes fixas como Header, Footer e carrinho podem continuar no código. O conteúdo principal vem do TuPanel.

## Como integrar uma seção

A migração vai **seção a seção**. O site funciona com conteúdo estático desde o primeiro dia.

1. Criar (ou reutilizar) o tipo de Paragraph no TuPanel e preencher o node da página.
2. No site, converter o JSON do Paragraph para o **tipo que já existe** em `data/` (por exemplo, `HeroProps`). O componente não muda.
3. Criar o getter em `lib/cms.ts` (`getHome<Seção>()`) e trocar a fonte na página.
4. Se o TuPanel falhar ou a seção não existir, **cair para o dado estático** de `data/content.ts`.
5. Rodar `npm run build` + `npm run seo:check` (o `<h1>`, os textos e o JSON-LD precisam continuar no HTML inicial).
6. Registrar a seção na tabela "Seções integradas" abaixo.

Ordem sugerida: Hero da Home → demais seções da Home → páginas internas → produtos → dados globais.

## Padrão de busca (Server Components + `use cache`)

A `getSiteData()` da lib usa `fetch` com `next: { revalidate: 3600, tags: ['site-data'] }` por padrão. Esse cache de fetch fica em `.next/cache/fetch-cache` e **sobrevive entre builds**: um build feito até 1h depois de outro sai com o conteúdo antigo. Por isso o projeto desliga esse cache (`revalidate: 0`) e cacheia só com `'use cache'`, em `getCmsSite()` (`lib/cms.ts`), com a tag `site-data`.

Os produtos seguem a mesma ideia em `lib/catalog.ts`. Use `cacheTag('products')` na lista e `cacheTag('product:<slug>')` no detalhe.

**As seções são renderizadas no servidor.** O `SiteProvider`/`useSiteData`/`ComponentMapper` da lib são client-side; se usados para montar a página, todas as seções viram client components. Aqui, a página (server) chama os getters em paralelo (`Promise.all`) e passa os dados por props.

## Invalidação de cache (webhook)

`app/api/invalidate-cache/route.ts` repassa para `invalidateCacheHandler` da lib, que valida o header `X-TuPanel-Key` contra `API_KEY`. O TuPanel faz um `POST` com `{ "tags": [...], "paths": [...] }`. O `robots.ts` bloqueia `/api/`.

## Endpoint principal: `GET /api/site`

Header `X-TuPanel-Key: <API_KEY>`. Uma chamada traz o cliente e **todas as páginas** (geralmente 1–3), indexadas pelo slug:

```json
{
  "client": { "name": "…", "phone": "(975) 622211", "facebook": "https://…", "instagram": "https://…", "whatsapp": "595975622211" },
  "pages": {
    "home": {
      "title": "Home",
      "slug": "home",
      "components": [
        { "type": "hero", "data": { "title": "…", "subtitle": "…", "link": { "url": "/…", "text": "…" }, "images": [{ "url": "…", "alt": "…" }] } },
        { "type": "cards", "data": { "title": "…", "text": "<p>…</p>\n", "variation": "featured_services", "cards": [ … ] } }
      ]
    }
  }
}
```

- `client.phone` vem no formato local; `client.whatsapp` vem completo. O site monta o `+595` do telefone.
- Rich text vem como HTML (`"<p>…</p>\n"`). Para linhas curtas, use `htmlToText()`.
- Imagens vêm como `{ url, alt }` (ou string). Use `toImage()` / `imageUrl()`.
- Uma página pode ter vários paragraphs do mesmo tipo: `findComponent(page, 'cards', '<variation>')`.

## Paragraphs conhecidos (padrão PulzLab)

Reaproveite estes formatos antes de criar um tipo novo no TuPanel.

| Paragraph | `variation` | Uso | Mapeamento dos campos |
|---|---|---|---|
| `hero` | – | Hero da Home (único `<h1>`) | `title`, `subtitle`, `link {url, text}` → botão, `images[]` (várias = troca com fade a cada 5,5s, `HeroSlides`) |
| `cards` | `featured_services` | Grade de serviços com link | `cards[].title`, `cards[].link.url`, `cards[].image` (alt vazio: o título ao lado já é o texto do link) |
| `cards` | `bento` | Galeria de trabalhos em bento grid 4×2 | `cards[].title` (nome grande), `cards[].subtitle` (etiqueta), `cards[].image {url, alt}`. Formato pela **posição**: alto, largo, alto, normal, normal |
| `cards` | `featured_products` | Produtos destacados escolhidos à mão | `cards[].title` (nome), `subtitle` (marca), `text` (preço, `parseGs()`; sem número = "Consultar precio"), `image`, `link.url` = `/productos/<slug>`. Card sem produto correspondente é ignorado |

Implementações de referência: `lib/cms.ts` do Mundo Car (`getHomeFeaturedServices`, `getHomeRecentWorks`, `getHomeFeaturedProducts`).

## Imagens do TuPanel

- Vêm do mesmo host da API, em `/sites/default/files/**`, com `?itok=` (token do image style do Drupal).
- O `next.config.ts` libera esse host a partir do `API_SITE_ENDPOINT`, sem restringir o `search` por causa do `itok`.
- O host local do ddev (`*.ddev.site`) resolve para 127.0.0.1; para ele, o Next exige `images.dangerouslyAllowLocalIP`, que só fica ligado nesse caso.
- Mudou o `next.config.ts` ou o `.env.local`? **Reinicie o `npm run dev`.**
- Build apontando para o ddev: o `seo:check` acusa "staging/local URLs" por causa das imagens `*.ddev.site`. É esperado; com o TuPanel de produção, passa.

## SEO vindo do CMS

- Cada node de página deve ter **SEO title** (50–60 caracteres) e **meta description** (140–160), mapeados para `seoTitle` / `seoDescription` em `PageMeta`. Sem eles, use `metaDescription()` de `lib/seo.ts`.
- Imagens com conteúdo precisam de **alt** descritivo em espanhol no TuPanel (o que aparece + onde), não só o nome do produto.
- Produtos: o `changed` do node vira `lastModified` no `sitemap.ts`. Preço só entra no JSON-LD se estiver visível.

## Seções integradas

| Seção | Paragraph | Campos usados | Continua estático |
|---|---|---|---|
| Contato (global) | `client` | `whatsapp`, `facebook`, `instagram` + campos novos de DRUPAL.md | o que vier vazio (data/site.ts) |
| Hero da Home | `hero` | `eyebrow`, `title`, `subtitle`, `link.text`, `images` | CTA secundário |
| Servicios | `cards` / `services` | ver DRUPAL.md | – |
| Beneficios | `cards` / `benefits` | `title`, `subtitle` (ícone) | – |
| Trabajos | `cards` / `works` | `title`, `subtitle`, `image`, `images` | – |
| Cómo funciona | `cards` / `steps` | `title`, `text` | – |
| FAQ | `cards` / `faq` | `title`, `text` | – |
| CTA final | – | – | todo (data/content.ts) |

Getters prontos em `lib/cms.ts`, mas **ainda não testados contra o TuPanel real**: só com um mock local.

## Problemas encontrados na API (corrigir no TuPanel)

- [ ] …
