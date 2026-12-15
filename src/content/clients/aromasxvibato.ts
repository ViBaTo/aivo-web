// Private page for Aromas del Campo (José Fornás). Not linked from the site,
// not in the sitemap, served with noindex. Edit the copy here.

// Where "Reservar la sesión" sends José. Swap for a 2-hour event when it exists.
const BOOKING_URL = 'https://cal.com/vibato/discovery-call'
const CONTACT_EMAIL = 'vicente@vibato.ai'
// First day of Maison&Objet Paris, January 2027 (14–18 Jan)
const FAIR_DATE = '2027-01-14'

const AROMAS_LOGO = `<svg class="alogo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 237 28" fill="none" role="img" aria-label="Aromas"><path fill="currentColor" d="M26.305 14.054c0-1.705-.327-3.322-.986-4.848-.66-1.525-1.538-2.85-2.643-3.974a12.36 12.36 0 0 0-3.89-2.667 11.825 11.825 0 0 0-4.792-.982c-1.703 0-3.359.326-4.85.982a12.283 12.283 0 0 0-3.889 2.667C4.15 6.356 3.281 7.682 2.643 9.206a12.415 12.415 0 0 0-.957 4.848c0 1.71.318 3.258.957 4.767a12.925 12.925 0 0 0 2.612 3.974 12.068 12.068 0 0 0 3.89 2.694c1.49.653 3.106.982 4.85.982 1.743 0 3.301-.326 4.791-.982a12.085 12.085 0 0 0 3.89-2.694 13.407 13.407 0 0 0 2.643-3.974c.659-1.505.986-3.095.986-4.767ZM28.107 1.53v25.105c0 .51-.27.761-.815.761-.618 0-.929-.255-.929-.76v-6.972a10.063 10.063 0 0 1-1.828 3.377 13.412 13.412 0 0 1-6.532 4.359c-1.319.4-2.654.598-4.009.598-1.936 0-3.754-.364-5.458-1.09a13.844 13.844 0 0 1-4.443-2.997 14.427 14.427 0 0 1-2.991-4.44C.365 17.78 0 15.973 0 14.05c0-1.923.368-3.74 1.102-5.446a14.41 14.41 0 0 1 2.99-4.467 14.121 14.121 0 0 1 4.444-3.024C10.24.37 12.058 0 13.994 0c1.355 0 2.68.19 3.978.57 1.298.381 2.497.928 3.599 1.635a12.628 12.628 0 0 1 2.903 2.558 10.68 10.68 0 0 1 1.889 3.35V1.529c0-.581.31-.87.93-.87.54 0 .814.292.814.87ZM198.802 14.054c0-1.705-.328-3.322-.987-4.848-.659-1.525-1.537-2.85-2.642-3.974a12.325 12.325 0 0 0-3.89-2.667 11.825 11.825 0 0 0-4.792-.982c-1.703 0-3.359.326-4.85.982a12.338 12.338 0 0 0-3.893 2.667c-1.105 1.124-1.973 2.45-2.612 3.974a12.41 12.41 0 0 0-.956 4.848c0 1.71.321 3.258.956 4.767a12.942 12.942 0 0 0 2.612 3.974 12.053 12.053 0 0 0 3.893 2.694c1.491.653 3.106.982 4.85.982 1.744 0 3.302-.326 4.792-.982a12.093 12.093 0 0 0 3.89-2.694 13.409 13.409 0 0 0 2.642-3.974c.659-1.505.987-3.095.987-4.767ZM200.6 1.53v25.105c0 .51-.27.761-.811.761-.622 0-.929-.255-.929-.76v-6.972a10.009 10.009 0 0 1-1.829 3.377 13.542 13.542 0 0 1-2.903 2.643 13.36 13.36 0 0 1-3.629 1.716c-1.318.4-2.653.598-4.008.598-1.936 0-3.755-.364-5.458-1.09a13.791 13.791 0 0 1-4.44-2.997 14.354 14.354 0 0 1-2.991-4.44c-.737-1.689-1.102-3.496-1.102-5.419 0-1.923.368-3.74 1.102-5.446a14.384 14.384 0 0 1 2.991-4.467 14.143 14.143 0 0 1 4.44-3.024C182.736.37 184.555 0 186.491 0c1.355 0 2.68.19 3.978.57 1.297.381 2.497.928 3.599 1.635a12.64 12.64 0 0 1 2.903 2.558 10.701 10.701 0 0 1 1.889 3.35V1.529c0-.581.311-.87.929-.87.541 0 .811.292.811.87ZM57.309.384c-1.808 0-3.44.5-4.904 1.498-1.463.999-2.5 2.388-3.116 4.165V1.583c0-.51-.27-.76-.811-.76-.507 0-.757.254-.757.76v25.051c0 .51.254.761.757.761.54 0 .811-.255.811-.76l.162-15.36c0-1.27.206-2.466.622-3.594.416-1.124.977-2.106 1.68-2.942a7.97 7.97 0 0 1 2.49-1.987c.957-.49 2.014-.734 3.17-.734.859 0 1.7.143 2.528.414V.713a10.757 10.757 0 0 0-2.636-.33M77.622 14.109c0 1.671.325 3.258.977 4.766a12.597 12.597 0 0 0 2.653 3.948 12.537 12.537 0 0 0 3.93 2.666c1.497.656 3.079.982 4.741.982 1.663 0 3.285-.326 4.769-.982a12.637 12.637 0 0 0 3.9-2.666 12.639 12.639 0 0 0 2.653-3.948c.648-1.505.976-3.095.976-4.766 0-1.672-.324-3.302-.976-4.794a12.715 12.715 0 0 0-2.653-3.92 12.708 12.708 0 0 0-3.9-2.67c-1.48-.653-3.072-.982-4.769-.982-1.696 0-3.24.326-4.74.982a12.53 12.53 0 0 0-3.931 2.67 12.712 12.712 0 0 0-2.653 3.92c-.649 1.488-.977 3.088-.977 4.794Zm-1.517 0c0-1.923.361-3.73 1.085-5.419a13.962 13.962 0 0 1 2.957-4.41 14.047 14.047 0 0 1 4.37-2.969C86.181.584 87.973.221 89.89.221c1.916 0 3.717.363 5.4 1.09a13.917 13.917 0 0 1 4.397 2.97 14.047 14.047 0 0 1 2.957 4.41c.723 1.688 1.084 3.495 1.084 5.418s-.361 3.73-1.084 5.418a14.024 14.024 0 0 1-2.957 4.413 13.973 13.973 0 0 1-4.397 2.97c-1.683.727-3.48 1.09-5.4 1.09-1.92 0-3.711-.363-5.374-1.09a14.027 14.027 0 0 1-4.37-2.97 14.016 14.016 0 0 1-2.956-4.413c-.724-1.688-1.085-3.495-1.085-5.418ZM122.697 26.634c0 .51-.27.761-.811.761-.507 0-.76-.255-.76-.76V1.474c0-.507.253-.762.76-.762.541 0 .811.255.811.761v3.323c.828-1.233 2.028-2.27 3.599-3.105 1.572-.836 3.187-1.254 4.85-1.254 1.95 0 3.602.51 4.958 1.526 1.355 1.015 2.392 2.398 3.115 4.14a7.753 7.753 0 0 1 1.538-2.367 9.965 9.965 0 0 1 2.268-1.797 11.05 11.05 0 0 1 2.727-1.118c.97-.255 1.943-.38 2.916-.38 1.295 0 2.464.237 3.511.71a7.798 7.798 0 0 1 2.674 1.96c.736.836 1.324 1.824 1.754 2.969.432 1.145.665 2.368.702 3.676V26.64c0 .51-.28.761-.838.761-.49 0-.733-.255-.733-.76V9.75a10.05 10.05 0 0 0-.541-3.023 7.12 7.12 0 0 0-1.409-2.423 6.794 6.794 0 0 0-2.193-1.634c-.848-.397-1.815-.598-2.9-.598s-2.085.19-3.116.571a9.388 9.388 0 0 0-2.761 1.58 8.212 8.212 0 0 0-1.977 2.371 6.922 6.922 0 0 0-.865 2.942v17.102c0 .51-.253.76-.76.76-.541 0-.811-.254-.811-.76V9.533a8.344 8.344 0 0 0-.622-2.942 7.824 7.824 0 0 0-1.517-2.372 6.906 6.906 0 0 0-2.248-1.58c-.865-.38-1.825-.57-2.869-.57-1.044 0-2.139.2-3.17.598-1.03.4-1.933.927-2.71 1.58a8.163 8.163 0 0 0-1.869 2.232 5.252 5.252 0 0 0-.703 2.612v17.543ZM217.72 23.584a.592.592 0 0 1-.162-.435c0-.218.088-.398.27-.544a.922.922 0 0 1 .595-.217c.287 0 .504.125.649.38a10.34 10.34 0 0 0 3.657 2.694 10.75 10.75 0 0 0 4.417.955c1.047 0 2.058-.119 3.034-.353a8.568 8.568 0 0 0 2.653-1.118 5.7 5.7 0 0 0 1.896-1.988c.47-.815.703-1.786.703-2.914 0-.982-.264-1.797-.787-2.45-.524-.655-1.193-1.199-2.004-1.634a13.365 13.365 0 0 0-2.68-1.063 67.294 67.294 0 0 0-2.873-.734c-2.818-.69-4.968-1.57-6.448-2.64-1.48-1.07-2.22-2.497-2.22-4.273 0-2.178.794-3.914 2.382-5.201C222.391.76 224.594.116 227.413.116c3.18 0 5.849 1.09 8.019 3.268.216.217.324.455.324.71 0 .18-.081.346-.243.489a.76.76 0 0 1-1.112-.054 11.086 11.086 0 0 0-2.842-2.07c-1.064-.543-2.467-.818-4.197-.818-2.494 0-4.326.543-5.499 1.634-1.172 1.09-1.76 2.398-1.76 3.92 0 .799.206 1.499.622 2.096.415.598.976 1.118 1.679 1.553.703.435 1.497.809 2.383 1.118.885.309 1.798.57 2.734.791a111.7 111.7 0 0 1 3.251.846c1.118.31 2.139.727 3.061 1.25.923.527 1.68 1.2 2.275 2.015.595.815.892 1.845.892 3.078 0 1.308-.253 2.46-.757 3.458a7.185 7.185 0 0 1-2.085 2.504c-.886.673-1.923 1.182-3.116 1.525-1.193.343-2.491.517-3.9.517-1.842 0-3.585-.337-5.228-1.006-1.642-.673-3.041-1.787-4.197-3.35"/></svg>`

