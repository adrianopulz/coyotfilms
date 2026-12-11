# Coyot Films: landing page

Polarizado e envelopamento automotivo em Encarnación. Next.js 16 + Tailwind v4, conteúdo do TuPanel (Drupal), padrão PulzLab.

- Regras do projeto e da marca: [AGENTS.md](AGENTS.md)
- Ambiente, pacote privado, variáveis: [docs/setup.md](docs/setup.md)
- Modelo de conteúdo no TuPanel: [DRUPAL.md](DRUPAL.md)

```bash
nvm use && npm install          # precisa de GITHUB_TOKEN exportado
cp .env.example .env.local      # API_SITE_ENDPOINT, API_KEY (vazio = conteúdo estático)
npm run dev
npm run build && npx next start -p 3123 && npm run seo:check -- http://localhost:3123
```

Na Vercel: `API_SITE_ENDPOINT`, `API_KEY`, `GITHUB_TOKEN`.

## TODO antes de publicar

Na página, cada pendência aparece como marcador `TODO` tracejado (componente `<Todo>`). Para listar no código: `grep -rn "TODO\|<Todo" app components data lib`.

### Marca e assets
- [ ] Arquivos do logo em `public/brand/`: vertical e horizontal, positiva e negativa, símbolo (positivo, negativo, mono). Depois: `LOGO_READY = true` em `components/ui/BrandLogo.tsx`.
- [ ] `public/logo.png` (logo sem fundo; usado no JSON-LD).
- [ ] Favicons a partir do símbolo: `app/icon1.svg`, `app/icon2.png` (32 px), `app/apple-icon.png` (180 px).
- [ ] Símbolo como marca d'água no Hero (hoje é um octógono genérico em `Hero.tsx`).
- [ ] `public/og-image.jpg` definitivo (logo negativo sobre foto escura). O atual é provisório, só com texto.
- [ ] Nome da fonte do wordmark "COYOT" (hoje Chakra Petch).

### Fotos
- [ ] Melhor foto de trabalho finalizado para o Hero.
- [ ] Mínimo de 6 fotos reais para a galeria (modelo do carro + serviço; pares antes/depois, se houver).

### Dados do cliente
- [ ] Domínio de produção (hoje `https://coyotfilms.com.py` em `data/site.ts`, a confirmar).
- [ ] Horário de atendimento (texto + `openingHours` do Schema.org).
- [ ] Instagram e Facebook.
- [ ] Coordenadas da loja (mapa + `geo`).
- [ ] Anos no mercado ("+X años").
- [ ] Garantia (prazo, por serviço).
- [ ] Níveis de tonalidade do polarizado.
- [ ] PPF: oferecem? (Se sim, entra como terceiro card de serviço.)
- [ ] Marcas de película/vinil (só citar com confirmação).
- [ ] Validar as 6 respostas do FAQ (todas rascunho, inclusive a da lei de polarizado no Paraguay).

### Integração
- [ ] `API_SITE_ENDPOINT` + `API_KEY` do TuPanel; criar os campos/paragraphs de [DRUPAL.md](DRUPAL.md) e o webhook para `/api/invalidate-cache`.
- [ ] IDs de GTM/GA4/Meta Pixel (o evento `whatsapp_click` já é enviado ao `dataLayer`).
- [ ] Lighthouse mobile em produção (metas: Performance ≥ 90, Accessibility ≥ 95, SEO 100).
