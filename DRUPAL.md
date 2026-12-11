# Modelo de conteúdo no TuPanel (Drupal): Coyot Films

O site lê **uma** chamada, `GET /api/site` do TuPanel (Drupal), pelo pacote `@adrianopulz/next-cms-core`. Ela devolve o cliente + as páginas com seus paragraphs. É o padrão PulzLab: o brief pedia `next-drupal`/JSON:API só no caso de não haver padrão na organização. Detalhes gerais em [docs/tupanel.md](docs/tupanel.md).

Tudo é opcional do lado do site: campo vazio ou API fora do ar → o site usa `data/site.ts` / `data/content.ts` e nunca mostra erro.

## 1. Cliente (dados globais) → `client`

| Campo (máquina) | Tipo | Obrig. | Uso no site | Já existe no TuPanel? |
|---|---|---|---|---|
| `name` | texto | sim | – | sim |
| `phone` | texto | sim | – (exibido vem de `data/site.ts`) | sim |
| `whatsapp` | texto, só dígitos (`595983262876`) | sim | número de todos os links `wa.me` | sim |
| `facebook` | link | não | rodapé, `sameAs` | sim |
| `instagram` | link | não | rodapé, `sameAs` | sim |
| `whatsapp_message` | texto | não | mensagem padrão do WhatsApp | **criar** |
| `address` | texto | não | endereço completo + mapa | **criar** |
| `address_short` | texto | não | linha de prova do Hero | **criar** |
| `hours` | texto longo (quebra de linha preservada) | não | seção Ubicación | **criar** |
| `maps_url` | link | não | botão "Cómo llegar" | **criar** |
| `latitude`, `longitude` | decimal | não | mapa + `geo` do JSON-LD | **criar** |
| `years_in_business` | inteiro | não | "+X años en el mercado" | **criar** |
| `warranty` | texto curto | não | Hero e Beneficios | **criar** |

## 2. Node de página `home` → `pages.home`

| Campo | Tipo | Uso |
|---|---|---|
| `seo.title` | texto (50–60 caracteres) | `<title>` (Metatag) |
| `seo.description` | texto (140–160) | meta description (Metatag) |
| `components[]` | paragraphs, na ordem abaixo | seções |

Se a API não mandar `seo`, valem os textos de `data/site.ts`. **Criar** a exposição dos campos Metatag no `/api/site`.

## 3. Paragraphs da home

Reaproveitam os tipos `hero` e `cards` do padrão PulzLab. O `variation` diz qual seção é.

| Seção | Paragraph | `variation` | Campos → uso |
|---|---|---|---|
| Hero | `hero` | – | `eyebrow` (**criar**, texto), `title` → `<h1>`, `subtitle`, `link.text` → rótulo do CTA principal (a URL é ignorada: o CTA sempre abre o WhatsApp), `images[]` (foto real; várias = troca com fade) |
| Servicios | `cards` | `services` | `title` (seção), `text` (intro). Por card: `title`, `subtitle` = **nome do ícone** (lista abaixo), `text` = `<p>resumo</p><ul><li>benefício</li>…</ul>`, `link.text` = mensagem do WhatsApp do serviço (vazio → "Hola, quiero presupuesto de {título}. Mi auto es: ") |
| Beneficios | `cards` | `benefits` | por card: `title`, `subtitle` = nome do ícone |
| Trabajos | `cards` | `works` | `title`, `text`. Por card: `title` = modelo do carro, `subtitle` = serviço, `image {url, alt}`. Antes/depois: `images` = `[antes, depois]` (**criar** campo multi-imagem no card) |
| Cómo funciona | `cards` | `steps` | por card: `title`, `text` (opcional) |
| Preguntas frecuentes | `cards` | `faq` | por card: `title` = pergunta, `text` = resposta (rich text, exibido como texto puro) |

A ordem dos cards no TuPanel é a ordem no site; cards despublicados não devem vir na API.

**Ícones permitidos** (`subtitle`): `badge-check`, `calendar`, `camera`, `car`, `clock`, `droplets`, `eye-off`, `key`, `layers`, `message`, `palette`, `shield`, `shield-check`, `sparkles`, `sun`, `sun-dim`, `thermometer`. Nome fora da lista → ícone padrão. A lista fica em `components/ui/icons.tsx`.

**Imagens:** alt descritivo em espanhol (o que aparece + onde), por exemplo "Toyota Hilux con polarizado en todos los vidrios". Use image style do Drupal (`/sites/default/files/styles/...`), que o `next.config.ts` já libera.

## 4. Cache e revalidação

- O site cacheia a resposta com `'use cache'` + tag `site-data` (`cacheLife('hours')`, revalida a cada 1h).
- **Webhook on-demand:** ao salvar conteúdo, o TuPanel faz `POST /api/invalidate-cache` com header `X-TuPanel-Key: <API_KEY>` e corpo `{ "tags": ["site-data"], "paths": ["/"] }`.

## 5. Idioma

Conteúdo em `es`. Para `pt-br` no futuro: endpoint/langcode separado no TuPanel e um parâmetro em `getCmsSite()` (`CMS_LANG` em `lib/cms.ts`). Os textos fixos de interface ficam em `data/ui.ts`.

## 6. Variáveis de ambiente

| Variável | Onde |
|---|---|
| `API_SITE_ENDPOINT` | URL do `/api/site` do TuPanel |
| `API_KEY` | chave do TuPanel (lida pela lib e pelo webhook) |
| `GITHUB_TOKEN` | só na Vercel/CI, para instalar o pacote privado |

O brief citava `DRUPAL_BASE_URL`, `DRUPAL_CLIENT_ID/SECRET`, `DRUPAL_REVALIDATE_SECRET` e `NEXT_PUBLIC_SITE_URL`. No padrão TuPanel, elas são substituídas pelas duas primeiras acima. O domínio fica em `data/site.ts` (`site.url`).