const css = `
@font-face{font-family:'Inter Tight';font-style:normal;font-weight:300 700;font-display:swap;src:url(/fonts/aromas/inter-tight.woff2) format('woff2')}
:root{--cream:#EEEBDE;--ink:#252525;--night:#1A1917;--stone:#D9D8D3;--gold:#A3966A;--bronze:#8A5D2C;--accent:#FF4D1A}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-weight:400;background:var(--cream);color:var(--ink);font-size:18px;line-height:1.55;-webkit-font-smoothing:antialiased}
a{color:inherit}
.wrap{max-width:1180px;margin:0 auto;padding:0 28px}
.serif{font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-weight:400}
.kicker{font-weight:400;font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:var(--gold)}
h1,h2,h3{font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-weight:500;line-height:1;letter-spacing:-.04em}
h1{font-size:clamp(46px,8.4vw,124px);line-height:.95}
h2{font-size:clamp(34px,5.2vw,72px);margin-top:18px}
em{font-style:normal;color:var(--bronze)}
.dark em{color:var(--gold)}
section{padding:clamp(72px,11vw,150px) 0}
.dark{background:var(--night);color:var(--cream)}
.stone{background:var(--stone)}
.top{position:absolute;left:0;right:0;top:0;padding:26px 0;z-index:2}
.top .wrap{display:flex;justify-content:space-between;gap:16px;font-size:11px;letter-spacing:.28em;text-transform:uppercase;font-weight:400;color:var(--gold)}
.top .wrap{align-items:center}
.lock{display:inline-flex;align-items:center;gap:18px;color:var(--cream)}
.lock .alogo{height:22px;width:auto;display:block}
.lock i{font-style:normal;font-size:15px;letter-spacing:0;color:var(--gold)}
.lock b{font-weight:500;font-size:15px;letter-spacing:.34em;color:var(--cream);transform:translateY(1px)}
.lock.sm .alogo{height:15px}.lock.sm b{font-size:11px}.lock.sm{gap:12px}
.hero{position:relative;min-height:100vh;display:flex;align-items:flex-end;overflow:hidden;padding-bottom:clamp(56px,8vw,110px)}
.glow{position:absolute;right:-12%;top:-30%;width:min(1200px,120vw);aspect-ratio:1;background:radial-gradient(circle,rgba(255,214,150,.5) 0%,rgba(214,160,90,.2) 26%,rgba(163,150,106,.07) 48%,rgba(0,0,0,0) 68%);pointer-events:none}
.hero .lead{font-size:clamp(18px,2vw,24px);max-width:640px;margin-top:28px;opacity:.9}
.count{margin-top:44px;display:flex;align-items:baseline;gap:18px;flex-wrap:wrap}
.count .n{font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-size:clamp(64px,9vw,120px);line-height:.9;color:var(--accent)}
.count span{font-size:13px;letter-spacing:.24em;text-transform:uppercase;font-weight:400;color:var(--gold)}
.btn{display:inline-block;margin-top:40px;background:var(--accent);color:#fff;text-decoration:none;font-weight:500;font-size:14px;letter-spacing:.2em;text-transform:uppercase;padding:22px 34px;transition:transform .25s ease,background .25s ease}
.btn:hover{transform:translateY(-2px);background:#e63f10}
.btn.ghost2{background:transparent;box-shadow:inset 0 0 0 1px var(--cream);margin-left:12px}.btn.ghost2:hover{background:rgba(238,235,222,.1)}
.btn.ghost{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.heard{margin-top:56px}
.heard div{display:grid;grid-template-columns:70px 1fr;gap:10px;padding:34px 0;border-top:1px solid rgba(37,37,37,.25)}
.heard i{font-style:normal;font-size:13px;letter-spacing:.2em;color:var(--gold);font-weight:400;padding-top:14px}
.heard p{font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-size:clamp(28px,4.2vw,56px);line-height:1.1}
.heard small{display:block;font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.5;margin-top:14px;opacity:.75;max-width:640px}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:28px;margin-top:64px}
.steps .c{width:64px;height:64px;background:var(--ink);color:var(--cream);font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-size:38px;display:flex;align-items:center;justify-content:center}
.steps div:nth-child(2) .c{background:var(--accent)}
.steps .w{font-size:11px;letter-spacing:.24em;text-transform:uppercase;font-weight:400;color:var(--bronze);margin-top:22px}
.steps h3{font-size:clamp(34px,4vw,54px);margin:4px 0 10px}
.steps p{font-size:16px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:48px;margin-top:72px}
.two h3{font-size:34px;margin-bottom:14px}
.two li{list-style:none;padding:13px 0;border-top:1px solid rgba(37,37,37,.25);font-size:17px}
.tl{margin-top:60px}
.tl div{display:grid;grid-template-columns:230px 1fr;gap:24px;padding:26px 0;border-top:1px solid rgba(238,235,222,.22);align-items:baseline}
.tl span{font-size:12px;letter-spacing:.24em;text-transform:uppercase;font-weight:400;color:var(--gold)}
.tl p{font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-size:clamp(26px,3.4vw,44px);line-height:1.1}
.tl small{display:block;font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-size:16px;opacity:.75;margin-top:8px}
.tl .hot p{color:var(--accent)}
.need{display:grid;grid-template-columns:repeat(5,1fr);gap:28px;margin-top:56px}
.need div{border-top:2px solid var(--ink);padding-top:18px}
.need b{font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-weight:400;font-size:30px;line-height:1.1;display:block;margin-bottom:8px}
.need p{font-size:16px}
.budget{margin-top:40px;padding:38px;background:var(--stone);font-size:17px;max-width:760px}
.budget b{font-weight:500}
.pwin{margin-top:64px;background:#121110;box-shadow:0 0 0 1px rgba(238,235,222,.16),0 60px 120px -40px rgba(0,0,0,.9);font-size:14px;line-height:1.4}
.pbar{display:flex;align-items:center;gap:16px;padding:14px 20px;border-bottom:1px solid rgba(238,235,222,.14)}
.pbar u{display:flex;gap:7px;text-decoration:none}.pbar u s{width:9px;height:9px;background:rgba(238,235,222,.25);display:block}
.purl{flex:1;font-size:12px;letter-spacing:.06em;color:rgba(238,235,222,.6);background:rgba(238,235,222,.06);padding:7px 14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.purl b{color:var(--cream);font-weight:400}
.pbody{display:grid;grid-template-columns:230px 1fr}
.pside{border-right:1px solid rgba(238,235,222,.14);padding:26px 0}
.pside .alogo{height:13px;width:auto;margin:0 22px 26px;color:var(--cream);display:block}
.pside p{padding:11px 22px;font-size:13px;color:rgba(238,235,222,.55);display:flex;justify-content:space-between;gap:8px}
.pside p.on{color:var(--cream);background:rgba(238,235,222,.07);box-shadow:inset 2px 0 0 var(--accent)}
.pside p span{font-size:11px;letter-spacing:.08em;color:var(--gold)}
.pmain{padding:28px 30px 8px;min-width:0}
.phead{display:flex;justify-content:space-between;align-items:baseline;gap:16px;flex-wrap:wrap}
.phead h3{font-size:34px}
.plive{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);display:flex;align-items:center;gap:10px}
.plive:before{content:'';width:7px;height:7px;background:var(--accent);animation:pb 1.4s ease-in-out infinite}
@keyframes pb{50%{opacity:.2}}
.pk{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:26px;padding-bottom:24px;border-bottom:1px solid rgba(238,235,222,.14)}
.pk b{display:block;font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-weight:400;font-size:54px;line-height:1;color:var(--cream);font-variant-numeric:tabular-nums}
.pk div.hot b{color:var(--accent)}
.pk span{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}
.pnow{padding:14px 0;font-size:13px;color:rgba(238,235,222,.75);border-bottom:1px solid rgba(238,235,222,.14);min-height:47px;transition:opacity .35s ease}
.pnow b{font-weight:500;color:var(--cream)}
.prows{height:330px;overflow:hidden;position:relative}
.prow{display:grid;grid-template-columns:1.5fr .5fr 1.1fr 1fr 1fr;gap:14px;align-items:center;height:55px;border-bottom:1px solid rgba(238,235,222,.09);color:rgba(238,235,222,.8);font-size:13px;transition:transform .6s cubic-bezier(.2,.7,.2,1),opacity .6s ease,background 1.2s ease}
.prow.new{transform:translateY(-55px);opacity:0}
.prow.flash{background:rgba(255,77,26,.12)}
.prow b{font-weight:400;color:var(--cream);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.prow span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pst{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);display:flex;align-items:center;gap:9px}
.pst:before{content:'';width:6px;height:6px;background:currentColor;flex:none}
.pst.s3{color:var(--cream)}.pst.s4{color:var(--accent)}.pst.s5{color:#fff;background:var(--accent);padding:6px 10px;justify-self:start}
.pnote{margin-top:22px;font-size:13px;opacity:.6}
.ben{margin-top:56px}
.ben div{display:grid;grid-template-columns:70px 1fr;gap:10px;padding:30px 0;border-top:1px solid rgba(37,37,37,.25)}
.ben i{font-style:normal;font-size:13px;letter-spacing:.2em;color:var(--gold);font-weight:400;padding-top:14px}
.ben p{font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-size:clamp(30px,4.4vw,60px);line-height:1.06}
.ben small{display:block;font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.5;margin-top:12px;opacity:.75;max-width:640px}
.tl.lt div{border-top-color:rgba(37,37,37,.25)}.tl.lt span{color:var(--bronze)}
.gantt{margin-top:60px}
.g-row{display:grid;grid-template-columns:270px 1fr;gap:24px;align-items:center;border-top:1px solid rgba(37,37,37,.2);min-height:62px}
.g-row span b{display:block;font-weight:500;font-size:18px;letter-spacing:-.02em;line-height:1.2}
.g-row span small{display:block;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--bronze);margin-top:3px}
.g-t{position:relative;height:62px;background:linear-gradient(rgba(37,37,37,.16),rgba(37,37,37,.16)) 13.333% 0/1px 100% no-repeat,linear-gradient(rgba(37,37,37,.16),rgba(37,37,37,.16)) 36.667% 0/1px 100% no-repeat,linear-gradient(rgba(37,37,37,.16),rgba(37,37,37,.16)) 60.000% 0/1px 100% no-repeat,linear-gradient(rgba(37,37,37,.16),rgba(37,37,37,.16)) 83.333% 0/1px 100% no-repeat}
.g-t i{position:absolute;top:20px;height:22px;background:var(--ink);min-width:10px}
.g-t i.hot{background:var(--accent)}
.g-head{min-height:34px;border-top:0}.g-head .g-t{height:34px;background:none}
.g-head em{position:absolute;top:8px;font-style:normal;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--bronze);white-space:nowrap;padding-left:6px}
.g-head em.end{right:0;padding:0}
.tl.after{margin-top:72px}.tl.after p{font-size:clamp(20px,2.2vw,28px)}
.deliv{display:grid;grid-template-columns:repeat(3,1fr);gap:44px 28px;margin-top:60px}
.deliv div{border-top:2px solid var(--ink);padding-top:16px}
.deliv i{font-style:normal;font-size:12px;letter-spacing:.2em;color:var(--gold);font-weight:400}
.deliv b{display:block;font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-weight:400;font-size:34px;line-height:1.1;margin-top:8px}
.deliv p{font-size:16px;margin-top:8px;opacity:.8}
.met{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:60px}
.met b{display:block;font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-weight:400;font-size:clamp(72px,10vw,150px);line-height:.95;color:var(--accent)}
.met span{display:block;font-size:13px;letter-spacing:.2em;text-transform:uppercase;font-weight:400;color:var(--gold);margin-top:10px;max-width:280px}
.metl li{border-top-color:rgba(238,235,222,.22)!important}
.price{display:flex;align-items:baseline;gap:22px;flex-wrap:wrap;margin-top:18px}
.price b{font-family:'Inter Tight',system-ui,-apple-system,Helvetica,Arial,sans-serif;font-weight:400;font-size:clamp(84px,15vw,220px);line-height:.92;letter-spacing:-.02em}
.price span{font-size:13px;letter-spacing:.24em;text-transform:uppercase;font-weight:400;color:var(--bronze)}
.terms{display:grid;grid-template-columns:repeat(4,1fr);gap:28px;margin-top:64px}
.terms div{border-top:2px solid var(--ink);padding-top:18px}
.terms h3{font-size:30px}
.terms li{list-style:none;font-size:15px;padding:9px 0;border-bottom:1px solid rgba(37,37,37,.18)}
.phase2{margin-top:64px;border-top:2px solid var(--ink);padding-top:18px;max-width:880px}
.phase2 span{font-size:12px;letter-spacing:.24em;text-transform:uppercase;font-weight:400;color:var(--bronze)}
.phase2 div{display:flex;align-items:baseline;gap:32px;flex-wrap:wrap;margin-top:12px}
.phase2 b{font-weight:500;font-size:clamp(44px,6vw,80px);letter-spacing:-.05em;line-height:1}
.phase2 b.t{font-size:clamp(28px,3.4vw,44px);letter-spacing:-.035em;line-height:1.05;flex-basis:100%}
.phase2 div{gap:10px 32px}
.phase2 p{flex:1;min-width:260px;font-size:16px;opacity:.85}
.later{margin-top:28px;font-size:16px;max-width:760px;opacity:.8}
.heard p,.ben p,.tl p,.deliv b,.pk b,.price b,.met b,.count .n,.steps h3,.need b,.two h3,.terms h3,.phead h3{font-weight:500;letter-spacing:-.035em}
.heard p,.ben p{font-size:clamp(26px,3.6vw,48px);line-height:1.08}
.tl p{font-size:clamp(22px,2.8vw,36px)}
.heard small,.ben small,.tl small{letter-spacing:0;font-weight:400}
.deliv b{font-size:26px}.phead h3{font-size:26px}.pk b{font-size:46px}
.price b{font-size:clamp(72px,13vw,190px);letter-spacing:-.05em}
.met b{font-size:clamp(64px,9vw,128px);letter-spacing:-.05em}
.count .n{letter-spacing:-.05em}
.end{text-align:left}
.end h2{font-size:clamp(46px,8vw,120px)}
.end p{font-size:clamp(18px,2vw,22px);max-width:560px;margin-top:22px;opacity:.9}
.end .alt{font-size:15px;margin-top:22px;opacity:.75}
footer{background:var(--night);color:var(--gold);padding:26px 0 40px;font-size:11px;letter-spacing:.24em;text-transform:uppercase;font-weight:400}
footer .wrap{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;border-top:1px solid rgba(238,235,222,.18);padding-top:22px}
.r{opacity:0;transform:translateY(22px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}
.r.in{opacity:1;transform:none}
@media (max-width:820px){.g-row{grid-template-columns:1fr;gap:0;padding-top:12px}.g-t{height:40px}.g-t i{top:9px}.g-head{padding-top:0}.g-head span{display:none}.g-head em{font-size:9px;letter-spacing:.06em;padding-left:3px}.pbody{grid-template-columns:1fr}.pside{display:none}.pmain{padding:22px 18px 4px}.pk{grid-template-columns:1fr 1fr}.pk b{font-size:42px}.prow{grid-template-columns:1fr 1fr;gap:8px}.pst{letter-spacing:.08em;font-size:10px}.pnow{min-height:64px}.prow span:nth-child(2),.prow span:nth-child(3),.prow span:nth-child(4){display:none}.terms,.deliv{grid-template-columns:1fr 1fr}.met{grid-template-columns:1fr}.ben div{grid-template-columns:44px 1fr}.steps,.need{grid-template-columns:1fr 1fr}.two{grid-template-columns:1fr}.tl div{grid-template-columns:1fr;gap:6px}.heard div{grid-template-columns:44px 1fr}.top .wrap span:last-child{display:none}}
@media (prefers-reduced-motion:reduce){.plive:before{animation:none}.prow{transition:none}.r{opacity:1;transform:none;transition:none}html{scroll-behavior:auto}}
`

