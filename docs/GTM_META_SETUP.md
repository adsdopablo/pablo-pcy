# GTM, Meta Ads e GA4 — configuração recomendada

Container: **GTM-P6NHTDKM** (padrão em `config/site.ts`, sobrescrevível por `NEXT_PUBLIC_GTM_ID`).

## Estratégia de carregamento (única)

1. Antes de tudo, o `<head>` define **Consent Mode v2 = denied** (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`).
2. O site sempre faz `dataLayer.push(...)` dos eventos (isso não envia nada a ninguém).
3. Quando o visitante clica **Aceitar**, o site envia `consent update = granted` e só então carrega o `gtm.js`.
   O GTM processa os eventos que já estavam na fila do `dataLayer`.
4. **Recusar** → o GTM nunca carrega. “Configurar cookies” no rodapé reabre o banner.
5. **Meta Pixel:** coloque-o dentro do GTM. O Pixel direto do código só liga se `NEXT_PUBLIC_GTM_ID` estiver vazio. Nunca os dois → sem disparo duplo.

## Eventos no dataLayer

Todos levam: `language`, `page_path` e, se existirem na sessão, `utm_source`, `utm_medium`, `utm_campaign`,
`utm_content`, `utm_term`, `utm_id`, `platform`, `placement`, `fbclid`.

| Evento | Parâmetros extras | Quando |
|---|---|---|
| `language_selection` | `selected_language`, `suggested_language` / `previous_language`, `selection_source` (`first_visit_gate`, `header`, `mobile_menu`, `footer`) | escolha de idioma |
| `contact_modal_open` | `cta_location` | abriu o modal |
| `whatsapp_click` | `contact_channel=whatsapp`, `cta_location` | clicou “Chat on WhatsApp” |
| `messenger_click` | `contact_channel=messenger`, `cta_location`, `messenger_mode` | clicou “Chat on Messenger” |
| `faq_open` | `faq_index`, `faq_question` | abriu uma pergunta |
| `destination_card_click` | `destination_id`, `link_type` (`more_info`, `photo_credit`) | link de atrativo |
| `scroll_depth` | `percent_scrolled` (25/50/75/90) | rolagem |

`cta_location`: `hero`, `header`, `accommodation`, `pricing`, `final_cta`, `mobile_sticky`, `footer`.

## Ganchos no HTML (para gatilhos de clique, se preferir)

- CTAs: `<button id="cta-hero" data-cta="contact" data-cta-location="hero">` (ids: `cta-hero`, `cta-header`, `cta-accommodation`, `cta-pricing`, `cta-final-cta`, `cta-mobile-sticky`, `cta-footer`)
- Modal: `<a id="btn-whatsapp" data-contact-channel="whatsapp" data-cta-location="…">` e `<a id="btn-messenger" …>`
- CTA final (botões diretos, sem modal): `btn-whatsapp-final-cta` e `btn-messenger-final-cta` — disparam os mesmos eventos `whatsapp_click` / `messenger_click` com `cta_location=final_cta`.
- Botão secundário do Hero “Conhecer a hospedagem”: `<a href="#house" data-cta="view_accommodation">` (âncora, não é conversão).

> Desde a reformulação de 2026-12 o carrossel do anfitrião foi removido, então o evento `host_gallery_interaction` não é mais disparado.

**Recomendado:** usar os eventos personalizados (abaixo) em vez de cliques — são mais estáveis.

## Passo a passo no GTM

1. **Variáveis → Nova → Variável da camada de dados**: crie `DLV - cta_location`, `DLV - contact_channel`, `DLV - language`, `DLV - utm_campaign` (nomes iguais aos parâmetros).
2. **Acionadores → Evento personalizado**:
   - `CE - whatsapp_click` (nome do evento `whatsapp_click`)
   - `CE - messenger_click`
   - `CE - contact_modal_open`
   - (opcional) `CE - contact_click` com regex `^(whatsapp_click|messenger_click)$`
3. **Tags**
   - *Meta Pixel – Base*: HTML personalizado com o código base do Pixel (ou template da galeria), acionador **Initialization – All Pages**.
   - *Meta – Contact*: `fbq('track','Contact',{content_name:{{DLV - contact_channel}},content_category:{{DLV - cta_location}}});` acionada por `CE - contact_click`.
   - *Meta – ContactModalOpen* (opcional): `fbq('trackCustom','ContactModalOpen',{cta_location:{{DLV - cta_location}}});`
   - *GA4 – Configuração* (Google Tag com o ID `G-…`) em All Pages.
   - *GA4 – Evento* `generate_lead` (ou `contact_click`) com parâmetros `contact_channel`, `cta_location`, `language`, acionada por `CE - contact_click`.
   - Para **Google Ads**: tag “Acompanhamento de conversões” acionada por `CE - contact_click`.
4. Publicar o container. Testar com o **Modo de visualização** (Tag Assistant) aceitando os cookies no banner.

## Meta Ads

- Evento de otimização sugerido: **Contact** (clique em WhatsApp/Messenger). Para campanhas novas com pouco volume,
  pode-se começar com `ContactModalOpen` (conversão personalizada) e migrar para `Contact`.
- Em **Gerenciador de Eventos → Conversões personalizadas**, dá para separar `Contact` por `content_name` (whatsapp/messenger).
- ⚠️ Um clique é **sinal de intenção**, não conversa iniciada nem reserva confirmada. Reporte assim.
- URLs dos anúncios: apontar para `https://SEU-DOMINIO/` (o seletor de idioma aparece) ou direto para `/en`, `/es`… —
  o seletor ainda aparece na primeira visita, destacando o idioma da rota/navegador. Use os parâmetros dinâmicos do Meta:
  `?utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.name}}&placement={{placement}}&platform={{site_source_name}}`

## GA4

- Marcar `generate_lead` (ou o nome escolhido) como **evento-chave**.
- Registrar dimensões personalizadas de evento: `cta_location`, `contact_channel`, `language`.

## Privacidade

- Nenhum dado pessoal do visitante é enviado (não há formulário). Não ative “Advanced Matching” automático do Pixel sem base legal.
- Visitantes da UE: o banner é opt-in (nada carrega antes do “Aceitar”), o que atende ao modelo de consentimento prévio.
  A política de privacidade definitiva ainda precisa ser aprovada (ver `docs/legal/`).
