# IBA Lisboa

Landing page da Igreja Batista Atitude Lisboa, para o link da bio do Instagram. Feita em [Astro](https://astro.build).

```sh
npm install
npm run dev      # ver enquanto edita
npm run build    # cria o site final em dist/ (com o index.html)
npm run preview  # ver o site final
```

## Onde mexer

| Ficheiro | O que tem |
| --- | --- |
| `src/data/site.js` | Nome, morada, redes sociais, IBAN, título e descrição para o Google |
| `src/data/conteudo.js` | Eventos, Grupos de Vida, redes, perguntas e textos dos formulários |
| `src/components/` | Uma secção da página por ficheiro |
| `src/styles/estilo.css` | Estilos mobile first (600, 900, 1200, 1800 e 2400 px) |
| `src/scripts/` | Formulários, mapas e efeitos visuais |
| `src/assets/` | Fotografias. O Astro cria os tamanhos e o formato certos |

## Publicar

Cada alteração em `main` publica o site com `.github/workflows/publicar.yml`.
Na primeira vez: **Settings > Pages > Source > GitHub Actions**. Com o plano gratuito do GitHub, o repositório tem de ser público.

## Antes do lançamento

- [ ] Trocar os Grupos de Vida de exemplo pelos reais (`GVS`), só com a zona
- [ ] Trocar o IBAN de exemplo
- [ ] Ligar o envio dos formulários (procure `LIGAR AQUI` em `src/scripts/app.js`)
- [ ] Atualizar as datas dos eventos
- [ ] Confirmar a autorização de imagem das pessoas nas fotos, sobretudo das crianças
- [ ] Mudar `indexar` para `true` em `src/data/site.js`, para a página aparecer no Google
- [ ] Com domínio próprio: mudar `site` e apagar `base` em `astro.config.mjs`

Coordenadas dos códigos postais: [temospena/CP7](https://github.com/temospena/CP7) e GeoNames.
