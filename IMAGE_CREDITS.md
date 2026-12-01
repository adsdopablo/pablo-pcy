# Créditos das imagens

Todas as imagens de atrativos vêm do **Wikimedia Commons**, com licenças que permitem uso comercial
desde que haja atribuição (e, nas licenças BY-SA, compartilhamento pela mesma licença das obras derivadas).
As imagens foram apenas **redimensionadas e recomprimidas** (largura máx. 1200 px); nenhum conteúdo foi alterado
e nenhuma imagem foi gerada por IA. O crédito aparece de forma discreta sobre cada foto no site, com link para a origem.

| Atrativo | Fotógrafo / autor | Licença | Origem | Arquivo no projeto |
|---|---|---|---|---|
| Parque Natural do Gericinó — Nilópolis | Bruno J Gomes | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Parque_Natural_do_Gericin%C3%B3.jpg | `public/images/destinations/gericino.jpg` |
| Beija-Flor de Nilópolis (desfile, Carnaval 2017) | Wallace Menezes (Rio de Janeiro, Brasil) | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Beija-Flor_de_Nil%C3%B3polis_-_Carnaval_2017_(55052835861).jpg | `public/images/destinations/beija-flor.jpg` |
| Copacabana (card “Copacabana & Ipanema”) | Wilfredor | CC0 | https://commons.wikimedia.org/wiki/File:Copacabana,_Rio_de_Janeiro,_Brazil.jpg | `public/images/destinations/copacabana.jpg` |
| Cristo Redentor | Arne Müseler | CC BY-SA 3.0 DE | https://commons.wikimedia.org/wiki/File:Christ_the_Redeemer_-_Cristo_Redentor.jpg | `public/images/destinations/cristo.jpg` |
| Pão de Açúcar (bondinho) | Wilfredor | CC0 | https://commons.wikimedia.org/wiki/File:Sugarloaf_Cable_Car_viewed_from_Rio_de_Janeiro,_Brazil.jpg | `public/images/destinations/pao-de-acucar.jpg` |
| Arcos da Lapa com o bonde (card “Centro, Lapa e Santa Teresa”) | MTur Destinos (Bruna Prado) | Domínio público | https://commons.wikimedia.org/wiki/File:BrunaPrado_Arcos_da_Lapa_Bonde_Rio_de_Janeiro_RJ_(40254895114).jpg | `public/images/destinations/lapa.jpg` |
| Floresta da Tijuca (cachoeira) | Vinícius Fiorani | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Cachoeira_na_Floresta_da_Tijuca.jpg | `public/images/destinations/tijuca.jpg` |
| Parque Natural Municipal de Nova Iguaçu | Sergio Ramoz | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Parque_Natural_Municipal_de_Nova_Igua%C3%A7u_01.jpg | `public/images/destinations/pnm-nova-iguacu.jpg` |

**Exigências de atribuição:** CC0 e domínio público não exigem crédito, mas ele é exibido mesmo assim. Nas CC BY-SA: nome do autor + licença + link para a origem, visíveis junto à imagem
(implementado no card / legenda do Hero). Licenças: https://creativecommons.org/licenses/by-sa/4.0/ e
https://creativecommons.org/licenses/by-sa/3.0/

## Sem imagem (card textual)

| Atrativo | Motivo |
|---|---|
| Região de Tinguá — Nova Iguaçu | Não foi encontrada no Commons uma foto licenciada da **área turística** de Tinguá; as fotos disponíveis são da Reserva Biológica (visitação restrita) ou de espécies, e não devem representar o atrativo. |

## Fotos do anfitrião

`public/images/host/pablo-1.jpg` e `pablo-2.jpg` — fotos reais fornecidas pelo próprio Pablo, usadas com permissão dele.
Foram redimensionadas e **todos os metadados (EXIF, GPS, XMP, IPTC) foram removidos** com `npm run images:host -- <pasta>`
(verificado: nenhuma das fotos contém EXIF/XMP/IPTC). Nenhuma alteração de rosto, corpo ou aparência.

`public/images/og/og-house.jpg` — recorte 1200×630 da foto do quarto (`bedroom-1.jpg`) para pré-visualização em redes sociais.

## Fotos da casa

Fotos reais fornecidas pelo Pablo: `public/images/house/bedroom-1.jpg`, `bedroom-2.jpg`, `living.jpg`, `kitchen.jpg`, `bathroom.jpg`.
Convertidas de WebP para JPEG (1122×1402) com sharp, sem nenhum metadado (verificado: sem EXIF/XMP). Nenhuma edição de conteúdo.
