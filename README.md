# Rio Without Filters

*Different cultures. Real connections. A different side of Rio.*

Landing page multilíngue (EN · ES · FR · DE · PT-BR) da iniciativa pessoal de hospedagem e intercâmbio cultural do Pablo, em Nilópolis (RJ).
Feita para receber tráfego de Meta Ads (Instagram/Facebook), mobile-first.

**Stack:** Next.js 16 (App Router, SSG) · React 19 · TypeScript · Tailwind CSS 4 · lucide-react · Leaflet + OpenStreetMap.
Sem Framer Motion (animações em CSS puro, respeitando `prefers-reduced-motion`).

## Rodar localmente

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build && npm start
```

Requer Node.js ≥ 20.9.

## Posicionamento (reformulação 2026-12)

Hierarquia da mensagem: **1) hospedagem econômica → 2) experiência turística → 3) intercâmbio cultural → 4) anfitrião.**
CTAs sempre sobre a viagem ("Consultar disponibilidade", "Verificar minhas datas"), nunca convites pessoais.
Fatos de referência: US$ 10 por pessoa/noite (casais US$ 8 por pessoa), até 7 hóspedes, colchões no chão,
sem quarto individual garantido, sem armários com chave, pagamento na chegada, sem multa por desistência.
Nilópolis é a base; o conteúdo turístico cobre todo o Rio.

## Estrutura

```
app/
  (select)/          "/" — seletor de idioma (redireciona quem já escolheu, preservando a query string)
  [lang]/            /en /es /fr /de /pt — página completa, gerada estaticamente
  sitemap.ts robots.ts
components/
  sections/          Hero, Why, House, Expect (benefícios + preço), Location (+RegionMap), Explore,
                     Host, HowItWorks, Rules (convivência), Faq, FinalCta
  contact/           ContactProvider (modal) + ContactButton (CTAs) + ContactLinks (botões WhatsApp/Messenger)
  LanguageGate, LanguageSwitcher, Header, Footer, StickyCta, ConsentBanner, ClientBoot
config/              ⚙️ TUDO que é editável: site.ts, photos.ts, amenities.ts, destinations.ts
dictionaries/        en.ts (define o tipo), es.ts, fr.ts, de.ts, pt.ts
lib/                 i18n, analytics (dataLayer), consent, preferências de idioma
public/images/       host/, house/, destinations/, og/
scripts/             process-images.mjs (redimensiona e remove EXIF/GPS)
docs/                GTM_META_SETUP.md, legal/ (rascunhos NÃO publicados)
```

## Como editar

| Quero mudar… | Onde |
|---|---|
| Preço, WhatsApp, Facebook/Messenger, GTM, Pixel | `config/site.ts` (ou variáveis de ambiente) |
| Textos / traduções | `dictionaries/*.ts` — o TypeScript acusa se faltar alguma chave em algum idioma |
| Fotos do Pablo | `public/images/host/` + `config/photos.ts` (`hostPhotos`; `position` controla o enquadramento) |
| **Fotos da casa** | coloque fotos reais em `public/images/house/` e liste em `housePhotos` (`config/photos.ts`). Com a lista vazia a galeria não aparece. |
| Comodidades | `config/amenities.ts` + texto em `house.amenities` de cada dicionário |
| Atrativos | `config/destinations.ts` + `explore.places` nos dicionários + `IMAGE_CREDITS.md` |
| Páginas legais | rascunhos em `docs/legal/`. Depois de aprovadas, criar as rotas e ligar `legal.*Approved` em `config/site.ts` |

### Processar novas fotos pessoais

```bash
npm run images:host -- "C:/caminho/para/pasta"   # espera 1.jpg..4.jpg; a 2.jpg vira a foto de destaque
```

O script corrige a orientação, redimensiona para 1200 px e **descarta todos os metadados** (EXIF, GPS, XMP).

## Idiomas

- Primeira visita (inclusive vinda de anúncio, em qualquer rota): aparece o seletor *“Welcome! Choose your language.”*
  O idioma do navegador só é **destacado**, nunca imposto.
- A escolha fica em `localStorage` + cookie `rwf_lang` (1 ano). Em `/`, quem já escolheu é redirecionado no servidor.
- Trocar de idioma (cabeçalho, menu mobile, rodapé) preserva **todos** os parâmetros (`utm_*`, `fbclid`, `platform`, `placement`…) e o `#hash`.
- Um script inline no `<head>` esconde o seletor antes da pintura quando já existe preferência (sem “piscar”).

## Contato

Todos os CTAs abrem o **mesmo modal** (`<dialog>` nativo: ESC, clique fora, foco preso e devolvido, scroll bloqueado,
bottom sheet no mobile). Só duas opções: WhatsApp (mensagem pré-preenchida no idioma, via `encodeURIComponent`) e Messenger.

**Messenger:** link direto `https://www.messenger.com/t/61574513840055` (confirmado pelo Pablo). Para trocar, use
`NEXT_PUBLIC_MESSENGER_URL`; se voltar a apontar para o perfil do Facebook, use também `NEXT_PUBLIC_MESSENGER_MODE=profile`
(mostra o aviso “toque em Mensagem”).

**Preço:** US$ 10 por pessoa/noite no destaque; casais US$ 8 por pessoa/noite no detalhamento e no FAQ (`config/site.ts`).

## Rastreamento

Ver **[docs/GTM_META_SETUP.md](docs/GTM_META_SETUP.md)** (eventos, gatilhos de conversão no GTM, Meta Ads e GA4).
Resumo da estratégia única:

- GTM `GTM-P6NHTDKM` é o carregador. Ele **só carrega após o visitante aceitar** os cookies (Consent Mode v2 começa em `denied`).
- O Meta Pixel deve ser configurado **dentro do GTM**. O Pixel direto (`NEXT_PUBLIC_META_PIXEL_ID`) só é usado se o GTM estiver vazio — nunca os dois.
- Nenhum dado pessoal é enviado (só idioma, local do CTA, canal e parâmetros de campanha).

## Deploy na Vercel

1. Importar o repositório na Vercel (framework detectado: Next.js; nada a configurar no build).
2. Variáveis de ambiente (Production): ver `.env.example`. Mínimo: `NEXT_PUBLIC_SITE_URL` com a URL final.
3. Ao ligar um domínio próprio, atualize `NEXT_PUBLIC_SITE_URL` e faça redeploy (canonical, hreflang e sitemap dependem dela).

## Mapa

Esquema estático desenhado a partir de coordenadas públicas e aproximadas; os tiles do OpenStreetMap (Leaflet) só
carregam quando o visitante clica em “Mostrar mapa” (privacidade + performance). **O endereço da casa nunca aparece.**
O servidor público de tiles da OSM é para uso leve; se o tráfego crescer muito, use um provedor de tiles (ex.: MapTiler, Stadia).

Antes de publicar comercialmente: **[PUBLISH_CHECKLIST.md](PUBLISH_CHECKLIST.md)**.
