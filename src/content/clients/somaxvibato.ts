// Private proposal deck for Método Soma. Not linked from the site, not in the
// sitemap, served with noindex. Edit the copy here.
// Layout: fixed 1600×900 stage scaled to the window, one idea per slide.

const CONTACT_EMAIL = 'vicente@vibato.ai'
const ACCEPT_HREF = `mailto:${CONTACT_EMAIL}?subject=M%C3%A9todo%20Soma%20%C3%97%20VIBATO%3A%20aceptamos%20la%20propuesta`

const css = `
@font-face{font-family:'Inter Tight';font-style:normal;font-weight:300 700;font-display:block;src:url(/fonts/aromas/inter-tight.woff2) format('woff2')}
:root{--bg:#0B090A;--fg:#F7F1EC;--fg2:#B9ADA9;--fg3:#82777A;--line:rgba(255,255,255,.09);--line2:rgba(255,255,255,.17);--surf:#131012;--surf2:#1B1719;--rose:#DDBDB3;--mauve:#B98AA0;--green:#7FCFA9;--amber:#F0B36A;--ease:cubic-bezier(.16,1,.3,1);--sans:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;--mono:ui-monospace,'SF Mono',Menlo,Consolas,monospace;color-scheme:dark}
*,*::before,*::after{box-sizing:border-box}
html,body{height:100%;margin:0}
body{background:var(--bg);color:var(--fg);font-family:var(--sans);overflow:hidden;-webkit-font-smoothing:antialiased}
p,h1,h2,h3,ul,ol{margin:0;padding:0;font-weight:inherit;list-style:none}
a{color:inherit}
.deck{position:relative;width:100%;height:100%;overflow:hidden;cursor:default}
.stage{position:absolute;left:50%;top:50%;width:1600px;height:900px;transform:translate(-50%,-50%) scale(var(--s,1));transform-origin:center}
.slide{position:absolute;inset:0;overflow:hidden;opacity:0;visibility:hidden;transform:scale(1.02);transition:opacity .55s var(--ease),transform .9s var(--ease),visibility 0s linear .55s}
.slide.is-active{opacity:1;visibility:visible;transform:none;transition:opacity .8s var(--ease) .12s,transform 1.1s var(--ease) .12s,visibility 0s}
.slide.was{transform:scale(.975)}
.abs{position:absolute}
.r{opacity:0}
.is-active .r{animation:rv .9s var(--ease) both;animation-delay:var(--d,0ms)}
@keyframes rv{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.prod{opacity:0;transform:perspective(1800px) rotateX(16deg) translateY(60px) scale(.96);transform-origin:50% 100%}
.is-active .prod{animation:prod 1.4s var(--ease) both;animation-delay:var(--d,0ms)}
@keyframes prod{to{opacity:1;transform:none}}
@keyframes up{to{transform:translateY(0)}}
@keyframes sx{to{transform:scaleX(1)}}
@keyframes ping{from{box-shadow:0 0 0 0 rgba(127,207,169,.55)}to{box-shadow:0 0 0 10px rgba(127,207,169,0)}}
@keyframes rowin{from{opacity:0;transform:translateY(-12px)}}
@keyframes car{50%{opacity:0}}
@keyframes drift{to{transform:translate3d(-50px,30px,0) scale(1.1)}}

.t{position:absolute;left:96px;top:112px;font-size:60px;font-weight:500;letter-spacing:-.04em;line-height:1.06}
.t .ln{display:block;overflow:hidden;padding-bottom:.12em;margin-bottom:-.12em}
.t .ln>span{display:block;transform:translateY(108%)}
.is-active .t .ln>span{animation:up 1s var(--ease) both;animation-delay:calc(var(--i,0) * 90ms)}
.t .soft{color:var(--fg3)}
.t .rose{color:var(--rose)}
.eb{position:absolute;left:96px;top:76px;display:flex;align-items:center;gap:12px;font-size:15px;color:var(--fg3)}
.eb code{font:500 14px var(--mono);color:var(--rose)}
.pill{font-size:12.5px;font-weight:500;color:var(--fg2);border:1px solid var(--line2);border-radius:999px;padding:3px 10px;white-space:nowrap}
.pill.ro{color:var(--rose);border-color:rgba(221,189,179,.45)}
.pill.gr{color:var(--green);border-color:rgba(127,207,169,.4)}
.pill.am{color:var(--amber);border-color:rgba(240,179,106,.45)}
.pill.mv{color:#D7B3C4;border-color:rgba(185,138,160,.5)}
.meta{font-size:15px;line-height:1.45;color:var(--fg3)}
.knum{font-size:132px;font-weight:500;letter-spacing:-.055em;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap}
.knum small{font-size:34px;letter-spacing:-.03em;color:var(--fg2);margin-left:14px;font-weight:400}

.chrome-top{position:absolute;left:96px;right:96px;top:34px;height:30px;display:flex;justify-content:space-between;align-items:center;z-index:40;pointer-events:none;transition:opacity .6s var(--ease)}
.lock{display:inline-flex;align-items:center;gap:14px}
.ms{display:inline-flex;align-items:center;gap:7px;font-weight:300;font-size:22px;letter-spacing:.02em;line-height:1}
.ms small{font-size:8px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;border-top:1px solid currentColor;border-bottom:1px solid currentColor;padding:3px 0}
.lock i{font-style:normal;color:var(--fg3);font-size:14px}
.lock b{font-weight:500;font-size:13px;letter-spacing:.34em}
.chrome-top .who{font-size:13px;color:var(--fg3)}
.count{position:absolute;right:96px;bottom:34px;font-size:12.5px;font-variant-numeric:tabular-nums;color:var(--fg3);letter-spacing:.02em;z-index:40}
.hint{position:absolute;right:190px;bottom:34px;font-size:12.5px;color:var(--fg3);z-index:40;transition:opacity .6s}
.foot{position:absolute;left:96px;bottom:34px;font-size:12.5px;color:var(--fg3)}

/* portada */
.orb{position:absolute;border-radius:50%;filter:blur(80px);pointer-events:none;animation:drift 16s ease-in-out infinite alternate}
.cover h1{position:absolute;left:92px;top:262px;font-size:112px;font-weight:500;letter-spacing:-.05em;line-height:1.0}
.cover h1 .ln{display:block;overflow:hidden;padding-bottom:.12em;margin-bottom:-.12em}
.cover h1 .ln>span{display:block;transform:translateY(108%)}
.is-active.cover h1 .ln>span{animation:up 1.1s var(--ease) both;animation-delay:calc(var(--i,0) * 110ms + 200ms)}
.cover .rose{color:var(--rose)}
.rings{position:absolute;right:120px;top:210px;width:520px;opacity:.55}
.rings circle{fill:none;stroke:var(--rose);stroke-width:.6}

/* panel */
.win{background:var(--surf);border:1px solid var(--line2);border-radius:14px;overflow:hidden;box-shadow:0 50px 120px -30px rgba(0,0,0,.9)}
.wbar{display:flex;align-items:center;justify-content:space-between;padding:15px 22px;border-bottom:1px solid var(--line);font-size:14px;color:var(--fg3)}
.wbar b{color:var(--fg);font-weight:500}
.live{display:flex;align-items:center;gap:9px;color:var(--green);font-size:13px}
.live i{width:7px;height:7px;border-radius:50%;background:var(--green);animation:ping 1.8s infinite}
.live.am{color:var(--amber)}.live.am i{background:var(--amber);animation:none}
.wb{padding:20px 22px}
.th,.tr{display:grid;gap:12px;align-items:center;font-size:14.5px;padding:12px 0;border-bottom:1px solid var(--line)}
.th{font-size:11.5px;color:var(--fg3);letter-spacing:.04em;padding-top:0}
.tr span:first-child{font-weight:500}
.tr .dim{color:var(--fg2)}
.tr.new{animation:rowin .6s var(--ease)}
.g5{grid-template-columns:1.1fr 1.3fr .9fr 1.1fr 1.2fr}
.g4{grid-template-columns:1.1fr 1.4fr .7fr 1fr}
.dots{display:flex;gap:5px}
.dots u{width:22px;height:5px;border-radius:3px;background:rgba(255,255,255,.12);transition:background .5s}
.dots u.on{background:var(--rose)}
.kp{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line);border:1px solid var(--line);border-radius:10px;overflow:hidden;margin-bottom:18px}
.kp div{background:var(--surf);padding:14px 18px}
.kp small{display:block;font-size:11.5px;color:var(--fg3);letter-spacing:.04em}
.kp b{font:500 30px var(--sans);letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.kp .z b{color:var(--green)}
.wfoot{padding:14px 22px;border-top:1px solid var(--line);font-size:13.5px;color:var(--fg2);min-height:47px}
.wfoot b{color:var(--fg);font-weight:500}

/* pasos a la derecha */
.steps{position:absolute;display:flex;flex-direction:column;gap:26px}
.steps li{display:grid;grid-template-columns:26px 1fr;gap:16px;font-size:19px;line-height:1.3;letter-spacing:-.01em}
.steps li i{font-style:normal;width:26px;height:26px;border-radius:50%;border:1px solid var(--line2);display:grid;place-items:center;font:500 12px var(--mono);color:var(--fg3)}
.steps li.hi i{background:var(--rose);border-color:var(--rose);color:#1a1214}
.steps li small{display:block;font-size:14.5px;color:var(--fg3);margin-top:4px;letter-spacing:0}

/* tres pasos */
.cols{position:absolute;left:96px;right:96px;display:grid;grid-template-columns:repeat(3,1fr);gap:0}
.cols>div{border-left:1px solid var(--line2);padding:0 34px 0 28px}
.cols h3{font-size:30px;font-weight:500;letter-spacing:-.03em;line-height:1.12;margin:18px 0 14px}
.cols p{font-size:17px;line-height:1.45;color:var(--fg2)}
.cols .num{font:500 13px var(--mono);color:var(--rose)}
.cols .price{font-size:84px;font-weight:500;letter-spacing:-.05em;line-height:1;margin-top:34px;font-variant-numeric:tabular-nums;white-space:nowrap}
.cols .price.tx{font-size:30px;letter-spacing:-.03em;line-height:1.15;white-space:normal;padding-top:26px;min-height:84px;color:var(--fg2)}

/* gantt */
.gantt{position:absolute;left:96px;right:96px;display:grid;grid-template-columns:330px repeat(6,74px) 1fr 1fr;row-gap:0;column-gap:0;font-size:15px}
.gantt .h{font-size:12px;color:var(--fg3);padding:0 0 12px 12px;border-bottom:1px solid var(--line2)}
.gantt .l{padding:15px 0;border-bottom:1px solid var(--line);display:flex;gap:14px;align-items:center}
.gantt .l code{font:500 12px var(--mono);color:var(--rose)}
.gantt .c{border-bottom:1px solid var(--line);border-left:1px solid var(--line);padding:11px 6px;display:flex;align-items:center}
.bar{height:14px;border-radius:7px;background:var(--rose);width:100%;transform:scaleX(0);transform-origin:0 50%}
.is-active .bar{animation:sx 1s var(--ease) both;animation-delay:var(--d,0ms)}
.bar.mv{background:var(--mauve)}.bar.ou{background:none;border:1px dashed var(--mauve)}.bar.gr{background:var(--green)}

.btn{display:inline-block;background:var(--rose);color:#1a1214;text-decoration:none;font-weight:500;padding:20px 38px;border-radius:999px;font-size:19px;transition:transform .4s var(--ease),background .3s;cursor:pointer}
.btn:hover{background:#EBD0C7}
.caret{display:inline-block;width:2px;height:1em;background:var(--rose);vertical-align:-2px;margin-left:2px;animation:car 1s step-end infinite}
@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;animation-delay:0ms!important;transition-duration:.01ms!important}}
`

