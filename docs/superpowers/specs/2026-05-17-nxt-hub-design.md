# NXT Links Hub — Design (v1.0)

**Data:** 2026-05-17
**Status:** Aprovado pelo usuário, pronto pra implementação
**Audiência:** Equipe interna NXT

---

## Objetivo

Página pública única que centraliza links de **formulários**, **Drives** e **serviços úteis** usados pela equipe NXT no dia a dia. Substitui a memória/bookmarks individuais e dá um ponto de entrada único.

---

## Escopo v1.0

### Conteúdo inicial (9 itens em 3 seções)

**📋 Formulários**
1. SAC Peças — https://nxtlojas-hash.github.io/sac-pecas/ — *Catálogo, estoque e atendimento de peças*
2. Form PJ — https://form-pj-132604245790.southamerica-east1.run.app/ — *Vendas B2B Pessoa Jurídica direto da fábrica*
3. PF Lojas (nxt-sigma) — https://nxt-sigma.vercel.app/ — *Sistema de vendas Pessoa Física das lojas NXT*

**📁 Drives**
4. Drive Lojas — https://drive.google.com/drive/folders/1ZBVQIkXh_t5ZJigaCdg4GWwe6IvZiAja
5. Drive SAC — https://drive.google.com/drive/folders/1rTamTXwXDFWIi_0YLgFD1MdzMigcPlNr

**🔗 Links úteis**
6. Bling — https://www.bling.com.br/b/login — *ERP: produtos, vendas, NFe*
7. Respond.io — https://respond.io/ — *Plataforma omnichannel de atendimento*
8. Site NXT — https://nxt.eco.br/ — *Site institucional*
9. Instagram @voudenxt — https://www.instagram.com/voudenxt/

### Fora do escopo v1.0
- Autenticação / proteção por senha do hub (links internos já exigem login próprio).
- Busca/filtro (com 9 itens não é necessário; revisitar acima de 25).
- CMS / interface de edição (edição via push no GitHub).
- Analytics / contagem de cliques.

---

## Arquitetura

- **Repo:** `nxtlojas-hash/links` (público, novo).
- **Hosting:** GitHub Pages servindo a partir da branch `main`, pasta raiz.
- **URL final:** `https://nxtlojas-hash.github.io/links/`
- **Stack:** HTML + CSS + JS vanilla. Sem build, sem dependências externas (nem CDN).
- **Deploy:** push em `main` → GitHub Pages publica automaticamente em ~1 min.

### Arquivos

```
links/
├── index.html          # estrutura semântica + container
├── style.css           # tema dark + lime (mesmo do form-pj)
├── script.js           # array de LINKS + render dinâmico
├── README.md           # como editar e adicionar links
└── logo-nxt.png        # copiar do form-pj
```

---

## Componentes

### Header
- Logo NXT (PNG, ~40px altura) à esquerda.
- Título "Links NXT" (ou "Central NXT") à direita.
- Borda inferior fina em lime (#C6FF00).

### Seção
- Título da seção com emoji + nome (ex: "📋 Formulários").
- Grid de cards `auto-fit minmax(220px, 1fr)`, gap 16px.
- 1 coluna em mobile (<640px), 2-4 colunas em desktop.

### Card
- Estrutura: **nome** em destaque, descrição em texto secundário (1 linha truncada se exceder).
- Emoji aparece **só no título da seção**, não em cada card — evita repetição visual.
- Card inteiro é clicável (envolvido por `<a>`).
- `target="_blank"` + `rel="noopener noreferrer"` em todos os links externos.
- Hover: borda passa pra lime (#C6FF00), leve `transform: translateY(-2px)`, transição 150ms.

### Rodapé
- Texto pequeno: "NXT • Atualizado em [data]"
- Data preenchida via `document.lastModified` (data do arquivo servido pelo GitHub Pages, atualiza automaticamente a cada deploy).

---

## Fluxo de dados

`script.js` exporta um único objeto literal:

```js
const LINKS = {
  formularios: [
    { nome: "SAC Peças", url: "...", desc: "..." },
    ...
  ],
  drives: [...],
  uteis: [...]
};
```

`renderHub()` itera sobre `LINKS`, monta o DOM e injeta no `<main>`. Sem fetch externo, sem JSON separado — adicionar link = editar array + push.

---

## Visual (tema)

Reaproveitar paleta do form-pj:
- Background: `#0a0a0a` (quase preto)
- Surface (cards): `#1a1a1a`
- Border: `#2a2a2a` (default), `#C6FF00` (hover)
- Texto primário: `#ffffff`
- Texto secundário: `#a0a0a0`
- Accent: `#C6FF00` (lime NXT)
- Fonte: system stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`)

---

## Erros e edge cases

- **Link quebrado:** sem detecção automática na v1; usuário reporta e a gente edita.
- **JS desabilitado:** página fica vazia. Trade-off aceito — público interno, browsers modernos.
- **Cache do navegador:** após push, cache do GitHub Pages pode levar até 10 min pra propagar.

---

## Como editar (depois de implementado)

1. Abrir `script.js` no GitHub web (botão lápis).
2. Editar o array `LINKS` — adicionar/remover/reordenar objetos.
3. Commit direto em `main` pela UI do GitHub.
4. Aguardar ~1 min e abrir https://nxtlojas-hash.github.io/links/.

---

## Testing

- **Manual:** abrir o site, clicar em cada um dos 9 cards, confirmar abertura em nova aba e URL correta.
- **Responsivo:** DevTools mobile (375px) e desktop (1440px), confirmar grid se adapta.
- **A11y básica:** cards são `<a>` reais (não `<div onclick>`), Tab navega, Enter abre.

---

## Critério de "pronto"

- [ ] Repo `nxtlojas-hash/links` criado e público.
- [ ] 3 arquivos (`index.html`, `style.css`, `script.js`) commitados.
- [ ] GitHub Pages habilitado, servindo `main` da raiz.
- [ ] URL `https://nxtlojas-hash.github.io/links/` responde com a página.
- [ ] Os 9 cards aparecem nas 3 seções corretas.
- [ ] Clicar em qualquer card abre o link certo em nova aba.
- [ ] Layout responsivo testado em mobile e desktop.

---

## Constraints

- Conta GitHub a usar para criar o repo: `nxtlojas-hash` (não `claudiarfmoraes-hub` nem `betofilippi`).
- Sem dependências externas — tudo self-contained.
- Tema visual: dark + lime, consistente com form-pj.

## Decisões rejeitadas

- **Jekyll / template:** overkill pra 9 links estáticos.
- **JSON externo (`links.json`):** adiciona complexidade (fetch) sem ganho real na escala atual.
- **Hospedagem em Firebase/Cloud Run:** GitHub Pages é grátis, mais simples e o usuário já tem repos no `nxtlojas-hash`.
- **Categorização por setor (vendas/SAC/admin):** usuário preferiu separar por tipo (formulários/drives/úteis).
- **Busca/filtro:** desnecessário em 9 itens.
