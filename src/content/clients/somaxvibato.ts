// Private page for Método Soma. Not linked from the site, not in the
// sitemap, served with noindex. Edit the copy here.

const CONTACT_EMAIL = 'vicente@vibato.ai'
const ACCEPT_HREF = `mailto:${CONTACT_EMAIL}?subject=M%C3%A9todo%20Soma%20%C3%97%20VIBATO%3A%20aceptamos%20la%20propuesta`

const LOCKUP = `<span class="ms"><small>Método</small>SOMA</span><i>×</i><b>VIBATO</b>`

const css = `
@font-face{font-family:'Inter Tight';font-style:normal;font-weight:300 700;font-display:swap;src:url(/fonts/aromas/inter-tight.woff2) format('woff2')}
:root{--cream:#FBF5EF;--sand:#EFE6DC;--taupe:#C9BEB2;--rose:#CDB0A8;--mauve:#A9788C;--plum:#6E4A5B;--ink:#231C20;--night:#1B1518;--night2:#261D22;--slate:#5B6788;--ok:#4E9B7A;--warn:#C9603F;--accent:#FF4D1A;--ease:cubic-bezier(.16,1,.3,1)}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;background:var(--cream);color:var(--ink);font-size:18px;line-height:1.55;-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:inherit}
ul{list-style:none}
.wrap{max-width:1180px;margin:0 auto;padding:0 28px}
.kicker{font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:var(--mauve);display:flex;align-items:center;gap:14px}
.kicker .n{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;border:1px solid currentColor;letter-spacing:0;font-size:14px}
.dark .kicker{color:var(--rose)}
h1,h2,h3{font-weight:500;line-height:1;letter-spacing:-.04em}
h1{font-size:clamp(46px,8.2vw,120px);line-height:.95}
h2{font-size:clamp(32px,5vw,68px);margin-top:20px;max-width:980px}
h2 em,h1 em{font-style:normal;color:var(--mauve)}
.dark h2 em,.dark h1 em{color:var(--rose)}
.sub{font-size:clamp(18px,1.7vw,22px);max-width:680px;margin-top:24px;opacity:.82}
section{padding:clamp(72px,10vw,140px) 0;position:relative}
.dark{background:var(--night);color:var(--cream)}
.sand{background:var(--sand)}
.note{font-size:12px;letter-spacing:.04em;opacity:.55;margin-top:14px}

.top{position:absolute;left:0;right:0;top:0;padding:26px 0;z-index:3}
.top .wrap{display:flex;justify-content:space-between;align-items:center;gap:16px;font-size:11px;letter-spacing:.28em;text-transform:uppercase;color:var(--rose)}
.lock{display:inline-flex;align-items:center;gap:16px;color:var(--cream)}
.ms{display:inline-flex;align-items:center;gap:8px;font-weight:300;font-size:26px;letter-spacing:.02em;line-height:1}
.ms small{font-size:9px;font-weight:600;letter-spacing:.22em;border-top:1px solid currentColor;border-bottom:1px solid currentColor;padding:4px 0}
.lock i{font-style:normal;font-size:15px;letter-spacing:0;color:var(--rose)}
.lock b{font-weight:500;font-size:15px;letter-spacing:.34em}

.hero{min-height:100vh;display:flex;align-items:flex-end;overflow:hidden;padding-bottom:clamp(56px,8vw,110px);background:var(--night)}
.orb{position:absolute;border-radius:50%;filter:blur(70px);pointer-events:none;opacity:.75;animation:drift 16s ease-in-out infinite alternate}
.orb.a{width:min(760px,90vw);aspect-ratio:1;right:-12%;top:-22%;background:radial-gradient(circle,rgba(205,176,168,.75),rgba(169,120,140,.35) 45%,transparent 70%)}
.orb.b{width:min(620px,80vw);aspect-ratio:1;left:-18%;bottom:-38%;background:radial-gradient(circle,rgba(91,103,136,.7),transparent 68%);animation-duration:21s}
@keyframes drift{to{transform:translate3d(-40px,36px,0) scale(1.08)}}
.rings{position:absolute;right:6%;top:18%;width:min(420px,46vw);opacity:.5}
.rings circle{fill:none;stroke:var(--rose);stroke-width:1}
.rings .c2{animation:pulse 5s var(--ease) infinite alternate}
@keyframes pulse{to{transform:translateX(-18px)}}
.hero .wrap{position:relative;z-index:2}
.hero h1 .ln{display:block;overflow:hidden;padding-bottom:.08em}
.hero h1 .ln span{display:block;transform:translateY(105%);animation:up 1.1s var(--ease) forwards}
.hero h1 .ln:nth-child(2) span{animation-delay:.12s}
.hero h1 .ln:nth-child(3) span{animation-delay:.24s}
@keyframes up{to{transform:none}}
.steps3{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:rgba(251,245,239,.16);margin-top:56px;border-top:1px solid rgba(251,245,239,.16)}
.steps3 a{background:var(--night);padding:22px 22px 6px 0;text-decoration:none;display:block;transition:color .3s}
.steps3 a:hover{color:var(--rose)}
.steps3 small{display:block;font-size:11px;letter-spacing:.26em;text-transform:uppercase;color:var(--rose);margin-bottom:8px}
.steps3 span{font-size:clamp(16px,1.5vw,20px);line-height:1.3;display:block;max-width:300px}

.r{opacity:0;transform:translateY(22px);transition:opacity .9s var(--ease),transform .9s var(--ease)}
.r.in{opacity:1;transform:none}

/* hoy */
.today{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(32px,5vw,80px);align-items:start;margin-top:56px}
.facts li{padding:20px 0;border-top:1px solid rgba(35,28,32,.14);display:grid;grid-template-columns:42px 1fr;gap:10px;font-size:19px;line-height:1.4}
.facts li b{font-weight:500;color:var(--mauve);font-variant-numeric:tabular-nums}
.calc{background:var(--night);color:var(--cream);border-radius:22px;padding:34px;position:sticky;top:24px;box-shadow:0 30px 80px -30px rgba(35,28,32,.5)}
.calc label{font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:var(--rose);display:flex;justify-content:space-between;align-items:baseline}
.calc label output{font-size:30px;letter-spacing:-.03em;color:var(--cream);text-transform:none}
.calc input{width:100%;margin:20px 0 26px;accent-color:var(--rose)}
.loss{font-size:clamp(54px,7vw,92px);font-weight:500;letter-spacing:-.05em;line-height:1;font-variant-numeric:tabular-nums;color:var(--rose)}
.loss small{font-size:.28em;letter-spacing:0;color:var(--cream);opacity:.7;margin-left:10px}
.calc .row{display:flex;justify-content:space-between;border-top:1px solid rgba(251,245,239,.14);padding:13px 0;font-size:16px;margin-top:0}
.calc .row:first-of-type{margin-top:26px}
.calc .row b{font-weight:500;font-variant-numeric:tabular-nums}

/* panel */
.browser{margin-top:56px;background:#fff;color:var(--ink);border-radius:18px;overflow:hidden;box-shadow:0 60px 140px -40px rgba(0,0,0,.7),0 0 0 1px rgba(251,245,239,.1);transform:perspective(1800px) rotateX(10deg) translateY(40px) scale(.97);transform-origin:50% 100%;opacity:0;transition:transform 1.5s var(--ease),opacity 1s var(--ease)}
.browser.in{transform:none;opacity:1}
.bar{display:flex;align-items:center;gap:8px;padding:13px 16px;background:var(--sand);border-bottom:1px solid rgba(35,28,32,.08)}
.bar u{width:11px;height:11px;border-radius:50%;background:var(--taupe);display:block}
.bar span{margin-left:14px;font-size:13px;background:#fff;border-radius:8px;padding:5px 14px;color:rgba(35,28,32,.6);flex:1;max-width:420px}
.pbody{padding:26px}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.kpi{background:var(--cream);border-radius:14px;padding:16px 18px}
.kpi small{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;opacity:.6}
.kpi b{font-size:34px;font-weight:500;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.kpi.z b{color:var(--ok)}
.feed{margin:18px 0 6px;font-size:14px;display:flex;align-items:center;gap:10px;min-height:24px}
.feed i{width:8px;height:8px;border-radius:50%;background:var(--ok);box-shadow:0 0 0 0 rgba(78,155,122,.6);animation:ping 1.8s infinite}
@keyframes ping{to{box-shadow:0 0 0 12px rgba(78,155,122,0)}}
.thead,.prow{display:grid;grid-template-columns:1.2fr 1.2fr 1fr 1.3fr 1.1fr;gap:12px;align-items:center;padding:12px 8px;font-size:14.5px}
.thead{font-size:11px;letter-spacing:.14em;text-transform:uppercase;opacity:.5;border-bottom:1px solid rgba(35,28,32,.1)}
.prow{border-bottom:1px solid rgba(35,28,32,.06);transition:background 1.2s}
.prow.new{animation:rowin .7s var(--ease)}
.prow.fl{background:rgba(205,176,168,.28)}
@keyframes rowin{from{opacity:0;transform:translateY(-14px)}}
.dots{display:flex;gap:6px}
.dots u{width:22px;height:6px;border-radius:3px;background:rgba(35,28,32,.1);display:block;transition:background .5s}
.dots u.on{background:var(--mauve)}
.tag{display:inline-block;font-size:12px;border-radius:999px;padding:3px 10px;background:var(--sand);white-space:nowrap}
.tag.g{background:rgba(78,155,122,.16);color:#2F6E54}
.tag.m{background:rgba(169,120,140,.18);color:var(--plum)}
.four{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:rgba(251,245,239,.14);margin-top:64px}
.four div{background:var(--night);padding:26px 22px 8px 0}
.four b{display:block;font-size:13px;color:var(--rose);font-weight:500;margin-bottom:10px;font-variant-numeric:tabular-nums}
.four p{font-size:17px;line-height:1.4;opacity:.9}
.need{margin-top:56px;display:grid;grid-template-columns:.8fr 1.2fr;gap:40px;border-top:1px solid rgba(251,245,239,.14);padding-top:30px}
.need h3{font-size:24px;letter-spacing:-.02em;line-height:1.2}
.need li{padding:10px 0;border-bottom:1px solid rgba(251,245,239,.1);display:flex;gap:14px;font-size:17px}
.need li:before{content:'';width:8px;height:8px;border-radius:50%;background:var(--rose);margin-top:10px;flex:none}
.need p{font-size:15px;opacity:.65;margin-top:16px}

/* consultoria */
.two{display:grid;grid-template-columns:1fr 1fr;gap:clamp(32px,5vw,72px);margin-top:56px;align-items:start}
.know li{padding:18px 0;border-top:1px solid rgba(35,28,32,.14);font-size:18px;line-height:1.4;display:grid;grid-template-columns:34px 1fr}
.know li:before{content:'';width:14px;height:14px;border-radius:50%;border:1px solid var(--mauve);margin-top:6px}
.board{background:#fff;border-radius:22px;padding:26px;box-shadow:0 30px 80px -40px rgba(35,28,32,.35)}
.board h3{font-size:13px;letter-spacing:.18em;text-transform:uppercase;font-weight:500;opacity:.55;margin-bottom:16px}
.proc{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid rgba(35,28,32,.08);font-size:15.5px}
.proc .tag{opacity:0;transform:scale(.6);transition:opacity .5s var(--ease),transform .5s var(--ease)}
.proc.done .tag{opacity:1;transform:none}
.tag.e{background:rgba(201,96,63,.14);color:#9A3F22}
.tag.s{background:rgba(91,103,136,.16);color:#3E4868}

/* mensual */
.report{background:var(--night2);border:1px solid rgba(251,245,239,.12);border-radius:22px;padding:30px}
.report h3{font-size:13px;letter-spacing:.18em;text-transform:uppercase;font-weight:500;color:var(--rose);margin-bottom:18px}
.sys{display:flex;justify-content:space-between;align-items:center;padding:13px 0;border-bottom:1px solid rgba(251,245,239,.1);font-size:16px}
.sys span{display:flex;align-items:center;gap:10px;font-size:13px;color:#8FD0B3}
.sys span i{width:8px;height:8px;border-radius:50%;background:#8FD0B3;animation:ping2 2s infinite}
@keyframes ping2{to{box-shadow:0 0 0 10px rgba(143,208,179,0)}from{box-shadow:0 0 0 0 rgba(143,208,179,.5)}}
.report .mej{margin-top:22px;background:rgba(205,176,168,.1);border-radius:14px;padding:18px;font-size:15.5px;line-height:1.45}
.report .mej small{display:block;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--rose);margin-bottom:6px}
.dark .know li{border-color:rgba(251,245,239,.14)}
.dark .know li:before{border-color:var(--rose)}

/* cronograma */
.gantt{margin-top:56px;background:#fff;border-radius:22px;padding:30px;overflow-x:auto}
.gg{display:grid;grid-template-columns:200px repeat(6,minmax(64px,1fr)) 1.4fr 1.2fr;gap:8px;min-width:900px;align-items:center}
.gh{font-size:11px;letter-spacing:.14em;text-transform:uppercase;opacity:.55;text-align:center;padding-bottom:10px;border-bottom:1px solid rgba(35,28,32,.1)}
.gh:first-child{text-align:left}
.gl{font-size:15.5px;padding:10px 0}
.gb{height:30px;border-radius:15px;background:var(--rose);transform:scaleX(0);transform-origin:0 50%;transition:transform 1.1s var(--ease);font-size:12.5px;display:flex;align-items:center;padding:0 12px;white-space:nowrap;color:var(--ink)}
.in .gb{transform:none}
.gb.k{background:var(--ink);color:var(--cream)}
.gb.m{background:var(--mauve);color:#fff}
.gb.o{background:none;border:1px dashed var(--mauve)}
.tbl{margin-top:40px;width:100%;border-collapse:collapse;font-size:17px}
.tbl td{padding:18px 0;border-top:1px solid rgba(35,28,32,.14);vertical-align:top;line-height:1.4}
.tbl td:first-child{width:260px;font-weight:500;color:var(--plum);padding-right:24px}

/* inversion */
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:56px}
.card{background:#fff;border-radius:22px;padding:30px;display:flex;flex-direction:column;min-height:330px}
.card.hi{background:var(--night);color:var(--cream)}
.card small{font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:var(--mauve)}
.card.hi small{color:var(--rose)}
.card h3{font-size:25px;letter-spacing:-.03em;line-height:1.12;margin-top:14px}
.card p{font-size:15.5px;opacity:.7;margin-top:12px;line-height:1.45}
.card .pr{margin-top:auto;padding-top:26px;font-size:54px;font-weight:500;letter-spacing:-.05em;line-height:1;font-variant-numeric:tabular-nums}
.card .pr.t{font-size:22px;letter-spacing:-.02em;line-height:1.2}
.card .pay{font-size:13.5px;opacity:.6;margin-top:10px}
.terms{margin-top:30px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;font-size:15px;opacity:.75}

.how{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:rgba(35,28,32,.14);margin-top:56px;border-top:1px solid rgba(35,28,32,.14)}
.how div{background:var(--sand);padding:26px 24px 6px 0}
.how b{display:block;font-weight:500;font-size:19px;margin-bottom:8px;letter-spacing:-.02em}
.how p{font-size:16px;opacity:.75;line-height:1.45}
.later{margin-top:64px;border-top:1px solid rgba(35,28,32,.14);padding-top:28px;display:grid;grid-template-columns:.8fr 1.2fr;gap:40px}
.later h3{font-size:24px;letter-spacing:-.02em;line-height:1.2}
.later li{padding:9px 0;font-size:17px;border-bottom:1px solid rgba(35,28,32,.1)}
.later p{font-size:15px;opacity:.65;margin-top:14px}

.end{text-align:left;overflow:hidden}
.end h2{font-size:clamp(40px,6.6vw,96px)}
.btn{display:inline-block;margin-top:40px;background:var(--rose);color:var(--ink);text-decoration:none;font-weight:500;padding:18px 34px;border-radius:999px;font-size:17px;transition:transform .4s var(--ease),background .3s}
.btn:hover{transform:translateY(-3px);background:#E2C8C0}
footer{background:var(--night);color:var(--cream);padding:30px 0;border-top:1px solid rgba(251,245,239,.12);font-size:11px;letter-spacing:.24em;text-transform:uppercase}
footer .wrap{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;opacity:.8}
footer .ms{font-size:18px}footer .lock b{font-size:11px}

@media(max-width:860px){
  body{font-size:17px}
  .top .wrap>span:last-child{display:none}
  .steps3,.today,.two,.cards,.terms,.how,.need,.later{grid-template-columns:1fr}
  .four{grid-template-columns:1fr 1fr}
  .kpis{grid-template-columns:1fr 1fr}
  .thead{display:none}
  .prow{grid-template-columns:1fr 1fr;row-gap:6px}
  .prow>:nth-child(2){display:none}
  .calc{position:static}
  .rings{display:none}
  .tbl td{display:block;width:auto!important}
  .tbl td+td{border-top:0;padding-top:0}
  .card{min-height:0}
}
@media(prefers-reduced-motion:reduce){
  *{animation:none!important;transition:none!important}
  .r,.browser{opacity:1;transform:none}
  .hero h1 .ln span{transform:none}
  .gb{transform:none}
  .proc .tag{opacity:1;transform:none}
}
`

