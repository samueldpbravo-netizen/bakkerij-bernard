/* Bakkerij Bernard: binnenwandelen, brood opzij leggen en speculaasplanken */
(function () {
  "use strict";
  var K = window.Kit, Z = window.ZAAK, $ = K.$, $$ = K.$$;

  /* laadscherm: de mastel rijst, wordt goudbruin en krijgt zijn kuiltje */
  var kleur = function (a, b, t) { return "rgb(" + a.map(function (x, i) { return Math.round(x + (b[i] - x) * t); }).join(",") + ")"; };
  Laad({ duur: 1700, weg: 950,
    teken: function (v, s, b) {
      var r = Laad.zacht(Laad.deel(v, 0, .62)), g = Laad.deel(v, .25, .9), k = Laad.zacht(Laad.deel(v, .62, .84));
      $("[data-bol]", b).setAttribute("transform", "translate(120 142) scale(" + (.72 + .28 * r) + " " + (.3 + .7 * r) + ") translate(-120 -142)");
      $("[data-korst]", b).style.fill = kleur([240, 222, 186], [205, 140, 66], g);
      var u = $("[data-kuil]", b); u.style.fill = kleur([215, 190, 150], [160, 95, 38], g); u.setAttribute("transform", "translate(120 70) scale(" + k + ") translate(-120 -70)"); u.style.opacity = k;
    },
    open: function (b) {
      var t0 = performance.now(), m = Math.hypot(innerWidth, innerHeight) / 2; $(".deeg", b).style.cssText = "opacity:0;transition:opacity .25s";
      (function f(nu) { var q = Math.min(1, Math.max(0, nu - t0) / 850), r = Math.pow(q, 2.2) * m * 1.05 + 20; b.style.webkitMaskImage = b.style.maskImage = "radial-gradient(ellipse at 50% 46%, transparent " + r + "px, #000 " + (r + 1.5) + "px)"; if (q < 1 && b.isConnected) requestAnimationFrame(f); })(t0);
    } });

  /* door de deur naar binnen: de foto komt dichter terwijl je scrolt */
  var gevel = $("[data-gevel]"), foto = $("[data-foto]"), plint = $("[data-plint]"), bordje = $("[data-bordje]"), breed = matchMedia("(min-width: 861px)"), bezig = false;
  function loop() {
    bezig = false; if (K.rust || !breed.matches) { foto.style.transform = foto.style.opacity = plint.style.transform = bordje.style.opacity = ""; return; }
    var r = gevel.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight)));
    foto.style.transform = "scale(" + (1 + Math.pow(p, 1.7) * 3.1) + ")"; foto.style.opacity = 1 - Laad.deel(p, .62, .98);
    plint.style.transform = "translateY(" + Laad.zacht(Laad.deel(p, 0, .5)) * 102 + "%)"; bordje.style.opacity = 1 - Laad.deel(p, .02, .2);
  }
  addEventListener("scroll", function () { if (!bezig) { bezig = true; requestAnimationFrame(loop); } }, { passive: true }); addEventListener("resize", loop); loop();

  /* het rek */
  var korst = '<radialGradient id="ID" cx=".42" cy=".28" r=".85"><stop offset="0" stop-color="A"/><stop offset=".6" stop-color="B"/><stop offset="1" stop-color="C"/></radialGradient>';
  function g(id, a, b, c) { return korst.replace("ID", id).replace('"A"', '"' + a + '"').replace('"B"', '"' + b + '"').replace('"C"', '"' + c + '"'); }
  var T = {
    zuur: '<defs>' + g("g1", "#d9a462", "#a8672c", "#5f3212") + '</defs><path d="M18 128c-6-46 34-84 84-84s90 38 84 84c-1 12-10 16-22 16H40c-12 0-21-4-22-16Z" fill="url(#g1)"/><path d="M52 122c4-34 20-54 48-66M88 134c0-34 12-60 34-76M126 136c2-24 12-42 28-54" fill="none" stroke="#f2dcb3" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="M30 104c8-24 24-40 46-48M150 60c14 10 24 26 26 44" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".16"/>',
    mastel: '<defs>' + g("g2", "#efc27a", "#d08f41", "#935517") + '</defs><path d="M28 112c0-34 34-54 74-54s74 20 74 54c0 22-28 32-74 32s-74-10-74-32Z" fill="url(#g2)"/><ellipse cx="102" cy="88" rx="30" ry="13" fill="#a9682a"/><ellipse cx="102" cy="92" rx="24" ry="8" fill="#c98c45"/><path d="M48 92c10-14 24-20 38-22" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".32" fill="none"/>',
    koek: '<defs>' + g("g3", "#f0bd6a", "#cf8a35", "#8d4d12") + '</defs><ellipse cx="102" cy="106" rx="76" ry="38" fill="url(#g3)"/><path d="M102 106c-8-8 10-16 22-8 16 11-4 28-28 24-30-5-32-40 6-46 44-7 76 22 58 48-10 14-34 20-58 18" fill="none" stroke="#8a4a12" stroke-width="5" stroke-linecap="round"/><path d="M52 90c12-10 28-16 44-16M60 126c6 4 12 6 18 7" stroke="#fff2d2" stroke-width="6" stroke-linecap="round" opacity=".6" fill="none"/><g fill="#4b2411"><circle cx="82" cy="98" r="4"/><circle cx="126" cy="118" r="4"/><circle cx="140" cy="96" r="4"/><circle cx="104" cy="128" r="3.5"/></g>',
    olijf: '<defs>' + g("g4", "#cf9d61", "#9d642f", "#5d3514") + '</defs><path d="M14 118c0-26 22-44 52-46l72 0c30 2 52 20 52 46 0 18-10 26-26 26H40c-16 0-26-8-26-26Z" fill="url(#g4)"/><path d="M60 78l-12 34M92 74l-12 38M124 74l-12 38M154 80l-10 32" stroke="#efd6a8" stroke-width="6" stroke-linecap="round" opacity=".85"/><g fill="#2d2435"><ellipse cx="70" cy="104" rx="6" ry="5"/><ellipse cx="102" cy="122" rx="6" ry="5"/><ellipse cx="134" cy="112" rx="6" ry="5"/><ellipse cx="40" cy="118" rx="5.5" ry="4.5"/><ellipse cx="164" cy="120" rx="5.5" ry="4.5"/><ellipse cx="108" cy="88" rx="5" ry="4"/></g>',
    spec: '<defs>' + g("g5", "#c98247", "#a45c26", "#743a12") + '</defs><path d="M66 24c10-8 62-8 72 0 6 12 6 108 0 118-10 6-62 6-72 0-6-10-6-106 0-118Z" fill="url(#g5)"/><use href="#f-hart" transform="translate(56 18) scale(.45)" filter="url(#reliëf)" opacity=".9" style="mix-blend-mode:multiply"/>',
    meer: '<path d="M30 92h144l-14 52H44Z" fill="#a97b48"/><path d="M30 92h144M34 106h136M38 120h128M42 134h120M58 92l6 52M86 92l3 52M118 92l-3 52M146 92l-6 52" stroke="#7a5128" stroke-width="4"/><path d="M44 92c0-56 116-56 116 0" fill="none" stroke="#7a5128" stroke-width="7"/><path d="M58 90c8-26 26-32 44-16 14-18 38-14 46 16Z" fill="#cf9552"/>'
  };
  var waren = [["zuur", "Zuurdesembrood"], ["mastel", "Gentse mastel"], ["koek", "Koffiekoek"], ["olijf", "Olijvenbrood"], ["spec", "Speculaas"], ["meer", "Iets anders"]], zak = {}, rek = $("[data-rek]");
  rek.innerHTML = waren.map(function (w, i) { return '<button type="button" class="brood" data-b="' + w[0] + '" aria-label="' + w[1] + ' in de zak doen" style="--r:' + [-1.4, 1, -.6, 1.3, -1, .8][i] + 'deg"><svg viewBox="0 0 204 146" aria-hidden="true">' + T[w[0]] + '</svg><i class="lat"></i><span class="kaart">' + w[1] + "</span><em></em></button>"; }).join("");
  var form = $("[data-zak]"), lijst = $("[data-lijst]"), dagvak = $("[data-dagen]"), dag = null, uur = form.elements.uur;
  function teken() {
    var n = 0; lijst.innerHTML = "";
    waren.forEach(function (w) { var a = zak[w[0]] || 0, b = $('[data-b="' + w[0] + '"]'); b.classList.toggle("gekozen", a > 0); $("em", b).textContent = a || ""; if (!a || w[0] === "meer") return; n += a; var l = document.createElement("li"); l.innerHTML = w[1] + (w[0] === "spec" && zak.figuur ? " (" + zak.figuur + ")" : "") + '<span><button type="button" data-min="' + w[0] + '" aria-label="Eentje minder">&minus;</button><b>' + a + '</b><button type="button" data-plus="' + w[0] + '" aria-label="Eentje meer">+</button></span>'; if (zak.nieuw !== w[0]) l.style.animation = "none"; lijst.appendChild(l); });
    $("[data-anders]").hidden = !zak.meer; $("[data-niets]").hidden = n > 0 || zak.meer;
  }
  function erbij(k, d) { zak.nieuw = zak[k] ? "" : k; zak[k] = Math.max(0, Math.min(20, (zak[k] || 0) + d)); if (k === "meer") { zak.meer = d > 0 && zak.meer === 1 ? 1 : 0; } if (k === "spec" && !zak.spec) zak.figuur = ""; $("[data-fout]").textContent = ""; teken(); }
  rek.addEventListener("click", function (e) { var b = e.target.closest("[data-b]"); if (!b) return; if (b.dataset.b === "meer") { zak.meer = zak.meer ? 0 : 1; teken(); if (zak.meer) form.elements.anders.focus({ preventScroll: true }); } else erbij(b.dataset.b, 1); });
  lijst.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) erbij(b.dataset.plus || b.dataset.min, b.dataset.plus ? 1 : -1); });
  form.elements.naam.addEventListener("input", function () { $("[data-voor]").textContent = this.value.trim() || "jou"; });
  var dagen = K.komend(8).filter(function (x) { var b = K.blokken(x.dag), n = K.nu(); return !(b && !b.length) && !(x.na === 0 && b && b[b.length - 1][1] - 30 < n.min); }).slice(0, 5);
  dagvak.innerHTML = dagen.map(function (x, i) { return '<button type="button" data-w="' + i + '" aria-pressed="false">' + x.naam + "</button>"; }).join("");
  function uren() { var n = K.nu(), b = dag && K.blokken(dag.dag), a = b ? b[0][0] : 480, e = b ? b[b.length - 1][1] : 720, o = ""; for (var m = Math.max(a, dag && dag.na === 0 ? Math.ceil((n.min + 30) / 60) * 60 : a); m < e; m += 60) o += "<option>" + K.klok(m) + "</option>"; uur.innerHTML = o || "<option>" + K.klok(a) + "</option>"; }
  K.keuze(dagvak, function (v) { dag = dagen[+v]; uren(); }); if (dagen[0]) $("button", dagvak).click();
  form.addEventListener("submit", function (e) {
    e.preventDefault(); var wat = waren.filter(function (w) { return zak[w[0]] && w[0] !== "meer"; }).map(function (w) { return zak[w[0]] + " x " + w[1].toLowerCase().replace("gentse", "Gentse") + (w[0] === "spec" && zak.figuur ? " (" + zak.figuur + ")" : ""); }), anders = zak.meer && form.elements.anders.value.trim(), naam = form.elements.naam.value.trim(), mis = [];
    if (anders) wat.push(anders); if (!wat.length) mis.push("tik iets aan op het rek"); if (!naam) mis.push("vul je naam in");
    $("[data-fout]").textContent = mis.length ? "Nog even: " + K.lijst(mis) + "." : ""; if (mis.length) return;
    K.bericht({ kop: "Je lijstje voor de bakker", naar: "Bakkerij Bernard, 0477 40 52 17", via: "sms", tekst: "Dag Bernard,\n\nWil je dit opzij leggen voor " + naam + "?\n" + wat.join("\n") + "\n\nIk kom " + dag.vol + " rond " + uur.value + ".\nTot dan!" });
  });
  teken();

  /* de speculaasplanken: een klop en de koek valt eruit */
  var muur = $("[data-planken]"), fig = [["haan", "De haan"], ["molen", "De molen"], ["hart", "Het hart"], ["schip", "Het schip"]];
  muur.innerHTML = fig.map(function (f, i) { return '<div class="plank" data-in style="--na:' + i * .09 + 's"><button type="button" data-f="' + f[0] + '" aria-label="' + f[1] + ', klop de speculaas eruit" style="display:block;width:100%;position:relative"><span class="koek"><svg viewBox="0 0 206 270"><path d="M14 20C24 6 182 6 192 20c8 30 8 200 0 230-10 14-168 14-178 0-8-30-8-200 0-230Z" fill="#b87038"/><path d="M14 20C24 6 182 6 192 20c8 30 8 200 0 230-10 14-168 14-178 0-8-30-8-200 0-230Z" filter="url(#kruim)" opacity=".5" clip-path="inset(3% 4%)"/><use href="#f-' + f[0] + '" filter="url(#reliëf)" style="mix-blend-mode:hard-light" opacity=".0"/><use href="#f-' + f[0] + '" transform="translate(1.6 2.2)" opacity=".42"/><g style="color:#d6935a"><use href="#f-' + f[0] + '" class="hoog"/></g></svg></span><span class="hout" style="display:block"><svg viewBox="0 0 240 320"><rect x="4" y="4" width="232" height="312" rx="7" fill="' + ["#8a5a32", "#79492a", "#94643a", "#6f4527"][i] + '"/><rect x="4" y="4" width="232" height="312" rx="7" filter="url(#nerf)" opacity=".7"/><rect x="4.75" y="4.75" width="230.5" height="310.5" rx="6.5" fill="none" stroke="rgba(255,220,170,.25)" stroke-width="1.5"/><path d="M28 32C40 20 200 20 212 32c7 30 7 226 0 256-12 12-172 12-184 0-7-30-7-226 0-256Z" fill="rgba(30,12,2,.34)"/><g transform="translate(17 26)"><g transform="translate(-1.4 -1.8)" opacity=".75"><use href="#f-' + f[0] + '"/></g><g transform="translate(1.5 1.9)" class="glans"><use href="#f-' + f[0] + '"/></g><g class="diep"><use href="#f-' + f[0] + '"/></g></g><circle cx="120" cy="13" r="4" fill="#1d0f05"/></svg></span></button><p class="naam">' + f[1] + "</p></div>"; }).join("");
  /* de figuren krijgen hun kleur via een kopie, zo blijft elke plank licht */
  $$(".glans use, .diep use, .hoog").forEach(function (u) { var g = document.importNode($(u.getAttribute("href")), true), c = u.classList.contains("hoog") ? "#dc9c62" : u.parentNode.classList.contains("glans") ? "rgba(255,214,160,.5)" : "#3a1f0d"; g.removeAttribute("id"); $$("[stroke]", g).forEach(function (x) { x.setAttribute("stroke", c); }); $$("circle", g).forEach(function (x) { x.setAttribute("fill", c); }); u.replaceWith(g); });
  K.kijk();
  muur.addEventListener("click", function (e) {
    var b = e.target.closest("[data-f]"); if (!b) return; var p = b.parentNode;
    if (p.classList.contains("los")) { p.classList.remove("los"); return; }
    $$(".plank.los", muur).forEach(function (x) { x.classList.remove("los"); }); p.classList.add("klop");
    setTimeout(function () { p.classList.remove("klop"); p.classList.add("los"); }, K.rust ? 0 : 420);
    zak.figuur = b.dataset.f; if (!zak.spec) zak.spec = 1; teken();
  });
})();