const LOCK = `<span class="lock"><span class="ms"><small>Método</small>SOMA</span><i>×</i><b>VIBATO</b></span>`

const body = `
<div class="deck" id="deck"><div class="stage" id="stage">
<div class="chrome-top" id="ctop">${LOCK}<span class="who">Propuesta · Diciembre de 2026</span></div>

<section class="slide cover" aria-label="Portada">
  <div class="orb" style="width:900px;height:900px;right:-260px;top:-320px;background:radial-gradient(circle,rgba(221,189,179,.5),rgba(185,138,160,.25) 45%,transparent 70%)"></div>
  <div class="orb" style="width:700px;height:700px;left:-300px;bottom:-420px;background:radial-gradient(circle,rgba(91,103,136,.55),transparent 68%);animation-duration:22s"></div>
  <svg class="rings" viewBox="0 0 300 200" aria-hidden="true"><circle cx="110" cy="100" r="90"/><circle cx="190" cy="100" r="90"/></svg>
  <div class="abs r" style="left:96px;top:44px">${LOCK}</div>
  <h1><span class="ln"><span>Ningún lead</span></span><span class="ln" style="--i:1"><span>sin respuesta.</span></span><span class="ln" style="--i:2"><span class="rose">Un equipo libre</span></span><span class="ln" style="--i:3"><span class="rose">de lo repetitivo.</span></span></h1>
  <p class="abs r" style="left:96px;top:742px;width:620px;font-size:21px;line-height:1.4;color:var(--fg2);--d:900ms">Tres pasos, en este orden. Los dos primeros, con alcance y precio cerrados.</p>
  <p class="foot r" style="--d:1100ms">Propuesta de VIBATO para Método Soma · Diciembre de 2026</p>
</section>

<section class="slide" data-scene="loss" aria-label="Dónde estáis hoy">
  <p class="eb r"><code>Hoy</code> Dónde estáis <span class="pill am">Desde el 15 de diciembre</span></p>
  <h2 class="t"><span class="ln"><span>Cada lead cuesta 2,6 €.</span></span><span class="ln" style="--i:1"><span class="soft">Hoy no recibe nada.</span></span></h2>
  <div class="win abs prod" style="left:96px;top:300px;width:820px;--d:300ms">
    <div class="wbar"><span>Meta Ads / <b>Leads entrantes</b></span><span class="live am"><i></i>Automatismos parados</span></div>
    <div class="wb" style="height:330px"><div class="th g4"><span>Lead</span><span>Anuncio</span><span>Coste</span><span>Correo recibido</span></div><div id="lrows"></div></div>
    <div class="wfoot">Pantalla y nombres de ejemplo.</div>
  </div>
  <div class="abs r" style="left:990px;top:300px;--d:700ms"><div class="knum"><span id="ln">0</span> €<small>al día</small></div><p class="meta" style="margin-top:14px;width:480px">en leads pagados y sin respuesta. Ejemplo con 20 leads al día; con vuestro volumen real, leads × 2,6 €.</p></div>
  <ul class="steps r" style="left:990px;top:560px;width:500px;gap:20px;--d:1000ms">
    <li><i>1</i><span>El equipo contesta a mano mensajes que en un 80 % son iguales.</span></li>
    <li><i>2</i><span>Los datos están repartidos entre seis herramientas y no hay vista del embudo.</span></li>
    <li><i>3</i><span>En Navidad habrá menos manos.</span></li>
  </ul>
</section>

<section class="slide" aria-label="Los tres pasos">
  <p class="eb r"><code>Plan</code> Tres pasos, en este orden</p>
  <h2 class="t"><span class="ln"><span>Primero lo urgente.</span></span><span class="ln" style="--i:1"><span class="soft">Después el plan. Después, alguien al cargo.</span></span></h2>
  <div class="cols" style="top:360px">
    <div class="r" style="--d:400ms"><span class="num">01</span> <span class="pill ro">17 a 22 de diciembre</span><h3>Cada lead vuelve a recibir respuesta.</h3><p>Los leads de Meta entran solos y reciben su secuencia de correos desde vuestro dominio.</p></div>
    <div class="r" style="--d:550ms"><span class="num">02</span> <span class="pill">Dos semanas</span><h3>Un plan para trabajar con menos herramientas y menos trabajo manual.</h3><p>Qué se elimina, qué se simplifica y qué se automatiza, escrito para que la IA lo ejecute.</p></div>
    <div class="r" style="--d:700ms"><span class="num">03</span> <span class="pill">Cada mes</span><h3>Una persona responsable de que la IA funcione y mejore.</h3><p>Vigilancia, una mejora nueva al mes y un informe de lo ahorrado.</p></div>
  </div>
</section>

<section class="slide" data-scene="leads" aria-label="Paso 1">
  <p class="eb r"><code>01</code> Del 17 al 22 de diciembre <span class="pill ro">Precio cerrado</span></p>
  <h2 class="t"><span class="ln"><span>Antes del 22 de diciembre,</span></span><span class="ln" style="--i:1"><span class="soft">cada lead vuelve a recibir respuesta.</span></span></h2>
  <div class="win abs prod" style="left:96px;top:290px;width:900px;--d:300ms">
    <div class="wbar"><span>leads.metodosoma.com / <b>Seguimiento</b></span><span class="live"><i></i>Conectado con Meta</span></div>
    <div class="wb" style="height:392px">
      <div class="kp"><div><small>Leads hoy</small><b id="k0">0</b></div><div><small>Correos enviados</small><b id="k1">0</b></div><div class="z"><small>Sin respuesta</small><b>0</b></div></div>
      <div class="th g5"><span>Lead</span><span>Anuncio</span><span>Secuencia</span><span>Correos</span><span>Estado</span></div><div id="prows"></div>
    </div>
    <div class="wfoot" id="pfeed">Pantalla, dirección y datos de ejemplo.</div>
  </div>
  <ul class="steps r" style="left:1070px;top:300px;width:440px;--d:800ms">
    <li class="hi"><i>1</i><span>Primer correo en minutos<small>Sin que nadie del equipo haga nada</small></span></li>
    <li><i>2</i><span>La secuencia completa<small>Creencias o identidades, desde vuestro dominio</small></span></li>
    <li><i>3</i><span>Todo en una sola tabla<small>Quién entra, por qué anuncio y qué ha recibido</small></span></li>
    <li><i>4</i><span>Vuestro y sin HubSpot ni n8n<small>Primera pieza de la plataforma futura</small></span></li>
  </ul>
  <div class="abs r" style="left:1070px;top:660px;--d:1100ms"><div class="knum" style="font-size:112px">0<small>leads sin respuesta</small></div></div>
</section>

<section class="slide" aria-label="Qué necesitamos">
  <p class="eb r"><code>01</code> Para llegar al día 22 <span class="pill am">Hoy o mañana</span></p>
  <h2 class="t"><span class="ln"><span>Tres accesos</span></span><span class="ln" style="--i:1"><span class="soft">y empezamos hoy.</span></span></h2>
  <div class="cols" style="top:340px">
    <div class="r" style="--d:400ms"><span class="num">A</span><h3>Administrador de la cuenta de Meta</h3><p>Para que cada lead entre solo en el momento.</p></div>
    <div class="r" style="--d:550ms"><span class="num">B</span><h3>Los textos de los correos</h3><p>Los de cada secuencia, tal como los queréis enviar.</p></div>
    <div class="r" style="--d:700ms"><span class="num">C</span><h3>Acceso al dominio</h3><p>Para verificar el envío desde vuestra dirección.</p></div>
  </div>
  <div class="gantt r" style="top:590px;grid-template-columns:330px repeat(6,1fr);--d:900ms">
    <div class="h" style="padding-left:0"></div><div class="h">Mié 17</div><div class="h">Jue 18</div><div class="h">Vie 19</div><div class="h">Sáb 20</div><div class="h">Dom 21</div><div class="h">Lun 22</div>
    <div class="l">Accesos y textos</div><div class="c"><div class="bar" style="--d:1100ms"></div></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div>
    <div class="l">Construcción</div><div class="c"></div><div class="c" style="grid-column:span 2"><div class="bar" style="--d:1300ms"></div></div><div class="c"></div><div class="c"></div><div class="c"></div>
    <div class="l">Pruebas con leads reales</div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c" style="grid-column:span 2"><div class="bar" style="--d:1500ms"></div></div><div class="c"></div>
    <div class="l">En marcha</div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"><div class="bar gr" style="--d:1700ms"></div></div>
  </div>
  <p class="foot r" style="width:1100px;--d:1900ms">La conexión con Meta requiere permisos que concede Meta. Si se retrasan, el sistema arranca igual con una carga diaria de los leads.</p>
</section>

<section class="slide" data-scene="map" aria-label="Paso 2">
  <p class="eb r"><code>02</code> Dos semanas, a continuación <span class="pill ro">Precio cerrado</span></p>
  <h2 class="t"><span class="ln"><span>Menos herramientas.</span></span><span class="ln" style="--i:1"><span class="soft">Menos trabajo manual. Por escrito.</span></span></h2>
  <div class="win abs prod" style="left:96px;top:290px;width:820px;--d:300ms">
    <div class="wbar"><span>Mapa de procesos / <b>Método Soma</b></span><span class="live" id="mst"><i></i><span id="mstt">Analizando…</span></span></div>
    <div class="wb" style="height:404px" id="mrows">
      <div class="tr" style="grid-template-columns:1fr auto"><span>Entrada del lead desde Meta</span><span class="pill gr">Automatizar</span></div>
      <div class="tr" style="grid-template-columns:1fr auto"><span>Copia manual de contactos entre herramientas</span><span class="pill am">Eliminar</span></div>
      <div class="tr" style="grid-template-columns:1fr auto"><span>Secuencias de correo por interés</span><span class="pill gr">Automatizar</span></div>
      <div class="tr" style="grid-template-columns:1fr auto"><span>Respuesta a dudas frecuentes</span><span class="pill gr">Automatizar</span></div>
      <div class="tr" style="grid-template-columns:1fr auto"><span>Seguimiento de cuotas</span><span class="pill mv">Simplificar</span></div>
      <div class="tr" style="grid-template-columns:1fr auto"><span>Alta del alumno en la plataforma</span><span class="pill mv">Simplificar</span></div>
      <div class="tr" style="grid-template-columns:1fr auto"><span>Informes del embudo en hojas de cálculo</span><span class="pill am">Eliminar</span></div>
    </div>
    <div class="wfoot">Ilustrativo. Las decisiones reales se toman con vosotros.</div>
  </div>
  <p class="abs r meta" style="left:990px;top:296px;--d:700ms">Al terminar sabéis</p>
  <ul class="steps r" style="left:990px;top:336px;width:520px;gap:20px;--d:800ms">
    <li class="hi"><i>1</i><span>Qué se elimina, qué se simplifica y qué se automatiza</span></li>
    <li><i>2</i><span>Qué se rompe si se quita cada herramienta</span></li>
    <li><i>3</i><span>Cuánto ahorráis al año, con vuestras cifras</span></li>
    <li><i>4</i><span>Cómo se hace cada tarea, lista para un agente de IA</span></li>
    <li><i>5</i><span>Cómo será la plataforma, con presupuesto cerrado</span></li>
  </ul>
  <div class="abs r" style="left:990px;top:676px;--d:1100ms"><div class="knum" style="font-size:112px">2<small>semanas</small></div></div>
</section>

<section class="slide" data-scene="rep" aria-label="Paso 3">
  <p class="eb r"><code>03</code> Después, cada mes <span class="pill">Acompañamiento</span></p>
  <h2 class="t"><span class="ln"><span>Alguien al cargo</span></span><span class="ln" style="--i:1"><span class="soft">de que la IA funcione y mejore.</span></span></h2>
  <div class="win abs prod" style="left:96px;top:290px;width:820px;--d:300ms">
    <div class="wbar"><span>Informe mensual / <b>Método Soma</b></span><span class="live"><i></i>Todo funcionando</span></div>
    <div class="wb" style="height:404px">
      <div class="tr" style="grid-template-columns:1fr auto"><span>Entrada de leads</span><span class="live"><i></i>Funcionando</span></div>
      <div class="tr" style="grid-template-columns:1fr auto"><span>Secuencias de correo</span><span class="live"><i></i>Funcionando</span></div>
      <div class="tr" style="grid-template-columns:1fr auto"><span>Respuestas automáticas</span><span class="live"><i></i>Funcionando</span></div>
      <p class="meta" style="margin-top:26px;color:var(--rose)">Mejora del mes</p>
      <p style="font-size:21px;line-height:1.35;letter-spacing:-.015em;margin-top:8px;min-height:58px" id="rm"></p>
      <p class="meta" style="margin-top:20px;color:var(--rose)">Siguiente</p>
      <p style="font-size:21px;line-height:1.35;letter-spacing:-.015em;margin-top:8px" id="rn"></p>
    </div>
    <div class="wfoot">Informe de ejemplo.</div>
  </div>
  <ul class="steps r" style="left:990px;top:300px;width:520px;--d:800ms">
    <li class="hi"><i>1</i><span>Vigilamos que todo funcione<small>Y lo arreglamos si algo falla</small></span></li>
    <li><i>2</i><span>Una mejora nueva cada mes<small>Según vuestra lista de prioridades</small></span></li>
    <li><i>3</i><span>Un informe breve<small>Qué se ha hecho, qué ha ahorrado y qué viene</small></span></li>
    <li><i>4</i><span>Un único contacto<small>Para todo lo que tenga que ver con IA</small></span></li>
  </ul>
  <div class="abs r" style="left:990px;top:676px;--d:1100ms"><div class="knum" style="font-size:112px">1<small>mejora nueva al mes</small></div></div>
</section>

<section class="slide" aria-label="Cronograma y entregables">
  <p class="eb r"><code>Cuándo</code> Cronograma y entregables</p>
  <h2 class="t"><span class="ln"><span>El día 22, en marcha.</span></span></h2>
  <div class="gantt r" style="top:250px;--d:400ms">
    <div class="h" style="padding-left:0">Paso</div><div class="h">Mié 17</div><div class="h">Jue 18</div><div class="h">Vie 19</div><div class="h">Sáb 20</div><div class="h">Dom 21</div><div class="h">Lun 22</div><div class="h">Dos semanas</div><div class="h">Cada mes</div>
    <div class="l"><code>01</code>Accesos y textos</div><div class="c"><div class="bar" style="--d:600ms"></div></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div>
    <div class="l"><code>01</code>Construcción</div><div class="c"></div><div class="c" style="grid-column:span 2"><div class="bar" style="--d:750ms"></div></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div>
    <div class="l"><code>01</code>Pruebas con leads reales</div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c" style="grid-column:span 2"><div class="bar" style="--d:900ms"></div></div><div class="c"></div><div class="c"></div><div class="c"></div>
    <div class="l"><code>01</code>Sistema en marcha</div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"><div class="bar gr" style="--d:1050ms"></div></div><div class="c"></div><div class="c"></div>
    <div class="l"><code>02</code>Plan de procesos e IA</div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"><div class="bar mv" style="--d:1200ms"></div></div><div class="c"></div>
    <div class="l"><code>03</code>Acompañamiento</div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"></div><div class="c"><div class="bar ou" style="--d:1350ms"></div></div>
  </div>
  <div class="cols" style="top:640px">
    <div class="r" style="--d:1500ms"><span class="num">22 de diciembre</span><p style="margin-top:12px;color:var(--fg)">Sistema de leads funcionando: entrada desde Meta, secuencias activas y tabla de seguimiento.</p></div>
    <div class="r" style="--d:1600ms"><span class="num">Fin de la semana 1 y 2</span><p style="margin-top:12px;color:var(--fg)">Mapa y decisiones. Después, procedimientos, plan de salida con el ahorro y presupuesto del desarrollo.</p></div>
    <div class="r" style="--d:1700ms"><span class="num">Cada mes</span><p style="margin-top:12px;color:var(--fg)">Sistema vigilado, una mejora nueva y un informe breve.</p></div>
  </div>
  <p class="foot r" style="--d:1800ms">Las fechas del paso 2 se cierran según la disponibilidad del equipo en Navidad.</p>
</section>

<section class="slide" aria-label="Inversión">
  <p class="eb r"><code>Inversión</code> Precios sin IVA</p>
  <h2 class="t"><span class="ln"><span>Alcance y precio cerrados.</span></span></h2>
  <div class="cols" style="top:290px">
    <div class="r" style="--d:400ms"><span class="num">01</span> <span class="pill ro">17 a 22 de diciembre</span><div class="price">2.000 €</div><h3>Leads con respuesta antes del 22</h3><p>Entrada desde Meta, secuencias de correo y tabla de seguimiento. Pago al aceptar.</p></div>
    <div class="r" style="--d:550ms"><span class="num">02</span> <span class="pill">Dos semanas</span><div class="price">3.000 €</div><h3>Plan de procesos e IA</h3><p>Mapa, decisiones, procedimientos, plan de salida y diseño de la plataforma. 50 % al empezar y 50 % en la entrega.</p></div>
    <div class="r" style="--d:700ms"><span class="num">03</span> <span class="pill">Mensual</span><div class="price tx">Se fija al cerrar el paso 2</div><h3>Acompañamiento</h3><p>Vigilancia, una mejora al mes e informe. Según lo que haya que mantener.</p></div>
  </div>
  <p class="abs r meta" style="left:96px;top:730px;width:1300px;font-size:16px;--d:900ms">Podéis contratar solo el paso 1. Los costes de envío de correo y alojamiento corren por vuestra cuenta; a vuestro volumen son pequeños. La plataforma propia, los agentes de respuesta, las bases de datos y la gestión para clínicas son la fase siguiente y se presupuestan al terminar el paso 2.</p>
</section>

<section class="slide" aria-label="Siguiente paso">
  <div class="orb" style="width:900px;height:900px;right:-300px;top:-200px;background:radial-gradient(circle,rgba(221,189,179,.4),rgba(185,138,160,.2) 45%,transparent 70%)"></div>
  <p class="eb r"><code>Siguiente paso</code></p>
  <h2 class="t" style="font-size:84px;top:130px"><span class="ln"><span>Cada día sin sistema</span></span><span class="ln" style="--i:1"><span>son leads pagados</span></span><span class="ln" style="--i:2"><span class="rose">que no reciben nada.</span></span></h2>
  <p class="abs r" style="left:96px;top:448px;font-size:23px;color:var(--fg2);--d:700ms">Con vuestra aceptación y los tres accesos, empezamos hoy mismo.</p>
  <a class="btn abs r nonav" style="left:96px;top:512px;--d:900ms" href="${ACCEPT_HREF}">Aceptar la propuesta</a>
  <div class="cols" style="top:680px">
    <div class="r" style="--d:1100ms"><span class="num">Una interlocutora</span><p style="margin-top:10px">Una persona de vuestro equipo como contacto y una revisión semanal de 30 minutos.</p></div>
    <div class="r" style="--d:1200ms"><span class="num">Confidencialidad</span><p style="margin-top:10px">Acuerdo de confidencialidad firmado antes de acceder a vuestros datos.</p></div>
    <div class="r" style="--d:1300ms"><span class="num">Accesos de lectura</span><p style="margin-top:10px">Para el paso 2: HubSpot, Flodesk, n8n y el tablero de Miro.</p></div>
  </div>
  <p class="foot">Vicente · VIBATO · Documento confidencial</p>
</section>

<div class="hint" id="hint">Usad las flechas del teclado o deslizad</div>
<div class="count" id="count">01 / 10</div>
</div></div>
`