const body = `
<header class="top"><div class="wrap"><span class="lock">${AROMAS_LOGO}<i>×</i><b>VIBATO</b></span><span>Propuesta para Aromas del Campo · Diciembre de 2026</span></div></header>

<section class="hero dark">
  <div class="glow"></div>
  <div class="wrap">
    <div class="kicker r">Maison&amp;Objet · París · 14–18 de enero de 2027</div>
    <h1 class="r" style="margin-top:20px">El primer stand<br>que <em>se sigue solo.</em></h1>
    <p class="lead r">Propuesta de seguimiento comercial de ferias para Aromas del Campo.</p>
    <div class="count r"><div class="n" id="days">31</div><span>días para Maison</span></div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="kicker r">01 · Situación actual</div>
    <h2 class="r">Punto de <em>partida.</em></h2>
    <div class="heard">
      <div class="r"><i>01</i><p>Los contactos de feria pasan a los agentes y se pierde la trazabilidad.<small>Cada agente hace el seguimiento a su manera y la empresa no tiene visibilidad de lo que ocurre con cada contacto.</small></p></div>
      <div class="r"><i>02</i><p>La herramienta debe ser ágil: uno o dos clics.<small>Si requiere formación, no se va a utilizar.</small></p></div>
      <div class="r"><i>03</i><p>El equipo técnico está centrado en el B2B y en Odoo.<small>La solución debe funcionar sin requerir tiempo de vuestro desarrollador.</small></p></div>
    </div>
  </div>
</section>

<section class="stone">
  <div class="wrap">
    <div class="kicker r">02 · La propuesta para Maison</div>
    <h2 class="r">Cuatro pasos. <em>Dos clics.</em></h2>
    <div class="steps">
      <div class="r"><div class="c">1</div><div class="w">Cada tarde de feria</div><h3>Importación</h3><p>El Excel de la aplicación de la feria se sube a la plataforma, con los contactos del día y sus notas.</p></div>
      <div class="r"><div class="c">2</div><div class="w">Al día siguiente</div><h3>Correo</h3><p>Personalizado con las notas del stand: lo que vio, lo que se habló y sus intereses.</p></div>
      <div class="r"><div class="c">3</div><div class="w">Si responde</div><h3>Aviso</h3><p>Al agente o comercial de su zona, con todo el contexto.</p></div>
      <div class="r"><div class="c">4</div><div class="w">Siempre</div><h3>Panel</h3><p>Cada contacto de la feria y en qué punto está.</p></div>
    </div>
    <div class="two">
      <div class="r"><h3>Lo que incluye</h3><ul><li>Importación diaria del Excel de la aplicación de la feria</li><li>Correos personalizados a partir de las notas de cada contacto</li><li>Avisos a agentes y comerciales</li><li>Panel de la feria para dirección</li></ul></div>
      <div class="r"><h3>Lo que no modifica</h3><ul><li>Odoo</li><li>Vuestro B2B</li><li>El tiempo de vuestro desarrollador</li><li>La forma de trabajar de cada agente</li><li>El escaneo en el stand: seguís con la aplicación de cada feria</li></ul></div>
    </div>
  </div>
</section>

<section class="dark" id="panel">
  <div class="wrap">
    <div class="kicker r">03 · Panel de ferias</div>
    <h2 class="r">Vuestro panel de ferias, <em>en vuestro dominio.</em></h2>
    <div class="pwin r">
      <div class="pbar"><u><s></s><s></s><s></s></u><div class="purl"><b>ferias.aromasdelcampo.com</b> / maison-objet-2027</div></div>
      <div class="pbody">
        <div class="pside">
          ${AROMAS_LOGO}
          <p class="on">Maison&amp;Objet <span>ENE</span></p>
          <p>Feria 2 <span>2027</span></p>
          <p>Feria 3 <span>2027</span></p>
          <p>Feria 4 <span>2027</span></p>
          <p>Todas las ferias</p>
        </div>
        <div class="pmain">
          <div class="phead"><h3>Maison&amp;Objet · París</h3><div class="plive">En directo · día 2 de 5</div></div>
          <div class="pk">
            <div><b id="k1">0</b><span>Contactos</span></div>
            <div><b id="k2">0</b><span>Correos enviados</span></div>
            <div><b id="k3">0</b><span>Han respondido</span></div>
            <div class="hot"><b id="k4">0</b><span>Reuniones</span></div>
          </div>
          <div class="pnow" id="pnow">&nbsp;</div>
          <div class="prows" id="prows"></div>
        </div>
      </div>
    </div>
    <p class="pnote r">Ejemplo con datos ficticios. El panel se alimenta del Excel que exporta la aplicación de cada feria, cada tarde.</p>
  </div>
</section>

<section id="beneficios">
  <div class="wrap">
    <div class="kicker r">04 · Beneficios</div>
    <h2 class="r">Lo que <em>obtenéis.</em></h2>
    <div class="ben">
      <div class="r"><i>01</i><p>Todos los contactos de feria reciben respuesta.<small>Un correo personalizado al día siguiente, basado en lo que vio y en lo que se habló en el stand.</small></p></div>
      <div class="r"><i>02</i><p>Visibilidad del seguimiento de cada agente.<small>Quién lleva cada contacto, si ha respondido y si hay reunión.</small></p></div>
      <div class="r"><i>03</i><p>Respuesta más rápida que la competencia.<small>El contacto recibe la información mientras la visita al stand sigue reciente.</small></p></div>
      <div class="r"><i>04</i><p>Datos para comparar ferias.<small>Contactos, respuestas y reuniones de cada feria, para decidir dónde invertir.</small></p></div>
      <div class="r"><i>05</i><p>Sin carga de trabajo adicional.<small>Ni para el equipo del stand, ni para los agentes, ni para vuestro desarrollador.</small></p></div>
    </div>
  </div>
</section>

<section class="stone" id="cronograma">
  <div class="wrap">
    <div class="kicker r">05 · Cronograma</div>
    <h2 class="r">Desarrollo: del 17 de diciembre <em>al 15 de enero.</em></h2>
    <div class="gantt r">
      <div class="g-row g-head"><span></span><div class="g-t"><em style="left:0.000%">17 dic</em><em style="left:13.333%">21 dic</em><em style="left:36.667%">28 dic</em><em style="left:60.000%">4 ene</em><em style="left:83.333%">11 ene</em><em class="end">15 ene</em></div></div>
      <div class="g-row"><span><b>Discovery</b><small>17 dic · sesión de dos horas</small></span><div class="g-t"><i class="hot" style="left:0.000%;width:3.333%"></i></div></div>
      <div class="g-row"><span><b>Definición del alcance</b><small>18 dic · documento a validar</small></span><div class="g-t"><i style="left:3.333%;width:3.333%"></i></div></div>
      <div class="g-row"><span><b>Desarrollo: importación y panel</b><small>21–23 dic</small></span><div class="g-t"><i style="left:13.333%;width:10.000%"></i></div></div>
      <div class="g-row"><span><b>Desarrollo: correos y avisos</b><small>28–30 dic</small></span><div class="g-t"><i style="left:36.667%;width:10.000%"></i></div></div>
      <div class="g-row"><span><b>Pruebas con vuestro equipo</b><small>4–8 ene</small></span><div class="g-t"><i style="left:60.000%;width:16.667%"></i></div></div>
      <div class="g-row"><span><b>Ajustes y entrega</b><small>11–12 ene</small></span><div class="g-t"><i style="left:83.333%;width:6.667%"></i></div></div>
      <div class="g-row"><span><b>Maison&amp;Objet</b><small>desde el 14 ene</small></span><div class="g-t"><i class="hot" style="left:93.333%;width:6.667%"></i></div></div>
    </div>
    <div class="tl lt after">
      <div class="r"><span>Antes del 17 dic</span><p>Aceptación de la propuesta<small>Presupuesto aceptado y primer pago del 50 %.</small></p></div>
      <div class="r"><span>14–18 ene</span><p>Maison&amp;Objet<small>Puesta en marcha en el stand, con soporte diario.</small></p></div>
      <div class="r"><span>19–29 ene</span><p>Seguimiento<small>El panel refleja las respuestas y el seguimiento de cada agente.</small></p></div>
      <div class="r"><span>Primera semana de feb</span><p>Análisis de la feria<small>Informe de resultados y revisión conjunta.</small></p></div>
      <div class="r"><span>Después del análisis</span><p>Fase siguiente: consultoría comercial<small>Con los datos de la feria como punto de partida.</small></p></div>
    </div>
  </div>
</section>

<section id="entregables">
  <div class="wrap">
    <div class="kicker r">06 · Entregables</div>
    <h2 class="r">Seis <em>entregables.</em></h2>
    <div class="deliv">
      <div class="r"><i>01</i><b>Importación de contactos</b><p>Carga diaria del Excel de la aplicación de cada feria, con sus notas.</p></div>
      <div class="r"><i>02</i><b>Correos personales</b><p>En el idioma de cada contacto, según sus intereses y lo hablado.</p></div>
      <div class="r"><i>03</i><b>Avisos a agentes</b><p>Cada contacto llega a quien lleva su zona, con el contexto.</p></div>
      <div class="r"><i>04</i><b>Panel de ferias</b><p>En vuestro dominio. Solo hace falta un registro DNS.</p></div>
      <div class="r"><i>05</i><b>Soporte en la feria</b><p>Del 14 al 18 de enero, con atención diaria.</p></div>
      <div class="r"><i>06</i><b>Informe de Maison</b><p>Contactos, seguimiento y resultados.</p></div>
    </div>
  </div>
</section>

<section class="dark" id="metricas">
  <div class="wrap">
    <div class="kicker r">07 · Métricas</div>
    <h2 class="r">Indicadores <em>de seguimiento.</em></h2>
    <div class="met">
      <div class="r"><b>100 %</b><span>de los contactos con correo en menos de 24 h</span></div>
      <div class="r"><b>100 %</b><span>con agente asignado y estado a la vista</span></div>
      <div class="r"><b>0</b><span>horas de vuestro desarrollador</span></div>
    </div>
    <div class="two metl">
      <div class="r"><h3>En el panel, por feria</h3><ul><li>Contactos importados, por feria, día y país</li><li>Correos abiertos y respondidos</li><li>Contactos seguidos por cada agente</li><li>Reuniones y ofertas que salen de la feria</li></ul></div>
      <div class="r"><h3>Referencia</h3><ul><li>OMIO, fabricante de mobiliario en Valencia</li><li>60 % menos de tiempo en gestión de contactos de feria</li><li>Más de 700 correos personalizados enviados automáticamente</li></ul></div>
    </div>
  </div>
</section>

<section id="necesitamos">
  <div class="wrap">
    <div class="kicker r">08 · Lo que necesitamos de vosotros</div>
    <h2 class="r">Lo necesario <em>para empezar.</em></h2>
    <div class="need">
      <div class="r"><b>Dos horas</b><p>El jueves 17, para la sesión de trabajo.</p></div>
      <div class="r"><b>Un Excel de ejemplo</b><p>El de una feria anterior, con sus notas, tal como lo descargáis.</p></div>
      <div class="r"><b>El catálogo</b><p>Fichas y fotos de lo que lleváis a Maison.</p></div>
      <div class="r"><b>Los agentes</b><p>Quién lleva cada país o zona.</p></div>
      <div class="r"><b>Un buzón</b><p>La dirección desde la que saldrán los correos.</p></div>
    </div>
  </div>
</section>

<section class="stone" id="oferta">
  <div class="wrap">
    <div class="kicker r">09 · Oferta económica</div>
    <div class="price r"><b>6.800 €</b><span>Precio cerrado · IVA no incluido</span></div>
    <div class="terms">
      <div class="r"><h3>Alcance</h3><ul><li>Maison&amp;Objet, enero 2027</li><li>Los cuatro pasos</li><li>Panel en vuestro dominio</li></ul></div>
      <div class="r"><h3>Entregables</h3><ul><li>Los seis entregables descritos</li><li>Soporte durante la feria</li><li>Informe de resultados</li></ul></div>
      <div class="r"><h3>Fechas</h3><ul><li>Arranque: jueves 17 de diciembre</li><li>Entrega: 12 de enero</li><li>Informe: primera semana de febrero</li></ul></div>
      <div class="r"><h3>Pago</h3><ul><li>50 % al aceptar, antes de la sesión</li><li>50 % a la entrega, el 12 de enero</li><li>Por transferencia, contra factura</li></ul></div>
    </div>
    <div class="phase2 r"><span>Fase siguiente · Después del análisis de la feria</span><div><b class="t">Consultoría del área comercial</b><p>Comienza tras el análisis conjunto de los resultados de Maison&amp;Objet. Se presupuestará en ese momento, con los datos de la feria. No forma parte de esta oferta.</p></div></div>
    <p class="later r">Las ferias posteriores se presupuestarán también entonces.</p>
    <a class="btn r" href="mailto:${CONTACT_EMAIL}?subject=Aromas%20%C3%97%20VIBATO%3A%20aceptamos%20la%20propuesta">Aceptar la propuesta</a>
  </div>
</section>

<section class="dark end">
  <div class="wrap">
    <div class="kicker r">10 · Siguiente paso</div>
    <h2 class="r">Aceptación <em>de la propuesta.</em></h2>
    <p class="r">Una vez aceptada, podéis reservar la hora del jueves 17 que mejor os convenga.</p>
    <a class="btn r" href="mailto:${CONTACT_EMAIL}?subject=Aromas%20%C3%97%20VIBATO%3A%20aceptamos%20la%20propuesta">Aceptar la propuesta</a> <a class="btn ghost2 r" href="${BOOKING_URL}" target="_blank" rel="noopener">Reservar la sesión</a>
    <p class="alt r">Contacto: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p>
  </div>
</section>

<footer><div class="wrap"><span class="lock sm">${AROMAS_LOGO}<i>×</i><b>VIBATO</b></span><span>Vicente · VIBATO</span><span>Documento confidencial</span></div></footer>
`

