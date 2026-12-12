/* Versão Free descontinuada (12/12/2026): todo link com data-free abre esta janela em vez de ir ao TradingView.
   Motivo: o TradingView limita o tempo de cálculo dos indicadores por plano (Basic 0,5 s), e a Free, feita para
   o plano gratuito, não carrega mais lá. A janela segue o idioma da página (html lang) na hora em que abre. */
(function () {
  var TXT = {
    pt: {
      titulo: "A versão Free saiu do ar",
      p1: "Desde o fim de novembro de 2026, o TradingView limita o tempo que cada indicador tem para calcular, de acordo com o plano da conta:",
      planos: [["Basic (gratuito)", "0,5 segundo"], ["Essential, Plus e Premium", "40 segundos"], ["Ultimate", "100 segundos"]],
      p2: "Com isso, muitos indicadores que funcionavam no plano gratuito pararam de carregar, e o SMC Engine Free foi um deles: no lugar do indicador, o gráfico mostra erro. Como ele foi feito justamente para quem usa o plano gratuito, foi descontinuado.",
      agora: "O que fazer agora",
      itens: [
        "<b>Tem plano pago no TradingView?</b> O teste de 30 dias do PRO traz tudo o que a Free marcava (estrutura, Fibonacci e order blocks), mais os alertas e os filtros.",
        "<b>Está no plano gratuito?</b> Os alertas do grupo no Discord chegam em qualquer plano."
      ],
      cta: "Testar grátis por 30 dias",
      fechar: "Fechar",
      fonte: 'Fonte: tabela de planos do TradingView, linha "Time limit for making calculations" (<a href="https://www.tradingview.com/pricing/" target="_blank" rel="noopener">tradingview.com/pricing</a>, conferida em 12/12/2026). O TradingView não publicou anúncio nem data da mudança; os primeiros relatos de erro são de 25 e 26/11/2026.'
    },
    en: {
      titulo: "The Free version has been retired",
      p1: "Since late November 2026, TradingView limits how long each indicator may take to calculate, depending on the account plan:",
      planos: [["Basic (free)", "0.5 second"], ["Essential, Plus and Premium", "40 seconds"], ["Ultimate", "100 seconds"]],
      p2: "As a result, many indicators that used to work on the free plan stopped loading, and SMC Engine Free was one of them: the chart shows an error instead of the indicator. Since it was built precisely for free-plan users, it has been discontinued.",
      agora: "What to do now",
      itens: [
        "<b>On a paid TradingView plan?</b> The 30-day PRO trial includes everything the Free version mapped (structure, Fibonacci and order blocks), plus the alerts and the filters.",
        "<b>On the free plan?</b> The Discord group alerts arrive on any plan."
      ],
      cta: "Try free for 30 days",
      fechar: "Close",
      fonte: 'Source: TradingView plan comparison, row "Time limit for making calculations" (<a href="https://www.tradingview.com/pricing/" target="_blank" rel="noopener">tradingview.com/pricing</a>, checked on Dec 12, 2026). TradingView published no announcement or date for the change; the first error reports are from Nov 25 and 26, 2026.'
    }
  };

  var CSS =
    ".vf-dlg{width:min(92vw,480px);max-height:92vh;max-height:92svh;margin:auto;padding:22px 22px 18px;border:1px solid var(--line-2,#2B2E38);" +
    "border-radius:18px;background:var(--surface-2,#111318);color:var(--text,#F3F1EA);overflow:auto;font-family:var(--sans,system-ui,sans-serif)}" +
    ".vf-dlg::backdrop{background:rgba(5,5,6,.82);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}" +
    ".vf-dlg h2{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.02em;font-weight:600;text-wrap:balance;outline:none}" +
    ".vf-dlg h3{margin:16px 0 0;font:500 11px/1.3 var(--mono,ui-monospace,monospace);letter-spacing:.08em;text-transform:uppercase;color:var(--muted,#A5A29A)}" +
    ".vf-dlg p{margin:10px 0 0;font-size:14.5px;line-height:1.45}" +
    ".vf-dlg table{width:100%;margin-top:8px;border-collapse:collapse;font-size:14px}" +
    ".vf-dlg td{padding:7px 0;border-bottom:1px solid var(--line,#1B1D24)}" +
    ".vf-dlg td+td{text-align:right;font-family:var(--mono,ui-monospace,monospace);white-space:nowrap}" +
    ".vf-dlg tr:first-child td{color:var(--amber,#FFB020)}" +
    ".vf-dlg ul{list-style:none;padding:0;margin:4px 0 0}" +
    ".vf-dlg li{position:relative;padding:8px 0 8px 20px;border-bottom:1px solid var(--line,#1B1D24);font-size:14.5px;line-height:1.4}" +
    ".vf-dlg li::before{content:'';position:absolute;left:2px;top:15px;width:7px;height:7px;border-radius:2px;background:var(--gold,#E9B949);transform:rotate(45deg)}" +
    ".vf-dlg b{font-weight:600}" +
    ".vf-dlg .vf-acoes{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}" +
    ".vf-dlg .vf-acoes .btn{flex:1 1 220px;min-height:50px}" +
    ".vf-dlg .vf-fecha{flex:0 0 auto;min-height:50px;padding:0 18px;border:1px solid var(--line-2,#2B2E38);border-radius:14px;background:none;" +
    "color:var(--text,#F3F1EA);font:500 15px/1 var(--sans,system-ui,sans-serif);cursor:pointer}" +
    ".vf-dlg .vf-fonte{margin-top:14px;font-size:12px;line-height:1.45;color:var(--faint,#807D76)}" +
    ".vf-dlg .vf-fonte a{color:var(--muted,#A5A29A)}";

  var dlg = null;

  function idioma() {
    return /^en/i.test(document.documentElement.lang || "") ? "en" : "pt";
  }

  function monta() {
    var t = TXT[idioma()];
    var linhas = t.planos.map(function (p) { return "<tr><td>" + p[0] + "</td><td>" + p[1] + "</td></tr>"; }).join("");
    var itens = t.itens.map(function (i) { return "<li>" + i + "</li>"; }).join("");
    dlg.innerHTML =
      '<h2 id="vf-t" tabindex="-1">' + t.titulo + "</h2>" +
      "<p>" + t.p1 + "</p><table>" + linhas + "</table>" +
      "<p>" + t.p2 + "</p>" +
      "<h3>" + t.agora + "</h3><ul>" + itens + "</ul>" +
      '<div class="vf-acoes"><a class="btn btn-primary" href="teste.html">' + t.cta + "</a>" +
      '<button type="button" class="vf-fecha" data-vf-fecha>' + t.fechar + "</button></div>" +
      '<p class="vf-fonte">' + t.fonte + "</p>";
  }

  function fecha() {
    if (dlg.close) dlg.close(); else dlg.removeAttribute("open");
  }

  function abre(ev) {
    if (ev) ev.preventDefault();
    if (!dlg) {
      var st = document.createElement("style");
      st.textContent = CSS;
      document.head.appendChild(st);
      dlg = document.createElement("dialog");
      dlg.className = "vf-dlg";
      dlg.setAttribute("aria-labelledby", "vf-t");
      document.body.appendChild(dlg);
      dlg.addEventListener("click", function (e) {
        if (e.target === dlg || e.target.hasAttribute("data-vf-fecha")) fecha();
      });
    }
    monta();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    var h = dlg.querySelector("#vf-t");
    if (h) h.focus();
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-free]");
    if (a) abre(e);
  });
  if (location.hash === "#versao-free") abre();
})();
