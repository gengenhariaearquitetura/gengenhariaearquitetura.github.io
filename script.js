const portfolio = [
  ["portfolio/trabalho01.png", "Projetos Arquitetônicos"], ["portfolio/trabalho02.png", "Projetos Arquitetônicos"],
  ["portfolio/trabalho03.png", "Projetos Arquitetônicos"], ["portfolio/trabalho04.png", "Projetos Arquitetônicos"],
  ["portfolio/trabalho05.png", "Projetos Arquitetônicos"], ["portfolio/trabalho06.png", "Projetos Arquitetônicos"],
  ["portfolio/trabalho07.png", "Projetos Arquitetônicos"], ["portfolio/trabalho08.png", "Projetos Arquitetônicos"],
  ["portfolio/trabalho09.png", "Projetos Estruturais"], ["portfolio/trabalho10.png", "Projetos Estruturais"],
  ["portfolio/trabalho11.png", "Projetos Estruturais"], ["portfolio/trabalho12.png", "Projetos Estruturais"],
  ["portfolio/trabalho13.png", "Projetos Estruturais"], ["portfolio/trabalho14.png", "Projetos Estruturais"],
  ["portfolio/trabalho15.png", "Execução e Administração de Obras"], ["portfolio/trabalho16.png", "Execução e Administração de Obras"],
  ["portfolio/trabalho17.png", "Execução e Administração de Obras"], ["portfolio/trabalho18.png", "Execução e Administração de Obras"],
  ["portfolio/trabalho19.png", "Execução e Administração de Obras"], ["portfolio/trabalho20.png", "Execução e Administração de Obras"],
  ["portfolio/trabalho21.png", "Regularização de Imóveis"], ["portfolio/trabalho22.png", "Regularização de Imóveis"],
  ["portfolio/trabalho23.png", "Regularização de Imóveis"]
];

let indice = 0;
function atualizarPortfolio() {
  const imagem = document.getElementById("imagemPortfolio");
  const titulo = document.getElementById("tituloPortfolio");
  if (!imagem || !titulo) return;
  imagem.src = portfolio[indice][0];
  titulo.innerText = portfolio[indice][1];
}
function avancar() { indice = (indice + 1) % portfolio.length; atualizarPortfolio(); }
function voltar() { indice = (indice - 1 + portfolio.length) % portfolio.length; atualizarPortfolio(); }

function trackSiteEvent(name, params = {}) {
  if (typeof window.gtag === "function") {
    window.gtag("event", name, {
      page_path: window.location.pathname,
      page_title: document.title,
      ...params
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const currentNav = document.querySelector("body > nav:not(.site-nav)");
  if (currentNav) {
    const filename = window.location.pathname.split("/").pop() || "index.html";
    const activeFile = filename.startsWith("post") ? "blog.html" : filename;
    const links = [
      ["index.html", "Início"],
      ["fazemos.html", "O que fazemos"],
      ["trabalhos.html", "Trabalhos realizados"],
      ["historia.html", "Quem somos"],
      ["blog.html", "Nosso Blog"],
      ["contato.html", "Contato"],
      ["checklist.html", "Orçamento de projeto"],
      ["diagnostico.html", "Diagnóstico de regularização"]
    ];
    currentNav.innerHTML = links.map(([href, label]) => {
      const active = href === activeFile ? " ativo" : "";
      const diagnostic = href === "diagnostico.html" ? " diagnostic-nav-link" : "";
      const current = href === activeFile ? ' aria-current="page"' : "";
      return `<a class="nav02${active}${diagnostic}" href="${href}"${current}>${label}</a>`;
    }).join("");
  }
  const nav = document.querySelector(".site-nav");
  const toggle = document.querySelector(".menu-toggle");
  if (nav && toggle) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
  }
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    if (href.includes("wa.me/") || href.includes("api.whatsapp.com/")) {
      trackSiteEvent("whatsapp_click", {
        link_text: (link.textContent || "").trim().slice(0, 100),
        link_url: href
      });
    }
    if (href.includes("diagnostico.html")) {
      trackSiteEvent("diagnostic_link_click", {
        link_text: (link.textContent || "").trim().slice(0, 100)
      });
    }
    if (href.includes("checklist.html")) {
      trackSiteEvent("checklist_link_click", {
        link_text: (link.textContent || "").trim().slice(0, 100)
      });
    }
  });

  if (!document.querySelector(".floating-whatsapp") && !document.body.classList.contains("checklist-page")) {
    const whatsapp = document.createElement("a");
    whatsapp.className = "floating-whatsapp";
    whatsapp.href = "https://wa.me/5515996708642?text=Olá,%20vim%20pelo%20site%20da%20g%20Engenharia.";
    whatsapp.target = "_blank";
    whatsapp.rel = "noopener noreferrer";
    whatsapp.setAttribute("aria-label", "Falar com a g Engenharia pelo WhatsApp");
    whatsapp.innerHTML = '<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.224-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.58-.487-.501-.67-.51-.173-.009-.371-.011-.57-.011-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.214 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.693.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347M12.012 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.236c.001-5.441 4.43-9.868 9.888-9.868a9.82 9.82 0 0 1 6.988 2.899 9.82 9.82 0 0 1 2.89 6.98c-.003 5.44-4.431 9.867-9.882 9.867M20.421 3.48A11.82 11.82 0 0 0 12.012 0C5.457 0 .122 5.333.119 11.888c0 2.095.547 4.14 1.588 5.944L.02 24l6.31-1.655a11.88 11.88 0 0 0 5.677 1.445h.005c6.554 0 11.89-5.334 11.893-11.889a11.82 11.82 0 0 0-3.484-8.42Z"/></svg><b>WhatsApp</b>';
    document.body.appendChild(whatsapp);
  }
});
