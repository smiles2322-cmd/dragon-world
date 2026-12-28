/* Dragon World game logic */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var SAVE = "dragonworld.save.v2";

  var DRAGONS = [
    { id: "ember", name: "Ember", species: "Flame Drake, Volcanic Reaches", alt: "Ember, a crimson flame drake with amber eyes and curved horns, on black volcanic rock at sunset.", trait: "Bold and warm hearted", food: "Loves Ember Berries", fav: 3, bio: "Born in the lava fields beyond the valley. Ember pretends to be fierce for strangers and is a complete softheart underneath, especially for anyone who scratches behind her horns.", bond: 46, energy: 78, joy: 62, full: 55, xp: 20, level: 1, wins: 0, lines: { pet: "Mmm. Right there. Behind the horn. You remembered.", feed: "Still warm from the sun. You spoil me, rider.", play: "Ha! Catch me if your little legs can keep up!", train: "Again. I can do it cleaner. Watch me.", rest: "I will keep the rock warm. Wake me if the sky calls.", ride: "Hold on tight. The clouds are ours today." } },
    { id: "glacia", name: "Glacia", species: "Frost Wyrm, Northern Peaks", alt: "Glacia, a frost wyrm with ice blue scales and translucent wings in snowy mountains.", trait: "Calm and quietly funny", food: "Loves Moon Melon", fav: 2, bio: "Glacia speaks softly and thinks before she flies. Her breath can frost a whole meadow into lace, and she uses it mostly to chill melons for the other dragons.", bond: 40, energy: 70, joy: 58, full: 60, xp: 10, level: 1, wins: 0, lines: { pet: "Your hand is warm. Stay a moment longer.", feed: "Cold, sweet, perfect. You know me well.", play: "Very well. One game. Then you owe me a story.", train: "Precision, not power. Again, slowly.", rest: "Snow makes the softest bed. Thank you.", ride: "The high air is clean and silent. Breathe with me." } },
    { id: "sylva", name: "Sylva", species: "Forest Guardian, Elder Grove", alt: "Sylva, an emerald forest dragon with leaf frills resting in an ancient rainforest.", trait: "Gentle and wise", food: "Loves Honey Lavender Cake", fav: 0, bio: "The oldest dragon in the valley. Sylva knows every tree by name and hums while she walks, a low song the seedlings lean toward. Nothing in the grove is afraid of her.", bond: 52, energy: 66, joy: 70, full: 48, xp: 34, level: 1, wins: 0, lines: { pet: "There you are, little gardener. Sit with me.", feed: "Honey and lavender. You baked the valley into a cake.", play: "Games keep an old heart young. Come along.", train: "Roots first, then branches. That is the way.", rest: "I will dream in green. Guard the grove for me.", ride: "We fly low, so you can smell the rain coming." } },
    { id: "voltra", name: "Voltra", species: "Storm Serpent, Thunder Coast", alt: "Voltra, a storm dragon with dark slate scales crackling with violet lightning under storm clouds.", trait: "Wild and lightning fast", food: "Loves River Trout", fav: 1, bio: "Voltra arrives with the weather. She is the fastest thing in the valley and knows it, races thunderheads for fun, and always comes back when her rider calls.", bond: 36, energy: 88, joy: 66, full: 52, xp: 16, level: 1, wins: 0, lines: { pet: "Careful, I spark when I am happy. Like now.", feed: "Fresh from the river! You are learning, rider.", play: "A game? Finally, something at my speed.", train: "Faster. The storm does not wait, and neither do I.", rest: "Fine. Ten minutes. Storms nap, too, I suppose.", ride: "Blink and you will miss the lightning. Do not blink." } },
    { id: "aurelia", name: "Aurelia", species: "Golden Sovereign, Cloud Court", alt: "Aurelia, a golden dragon with shining gold scales and crown like horns above the clouds at sunrise.", trait: "Regal and kind", food: "Loves Honey Lavender Cake", fav: 0, bio: "Aurelia carries herself like a queen and gives like a grandmother. Every sunrise she flies the valley border alone, checking that all is well, before anyone else wakes.", bond: 58, energy: 74, joy: 72, full: 64, xp: 48, level: 2, wins: 1, lines: { pet: "You may approach the royal chin. It enjoys you.", feed: "A cake fit for a court. You have my favour, rider.", play: "A queen may play. A queen may even let you win.", train: "Grace under weight. That is true royalty.", rest: "Even sovereigns close their eyes. Stay close.", ride: "Rise with me. The court of clouds is in session." } },
    { id: "ondine", name: "Ondine", species: "Tide Dragon, Sapphire Shore", alt: "Ondine, a teal tide dragon with glistening blue scales beside ocean waves and coastal cliffs.", trait: "Playful and soothing", food: "Loves River Trout", fav: 1, bio: "Ondine sleeps half in the surf and dreams in tides. She collects smooth stones for riders she likes, and her favourite sound in the world is laughter echoing off the cliffs.", bond: 44, energy: 72, joy: 76, full: 58, xp: 22, level: 1, wins: 0, lines: { pet: "That tickles like sea foam. Again, please.", feed: "From my own river! We share everything, you and I.", play: "Splash first, rules later. That is my way.", train: "Like a wave, rider. Back, gather, and forward.", ride: "We skim the waves first, then climb. Trust me.", rest: "I will nap to the sound of the water. Listen with me." } }
  ];
  var FOODS = [
    { n: "Honey Lavender Cake", full: 26, joy: 10, energy: 6 },
    { n: "River Trout", full: 30, joy: 6, energy: 10 },
    { n: "Moon Melon", full: 20, joy: 12, energy: 4 },
    { n: "Ember Berries", full: 16, joy: 8, energy: 14 }
  ];
  var DRILLS = [
    { name: "Agility Weave", desc: "Weave between the ancient stone pillars without clipping a wing.", xp: 18, cost: 12 },
    { name: "Breath Control", desc: "A slow, careful flame, a thread of frost, a held note of power. Control is everything.", xp: 16, cost: 10 },
    { name: "Strength Haul", desc: "Haul river stone up to the perch. Slow wings, strong heart.", xp: 20, cost: 20 },
    { name: "Sky Endurance", desc: "One long climb above the clouds and back. Only for a rested dragon.", xp: 30, cost: 28 }
  ];
  var REALMS = {
    valley: { name: "Valley Twilight", img: "img/sky.webp", tint: "rgba(30,14,6,.18)", ring: "#ffd34d", speed: 3.4, gap: 1 },
    caldera: { name: "Obsidian Caldera", img: "img/ember.webp", tint: "rgba(40,6,2,.42)", ring: "#ff8a3c", speed: 4.2, gap: 1 },
    storm: { name: "Stormspire", img: "img/voltra.webp", tint: "rgba(20,8,50,.42)", ring: "#c9b6ff", speed: 4.8, gap: 1 }
  };
  var LEGENDS = [
    { t: "The First Ember", p: "Before the valley had a name, a single ember fell from the mountain's heart and cooled into the Obsidian Gate. The first drakes slept curled around it, and their scales still remember that warmth. Riders who listen closely at dusk say the Gate hums." },
    { t: "The Tide and the Storm", p: "Ondine and Voltra once raced the length of the Sapphire Shore for seven days. On the eighth morning they landed together, laughing, and agreed that the sea and the storm are siblings. Since then, every race in the valley ends with both dragons sharing the winner's perch." },
    { t: "Aurelia's Dawn Watch", p: "When the frost came early one winter, Aurelia flew the valley border through the night so no dragon would wake to danger. Glacia lit the snow with pale blue light to guide her home. The Elder Chronicles say a true sovereign is the one who keeps watch while others sleep." }
  ];

  var state = { rider: "Guest Rider", cur: 0, treats: 5, best: { valley: 0, caldera: 0, storm: 0 }, fetchWins: 0, voice: false, realm: "valley", dragons: null, log: [] };
  var cur = 0;

  function clamp(v) { return Math.max(0, Math.min(100, Math.round(v))); }
  function d() { return DRAGONS[cur]; }
  function xpNeed(lv) { return lv * 100; }

  function load() {
    try {
      var raw = localStorage.getItem(SAVE);
      if (!raw) return;
      var s = JSON.parse(raw);
      if (s.rider) state.rider = s.rider;
      if (typeof s.cur === "number") cur = Math.max(0, Math.min(DRAGONS.length - 1, s.cur));
      if (typeof s.treats === "number") state.treats = s.treats;
      if (s.best) state.best = Object.assign(state.best, s.best);
      if (typeof s.fetchWins === "number") state.fetchWins = s.fetchWins;
      state.voice = !!s.voice;
      if (s.realm && REALMS[s.realm]) state.realm = s.realm;
      if (Array.isArray(s.log)) state.log = s.log.slice(0, 14);
      if (Array.isArray(s.dragons)) s.dragons.forEach(function (sd) {
        var x = DRAGONS.find(function (q) { return q.id === sd.id; });
        if (!x) return;
        ["bond", "energy", "joy", "full", "xp", "level", "wins"].forEach(function (k) { if (typeof sd[k] === "number") x[k] = sd[k]; });
      });
    } catch (e) {}
  }
  function save() {
    try {
      localStorage.setItem(SAVE, JSON.stringify({ rider: state.rider, cur: cur, treats: state.treats, best: state.best, fetchWins: state.fetchWins, voice: state.voice, realm: state.realm, log: state.log,
        dragons: DRAGONS.map(function (x) { return { id: x.id, bond: x.bond, energy: x.energy, joy: x.joy, full: x.full, xp: x.xp, level: x.level, wins: x.wins }; }) }));
    } catch (e) {}
  }

  /* announcements: live region for screen readers, optional spoken guide */
  var lastSpoken = "";
  function announce(msg, opts) {
    if (!msg) return;
    lastSpoken = msg;
    var live = $("live");
    live.textContent = "";
    setTimeout(function () { live.textContent = msg; }, 40);
    if (state.voice && window.speechSynthesis && !(opts && opts.silentVoice)) {
      try { window.speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(msg); u.rate = 1; window.speechSynthesis.speak(u); } catch (e) {}
    }
  }
  window.DWAnnounce = announce;

  /* sound cues */
  var AC = null;
  function tone(f, dur, type, vol) {
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === "suspended") AC.resume();
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = type || "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(vol || 0.07, AC.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + (dur || 0.3));
      o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + (dur || 0.3) + 0.02);
    } catch (e) {}
  }
  function chime() { tone(660, .25); setTimeout(function () { tone(880, .3); }, 110); }

  function nowT() { return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); }
  function log(msg) {
    state.log.unshift({ t: nowT(), m: msg });
    state.log = state.log.slice(0, 14);
    renderLog(); save();
  }
  function renderLog() {
    var L = $("log"); L.innerHTML = "";
    if (!state.log.length) { var li = document.createElement("li"); li.textContent = "The chronicle is quiet. Care for a dragon to begin."; L.appendChild(li); return; }
    state.log.forEach(function (e) { var li = document.createElement("li"); var t = document.createElement("time"); t.textContent = e.t; li.appendChild(t); li.appendChild(document.createTextNode(e.m)); L.appendChild(li); });
  }

  function say(kind) {
    var t = d().lines[kind] || "";
    $("speechText").textContent = t;
    $("speechName").textContent = d().name + " speaks";
  }

  function motes(n) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var box = $("motes");
    for (var i = 0; i < (n || 6); i++) {
      var s = document.createElement("span"); s.className = "mote";
      s.style.left = (18 + Math.random() * 62) + "%"; s.style.bottom = (22 + Math.random() * 30) + "%"; s.style.animationDelay = (i * 0.1) + "s";
      box.appendChild(s); (function (el) { setTimeout(function () { el.remove(); }, 2400); })(s);
    }
  }

  function gainXP(n) {
    var x = d(); x.xp += n; var leveled = false;
    while (x.xp >= xpNeed(x.level)) { x.xp -= xpNeed(x.level); x.level++; leveled = true; }
    if (leveled) { announce(x.name + " reached Level " + x.level + "."); log(x.name + " rose to Level " + x.level + ". The whole valley heard her roar."); chime(); }
    render();
  }

  /* views */
  var VIEWS = ["gate", "sanctuary", "flight", "trials", "codex"];
  var currentView = "gate";
  function showView(v, focus) {
    if (VIEWS.indexOf(v) < 0) v = "gate";
    currentView = v;
    VIEWS.forEach(function (k) { $("view-" + k).hidden = k !== v; });
    document.querySelectorAll(".realm-nav button").forEach(function (b) { if (b.getAttribute("data-view") === v) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
    if (v !== "flight") stopFlightLoop(); else { resizeFlight(); drawFlight(); }
    if (history.replaceState) history.replaceState(null, "", "#" + v);
    window.scrollTo(0, 0);
    if (focus !== false) {
      var h = $("view-" + v).querySelector("h1");
      if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
      announce($("view-" + v).querySelector("h1").textContent + ".");
    }
  }

  /* rendering */
  function renderStrip() {
    var strip = $("dragonStrip");
    if (!strip.children.length) {
      DRAGONS.forEach(function (x, i) {
        var b = document.createElement("button"); b.type = "button"; b.className = "dcard"; b.setAttribute("role", "radio"); b.dataset.i = i;
        var img = document.createElement("img"); img.src = "img/" + x.id + ".webp"; img.alt = ""; img.loading = "lazy";
        var dc = document.createElement("span"); dc.className = "dc";
        var lv = document.createElement("span"); lv.className = "lvl";
        var h = document.createElement("h3"); h.textContent = x.name;
        dc.appendChild(lv); dc.appendChild(h); b.appendChild(img); b.appendChild(dc);
        b.addEventListener("click", function () { selectDragon(i, true); });
        b.addEventListener("keydown", function (e) {
          var n = null;
          if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % DRAGONS.length;
          if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i + DRAGONS.length - 1) % DRAGONS.length;
          if (n !== null) { e.preventDefault(); selectDragon(n, true); strip.children[n].focus(); }
        });
        strip.appendChild(b);
      });
    }
    Array.prototype.forEach.call(strip.children, function (b, i) {
      var x = DRAGONS[i];
      b.setAttribute("aria-checked", i === cur ? "true" : "false");
      b.tabIndex = i === cur ? 0 : -1;
      b.setAttribute("aria-label", x.name + ", " + x.species + ". Level " + x.level + ", bond " + clamp(x.bond) + " of 100.");
      b.querySelector(".lvl").textContent = "Level " + x.level + ", Bond " + clamp(x.bond);
    });
  }
  function selectDragon(i, speak) {
    cur = i; say("pet"); render();
    if (speak) { log(state.rider + " called " + d().name + " to the obsidian dais."); announce(d().name + " is on the dais. " + d().species + ". Level " + d().level + "."); }
  }

  var STAT_KEYS = [["bond", "Bond"], ["energy", "Energy"], ["joy", "Joy"], ["full", "Fullness"]];
  function renderStats() {
    var x = d(), box = $("stats"); box.innerHTML = "";
    STAT_KEYS.forEach(function (k) {
      var wrap = document.createElement("div"); wrap.className = "stat";
      var lab = document.createElement("div"); lab.className = "lab";
      var dt = document.createElement("dt"); dt.textContent = k[1];
      var dd = document.createElement("dd"); dd.textContent = clamp(x[k[0]]) + " of 100";
      lab.appendChild(dt); lab.appendChild(dd);
      var bar = document.createElement("div"); bar.className = "bar"; bar.setAttribute("aria-hidden", "true");
      var fill = document.createElement("i"); fill.className = "b-" + k[0]; fill.style.width = clamp(x[k[0]]) + "%"; bar.appendChild(fill);
      wrap.appendChild(lab); wrap.appendChild(bar); box.appendChild(wrap);
    });
    var wrap = document.createElement("div"); wrap.className = "stat";
    var lab = document.createElement("div"); lab.className = "lab";
    var dt = document.createElement("dt"); dt.textContent = "Experience";
    var dd = document.createElement("dd"); dd.textContent = x.xp + " of " + xpNeed(x.level) + " to Level " + (x.level + 1);
    lab.appendChild(dt); lab.appendChild(dd);
    var bar = document.createElement("div"); bar.className = "bar"; bar.setAttribute("aria-hidden", "true");
    var fill = document.createElement("i"); fill.style.width = Math.min(100, x.xp / xpNeed(x.level) * 100) + "%"; bar.appendChild(fill);
    wrap.appendChild(lab); wrap.appendChild(bar); box.appendChild(wrap);
  }

  function renderStandings() {
    var sorted = DRAGONS.slice().sort(function (a, b) { return (b.level * 1000 + b.xp) - (a.level * 1000 + a.xp); });
    var tb = $("lbBody"); tb.innerHTML = "";
    sorted.forEach(function (s) {
      var tr = document.createElement("tr");
      var th = document.createElement("th"); th.scope = "row"; th.textContent = s.name;
      var sm = document.createElement("small"); sm.textContent = s.species.split(",")[0]; th.appendChild(sm);
      tr.appendChild(th);
      [s.level, s.xp, clamp(s.bond), s.wins].forEach(function (v) { var td = document.createElement("td"); td.textContent = v; tr.appendChild(td); });
      tb.appendChild(tr);
    });
  }
  function renderLore() {
    var box = $("lore"); if (box.children.length) return;
    DRAGONS.forEach(function (x) {
      var c = document.createElement("article"); c.className = "lore-card";
      var img = document.createElement("img"); img.src = "img/" + x.id + ".webp"; img.alt = x.alt; img.loading = "lazy";
      var t = document.createElement("div");
      var h = document.createElement("h3"); h.textContent = x.name;
      var s = document.createElement("p"); s.textContent = x.species + ". " + x.trait + ". " + x.bio;
      t.appendChild(h); t.appendChild(s); c.appendChild(img); c.appendChild(t); box.appendChild(c);
    });
  }
  function renderElder() {
    var box = $("elderCodexBody"); box.innerHTML = "";
    if (window.DWStore.isUnlocked()) {
      LEGENDS.forEach(function (l) { var e = document.createElement("article"); e.className = "legend"; var h = document.createElement("h3"); h.textContent = l.t; var p = document.createElement("p"); p.textContent = l.p; e.appendChild(h); e.appendChild(p); box.appendChild(e); });
    } else {
      var p = document.createElement("p"); p.className = "sub"; p.textContent = "Three longer legends of the reaches are part of the optional Elder Realms Unlock.";
      var b = document.createElement("button"); b.type = "button"; b.className = "btn"; b.textContent = "See the Elder Realms Unlock";
      b.addEventListener("click", function () { window.DWStore.open(b); });
      box.appendChild(p); box.appendChild(b);
    }
    document.querySelectorAll(".locked-opt").forEach(function (o) {
      var owned = window.DWStore.isUnlocked();
      o.classList.toggle("owned", owned);
      o.querySelector("span").textContent = owned ? "Elder realm" : "Elder Realms, locked";
    });
  }

  function render() {
    var x = d();
    $("stageImg").src = "img/" + x.id + ".webp"; $("stageImg").alt = x.alt;
    $("pSpecies").textContent = x.species; $("pName").textContent = x.name; $("pBio").textContent = x.bio;
    $("pTrait").textContent = x.trait; $("pFood").textContent = x.food; $("pLevel").textContent = "Level " + x.level;
    $("treatCount").textContent = state.treats;
    $("rideName").textContent = x.name; $("trialsDragon").textContent = x.name;
    $("riderChip").textContent = "Rider: " + state.rider;
    $("fBest").textContent = state.best[state.realm] || 0;
    $("fetchWins").textContent = state.fetchWins;
    renderStrip(); renderStats(); renderStandings();
    save();
  }

  /* care actions */
  function bindCare() {
    $("actPet").addEventListener("click", function () { var x = d(); x.bond = clamp(x.bond + 4); x.joy = clamp(x.joy + 5); motes(8); tone(520, .35); setTimeout(function () { tone(660, .4); }, 140); say("pet"); log(state.rider + " petted " + x.name + ". Bond rose, and she leaned into the scratch."); announce(x.name + " says: " + x.lines.pet + " Bond " + x.bond + " of 100."); gainXP(4); });
    $("stageImg").addEventListener("click", function () { $("actPet").click(); });
    var foodRow = $("foodRow");
    FOODS.forEach(function (f, i) {
      var b = document.createElement("button"); b.type = "button"; b.dataset.food = i;
      b.appendChild(document.createTextNode(f.n));
      var sm = document.createElement("small"); sm.textContent = "Fullness plus " + f.full; sm.setAttribute("aria-hidden", "true"); b.appendChild(sm);
      b.setAttribute("aria-label", f.n + ". Restores " + f.full + " fullness.");
      foodRow.appendChild(b);
    });
    $("actFeed").addEventListener("click", function () { var open = foodRow.hidden; foodRow.hidden = !open; $("actFeed").setAttribute("aria-expanded", open ? "true" : "false"); if (open) { announce("Choose a treat. " + state.treats + " treats in your satchel."); foodRow.querySelector("button").focus(); } });
    foodRow.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-food]"); if (!b) return;
      var x = d();
      if (state.treats <= 0) { announce("Your satchel is empty. Win treats in Sky Fetch and the Sky Race."); return; }
      var i = +b.dataset.food, f = FOODS[i]; state.treats--;
      var fav = i === x.fav;
      x.full = clamp(x.full + f.full); x.joy = clamp(x.joy + f.joy + (fav ? 8 : 0)); x.energy = clamp(x.energy + f.energy); x.bond = clamp(x.bond + (fav ? 5 : 2));
      say("feed"); motes(fav ? 8 : 4); tone(fav ? 740 : 500, .3, "triangle");
      log(state.rider + " fed " + x.name + " " + f.n + "." + (fav ? " Her favourite." : ""));
      announce(x.name + (fav ? " loved her favourite, " : " ate the ") + f.n + ". Fullness " + x.full + " of 100. " + state.treats + " treats left.");
      gainXP(fav ? 8 : 5);
    });
    $("actPlay").addEventListener("click", function () {
      var x = d();
      if (x.energy < 10) { announce(x.name + " is too tired to play. Let her rest or feed her first."); return; }
      x.energy = clamp(x.energy - 10); x.joy = clamp(x.joy + 12); x.bond = clamp(x.bond + 3); motes(5);
      tone(440, .2, "triangle"); setTimeout(function () { tone(587, .2, "triangle"); }, 160); setTimeout(function () { tone(740, .25, "triangle"); }, 320);
      say("play"); log(state.rider + " played with " + x.name + " among the warm stones.");
      announce(x.name + " says: " + x.lines.play + " Joy " + x.joy + " of 100."); gainXP(6);
    });
    $("actRest").addEventListener("click", function () { var x = d(); x.energy = clamp(x.energy + 34); x.full = clamp(x.full - 6); say("rest"); tone(300, .6, "sine", .05); log(x.name + " curled up on her warm perch and rested. Energy restored."); announce(x.name + " rested. Energy " + x.energy + " of 100."); render(); });
    $("actRide").addEventListener("click", function () { say("ride"); showView("flight"); });
  }

  /* drills */
  function bindDrills() {
    var box = $("drills");
    DRILLS.forEach(function (dr) {
      var c = document.createElement("div"); c.className = "drill";
      var h = document.createElement("h3"); h.textContent = dr.name;
      var p = document.createElement("p"); p.textContent = dr.desc;
      var m = document.createElement("p"); m.className = "meta"; m.textContent = "Costs " + dr.cost + " energy. Earns " + dr.xp + " experience.";
      var b = document.createElement("button"); b.type = "button"; b.className = "btn"; b.textContent = "Train " + dr.name;
      b.setAttribute("aria-label", "Train " + dr.name + ". Costs " + dr.cost + " energy, earns " + dr.xp + " experience.");
      b.addEventListener("click", function () {
        var x = d();
        if (x.energy < dr.cost) { announce(x.name + " needs at least " + dr.cost + " energy for " + dr.name + ". Feed or rest her first."); return; }
        x.energy = clamp(x.energy - dr.cost); x.bond = clamp(x.bond + 2); say("train"); tone(520, .2, "square", .04);
        log(x.name + " completed " + dr.name + ".");
        announce(x.name + " completed " + dr.name + " and earned " + dr.xp + " experience.");
        gainXP(dr.xp);
      });
      c.appendChild(h); c.appendChild(p); c.appendChild(m); c.appendChild(b); box.appendChild(c);
    });
  }

  /* sky fetch */
  var ballPos = 2, ballDir = 1, ballSpeed = 1.1, lastZone = "";
  function zoneName(p) { return p < 40 ? "left" : p > 60 ? "right" : (Math.abs(p - 50) <= 6 ? "centre" : (p < 50 ? "just left of centre" : "just right of centre")); }
  function fetchLoop() {
    ballPos += ballDir * ballSpeed; if (ballPos > 96) { ballPos = 96; ballDir = -1; } if (ballPos < 2) { ballPos = 2; ballDir = 1; }
    $("fetchBall").style.left = ballPos + "%";
    var z = ballPos < 40 ? "left" : ballPos > 60 ? "right" : "centre";
    if (z !== lastZone) { lastZone = z; $("fetchPos").textContent = z; if (z === "centre" && currentView === "trials") tone(980, .08, "sine", .035); }
    requestAnimationFrame(fetchLoop);
  }
  function bindFetch() {
    $("fetchToss").addEventListener("click", function () { ballSpeed = 0.9 + Math.random() * 0.9; $("fetchResult").textContent = "none yet"; announce("The orb is tossed again."); log(d().name + " tossed the glowing orb again."); });
    $("fetchBtn").addEventListener("click", function () {
      var dist = Math.abs(ballPos - 50), x = d(), res;
      if (dist <= 6) { res = "Perfect catch"; state.treats++; state.fetchWins++; x.joy = clamp(x.joy + 8); chime(); log("Perfect catch in Sky Fetch. " + x.name + " did a loop of joy. One treat earned."); gainXP(10); }
      else if (dist <= 14) { res = "Good catch"; state.fetchWins++; x.joy = clamp(x.joy + 4); tone(700, .25); log("Good catch in Sky Fetch."); gainXP(5); }
      else { res = "Missed, the orb was on the " + (ballPos < 50 ? "left" : "right"); tone(220, .3, "sawtooth", .04); log(x.name + " missed the orb in Sky Fetch."); render(); }
      $("fetchResult").textContent = res;
      announce(res + ". Catches: " + state.fetchWins + ". Treats: " + state.treats + ".");
    });
  }

  /* race */
  function bindRace() {
    var lanes = $("raceLanes");
    DRAGONS.forEach(function (x, i) {
      var li = document.createElement("li"); li.className = "race-lane";
      var img = document.createElement("img"); img.src = "img/" + x.id + ".webp"; img.alt = "";
      var nm = document.createElement("span"); nm.className = "nm"; nm.textContent = x.name;
      var tr = document.createElement("div"); tr.className = "tr"; tr.setAttribute("aria-hidden", "true"); var fill = document.createElement("i"); fill.id = "lane" + i; tr.appendChild(fill);
      var pos = document.createElement("span"); pos.className = "pos"; pos.id = "pos" + i;
      li.appendChild(img); li.appendChild(nm); li.appendChild(tr); li.appendChild(pos); lanes.appendChild(li);
    });
    var racing = false;
    $("raceBtn").addEventListener("click", function () {
      if (racing) return; racing = true; $("raceBtn").disabled = true;
      $("raceMsg").textContent = "They are off. Wings up over the valley."; announce("The race has started.");
      var prog = DRAGONS.map(function () { return 0; }), done = [];
      DRAGONS.forEach(function (_, i) { $("pos" + i).textContent = ""; });
      tone(392, .2, "triangle");
      var iv = setInterval(function () {
        DRAGONS.forEach(function (x, i) {
          if (prog[i] >= 1) return;
          prog[i] = Math.min(1, prog[i] + 0.012 + Math.random() * 0.03 + (i === cur ? 0.004 : 0));
          $("lane" + i).style.width = (prog[i] * 100) + "%";
          if (prog[i] >= 1) { done.push(i); $("pos" + i).textContent = ordinal(done.length); }
        });
        if (done.length === DRAGONS.length) {
          clearInterval(iv); racing = false; $("raceBtn").disabled = false;
          var w = DRAGONS[done[0]]; w.wins++;
          var place = done.indexOf(cur) + 1;
          if (place === 1) state.treats += 2; else if (place <= 3) state.treats += 1;
          var msg = w.name + " wins the Great Sky Race. " + d().name + " finished " + ordinal(place) + "." + (place === 1 ? " Two treats earned." : place <= 3 ? " One treat earned." : "");
          $("raceMsg").textContent = msg; announce(msg); log(msg); chime();
          gainXP(place === 1 ? 14 : 6);
        }
      }, 60);
    });
  }
  function ordinal(n) { return n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"); }

  /* ember current flight */
  var cv = $("flight"), ctx = cv.getContext("2d");
  var imgs = {};
  Object.keys(REALMS).forEach(function (k) { var im = new Image(); im.src = REALMS[k].img; imgs[k] = im; });
  var portraits = {};
  DRAGONS.forEach(function (x) { var im = new Image(); im.src = "img/" + x.id + ".webp"; portraits[x.id] = im; });
  var F = { run: false, over: false, y: 600, vy: 0, score: 0, rings: 0, frame: 0, hold: false, obs: [], spawn: 0, lastRel: "", raf: 0 };
  var W = 900, H = 1200;
  function realm() { return REALMS[state.realm]; }

  function resizeFlight() { cv.width = W; cv.height = H; }

  function resetFlight() {
    F.y = H * 0.5; F.vy = 0; F.score = 0; F.rings = 0; F.frame = 0; F.obs = []; F.spawn = 40; F.over = false; F.lastRel = "";
  }
  function startFlight() {
    resetFlight(); F.run = true;
    $("flightStart").textContent = "Restart Flight";
    announce("Flight started with " + d().name + " in " + realm().name + ". Hold to climb, release to glide.");
    loopFlight();
  }
  function endFlight(reason) {
    F.run = false; F.over = true;
    var r = state.realm;
    var best = F.score > (state.best[r] || 0);
    if (best) state.best[r] = F.score;
    var treatsWon = Math.floor(F.rings / 4);
    state.treats += treatsWon;
    var msg = "Flight complete. " + reason + " Score " + F.score + ", " + F.rings + " rings." + (best ? " New best for " + realm().name + "." : "") + (treatsWon ? " " + treatsWon + " treat" + (treatsWon > 1 ? "s" : "") + " earned." : "");
    announce(msg); log(d().name + " flew the " + realm().name + ". " + msg);
    $("flightStart").textContent = "Fly Again";
    if (F.rings) gainXP(F.rings * 3); else render();
    drawFlight();
  }
  function loopFlight() {
    if (!F.run) return;
    stepFlight(); drawFlight();
    F.raf = requestAnimationFrame(loopFlight);
  }
  function stopFlightLoop() { if (F.raf) cancelAnimationFrame(F.raf); F.raf = 0; }

  function stepFlight() {
    var R = realm();
    F.frame++;
    F.vy += F.hold ? -0.42 : 0.30;
    F.vy = Math.max(-9, Math.min(10, F.vy));
    F.y += F.vy;
    if (F.y < 50) { F.y = 50; F.vy = 0; }
    if (F.y > H - 50) { endFlight("Your dragon landed softly on the rocks."); return; }
    F.spawn--;
    if (F.spawn <= 0) {
      F.spawn = Math.round(95 - Math.min(30, F.rings * 1.5));
      var kind = (F.rings > 2 && Math.random() < 0.35) ? "spire" : "ring";
      if (kind === "ring") F.obs.push({ kind: "ring", x: W + 80, y: 160 + Math.random() * (H - 360), r: 78, passed: false });
      else {
        var gapH = 330, gy = 120 + Math.random() * (H - 240 - gapH);
        F.obs.push({ kind: "spire", x: W + 80, gapY: gy, gapH: gapH, w: 90, passed: false });
      }
    }
    var dx = 230;
    for (var i = F.obs.length - 1; i >= 0; i--) {
      var o = F.obs[i];
      o.x -= R.speed + Math.min(2.2, F.rings * 0.08);
      if (o.kind === "ring") {
        if (!o.passed && o.x + o.r < dx - 30) {
          o.passed = true;
          if (Math.abs(F.y - o.y) < o.r - 10) { F.rings++; F.score += 10; chime(); announce("Ring. " + F.rings + " rings, score " + F.score + ".", { silentVoice: F.rings % 3 !== 0 }); }
          else { F.score = Math.max(0, F.score - 2); tone(240, .2, "triangle", .04); announce("Missed the ring. It was " + (o.y < F.y ? "above" : "below") + " you."); }
        }
      } else {
        var inX = dx + 44 > o.x && dx - 44 < o.x + o.w;
        if (inX && (F.y - 40 < o.gapY || F.y + 40 > o.gapY + o.gapH)) { endFlight("Your dragon brushed an obsidian spire."); return; }
        if (!o.passed && o.x + o.w < dx - 44) { o.passed = true; F.score += 5; tone(600, .15, "sine", .04); }
      }
      if (o.x < -160) F.obs.splice(i, 1);
    }
    F.score += F.frame % 12 === 0 ? 1 : 0;
    // announce next ring relative position
    var next = F.obs.filter(function (o) { return !o.passed && o.x > dx; }).sort(function (a, b) { return a.x - b.x; })[0];
    if (next) {
      var ty = next.kind === "ring" ? next.y : next.gapY + next.gapH / 2;
      var rel = Math.abs(ty - F.y) < 60 ? "level with you" : ty < F.y ? "above you" : "below you";
      var label = (next.kind === "ring" ? "Next ring is " : "Next spire gap is ") + rel;
      if (rel !== F.lastRel) {
        F.lastRel = rel;
        $("flightStatus").textContent = label + ". Height " + Math.round((1 - F.y / H) * 100) + " of 100. Score " + F.score + ".";
        if (state.voice && next.x - dx < 520) announce(label + ".");
      }
    }
    $("fScore").textContent = F.score; $("fRings").textContent = F.rings;
  }

  function drawFlight() {
    var R = realm();
    var bg = imgs[state.realm];
    ctx.save();
    if (bg && bg.complete && bg.naturalWidth) {
      var scale = Math.max(W / bg.naturalWidth, H / bg.naturalHeight);
      var bw = bg.naturalWidth * scale, bh = bg.naturalHeight * scale;
      var off = -((F.frame * 1.4) % bw);
      var by = (H - bh) / 2;
      for (var k = 0; off + k * bw < W; k++) ctx.drawImage(bg, off + k * bw, by, bw + 1, bh);
    } else { ctx.fillStyle = "#1a0f0a"; ctx.fillRect(0, 0, W, H); }
    ctx.restore();
    ctx.fillStyle = R.tint; ctx.fillRect(0, 0, W, H);
    var vg = ctx.createLinearGradient(0, 0, 0, H); vg.addColorStop(0, "rgba(0,0,0,.35)"); vg.addColorStop(.5, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,.55)");
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);

    // lava floor glow
    var lg = ctx.createLinearGradient(0, H - 120, 0, H); lg.addColorStop(0, "rgba(255,90,20,0)"); lg.addColorStop(1, "rgba(255,110,30,.55)");
    ctx.fillStyle = lg; ctx.fillRect(0, H - 120, W, 120);

    F.obs.forEach(function (o) {
      if (o.kind === "ring") {
        ctx.save();
        ctx.translate(o.x, o.y); ctx.scale(0.42, 1);
        ctx.beginPath(); ctx.arc(0, 0, o.r, 0, Math.PI * 2); ctx.lineWidth = 16; ctx.strokeStyle = R.ring; ctx.shadowColor = R.ring; ctx.shadowBlur = 34; ctx.stroke();
        ctx.lineWidth = 5; ctx.strokeStyle = "#fff6dc"; ctx.shadowBlur = 8; ctx.stroke();
        ctx.restore();
        if (!o.passed && o.x > 230) {
          // direction chevron toward ring height for low-vision clarity
        }
      } else {
        ctx.save();
        var grd = ctx.createLinearGradient(o.x, 0, o.x + o.w, 0); grd.addColorStop(0, "#0a0807"); grd.addColorStop(.5, "#2b2320"); grd.addColorStop(1, "#070605");
        ctx.fillStyle = grd;
        ctx.fillRect(o.x, 0, o.w, o.gapY);
        ctx.fillRect(o.x, o.gapY + o.gapH, o.w, H - o.gapY - o.gapH);
        ctx.fillStyle = "rgba(255,120,40,.85)"; ctx.shadowColor = "#ff7a2f"; ctx.shadowBlur = 20;
        ctx.fillRect(o.x - 4, o.gapY - 8, o.w + 8, 8);
        ctx.fillRect(o.x - 4, o.gapY + o.gapH, o.w + 8, 8);
        ctx.restore();
      }
    });

    // dragon: full portrait medallion with metallic rim and wings
    var dx = 230, dy = F.y;
    var flap = Math.sin(F.frame / 5) * 26;
    ctx.save();
    ctx.fillStyle = "rgba(20,12,10,.85)"; ctx.strokeStyle = "rgba(255,200,120,.55)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(dx - 20, dy - 6); ctx.quadraticCurveTo(dx - 110, dy - 90 - flap, dx - 190, dy - 30 - flap); ctx.quadraticCurveTo(dx - 120, dy + 10, dx - 30, dy + 22); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(dx + 10, dy + 4); ctx.quadraticCurveTo(dx + 70, dy - 70 - flap * .6, dx + 130, dy - 40 - flap * .6); ctx.quadraticCurveTo(dx + 80, dy + 20, dx + 20, dy + 26); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    var p = portraits[d().id];
    ctx.save();
    ctx.beginPath(); ctx.arc(dx, dy, 62, 0, Math.PI * 2); ctx.clip();
    if (p && p.complete && p.naturalWidth) {
      var s = Math.max(124 / p.naturalWidth, 124 / p.naturalHeight);
      var pw = p.naturalWidth * s, ph = p.naturalHeight * s;
      ctx.drawImage(p, dx - pw / 2, dy - ph * 0.42, pw, ph);
    } else { ctx.fillStyle = "#552211"; ctx.fillRect(dx - 62, dy - 62, 124, 124); }
    ctx.restore();
    ctx.beginPath(); ctx.arc(dx, dy, 62, 0, Math.PI * 2); ctx.lineWidth = 6; ctx.strokeStyle = "#f0c26a"; ctx.shadowColor = "#ff9a3c"; ctx.shadowBlur = 22; ctx.stroke(); ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.arc(dx, dy, 70, 0, Math.PI * 2); ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(255,230,180,.5)"; ctx.stroke();

    ctx.textAlign = "center";
    if (!F.run && !F.over) {
      ctx.fillStyle = "rgba(8,5,4,.58)"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#ffe9b0"; ctx.font = "800 64px Cinzel, serif"; ctx.fillText(R.name.toUpperCase(), W / 2, H / 2 - 40);
      ctx.font = "500 34px Alegreya, serif"; ctx.fillStyle = "#f3e2c2";
      ctx.fillText("Hold to climb. Release to glide.", W / 2, H / 2 + 24);
      ctx.fillText("Fly through the glowing rings.", W / 2, H / 2 + 70);
      ctx.fillText("Press Start Flight.", W / 2, H / 2 + 130);
    }
    if (F.over) {
      ctx.fillStyle = "rgba(8,5,4,.62)"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#ffe9b0"; ctx.font = "800 60px Cinzel, serif"; ctx.fillText("FLIGHT COMPLETE", W / 2, H / 2 - 50);
      ctx.font = "500 40px Alegreya, serif"; ctx.fillStyle = "#f3e2c2";
      ctx.fillText("Score " + F.score + "   Rings " + F.rings, W / 2, H / 2 + 16);
      ctx.fillText("Best " + (state.best[state.realm] || 0), W / 2, H / 2 + 70);
      ctx.fillText("Press Fly Again to ride once more.", W / 2, H / 2 + 140);
    }
  }

  function setHold(v) { F.hold = v; $("climbBtn").classList.toggle("held", v); }
  function bindFlight() {
    $("flightStart").addEventListener("click", startFlight);
    var climb = $("climbBtn");
    climb.addEventListener("pointerdown", function (e) { e.preventDefault(); setHold(true); });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) { climb.addEventListener(ev, function () { setHold(false); }); });
    climb.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); setHold(true); } });
    climb.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") setHold(false); });
    cv.addEventListener("pointerdown", function (e) { e.preventDefault(); setHold(true); });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) { cv.addEventListener(ev, function () { setHold(false); }); });
    document.addEventListener("keydown", function (e) {
      if (currentView !== "flight" || !$("paywall").hidden) return;
      if ((e.key === " " || e.key === "ArrowUp") && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { if (document.activeElement === climb) return; e.preventDefault(); setHold(true); if (!F.run && e.key === " ") startFlight(); }
    });
    document.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "ArrowUp") setHold(false); });
    $("flightRead").addEventListener("click", function () {
      var msg;
      if (!F.run) msg = F.over ? "Flight complete. Score " + F.score + ", " + F.rings + " rings. Best " + (state.best[state.realm] || 0) + "." : "Flight not started. Press Start Flight.";
      else msg = ($("flightStatus").textContent || "") + " Score " + F.score + ", rings " + F.rings + ".";
      announce(msg);
    });
    document.querySelectorAll(".realm-opt").forEach(function (b) {
      b.addEventListener("click", function () {
        var r = b.dataset.realm;
        if (r !== "valley" && !window.DWStore.isUnlocked()) { announce(REALMS[r].name + " is part of the optional Elder Realms Unlock."); window.DWStore.open(b); return; }
        state.realm = r;
        document.querySelectorAll(".realm-opt").forEach(function (o) { o.setAttribute("aria-checked", o === b ? "true" : "false"); });
        F.run = false; F.over = false; stopFlightLoop(); resetFlight(); drawFlight(); render();
        announce(REALMS[r].name + " selected.");
      });
    });
  }

  /* ember particles backdrop */
  function embers() {
    var c = $("embers"), g = c.getContext("2d");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var parts = [];
    function size() { c.width = window.innerWidth; c.height = window.innerHeight; }
    size(); window.addEventListener("resize", size);
    for (var i = 0; i < 46; i++) parts.push({ x: Math.random(), y: Math.random(), r: 0.8 + Math.random() * 2.2, s: 0.0006 + Math.random() * 0.0016, w: Math.random() * Math.PI * 2 });
    function frame() {
      g.clearRect(0, 0, c.width, c.height);
      parts.forEach(function (p) {
        if (!reduce) { p.y -= p.s; p.w += 0.01; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); } }
        var x = (p.x + Math.sin(p.w) * 0.01) * c.width, y = p.y * c.height;
        var grd = g.createRadialGradient(x, y, 0, x, y, p.r * 4);
        grd.addColorStop(0, "rgba(255,210,140,.9)"); grd.addColorStop(.4, "rgba(255,120,40,.5)"); grd.addColorStop(1, "rgba(255,80,20,0)");
        g.fillStyle = grd; g.beginPath(); g.arc(x, y, p.r * 4, 0, Math.PI * 2); g.fill();
      });
      if (!reduce) requestAnimationFrame(frame);
    }
    frame();
  }

  /* settings + misc */
  function bindMisc() {
    document.querySelectorAll(".realm-nav button").forEach(function (b) { b.addEventListener("click", function () { showView(b.getAttribute("data-view")); }); });
    $("riderForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = $("riderName").value.trim(); if (v) state.rider = v;
      log("Rider " + state.rider + " entered the Obsidian Reaches.");
      render(); showView("sanctuary"); announce("Welcome to the realm, " + state.rider + ". " + d().name + " is waiting on the dais.");
    });
    $("renameForm").addEventListener("submit", function (e) { e.preventDefault(); var v = $("renameInput").value.trim(); if (v) { state.rider = v; render(); announce("Rider name saved as " + v + "."); } });
    $("elderBtn").addEventListener("click", function () { window.DWStore.open($("elderBtn")); });
    $("restoreBtn").addEventListener("click", function () { window.DWStore.restore(); });
    $("resetBtn").addEventListener("click", function () {
      if (!window.confirm("Reset all Dragon World progress on this device? Your Elder Realms purchase is not affected.")) return;
      try { localStorage.removeItem(SAVE); } catch (e) {}
      location.reload();
    });
    var vb = $("voiceBtn");
    function voiceLabel() { vb.setAttribute("aria-pressed", state.voice ? "true" : "false"); vb.textContent = "Spoken Guide: " + (state.voice ? "On" : "Off"); }
    vb.addEventListener("click", function () {
      state.voice = !state.voice; voiceLabel(); save();
      announce(state.voice ? "Spoken guide on. Leave it off if you use VoiceOver or another screen reader." : "Spoken guide off.");
    });
    voiceLabel();
    document.addEventListener("elderchange", function () { renderElder(); });
    window.addEventListener("hashchange", function () { var v = location.hash.replace("#", ""); if (VIEWS.indexOf(v) >= 0 && v !== currentView) showView(v); });
    document.addEventListener("keydown", function (e) {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= 5 && $("paywall").hidden) showView(VIEWS[n - 1]);
    });
  }

  function init() {
    load();
    renderLore();
    bindCare(); bindDrills(); bindFetch(); bindRace(); bindFlight(); bindMisc();
    if (state.realm !== "valley" && !window.DWStore.isUnlocked()) state.realm = "valley";
    document.querySelectorAll(".realm-opt").forEach(function (o) { o.setAttribute("aria-checked", o.dataset.realm === state.realm ? "true" : "false"); });
    $("renameInput").value = state.rider === "Guest Rider" ? "" : state.rider;
    renderElder(); renderLog(); render();
    resetFlight(); drawFlight();
    requestAnimationFrame(fetchLoop);
    embers();
    var v = location.hash.replace("#", "");
    showView(VIEWS.indexOf(v) >= 0 ? v : "gate", false);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { drawFlight(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