const body = `
<header class="top"><div class="wrap"><span class="lock">${LOCKUP}</span><span>Propuesta · Diciembre de 2026</span></div></header>

<section class="hero dark">
  <div class="orb a"></div><div class="orb b"></div>
  <svg class="rings" viewBox="0 0 300 200" aria-hidden="true"><circle cx="110" cy="100" r="90"/><circle class="c2" cx="190" cy="100" r="90"/></svg>
  <div class="wrap">
    <p class="kicker">Propuesta para Método Soma</p>
    <h1 style="margin-top:22px"><span class="ln"><span>Ningún lead</span></span><span class="ln"><span>sin respuesta.</span></span><span class="ln"><span><em>Un equipo libre de lo repetitivo.</em></span></span></h1>
    <p class="sub">Tres pasos, en este orden. Los dos primeros, con alcance y precio cerrados.</p>
    <div class="steps3">
      <a href="#paso1"><small>Paso 1 · Antes del 22 de diciembre</small><span>Cada lead vuelve a recibir sus correos.</span></a>
      <a href="#paso2"><small>Paso 2 · Dos semanas</small><span>Un plan para trabajar con menos herramientas y menos trabajo manual.</span></a>
      <a href="#paso3"><small>Paso 3 · Cada mes</small><span>Una persona responsable de que la IA funcione y mejore.</span></a>
    </div>
  </div>
</section>

<section id="hoy">
  <div class="wrap">
    <p class="kicker r">Dónde estáis hoy</p>
    <h2 class="r">Cada lead cuesta 2,6 €. <em>Hoy no recibe nada.</em></h2>
    <div class="today">
      <ul class="facts">
        <li class="r"><b>01</b><span>Los automatismos de HubSpot dejaron de funcionar esta semana. Los leads de Meta entran y no reciben ningún correo.</span></li>
        <li class="r"><b>02</b><span>El equipo contesta a mano correos y mensajes que en un 80 % son iguales, y en Navidad habrá menos manos.</span></li>
        <li class="r"><b>03</b><span>Los datos están repartidos entre HubSpot, Supabase, SiteGround, Flodesk, Google Sheets y n8n. No hay una vista del embudo en tiempo real.</span></li>
        <li class="r"><b>04</b><span>Queréis una plataforma propia y agentes que hagan el trabajo repetitivo, sin que se rompa lo que ya funciona.</span></li>
      </ul>
      <div class="calc r">
        <label for="lpd">Leads al día <output id="lpdo">20</output></label>
        <input id="lpd" type="range" min="5" max="100" step="5" value="20" aria-label="Leads al día">
        <div class="loss"><span id="lday">52</span> €<small>al día sin respuesta</small></div>
        <div class="row"><span>En una semana</span><b id="lweek">364 €</b></div>
        <div class="row"><span>En un mes</span><b id="lmonth">1.560 €</b></div>
        <p class="note">Calculado con vuestro coste de 2,6 € por lead. Ajustad el control a vuestro volumen real.</p>
      </div>
    </div>
  </div>
</section>

<section class="dark" id="paso1">
  <div class="wrap">
    <p class="kicker r"><span class="n">1</span>Del 17 al 22 de diciembre</p>
    <h2 class="r">Antes del 22 de diciembre, <em>cada lead vuelve a recibir respuesta.</em></h2>
    <p class="sub r">La inversión en anuncios deja de perderse y la Navidad pasa sin que el equipo tenga que estar pendiente.</p>
    <div class="browser" id="panel">
      <div class="bar"><u></u><u></u><u></u><span>leads.metodosoma.com</span></div>
      <div class="pbody">
        <div class="kpis">
          <div class="kpi"><small>Leads hoy</small><b id="k0">0</b></div>
          <div class="kpi"><small>Correos enviados</small><b id="k1">0</b></div>
          <div class="kpi"><small>Secuencias activas</small><b id="k2">0</b></div>
          <div class="kpi z"><small>Sin respuesta</small><b>0</b></div>
        </div>
        <div class="feed"><i></i><span id="feed">Conectado con Meta</span></div>
        <div class="thead"><span>Lead</span><span>Anuncio</span><span>Secuencia</span><span>Correos</span><span>Estado</span></div>
        <div id="rows"></div>
      </div>
    </div>
    <p class="note r">Pantalla, dirección y datos de ejemplo.</p>
    <div class="four">
      <div class="r"><b>01</b><p>Cada persona que deja sus datos en un anuncio de Meta recibe su primer correo en minutos, sin que nadie del equipo haga nada.</p></div>
      <div class="r"><b>02</b><p>Recibe la secuencia completa, creencias o identidades, en los días que toca y desde vuestro dominio.</p></div>
      <div class="r"><b>03</b><p>Veis en una sola tabla quién ha entrado, por qué anuncio y qué correos ha recibido.</p></div>
      <div class="r"><b>04</b><p>Funciona sin HubSpot ni n8n, es vuestro y es la primera pieza de la plataforma futura. No se tira.</p></div>
    </div>
    <div class="need r">
      <h3>Para llegar al día 22 necesitamos, hoy o mañana:</h3>
      <div>
        <ul>
          <li>Acceso de administrador a la cuenta de Meta.</li>
          <li>Los textos de los correos de cada secuencia.</li>
          <li>Acceso al dominio para verificar el envío.</li>
        </ul>
        <p>La conexión con Meta requiere permisos que concede Meta. Si se retrasan, el sistema arranca igual con una carga diaria de los leads hasta que lleguen.</p>
      </div>
    </div>
  </div>
</section>

<section id="paso2">
  <div class="wrap">
    <p class="kicker r"><span class="n">2</span>Dos semanas, a continuación</p>
    <h2 class="r">Un plan para trabajar con <em>menos herramientas y menos trabajo manual.</em></h2>
    <p class="sub r">El Miro enseña cómo trabajáis hoy. En dos semanas decidimos cómo deberíais trabajar y lo dejamos escrito para que la IA pueda ejecutarlo.</p>
    <div class="two">
      <div>
        <p class="kicker r" style="margin-bottom:18px">Al terminar sabéis</p>
        <ul class="know">
          <li class="r">Qué procesos se eliminan, cuáles se simplifican y cuáles se automatizan, con el motivo de cada decisión.</li>
          <li class="r">Qué se rompe si se quita cada herramienta, para salir de HubSpot y n8n sin sustos.</li>
          <li class="r">Cuánto ahorráis al año en herramientas, calculado con vuestras cifras.</li>
          <li class="r">Cómo se hace cada tarea en el estado ideal: procedimientos listos para que los ejecute un agente de IA y los supervise una persona.</li>
          <li class="r">Cómo será la plataforma propia y sus agentes, con hoja de ruta y presupuesto cerrado del desarrollo.</li>
        </ul>
      </div>
      <div class="board r" id="board">
        <h3>Mapa de procesos · ejemplo</h3>
        <div class="proc"><span>Entrada del lead desde Meta</span><span class="tag g">Automatizar</span></div>
        <div class="proc"><span>Copia manual de contactos entre herramientas</span><span class="tag e">Eliminar</span></div>
        <div class="proc"><span>Secuencias de correo por interés</span><span class="tag g">Automatizar</span></div>
        <div class="proc"><span>Respuesta a dudas frecuentes</span><span class="tag g">Automatizar</span></div>
        <div class="proc"><span>Seguimiento de cuotas</span><span class="tag s">Simplificar</span></div>
        <div class="proc"><span>Alta del alumno en la plataforma</span><span class="tag s">Simplificar</span></div>
        <div class="proc"><span>Informes del embudo en hojas de cálculo</span><span class="tag e">Eliminar</span></div>
        <p class="note">Ilustrativo. Las decisiones reales se toman con vosotros durante las dos semanas.</p>
      </div>
    </div>
  </div>
</section>

<section class="dark" id="paso3">
  <div class="wrap">
    <p class="kicker r"><span class="n">3</span>Después, cada mes</p>
    <h2 class="r">Una persona responsable de que <em>la IA funcione y mejore.</em></h2>
    <p class="sub r">Un sistema a medida necesita a alguien que lo vigile y lo haga crecer. Con el acompañamiento mensual, esa persona es VIBATO.</p>
    <div class="two">
      <ul class="know">
        <li class="r">Vigilamos que todo funcione y lo arreglamos si algo falla.</li>
        <li class="r">Cada mes se añade o mejora una automatización o un agente, según vuestra lista de prioridades.</li>
        <li class="r">Recibís un informe breve: qué se ha hecho, qué tiempo o dinero ha ahorrado y qué viene después.</li>
        <li class="r">Tenéis un único contacto para todo lo que tenga que ver con IA en Método Soma.</li>
      </ul>
      <div class="report r">
        <h3>Informe mensual · ejemplo</h3>
        <div class="sys"><b>Entrada de leads</b><span><i></i>Funcionando</span></div>
        <div class="sys"><b>Secuencias de correo</b><span><i></i>Funcionando</span></div>
        <div class="sys"><b>Respuestas automáticas</b><span><i></i>Funcionando</span></div>
        <div class="mej"><small>Mejora del mes</small>Una automatización o un agente nuevo, elegido de vuestra lista de prioridades.</div>
        <div class="mej"><small>Siguiente</small>Lo que se propone para el mes que viene, para que decidáis.</div>
      </div>
    </div>
    <p class="note r">Empieza al terminar el paso 2. El precio mensual se fija entonces, según lo que haya que mantener.</p>
  </div>
</section>

<section id="cronograma">
  <div class="wrap">
    <p class="kicker r">Cronograma y entregables</p>
    <h2 class="r">El día 22, en marcha. <em>Después, el plan y el acompañamiento.</em></h2>
    <div class="gantt r">
      <div class="gg">
        <div class="gh"></div><div class="gh">Mié 17</div><div class="gh">Jue 18</div><div class="gh">Vie 19</div><div class="gh">Sáb 20</div><div class="gh">Dom 21</div><div class="gh">Lun 22</div><div class="gh">2 semanas</div><div class="gh">Cada mes</div>
        <div class="gl">Accesos y textos</div><div class="gb" style="grid-column:2"></div><div style="grid-column:3/10"></div>
        <div class="gl">Construcción</div><div style="grid-column:2"></div><div class="gb" style="grid-column:3/5;transition-delay:.15s"></div><div style="grid-column:5/10"></div>
        <div class="gl">Pruebas con leads</div><div style="grid-column:2/5"></div><div class="gb" style="grid-column:5/7;transition-delay:.3s"></div><div style="grid-column:7/10"></div>
        <div class="gl">Sistema en marcha</div><div style="grid-column:2/7"></div><div class="gb k" style="grid-column:7;transition-delay:.45s">Día 22</div><div style="grid-column:8/10"></div>
        <div class="gl">Plan de procesos e IA</div><div style="grid-column:2/8"></div><div class="gb m" style="grid-column:8;transition-delay:.6s">Mapa · SOPs · plan de salida</div><div></div>
        <div class="gl">Acompañamiento</div><div style="grid-column:2/9"></div><div class="gb o" style="grid-column:9;transition-delay:.75s">Vigilancia y mejoras</div>
      </div>
    </div>
    <p class="note r">Las fechas del paso 2 se cierran según la disponibilidad del equipo en Navidad.</p>
    <table class="tbl">
      <tr class="r"><td>22 de diciembre</td><td>Sistema de leads funcionando: entrada automática desde Meta, secuencias de correo activas y tabla de seguimiento.</td></tr>
      <tr class="r"><td>Fin de la semana 1 del plan</td><td>Mapa de procesos con dependencias y la decisión para cada uno: eliminar, simplificar o automatizar.</td></tr>
      <tr class="r"><td>Fin de la semana 2 del plan</td><td>Procedimientos del estado ideal, plan de salida de HubSpot y n8n con el ahorro calculado, diseño de la plataforma y presupuesto del desarrollo.</td></tr>
      <tr class="r"><td>Después, cada mes</td><td>Sistema vigilado, una mejora nueva y un informe breve de lo hecho y lo ahorrado.</td></tr>
    </table>
  </div>
</section>

<section class="sand" id="inversion">
  <div class="wrap">
    <p class="kicker r">Inversión</p>
    <h2 class="r">Alcance y precio <em>cerrados.</em></h2>
    <div class="cards">
      <div class="card hi r"><small>Paso 1 · 17 a 22 de diciembre</small><h3>Leads con respuesta antes del 22</h3><p>Entrada desde Meta, secuencias de correo y tabla de seguimiento.</p><div class="pr">2.000 €</div><div class="pay">Pago al aceptar.</div></div>
      <div class="card r"><small>Paso 2 · Dos semanas</small><h3>Plan de procesos e IA</h3><p>Mapa, decisiones, procedimientos, plan de salida y diseño de la plataforma.</p><div class="pr">3.000 €</div><div class="pay">50 % al empezar y 50 % en la entrega.</div></div>
      <div class="card r"><small>Paso 3 · Mensual</small><h3>Acompañamiento</h3><p>Vigilancia, una mejora al mes e informe.</p><div class="pr t">Se fija al cerrar el paso 2</div><div class="pay">Según lo que haya que mantener.</div></div>
    </div>
    <div class="terms r">
      <p>Precios sin IVA.</p>
      <p>Los costes de envío de correo y alojamiento del sistema corren por vuestra cuenta. A vuestro volumen son pequeños.</p>
      <p>Podéis contratar solo el paso 1.</p>
    </div>
    <div class="how">
      <div class="r"><b>Una interlocutora</b><p>Una persona de vuestro equipo como contacto y una revisión semanal de 30 minutos.</p></div>
      <div class="r"><b>Confidencialidad</b><p>Acuerdo de confidencialidad firmado antes de acceder a vuestros datos.</p></div>
      <div class="r"><b>Accesos de lectura</b><p>Para el paso 2: HubSpot, Flodesk, n8n y el tablero de Miro.</p></div>
    </div>
    <div class="later r">
      <h3>Fase siguiente, fuera de esta propuesta</h3>
      <div>
        <ul>
          <li>La plataforma de gestión propia y los agentes de respuesta en correo, WhatsApp, Meta y YouTube.</li>
          <li>La reorganización de las bases de datos de febrero y la conexión con la app.</li>
          <li>La gestión para las clínicas de vuestros profesionales.</li>
        </ul>
        <p>Se presupuestan al terminar el paso 2, con el plano hecho. Las ideas nuevas que surjan por el camino se apuntan en una lista y se valoran entonces, para no frenar lo urgente.</p>
      </div>
    </div>
  </div>
</section>

<section class="dark end">
  <div class="orb a"></div>
  <div class="wrap" style="position:relative">
    <p class="kicker r">Siguiente paso</p>
    <h2 class="r">Cada día sin sistema son leads pagados <em>que no reciben nada.</em></h2>
    <p class="sub r">Con vuestra aceptación y los tres accesos, empezamos hoy mismo.</p>
    <a class="btn r" href="${ACCEPT_HREF}">Aceptar la propuesta</a>
  </div>
</section>

<footer><div class="wrap"><span class="lock">${LOCKUP}</span><span>Vicente · VIBATO</span><span>Documento confidencial</span></div></footer>
`

