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
      },
      {
        nome: "Produção Diária",
        url: "https://nxtlojas-hash.github.io/form-producao/",
        desc: "Lançamento de motos montadas na fábrica"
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
