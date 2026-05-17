# NXT Links Hub Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar uma página HTML estática única em `https://nxtlojas-hash.github.io/links/` que centraliza 9 links internos da NXT (formulários, Drives, ferramentas) em 3 seções, com tema dark+lime.

**Architecture:** HTML/CSS/JS vanilla sem build nem dependências externas. Dados (array `LINKS`) ficam inline em `script.js`. Deploy = `git push` no `main` → GitHub Pages serve automaticamente. Repo novo `nxtlojas-hash/links`.

**Tech Stack:** HTML5, CSS3 (Grid + custom properties), JavaScript ES2020+ vanilla. Git + GitHub CLI (`gh`). Sem Node, sem npm, sem bundler.

**Working directory:** `C:\dev\NXT\projetos\links` (git já inicializado, spec já commitado no `main`).

**Reference spec:** `docs/superpowers/specs/2026-05-17-nxt-hub-design.md`

---

## File Structure

```
links/
├── index.html              # Estrutura semântica (header, main, footer) + container vazio
├── style.css               # Tema dark + lime, grid responsivo, hover effects
├── script.js               # Const LINKS (dados) + renderHub() (montagem do DOM)
├── logo-nxt.png            # Logo copiado de form-pj
├── README.md               # Como editar links e fazer deploy
├── .gitignore              # Boilerplate (.DS_Store, etc)
└── docs/superpowers/
    ├── specs/2026-05-17-nxt-hub-design.md     # já existe (commitado)
    └── plans/2026-05-17-nxt-hub-implementation.md # este arquivo
```

Responsabilidades:
- `index.html` — esqueleto e ponto de entrada. NÃO contém dados.
- `style.css` — toda apresentação visual.
- `script.js` — dados + renderização. Único lugar onde se edita pra adicionar/remover links.

---

## Task 1: Boilerplate do repo (gitignore + README)

**Files:**
- Create: `.gitignore`
- Create: `README.md`

- [ ] **Step 1: Criar `.gitignore`**

Arquivo `C:\dev\NXT\projetos\links\.gitignore`:

```
# OS
.DS_Store
Thumbs.db
desktop.ini

# Editor
.vscode/
.idea/
*.swp
*~

# Logs
*.log
```

- [ ] **Step 2: Criar `README.md`**

Arquivo `C:\dev\NXT\projetos\links\README.md`:

```markdown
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
```

- [ ] **Step 3: Commit**

```bash
cd /c/dev/NXT/projetos/links
git add .gitignore README.md
git commit -m "chore: add gitignore and README"
```

Expected: 1 commit, 2 files added.

---

## Task 2: Estrutura HTML (`index.html`)

**Files:**
- Create: `index.html`

- [ ] **Step 1: Criar `index.html`**

Arquivo `C:\dev\NXT\projetos\links\index.html`:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#C6FF00">
  <title>Links NXT</title>
  <link rel="stylesheet" href="style.css">
  <link rel="icon" href="logo-nxt.png">
</head>
<body>
  <header class="header">
    <img src="logo-nxt.png" alt="NXT" class="logo">
    <h1 class="title">Links NXT</h1>
  </header>

  <main id="hub" class="hub">
    <!-- Conteúdo renderizado por script.js -->
  </main>

  <footer class="footer">
    <span id="updated"></span>
  </footer>

  <script src="script.js"></script>
</body>
</html>
```

- [ ] **Step 2: Verificar visualmente (sem CSS ainda)**

Abrir `C:\dev\NXT\projetos\links\index.html` no navegador.
Expected: vê apenas o título "Links NXT" sem estilo e uma área vazia. Sem erros no console (F12 → Console). A imagem do logo falhará (ainda não copiada — esperado).

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add HTML skeleton (header, main hub, footer)"
```

---

## Task 3: Logo NXT

**Files:**
- Create: `logo-nxt.png` (cópia de `C:/dev/NXT/ativos/form-pj/logo nxt.png`)

- [ ] **Step 1: Copiar o logo**

```bash
cp "/c/dev/NXT/ativos/form-pj/logo nxt.png" "/c/dev/NXT/projetos/links/logo-nxt.png"
ls -la /c/dev/NXT/projetos/links/logo-nxt.png
```

Expected: arquivo `logo-nxt.png` listado com tamanho > 0 bytes.

- [ ] **Step 2: Confirmar que o logo aparece no HTML**

Refresh do `index.html` no navegador (F5).
Expected: ícone do NXT aparece próximo do título no topo da página (ainda sem CSS).