const script = `
(function(){
  var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function eur(n){return Math.round(n).toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g,'.')}
  var sl=document.getElementById('lpd');
  function calc(){var n=+sl.value;document.getElementById('lpdo').textContent=n;document.getElementById('lday').textContent=eur(n*2.6);document.getElementById('lweek').textContent=eur(n*2.6*7)+' €';document.getElementById('lmonth').textContent=eur(n*2.6*30)+' €'}
  sl.addEventListener('input',calc);calc();

  var N=['Marta R.','Lucía G.','Andrés P.','Carmen S.','Jorge M.','Elena V.','Pablo T.','Nuria C.','Irene L.','Diego F.'];
  var A=['Reel · Migrañas','Vídeo · Creencias','Carrusel · Formación','Reel · Testimonio'];
  var S=['Creencias','Identidades'];
  var T=['Entra desde Meta','Bienvenida enviada','Correo 2 enviado','Correo 3 enviado','Correo 4 enviado','Secuencia completa'];
  var rows=document.getElementById('rows'),feed=document.getElementById('feed'),list=[],ci=0,k=[0,0,0],started=false;
  function paint(o){var d='';for(var i=1;i<=5;i++)d+='<u'+(i<=o.st?' class="on"':'')+'></u>';o.el.innerHTML='<b style="font-weight:500">'+o.n+'</b><span>'+o.a+'</span><span><span class="tag m">'+o.s+'</span></span><span class="dots">'+d+'</span><span><span class="tag'+(o.st>0?' g':'')+'">'+T[o.st]+'</span></span>'}
  function flash(o){o.el.classList.add('fl');setTimeout(function(){o.el.classList.remove('fl')},1300)}
  function kp(){for(var i=0;i<3;i++)document.getElementById('k'+i).textContent=k[i]}
  function add(st,quiet){var o={n:N[ci%N.length],a:A[ci%A.length],s:S[ci%2],st:st,el:document.createElement('div')};ci++;o.el.className='prow'+(quiet?'':' new');paint(o);rows.insertBefore(o.el,rows.firstChild);list.unshift(o);k[0]++;k[1]+=st;if(st<5)k[2]++;if(!quiet){flash(o);feed.textContent=o.n+' acaba de entrar por «'+o.a+'»'}if(list.length>6){var x=list.pop();rows.removeChild(x.el)}}
  function adv(){var c=list.filter(function(o){return o.st<5});if(!c.length){add(0);return}var o=c[Math.floor(Math.random()*c.length)];o.st++;k[1]++;if(o.st===5)k[2]--;paint(o);flash(o);feed.textContent=o.n+': '+T[o.st].toLowerCase()}
  function start(){if(started)return;started=true;[4,3,2,1,1].forEach(function(st){add(st,true)});kp();if(!still){var t=0;setInterval(function(){t++;if(t%3===0)add(0);else adv();kp()},1700)}}

  var board=document.getElementById('board');
  function tags(){[].forEach.call(board.querySelectorAll('.proc'),function(p,i){setTimeout(function(){p.classList.add('done')},still?0:500+i*380)})}

  var els=[].slice.call(document.querySelectorAll('.r,.browser'));
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});start();tags();return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');if(e.target.id==='panel')start();if(e.target.id==='board')tags();io.unobserve(e.target)}})},{threshold:.12});
  els.forEach(function(e,i){if(e.classList.contains('r'))e.style.transitionDelay=(i%4*90)+'ms';io.observe(e)});
})();
`

export const somaXVibatoHtml = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>Método Soma × VIBATO</title>
<style>${css}</style>
</head>
<body>${body}<script>${script}</script></body>
</html>`
