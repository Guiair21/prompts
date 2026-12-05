/* Aviso de cookies + Meta Pixel das páginas de material da DM (@euguicarlos).
   Conjunto de dados "Gui da Silva | Direção Criativa com IA" (mesmo pixel do e-book).
   O pixel carrega por padrão; quem clica em Recusar não carrega mais. A escolha fica no navegador (chave "cookies": "sim" ou "nao"),
   a mesma do e-book, e pode ser mudada a qualquer momento pelo botão "Cookies" no canto da tela.
   Também põe o bloco do e-book Instrução de Trabalho com IA no fim da página, se ela ainda não tiver link para o e-book.
   Uso: <script src="../assets/consentimento.js" defer></script> antes de </body>. */
(function () {
  var PIXEL = '810646365137177';
  var pagina = (location.pathname.replace(/\/+$/, '').split('/').pop() || 'home');
  function carregarPixel() {
    if (window.fbq) return;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL);
    fbq('track', 'PageView');
    fbq('track', 'ViewContent', { content_name: pagina, content_type: 'material_dm' });
  }
  var css = '#ck-aviso{position:fixed;left:16px;right:16px;bottom:16px;z-index:200;max-width:560px;margin:0 auto;padding:18px 20px;border-radius:18px;background:#1C1C1C;border:1px solid rgba(234,234,234,.16);box-shadow:0 24px 60px -20px #000;font:300 14.5px/1.55 Jost,system-ui,sans-serif;color:rgba(234,234,234,.8)}' +
    '#ck-aviso p{margin:0;color:rgba(234,234,234,.8);font-size:14.5px}' +
    '#ck-aviso .ck-bts{display:flex;gap:10px;margin-top:14px}' +
    '#ck-aviso button{flex:1;margin:0;height:auto;width:auto;padding:12px 16px;border-radius:999px;border:1px solid #EAEAEA;background:transparent;color:#EAEAEA;font:500 14px/1 Jost,system-ui,sans-serif;letter-spacing:0;text-transform:none;cursor:pointer}' +
    '#ck-aviso button:hover{border-color:#FFF8AF;color:#FFF8AF;background:transparent}' +
    '#ck-botao{position:fixed;left:14px;bottom:14px;z-index:150;width:auto;height:auto;margin:0;padding:7px 12px;border-radius:999px;border:1px solid rgba(234,234,234,.16);background:rgba(28,28,28,.7);color:rgba(234,234,234,.6);font:500 11px/1 Jost,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;cursor:pointer}' +
    '#ck-botao:hover{color:#FFF8AF;border-color:#FFF8AF;background:rgba(28,28,28,.9)}' +
    '#eb-cta{margin:64px 0 32px;padding:30px 26px 28px;border:1.5px solid #FFF8AF;border-radius:20px;background:linear-gradient(160deg,rgba(255,248,175,.16),rgba(255,248,175,.04));text-align:left}' +
    '#eb-cta .eb-kicker{display:block;font:500 11px/1 Jost,system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#FFF8AF;margin-bottom:12px}' +
    '#eb-cta h2{margin:0 0 10px;font:400 34px/1.05 "Bebas Neue",Jost,system-ui,sans-serif;letter-spacing:.02em;color:#FFF8AF}' +
    '#eb-cta p{margin:0;color:#EAEAEA;font:300 16px/1.55 Jost,system-ui,sans-serif}' +
    '#eb-cta .eb-bt{display:block;margin-top:18px;padding:15px 20px;border-radius:999px;background:#FFF8AF;color:#0B0B0B;text-align:center;text-decoration:none;font:600 12px/1 Jost,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase}' +
    '#eb-cta .eb-bt:hover{background:#EAEAEA}';
  function ebook() {
    if (document.querySelector('a[href*="guicarlos.com.br/ebook"]')) return;
    var alvo = document.querySelector('main') || document.body;
    var pe = alvo.querySelector('footer');
    var sec = document.createElement('section');
    sec.id = 'eb-cta';
    sec.innerHTML = '<span class="eb-kicker">Próximo passo</span><h2>Instrução de Trabalho com IA</h2>' +
      '<p>Este material mostra o que dá pra fazer. O e-book ensina a escrever a instrução que a IA segue do seu jeito, com passo a passo e a folha Comece aqui. Funciona no ChatGPT grátis. R$ 19,90, com garantia de 7 dias.</p>' +
      '<a class="eb-bt" href="https://guicarlos.com.br/ebook/?o=dm-' + pagina + '">Ver o e-book</a>';
    if (pe) alvo.insertBefore(sec, pe); else alvo.appendChild(sec);
    var a = sec.querySelector('a');
    a.addEventListener('click', function () { try { if (window.fbq) fbq('trackCustom', 'CliqueEbook', { origem: 'dm-' + pagina }); } catch (e) {} });
  }
  function montar() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var av = document.createElement('div');
    av.id = 'ck-aviso'; av.setAttribute('role', 'dialog'); av.setAttribute('aria-label', 'Aviso de cookies'); av.hidden = true;
    av.innerHTML = '<p>Uso cookies do pixel da Meta só para medir quem visita este material e melhorar os anúncios. Se preferir, é só recusar.</p><div class="ck-bts"><button type="button" id="ck-recusar">Recusar</button><button type="button" id="ck-aceitar">Ok</button></div>';
    var bt = document.createElement('button');
    bt.id = 'ck-botao'; bt.type = 'button'; bt.textContent = 'Cookies'; bt.setAttribute('aria-label', 'Rever a escolha de cookies');
    document.body.appendChild(av); document.body.appendChild(bt);
    var escolha = null; try { escolha = localStorage.getItem('cookies'); } catch (e) {}
    function guardar(v) { try { localStorage.setItem('cookies', v); } catch (e) {} av.hidden = true; bt.hidden = false; }
    document.getElementById('ck-aceitar').onclick = function () { guardar('sim'); carregarPixel(); };
    document.getElementById('ck-recusar').onclick = function () {
      var tinha = (function () { try { return localStorage.getItem('cookies') === 'sim'; } catch (e) { return false; } })();
      guardar('nao');
      if (window.fbq) location.reload(); // tira o pixel já carregado nesta página
    };
    bt.onclick = function () { av.hidden = false; bt.hidden = true; };
    if (escolha !== 'nao') carregarPixel();
    ebook();
    if (escolha !== 'sim' && escolha !== 'nao') { av.hidden = false; bt.hidden = true; }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
