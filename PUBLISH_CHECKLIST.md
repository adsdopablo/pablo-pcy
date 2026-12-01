# Checklist de publicação

Itens marcados ✅ foram feitos/verificados no desenvolvimento. Os demais dependem do Pablo.

## Decisões pendentes do proprietário

- ✅ Preço definido: **US$ 10 por pessoa, por noite**; casais pagam **US$ 8 por pessoa, por noite** (`config/site.ts → pricing`).
- ✅ Pagamento: na chegada, sem pagamento antecipado e sem multa por desistência/não comparecimento.
- ✅ Capacidade: até 7 hóspedes, áreas de descanso compartilhadas (quarto e sala), colchões no chão.
- [ ] Forma de pagamento aceita na chegada (dinheiro em real/dólar? Pix? cartão?) — o site não especifica.
- [ ] Horários de silêncio exatos (o site fala em "horários de descanso" sem definir horários).
- ✅ Cancelamento: sem cobrança nem multa; pede-se apenas avisar quando possível.
- [ ] Regras de convivência definitivas (rascunho em `docs/legal/`).
- [ ] Estadia mínima/máxima (não definida).
- [ ] Confirmar comodidades antes de anunciar qualquer item extra (Wi-Fi e velocidade, roupa de cama, toalhas, ar-condicionado/ventilador, chave própria etc.). Nenhum foi incluído.
- ✅ Fotos reais da casa adicionadas (quarto ×2, sala, cozinha, banheiro), sem metadados.
- ✅ Messenger usa o link direto `https://www.messenger.com/t/61574513840055` (confirmado pelo Pablo). Ainda vale testar deslogado e dentro do app do Instagram.

## Enquadramento legal (verificar antes de anunciar comercialmente)

> Isto não é aconselhamento jurídico. Consulte um contador/advogado.

- [ ] Hospedagem remunerada em residência própria: verificar regras municipais de Nilópolis (alvará, uso residencial).
- [ ] Se a casa for alugada ou em condomínio: autorização do proprietário/convenção do condomínio para hospedagem paga.
- [ ] Lei 11.771/2008 e cadastro **Cadastur** (Ministério do Turismo): avaliar se a atividade exige cadastro como meio de hospedagem.
- [ ] Tributação da renda recebida (IRPF/carnê-leão para recebimentos do exterior ou de pessoas físicas; avaliar MEI).
- [ ] Recebimentos internacionais: regras de câmbio/IOF da plataforma escolhida.
- [ ] Registro de hóspedes estrangeiros: verificar obrigações de identificação dos hóspedes.
- [ ] Hóspedes apenas **maiores de idade** (o site fala em “viajantes adultos”) — definir como verificar.
- [ ] LGPD/GDPR: aprovar a política de privacidade (rascunho) e publicá-la antes de rodar anúncios na UE.
- [ ] Termos de uso de marca: “Beija-Flor de Nilópolis” é citada apenas como atrativo cultural, sem uso de logo.

## Técnica

- ✅ `npm run lint`, `npm run typecheck`, `npm run build` sem erros.
- ✅ 5 idiomas com rotas `/en /es /fr /de /pt`, `hreflang` + `x-default`, canonical, sitemap, robots, OG/Twitter por idioma.
- ✅ Seletor de idioma na primeira visita; preferência salva; UTMs e `fbclid` preservados ao trocar de idioma (testado).
- ✅ Modal de contato: ESC, clique fora, foco, scroll travado, bottom sheet no mobile (testado no navegador).
- ✅ GTM `GTM-P6NHTDKM` só carrega após consentimento (testado).
- ✅ EXIF/GPS removido das fotos pessoais (verificado).
- ✅ Sem horizontal scroll em 320 px (verificado).
- [ ] Definir `NEXT_PUBLIC_SITE_URL` na Vercel com a URL/domínio definitivo e fazer redeploy.
- [ ] Publicar as tags no GTM (ver `docs/GTM_META_SETUP.md`) e testar no Tag Assistant e no “Testar eventos” do Meta.
- [ ] Rodar Lighthouse mobile na URL de produção (não foi medido ainda).
- [ ] Testar de verdade dentro do navegador do **Instagram** e do **Facebook** (Android e iPhone): abrir anúncio de teste/QR, clicar WhatsApp e Messenger.
- [ ] Verificar o domínio no Gerenciador de Negócios do Meta (necessário para otimizar eventos web).
- [ ] Revisão nativa das traduções FR/DE (foram escritas com cuidado, mas uma leitura de falante nativo é recomendada).

## Segurança e privacidade do anfitrião

- ✅ Endereço e coordenadas da casa não aparecem em lugar nenhum (o mapa mostra só pontos públicos aproximados).
- [ ] Não publicar fotos da casa que mostrem fachada, número, placa de rua ou vista identificável.
- [ ] Combinar o endereço só por mensagem privada, após confirmar a estadia.