const script = `
(function(){
  var stage=document.getElementById('stage'),slides=[].slice.call(document.querySelectorAll('.slide')),N=slides.length,cur=-1;
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fit(){stage.style.setProperty('--s',Math.min(window.innerWidth/1600,window.innerHeight/900))}
  window.addEventListener('resize',fit);fit();
  var timers=[],rafs=[];
  function T(ms,fn){timers.push(setTimeout(fn,ms))}
  function every(ms,fn){timers.push(setInterval(fn,ms))}
  function stopAll(){timers.forEach(function(t){clearTimeout(t);clearInterval(t)});timers=[];rafs.forEach(cancelAnimationFrame);rafs=[]}
  function q(s){return document.querySelector(s)}
  function count(el,to,dur,delay){var t0=null;function st(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e);if(p<1)rafs.push(requestAnimationFrame(st))}T(delay||0,function(){rafs.push(requestAnimationFrame(st))})}
  function type(el,text,speed){var i=0;function s(){i++;el.innerHTML=text.slice(0,i)+(i<text.length?'<span class="caret"></span>':'');if(i<text.length)T(speed,s)}s()}
  var NM=['Marta R.','Lucía G.','Andrés P.','Carmen S.','Jorge M.','Elena V.','Pablo T.','Nuria C.','Irene L.','Diego F.'];
  var AD=['Reel · Migrañas','Vídeo · Creencias','Carrusel · Formación','Reel · Testimonio'];
  var SQ=['Creencias','Identidades'];
  var ST=['Entra desde Meta','Bienvenida enviada','Correo 2 enviado','Correo 3 enviado','Correo 4 enviado','Secuencia completa'];
  var scenes={};

  scenes.loss=(function(){
    function row(i,anim){var d=document.createElement('div');d.className='tr g4'+(anim?' new':'');d.innerHTML='<span>'+NM[i]+'</span><span class="dim">'+AD[i%4]+'</span><span class="dim">2,60 €</span><span><span class="pill am">Ninguno</span></span>';return d}
    return {
      reset:function(){q('#lrows').innerHTML='';q('#ln').textContent='0'},
      end:function(){for(var i=0;i<6;i++)q('#lrows').appendChild(row(i));q('#ln').textContent='52'},
      play:function(){var b=q('#lrows');for(var i=0;i<6;i++)(function(i){T(1100+i*480,function(){b.appendChild(row(i,true))})})(i);count(q('#ln'),52,2600,1100)}
    }
  })();

  scenes.leads=(function(){
    var list=[],ci=0,k=[0,0];
    function paint(o){var d='';for(var i=1;i<=5;i++)d+='<u'+(i<=o.st?' class="on"':'')+'></u>';o.el.innerHTML='<span>'+o.n+'</span><span class="dim">'+o.a+'</span><span><span class="pill mv">'+o.s+'</span></span><span class="dots">'+d+'</span><span><span class="pill'+(o.st>0?' gr':'')+'">'+ST[o.st]+'</span></span>'}
    function kp(){q('#k0').textContent=k[0];q('#k1').textContent=k[1]}
    function add(st,quiet){var b=q('#prows'),o={n:NM[ci%10],a:AD[ci%4],s:SQ[ci%2],st:st,el:document.createElement('div')};ci++;o.el.className='tr g5'+(quiet?'':' new');paint(o);b.insertBefore(o.el,b.firstChild);list.unshift(o);k[0]++;k[1]+=st;if(!quiet)q('#pfeed').innerHTML='<b>'+o.n+'</b> acaba de entrar por «'+o.a+'»';if(list.length>5){b.removeChild(list.pop().el)}}
    function adv(){var c=list.filter(function(o){return o.st<5});if(!c.length){add(0);return}var o=c[Math.floor(Math.random()*c.length)];o.st++;k[1]++;paint(o);q('#pfeed').innerHTML='<b>'+o.n+'</b>: '+ST[o.st].toLowerCase()}
    function seed(){q('#prows').innerHTML='';list=[];ci=0;k=[0,0];[4,3,2,1].forEach(function(s){add(s,true)});kp()}
    return {
      reset:function(){seed();q('#pfeed').textContent='Pantalla, dirección y datos de ejemplo.'},
      end:function(){seed()},
      play:function(){var t=0;T(1400,function(){every(1500,function(){t++;if(t%3===1)add(0);else adv();kp()})})}
    }
  })();

  scenes.map=(function(){
    function tags(){return [].slice.call(document.querySelectorAll('#mrows .pill'))}
    return {
      reset:function(){tags().forEach(function(p){p.style.opacity=0;p.style.transform='scale(.6)';p.style.transition='opacity .5s,transform .5s cubic-bezier(.16,1,.3,1)'});q('#mstt').textContent='Analizando…'},
      end:function(){tags().forEach(function(p){p.style.opacity=1;p.style.transform='none'});q('#mstt').textContent='7 de 7 decididos'},
      play:function(){tags().forEach(function(p,i){T(1300+i*520,function(){p.style.opacity=1;p.style.transform='none';q('#mstt').textContent=(i+1)+' de 7 decididos'})})}
    }
  })();

  scenes.rep=(function(){
    var A='Una automatización o un agente nuevo, elegido de vuestra lista de prioridades.',B='Lo que se propone para el mes que viene, para que decidáis.';
    return {
      reset:function(){q('#rm').textContent='';q('#rn').textContent=''},
      end:function(){q('#rm').textContent=A;q('#rn').textContent=B},
      play:function(){T(1500,function(){type(q('#rm'),A,22)});T(1500+A.length*22+500,function(){type(q('#rn'),B,22)})}
    }
  })();

  var countEl=document.getElementById('count'),ctop=document.getElementById('ctop'),hint=document.getElementById('hint');
  function pad(n){return (n<10?'0':'')+n}
  function go(i){
    i=Math.max(0,Math.min(N-1,i));if(i===cur)return;stopAll();
    if(cur>=0){var old=slides[cur];old.classList.remove('is-active');old.classList.add('was');setTimeout(function(){old.classList.remove('was')},900)}
    cur=i;var sl=slides[cur];sl.classList.add('is-active');
    slides.forEach(function(s,k){s.setAttribute('aria-hidden',k===cur?'false':'true')});
    ctop.style.opacity=cur===0?0:1;hint.style.opacity=cur===0?1:0;
    countEl.textContent=pad(cur+1)+' / '+pad(N);
    try{history.replaceState(null,'','#'+(cur+1))}catch(e){}
    var sc=scenes[sl.getAttribute('data-scene')];if(sc){sc.reset();RM?sc.end():sc.play()}
  }
  document.addEventListener('keydown',function(e){var k=e.key;
    if(k==='ArrowRight'||k==='ArrowDown'||k==='PageDown'||k===' '||k==='Enter'){e.preventDefault();go(cur+1)}
    else if(k==='ArrowLeft'||k==='ArrowUp'||k==='PageUp'||k==='Backspace'){e.preventDefault();go(cur-1)}
    else if(k==='Home'){go(0)}else if(k==='End'){go(N-1)}
    else if(k==='f'||k==='F'){var d=document.documentElement;try{document.fullscreenElement?document.exitFullscreen():d.requestFullscreen()}catch(x){}}
  });
  document.getElementById('deck').addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.nonav'))return;go(cur+(e.clientX>window.innerWidth*0.35?1:-1))});
  var sx=null,sy=null;
  document.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
  document.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))go(cur+(dx<0?1:-1));sx=null},{passive:true});
  var start=parseInt((location.hash||'').slice(1),10);go(isNaN(start)?0:start-1);
})();
`

export const somaXVibatoHtml = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>Método Soma × VIBATO</title>
<style>${css}</style>
</head>
<body>${body}<script>${script}</script></body>
</html>`
