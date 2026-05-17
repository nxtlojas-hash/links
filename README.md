# NXT Links

Hub interno de links da equipe NXT. Site publicado em:
**https://nxtlojas-hash.github.io/links/**

## Como adicionar/editar um link

1. Abra `script.js` no GitHub (botão lápis no canto superior direito do arquivo).
2. Edite o objeto `LINKS` no topo do arquivo. Cada item tem:
   ```js
   { nome: "Nome curto", url: "https://...", desc: "Descrição em 1 linha" }
   ```
3. Adicione/remova/reordene itens em `formularios`, `drives` ou `uteis`.
4. Commit direto na branch `main` pela UI do GitHub.
5. Aguarde ~1 minuto. GitHub Pages re-publica automaticamente.

## Arquivos

- `index.html` — esqueleto da página
- `style.css` — visual (dark + lime)
- `script.js` — dados dos links + render
- `logo-nxt.png` — logo no header

## Local dev

Basta abrir `index.html` no navegador (file://...) — não precisa de servidor.
