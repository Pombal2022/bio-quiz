# Melhorias de marketing e SEO — Bio Quiz Pro

Data da revisão: **27 de dezembro de 2026**.

Endereço público usado nos metadados: `https://pombal2022.github.io/bio-quiz/`. Este endereço já aparecia no plano de crescimento do repositório; não foi criado um domínio novo.

## O que foi implementado

| Item | Estado e localização |
|---|---|
| 1. Página 404 personalizada | `404.html`, com a mensagem «link quebrado deixa de ser beco sem saída» e CTAs para o quiz e vendas. |
| 2. `robots.txt` | `robots.txt` permite a indexação e aponta para o sitemap. A página 404 e a de agradecimento têm `noindex`. |
| 3. Título único por página | Títulos distintos em `index.html`, `vender.html`, `contacto.html`, `privacidade.html`, `obrigado.html` e `404.html`. |
| 4. Links externos seguros | Links externos abrem numa janela nova com `noopener noreferrer`; `site.js` aplica a mesma regra a links absolutos e ao mapa configurado. |
| 5. Metadados completos | Descrição, canónico, Open Graph, Twitter Card, imagem, idioma, robots e theme-color nas páginas. |
| 6. Breadcrumbs | Navegação visível e `BreadcrumbList` JSON-LD nas páginas; breadcrumb também no app. |
| 7. Texto alternativo | Logótipos e imagens têm `alt`; imagens das perguntas recebem uma descrição contextual em `perguntas-iciclo.js`. |
| 8. Privacidade | `privacidade.html` explica dados, Firebase, armazenamento local, terceiros, analytics e pedidos relacionados com dados. |
| 9. Google Analytics | GA4 opcional em `site.js` e `site-config.js`. Não há ID GA4 configurado para este script: ele só é carregado depois de consentimento explícito. |
| 10. CTA acima da dobra | CTAs de WhatsApp e preços no hero de `vender.html`; o app mantém os atalhos de estudo. |
| 11. CTA fixo no telemóvel | O `.sticky` de `vender.html` só é exibido até 760 px; em ecrãs maiores fica oculto. |
| 12. Página de agradecimento | `obrigado.html` e link explícito com `?origem=whatsapp`. Não há redirecionamento automático nem afirmação de pagamento confirmado. |
| 13. Tempo de resposta | «Menos de 1 hora, 08:00–21:00» visível na home, na página de vendas, no atendimento e no rodapé. |
| 14. Imagem de partilha | `imagens/bio-quiz-social.png`, 1200×630, usada nos metadados Open Graph/Twitter. |
| 15. Cinco FAQs | Cinco perguntas visíveis e um schema `FAQPage` com cinco questões em `index.html` e `vender.html`. |
| 16. Casos com resultados | Estado «Por validar» em `vender.html#resultados`; só são apresentados casos autorizados e verificáveis configurados. |
| 17. Avaliações reais | Estado «Por recolher» em `vender.html#avaliacoes`; não há nomes, estrelas ou avaliações fictícias. |
| 18. Mapa e direcções | Estado «Por confirmar» em `contacto.html#localizacao`; o link só é activado com `business.mapUrl` real. |
| 19. Schema local | `LocalBusiness` JSON-LD com os dados verificáveis (nome, telefone, país e área de serviço). Morada, cidade e coordenadas não foram inventadas. |
| 20. Fotografia real | Estado «Por adicionar» em `contacto.html`; a imagem de partilha é identidade visual, não fotografia real. |

## Configuração para dados de produção

Edita somente `site-config.js` quando tiveres os dados reais:

```js
window.BIO_QUIZ_SITE_CONFIG = {
  siteUrl: "https://pombal2022.github.io/bio-quiz/",
  googleAnalyticsId: "G-XXXXXXXXXX", // vazio = analytics desligado
  business: {
    address: "",   // morada real, se existir
    mapUrl: "",    // link real de direcções, se existir
    photo: ""      // caminho ou URL de uma fotografia real autorizada
  },
  reviews: [],      // [{ nome, texto, data }]
  customerCases: [] // [{ nome, resultado, texto, data }]
};
```

Se mudares de domínio, actualiza também os canónicos, `og:url` e `sitemap.xml`; `siteUrl` serve para os links configuráveis.

- **Analytics:** o ID existente no Firebase não é reutilizado automaticamente. Confirma primeiro se é a propriedade GA4 correta e ativa o carregamento apenas depois do consentimento. A escolha fica guardada na chave local `bio_quiz_analytics_consent`.
- **Avaliações e casos:** preenche as listas apenas com testemunhos autorizados. A função de apresentação usa `textContent`, não HTML, para evitar injeção de conteúdo.
- **Mapa e schema local:** `business.mapUrl` deve apontar para o local real; `business.address` actualiza o `LocalBusiness`. Sem eles, o botão permanece como «Direcções por confirmar» e o schema conserva apenas o país verificado.
- **Fotografia:** `business.photo` deve apontar para um ficheiro real. Sem ele, o logótipo e o aviso de pendência permanecem visíveis.
- **Agradecimento:** a página é `noindex`; o link explícito não confirma pagamento. Se futuramente houver um backend de pagamento, só deve redirecionar depois de um evento confirmado.

## Publicação

Os ficheiros são estáticos e podem ser publicados pelo alojamento actual. O `404.html` é usado automaticamente pelo GitHub Pages. Noutros alojamentos, configura a rota de erro para este ficheiro sem alterar o Firebase ou as regras de acesso. Confirma também que o alojamento serve `robots.txt` no caminho exigido pelos motores de busca.

## Verificação efectuada

- Sintaxe JavaScript e JSON-LD; `html-validate` nas páginas novas/de apoio.
- Links internos, imagens, títulos, descrições, Open Graph e Twitter.
- Cinco FAQs visíveis e schema correspondente.
- Analytics desligado por omissão, consentimento de aceite/recusa e renderização segura dos espaços configuráveis.
- Carregamento completo do `index.html` com Firebase simulado: banco efectivo **7 795**, lote técnico **125**, I Ciclo **1 186** e Informática **300**.
- Quiz offline de Produção Vegetal com quatro opções e texto alternativo contextual.

**Pendente:** teste visual num navegador real e publicação/validação dos dados reais de avaliações, resultados, morada/mapa, fotografia e ID de analytics.