- [ ] **Step 3: Commit**

```bash
git add logo-nxt.png
git commit -m "feat: add NXT logo from form-pj"
```

---

## Task 4: Estilo dark + lime (`style.css`)

**Files:**
- Create: `style.css`

- [ ] **Step 1: Criar `style.css`**

Arquivo `C:\dev\NXT\projetos\links\style.css`:

```css
/* ============== Reset & tokens ============== */
*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }

:root {
  --bg: #0a0a0a;
  --surface: #1a1a1a;
  --border: #2a2a2a;
  --border-hover: #C6FF00;
  --text: #ffffff;
  --text-dim: #a0a0a0;
  --accent: #C6FF00;
  --radius: 12px;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* ============== Header ============== */
.header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  border-bottom: 1px solid var(--accent);
}
.logo {
  height: 40px;
  width: auto;
}
.title {
  font-size: 22px;
  font-weight: 600;
  margin: 0;
  letter-spacing: 0.3px;
}

/* ============== Main / sections ============== */
.hub {
  flex: 1;
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 24px 48px;
}
.section { margin-bottom: 40px; }
.section:last-child { margin-bottom: 0; }
.section-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 16px;
  color: var(--text);
}

/* ============== Grid de cards ============== */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}
.card {
  display: block;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px 20px;
  color: var(--text);
  text-decoration: none;
  transition: border-color 150ms ease, transform 150ms ease, box-shadow 150ms ease;
}
.card:hover, .card:focus-visible {
  border-color: var(--border-hover);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(198, 255, 0, 0.08);
  outline: none;
}
.card-name {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 6px;
}
.card-desc {
  font-size: 13px;
  color: var(--text-dim);
  margin: 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ============== Footer ============== */
.footer {
  padding: 16px 24px;
  border-top: 1px solid var(--border);
  font-size: 12px;
  color: var(--text-dim);
  text-align: center;
}

/* ============== Mobile ============== */
@media (max-width: 640px) {
  .header { padding: 16px; }
  .title { font-size: 18px; }
  .hub { padding: 24px 16px 32px; }
  .section { margin-bottom: 32px; }
}
```

- [ ] **Step 2: Verificar visual (sem dados ainda)**

Refresh do `index.html`.
Expected: fundo preto, header com logo + título "Links NXT" e linha lime embaixo. Conteúdo vazio (main e footer ainda sem dados). Sem erros no console.

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: add dark+lime theme styling (cards, header, responsive)"
```

---

## Task 5: Dados e render (`script.js`)

**Files:**
- Create: `script.js`

- [ ] **Step 1: Criar `script.js`**

Arquivo `C:\dev\NXT\projetos\links\script.js`:

```javascript
// ============================================================
// NXT Links Hub — dados + render
// Pra adicionar/editar links: edite o objeto LINKS abaixo.
// ============================================================

const LINKS = {
  formularios: {
    titulo: "📋 Formulários",
    items: [
      {
        nome: "SAC Peças",
        url: "https://nxtlojas-hash.github.io/sac-pecas/",
        desc: "Catálogo, estoque e atendimento de peças"
      },
      {
        nome: "Form PJ",
        url: "https://form-pj-132604245790.southamerica-east1.run.app/",
        desc: "Vendas B2B Pessoa Jurídica direto da fábrica"
      },
      {
        nome: "PF Lojas",
        url: "https://nxt-sigma.vercel.app/",
        desc: "Sistema de vendas Pessoa Física das lojas NXT"
      }
    ]
  },
  drives: {
    titulo: "📁 Drives",
    items: [
      {
        nome: "Drive Lojas",
        url: "https://drive.google.com/drive/folders/1ZBVQIkXh_t5ZJigaCdg4GWwe6IvZiAja",
        desc: "Pasta compartilhada das lojas"
      },
      {
        nome: "Drive SAC",
        url: "https://drive.google.com/drive/folders/1rTamTXwXDFWIi_0YLgFD1MdzMigcPlNr",
        desc: "Pasta compartilhada do SAC"
      }
    ]
  },
  uteis: {
    titulo: "🔗 Links úteis",
    items: [
      {
        nome: "Bling",
        url: "https://www.bling.com.br/b/login",
        desc: "ERP: produtos, vendas e notas fiscais"
      },
      {
        nome: "Respond.io",
        url: "https://respond.io/",
        desc: "Plataforma omnichannel de atendimento"
      },
      {
        nome: "Site NXT",
        url: "https://nxt.eco.br/",
        desc: "Site institucional nxt.eco.br"
      },
      {
        nome: "Instagram",
        url: "https://www.instagram.com/voudenxt/",
        desc: "@voudenxt"
      }
    ]
  }
};