const script = `
(function(){
  var d=document.getElementById('days');
  if(d){var n=Math.ceil((new Date('${FAIR_DATE}T09:00:00+01:00')-new Date())/864e5);d.textContent=n>0?n:0;}
  var rows=document.getElementById('prows');
  if(rows){
    var C=[['Atelier Morel','FR','Lida, Hita','Agente Francia'],['Studio Lindqvist','SE','Syal','Exportación'],['Casa Ferreira','PT','Mart, Niz','Agente Portugal'],['Hotel Belvedere','IT','Irzo, Lopo','Agente Italia'],['Nordlys Interiors','DK','Cram','Exportación'],['Bianchi Architetti','IT','Mart','Agente Italia'],['Kessler Objekt','DE','Hita, Syal','Exportación'],['Interiorismo Roca','ES','Lida','Comercial nacional'],['Maison Dubreuil','FR','Niz, Cram','Agente Francia'],['Lumen Projects','UK','Mart, Syal','Exportación']];
    var S=['Importado','Correo enviado','Abierto','Respondió','Reunión'];
    var N=['<b>{n}</b> importado del Excel de la feria. Interés: {p}.','Correo personal enviado a <b>{n}</b>.','<b>{n}</b> ha abierto el correo.','<b>{n}</b> ha respondido. Aviso a {a}.','{a} ha cerrado reunión con <b>{n}</b>.'];
    var k=[186,171,34,9],ke=[1,2,3,4].map(function(i){return document.getElementById('k'+i)}),now=document.getElementById('pnow'),ci=0,list=[];
    var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    function kp(){ke.forEach(function(e,i){e.textContent=k[i]})}
    function say(st,c){now.style.opacity=0;setTimeout(function(){now.innerHTML=N[st].replace('{n}',c[0]).replace('{p}',c[2]).replace('{a}',c[3]);now.style.opacity=1},still?0:300)}
    function paint(o){o.el.innerHTML='<b>'+o.c[0]+'</b><span>'+o.c[1]+'</span><span>'+o.c[2]+'</span><span>'+o.c[3]+'</span><span class="pst s'+(o.st+1)+'">'+S[o.st]+'</span>';}
    function flash(o){o.el.className='prow flash';setTimeout(function(){o.el.className='prow'},1400)}
    function add(st,quiet){var c=C[ci++%C.length],o={c:c,st:st,el:document.createElement('div')};o.el.className='prow'+(quiet?'':' new');paint(o);rows.insertBefore(o.el,rows.firstChild);list.unshift(o);if(!quiet){o.el.offsetHeight;flash(o);k[0]++;say(0,c)}if(list.length>7){var x=list.pop();rows.removeChild(x.el)}}
    function adv(){var cand=list.filter(function(o){return o.st<4});if(!cand.length){add(0);return}var o=cand[Math.floor(Math.random()*cand.length)];o.st++;paint(o);flash(o);if(o.st===1)k[1]++;if(o.st===3)k[2]++;if(o.st===4)k[3]++;say(o.st,o.c)}
    [4,3,2,2,1,0].forEach(function(st){add(st,true)});kp();say(3,list[1].c);
    if(!still){var t=0;setInterval(function(){t++;if(t%3===0)add(0);else adv();kp()},1900)}
  }
  var els=[].slice.call(document.querySelectorAll('.r'));
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12});
  els.forEach(function(e,i){e.style.transitionDelay=(i%4*90)+'ms';io.observe(e);});
})();
`

export const aromasXVibatoHtml = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>Aromas del Campo × VIBATO</title>
<style>${css}</style>
</head>
<body>${body}<script>${script}</script></body>
</html>`
