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
- [x] Logos do cliente em SVG (positivos, preto + vermelho): `public/logo-h.svg` (horizontal), `public/logo.svg` (vertical), `public/Icon.svg` (símbolo). `public/logo-horizontal.png` não é mais usado.
- [ ] **Logos negativos oficiais.** O header usa `public/logo-h-negativa.svg` e o rodapé `public/logo-negativa.svg`, derivados dos positivos (preto → `#F2F2F2`; no horizontal, o texto "COYOT FILMS" também foi convertido em curvas, porque o original dependia da fonte Chakra Petch instalada).
- [ ] Pedir ao cliente o `logo-h.svg` com o texto já em curvas (o original tem `<text>`).
- [x] Favicons a partir do `Icon.svg`: `app/icon1.svg` (escuro/claro conforme o tema do navegador), `app/icon2.png` (32 px), `app/apple-icon.png` (180 px). `public/logo.png` (JSON-LD) = logo vertical sobre branco, 512 px.
- [ ] Símbolo como marca d'água no Hero (hoje é um contorno de octógono genérico em `Hero.tsx`).
- [ ] `public/og-image.jpg`: foto do BMW na rua + `logo-h-negativa.svg`; refazer se o negativo oficial for diferente.
- [x] Fonte do wordmark: Chakra Petch (confirmado pelo `logo-h.svg`), a mesma dos títulos do site.

### Fotos
- [x] Foto do Hero e 6 fotos da galeria (`public/trabajos/`). Cortadas para esconder o logo antigo da parede/fachada; na foto do BMW na rua, um adesivo do selo antigo no para-brisa e a ponta da placa foram desfocados.
- [ ] Fotos em resolução maior (as atuais têm 960–1080 px e ficam suaves no Hero em telas grandes), de preferência sem a parede/fachada com o logo antigo.
- [ ] Confirmar os modelos e serviços das legendas (BMW Serie 4 Cabrio, Toyota Voxy · Polarizado, Nissan Tiida · Polarizado).

### Dados do cliente
- [ ] Domínio de produção (hoje `https://coyotfilms.com.py` em `data/site.ts`, a confirmar).
- [ ] Horário: a página mostra "8:00 a 18:00". Confirmar os dias; a placa da loja diz Lun–Vie 08:00–11:30 e 13:00–18:00, Sáb 08:00–13:00. Com os dias, preencher `openingHours`.
- [x] Instagram (a loja não tem Facebook).
- [ ] Coordenadas da loja (mapa + `geo`).
- [x] Anos no mercado (+5).
- [x] Garantia: 3 meses por defeitos de fabricação.
- [ ] Níveis de tonalidade do polarizado.
- [ ] PPF: oferecem? (Se sim, entra como terceiro card de serviço.)
- [ ] Marcas de película/vinil (só citar com confirmação).
- [ ] Validar as 5 respostas restantes do FAQ (rascunhos; a de garantia já usa o dado real), inclusive a da lei de polarizado no Paraguay.

### Integração
- [ ] Integração com o TuPanel (adiada; já existe uma instância local): `API_SITE_ENDPOINT` + `API_KEY`, criar os campos/paragraphs de [DRUPAL.md](DRUPAL.md) e o webhook para `/api/invalidate-cache`.
- [ ] IDs de GTM/GA4/Meta Pixel (o evento `whatsapp_click` já é enviado ao `dataLayer`).
- [ ] Lighthouse mobile em produção (metas: Performance ≥ 90, Accessibility ≥ 95, SEO 100).