function renderHub() {
  const hub = document.getElementById("hub");
  if (!hub) return;

  const html = Object.values(LINKS).map(section => `
    <section class="section">
      <h2 class="section-title">${section.titulo}</h2>
      <div class="cards">
        ${section.items.map(item => `
          <a class="card" href="${item.url}" target="_blank" rel="noopener noreferrer">
            <h3 class="card-name">${item.nome}</h3>
            <p class="card-desc">${item.desc}</p>
          </a>
        `).join("")}
      </div>
    </section>
  `).join("");

  hub.innerHTML = html;
}

function renderFooter() {
  const el = document.getElementById("updated");
  if (!el) return;
  const d = new Date(document.lastModified);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  el.textContent = `NXT • Atualizado em ${dd}/${mm}/${yyyy}`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderHub();
  renderFooter();
});
```

- [ ] **Step 2: Verificar visualmente — golden path**

Refresh do `index.html` no navegador.
Expected:
- 3 seções aparecem na ordem: Formulários → Drives → Links úteis.
- Total de 9 cards.
- Rodapé mostra "NXT • Atualizado em DD/MM/YYYY".
- Console (F12) sem erros vermelhos.

- [ ] **Step 3: Verificar interação — clicar nos cards**

Clique em cada um dos 9 cards.
Expected: cada um abre em **nova aba** com a URL correta. Aba original permanece aberta.

URLs esperadas (na ordem):
1. https://nxtlojas-hash.github.io/sac-pecas/
2. https://form-pj-132604245790.southamerica-east1.run.app/
3. https://nxt-sigma.vercel.app/
4. https://drive.google.com/drive/folders/1ZBVQIkXh_t5ZJigaCdg4GWwe6IvZiAja
5. https://drive.google.com/drive/folders/1rTamTXwXDFWIi_0YLgFD1MdzMigcPlNr
6. https://www.bling.com.br/b/login
7. https://respond.io/
8. https://nxt.eco.br/
9. https://www.instagram.com/voudenxt/

- [ ] **Step 4: Verificar hover**

Passe o mouse sobre qualquer card.
Expected: borda do card vira lime (#C6FF00), card sobe levemente (translateY -2px), sombra suave aparece.

- [ ] **Step 5: Verificar responsivo**

Abrir DevTools (F12) → Toggle device toolbar (Ctrl+Shift+M) → escolher "iPhone SE" ou setar largura para 375px.
Expected: cards passam pra 1 coluna em mobile, padding reduzido. Em 1440px deve ter 4 colunas.

- [ ] **Step 6: Commit**

```bash
git add script.js
git commit -m "feat: add LINKS data and DOM render for 9 hub items"
```

---

## Task 6: Push para o remoto + GitHub Pages

**Pré-requisito:** ter `gh` (GitHub CLI) instalado e autenticado na conta `nxtlojas-hash`. Confirmar com:
```bash
gh auth status
```
Se não estiver autenticado: rodar `gh auth login` antes (escolher GitHub.com → HTTPS → autenticar via browser na conta `nxtlojas-hash`).

**Files:**
- (Nenhum arquivo local modificado — só operações remotas)

- [ ] **Step 1: Criar repo remoto público `nxtlojas-hash/links`**

```bash
cd /c/dev/NXT/projetos/links
gh repo create nxtlojas-hash/links --public --source=. --remote=origin --description "Hub interno de links da equipe NXT (formulários, drives, ferramentas)"
```

Expected: output `✓ Created repository nxtlojas-hash/links on GitHub` e remoto `origin` configurado.

Confirmar:
```bash
git remote -v
```
Expected: dois lines (`fetch` e `push`) apontando pra `https://github.com/nxtlojas-hash/links.git`.

- [ ] **Step 2: Push da branch main**

```bash
git push -u origin main
```

Expected: todos os commits enviados, branch `main` rastreando `origin/main`.

- [ ] **Step 3: Habilitar GitHub Pages**

```bash
gh api -X POST repos/nxtlojas-hash/links/pages \
  -f "source[branch]=main" \
  -f "source[path]=/"
```

Expected: resposta JSON com `"status": "queued"` ou `"built"`, `"html_url": "https://nxtlojas-hash.github.io/links/"`.

Se o comando acima reclamar de Pages já existir, alternativa via UI:
1. Abrir https://github.com/nxtlojas-hash/links/settings/pages
2. Source: `Deploy from a branch`
3. Branch: `main` / `(root)` → Save.

- [ ] **Step 4: Aguardar deploy (~1 min) e verificar**

```bash
sleep 60
curl -sI https://nxtlojas-hash.github.io/links/ | head -1
```

Expected: `HTTP/2 200` (ou `HTTP/1.1 200 OK`). Se ainda `404`, aguardar mais 1-2 min — primeiro deploy pode demorar.

Abrir no navegador: https://nxtlojas-hash.github.io/links/
Expected: a página renderiza com header, 3 seções, 9 cards, footer. Idêntica ao que viu localmente.

- [ ] **Step 5: Clicar em cada card no site publicado**

Repetir a checagem da Task 5 Step 3, mas agora no site público.
Expected: 9/9 cards abrem o link correto em nova aba.

---

## Task 7: Verificação final + atualizar referências

**Files:**
- Modify: `README.md` (linha do "Site publicado em" — já tem a URL correta, confirmar)

- [ ] **Step 1: Smoke test final**

Checklist manual em https://nxtlojas-hash.github.io/links/ :

- [ ] Header com logo NXT e título "Links NXT" visível.
- [ ] Linha lime separando header do conteúdo.
- [ ] Seção "📋 Formulários" com 3 cards (SAC Peças, Form PJ, PF Lojas).
- [ ] Seção "📁 Drives" com 2 cards (Drive Lojas, Drive SAC).
- [ ] Seção "🔗 Links úteis" com 4 cards (Bling, Respond.io, Site NXT, Instagram).
- [ ] Hover muda borda pra lime, card sobe 2px.
- [ ] Mobile (375px): 1 coluna por seção, padding reduzido.
- [ ] Desktop (1440px): 3-4 colunas por seção.
- [ ] Console limpo (F12 → Console, sem erros vermelhos).
- [ ] Footer: "NXT • Atualizado em DD/MM/YYYY".

- [ ] **Step 2: Atualizar memory do projeto**

Criar arquivo `C:\Users\claud\.claude\projects\C--Users-claud\memory\project_nxt_links.md`:

```markdown
---
name: NXT Links Hub
description: Hub interno de links NXT — formulários, Drives, ferramentas — publicado em GitHub Pages
metadata:
  type: project
---

## NXT Links Hub (criado 2026-05-17)

Página HTML estática que centraliza 9 links internos da NXT em 3 seções
(Formulários, Drives, Links úteis). Tema dark+lime consistente com form-pj.

**Why:** Substituir bookmarks individuais e memória da equipe.
A página é o ponto de entrada único para os recursos do dia a dia.

**How to apply:** Para adicionar/editar link, mexer no array `LINKS` em
`script.js` (edição direta no GitHub web funciona) e dar push em `main`.
Deploy automático via GitHub Pages em ~1 min.

### Localização
- **Repo:** https://github.com/nxtlojas-hash/links
- **Site:** https://nxtlojas-hash.github.io/links/
- **Local:** `C:\dev\NXT\projetos\links`

### Arquivos
- `index.html` — esqueleto
- `style.css` — tema dark+lime
- `script.js` — dados (objeto LINKS) + render
- `logo-nxt.png` — copiado de form-pj

### Adicionar link
Editar `script.js` na seção apropriada (`formularios`, `drives`, `uteis`),
adicionar `{ nome, url, desc }`. Commit em `main` = deploy.
```

- [ ] **Step 3: Commit final**

```bash
cd /c/dev/NXT/projetos/links
git status
```

Expected: working tree clean (nada pra commitar — memory file é fora do repo).

- [ ] **Step 4: Tag v1.0**

```bash
git tag -a v1.0 -m "v1.0: hub público com 9 links em 3 seções"
git push origin v1.0
```

Expected: tag publicada no remoto.

---

## Critério de "pronto" (do spec)

- [x] Repo `nxtlojas-hash/links` criado e público.
- [x] 3 arquivos (`index.html`, `style.css`, `script.js`) + logo + README commitados.
- [x] GitHub Pages habilitado, servindo `main` da raiz.
- [x] URL `https://nxtlojas-hash.github.io/links/` responde com a página.
- [x] Os 9 cards aparecem nas 3 seções corretas.
- [x] Clicar em qualquer card abre o link certo em nova aba.
- [x] Layout responsivo testado em mobile e desktop.
