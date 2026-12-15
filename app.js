(() => {
  const L = window.LEAGUE;
  const $app = document.getElementById("app");
  document.getElementById("updated").textContent = L.updatedAfter;

  const T = k => L.teams[k] || { name: k, color: "#666", ink: "#fff" };
  const D = k => L.drivers[k];
  const full = k => `${D(k).first} ${D(k).last}`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const lastRound = Math.max(...L.calendar.filter(r => r.winner).map(r => r.round));

  const drvCell = (k, teamOverride) => {
    const d = D(k), t = T(teamOverride || d.team);
    return `<div class="drv"><span class="bar" style="background:${t.color}"></span>
      <div><div><b>${esc(d.first)}</b> <span class="last">${esc(d.last)}</span>${L.champions.driver === k ? ' <span class="crown">♛</span>' : ""}</div>
      <div class="team">${esc(t.name)}</div></div></div>`;
  };
  const mv = m => m > 0 ? `<span class="mv up">▲${m}</span>` : m < 0 ? `<span class="mv down">▼${-m}</span>` : `<span class="mv same">–</span>`;

  // derived stats
  const wins = {}, poles = {};
  L.calendar.forEach(r => { if (r.winner) wins[r.winner] = (wins[r.winner] || 0) + 1; if (r.pole) poles[r.pole] = (poles[r.pole] || 0) + 1; });
  const posOf = k => L.driverStandings.findIndex(r => r[0] === k) + 1;
  const ptsOf = k => (L.driverStandings.find(r => r[0] === k) || [0, 0])[1];

  function driverTable(limit) {
    const rows = L.driverStandings.slice(0, limit || 99);
    const lead = rows[0][1];
    return `<div class="card"><table><thead><tr><th>Pos</th><th>Driver</th><th class="hide-sm"></th><th class="r">Pts</th><th class="r hide-sm">Gap</th></tr></thead><tbody>
      ${rows.map(([k, p, m], i) => `<tr><td class="pos">${i + 1}</td><td>${drvCell(k)}</td><td class="hide-sm">${mv(m)}</td><td class="pts">${p}</td><td class="gap hide-sm">${i ? "−" + (lead - p) : ""}</td></tr>`).join("")}
    </tbody></table></div>`;
  }
  function teamTable(limit) {
    const rows = L.teamStandings.slice(0, limit || 99);
    return `<div class="card"><table><thead><tr><th>Pos</th><th>Team</th><th class="r">Pts</th></tr></thead><tbody>
      ${rows.map(([k, p], i) => `<tr><td class="pos">${i + 1}</td><td><div class="drv"><span class="bar" style="background:${T(k).color}"></span><span class="last">${esc(T(k).name)}</span>${L.champions.constructor === k ? ' <span class="crown">♛</span>' : ""}</div></td><td class="pts">${p}</td></tr>`).join("")}
    </tbody></table></div>`;
  }
  const newsList = n => `<div class="news">${L.news.slice(0, n || 999).map(x => `
    <div class="news-item"><span class="tag ${x.tag === "2027" ? "t2027" : x.tag}">${esc(x.tag)}</span>
    <div><h3>${esc(x.title)}</h3>${x.body ? `<p>${esc(x.body)}</p>` : ""}</div>
    <span class="when">After R${x.round}</span></div>`).join("")}</div>`;

  const pages = {
    home() {
      const ch = L.champions.driver;
      return `
      <section class="hero">
        <small>${L.season} Drivers' World Champion · clinched ${esc(L.champions.clinched)}</small>
        <h1>${esc(D(ch).first)}<br><span>${esc(D(ch).last)}</span></h1>
        <p>${esc(full(ch))} wraps up back-to-back titles with a round to spare, and ${esc(T(L.champions.constructor).name)} take the Constructors' crown.</p>
        <div class="chips"><span class="chip">${wins[ch] || 0} wins</span><span class="chip">${poles[ch] || 0} poles</span><span class="chip">${ptsOf(ch)} pts</span><span class="chip">Next: Round ${lastRound + 1}</span></div>
      </section>
      <div class="grid2">
        <div><div class="section-title"><h2>Drivers</h2><a href="#standings">Full standings →</a></div>${driverTable(10)}</div>
        <div><div class="section-title"><h2>Teams</h2><a href="#standings">Full standings →</a></div>${teamTable(11)}</div>
      </div>
      <div class="section-title" style="margin-top:28px"><h2>Latest news</h2><a href="#news">All news →</a></div>
      ${newsList(5)}`;
    },

    standings() {
      return `<div class="page-head"><h1>Standings</h1><p>After ${esc(L.updatedAfter)}</p></div>
      <div class="tabs"><button class="on" data-t="d">Drivers</button><button data-t="t">Teams</button></div>
      <div id="tabd">${driverTable()}</div><div id="tabt" hidden>${teamTable()}</div>`;
    },

    results(param) {
      const done = L.calendar.filter(r => r.winner);
      const sel = Number(param) || lastRound;
      const r = L.calendar.find(x => x.round === sel);
      const res = L.results[sel];
      let body;
      if (res) {
        body = `<div class="tabs"><button class="on" data-t="race">Race</button><button data-t="quali">Qualifying</button></div>
        <div id="tabrace"><div class="card"><table><thead><tr><th>Pos</th><th>Driver</th><th class="r">Pts</th></tr></thead><tbody>
          ${res.race.map(([k, p], i) => `<tr><td class="pos">${i + 1}</td><td>${drvCell(k)}</td><td class="pts">${p}</td></tr>`).join("")}
        </tbody></table></div>${res.fastestLap ? `<p style="color:var(--muted);margin-top:10px">Fastest lap: <b style="color:#c77dff">${esc(full(res.fastestLap.driver))}</b> — ${esc(res.fastestLap.time)}</p>` : ""}</div>
        <div id="tabquali" hidden><div class="card"><table><thead><tr><th>Pos</th><th>Driver</th></tr></thead><tbody>
          ${res.qualifying.map((k, i) => `<tr><td class="pos">${i + 1}</td><td>${drvCell(k)}</td></tr>`).join("")}
        </tbody></table></div></div>`;
      } else {
        body = `<div class="grid2"><div class="stat"><span>Winner</span><b>${esc(full(r.winner))}</b><small>${esc(T(D(r.winner).team).name)}</small></div>
        <div class="stat"><span>Pole position</span><b>${esc(full(r.pole))}</b><small>${esc(T(D(r.pole).team).name)}</small></div></div>
        <p class="empty">Full classification not on file for this round — add it to <code>data.js</code> under <code>results</code>.</p>`;
      }
      return `<div class="page-head"><h1>Round ${sel} · ${esc(r.name)}</h1><p>${esc(r.circuit)}</p></div>
      <div class="tabs">${done.map(x => `<button class="${x.round === sel ? "on" : ""}" data-go="#results/${x.round}">R${x.round}</button>`).join("")}</div>
      ${body}`;
    },

    calendar() {
      return `<div class="page-head"><h1>${L.season} Calendar</h1><p>${L.calendar.length} rounds</p></div>
      <div class="grid3">${L.calendar.map(r => `
        <div class="round ${r.winner ? "done" : "next"}" ${r.winner ? `data-go="#results/${r.round}"` : ""}>
          <div class="no">ROUND ${String(r.round).padStart(2, "0")}</div><h3>${esc(r.name)}</h3><div class="circ">${esc(r.circuit)}</div>
          <div class="row"><span>Pole</span><span>${r.pole ? esc(full(r.pole)) : "—"}</span></div>
          <div class="row"><span>Winner</span><span>${r.winner ? esc(full(r.winner)) : "—"}</span></div>
          ${r.note ? `<span class="badge">${esc(r.note)}</span>` : ""}
        </div>`).join("")}</div>`;
    },

    news() {
      return `<div class="page-head"><h1>News</h1><p>Every breaking story from the ${L.season} season</p></div>${newsList()}`;
    },

    drivers() {
      const order = L.driverStandings.map(r => r[0]);
      return `<div class="page-head"><h1>Drivers</h1><p>${order.length} drivers raced in ${L.season}</p></div>
      <div class="grid3">${order.map(k => { const d = D(k), t = T(d.team); return `
        <div class="dcard"><div class="stripe" style="background:${t.color}"></div><span class="natb">${esc(d.nat)}</span>
          <div class="body"><div class="first">${esc(d.first)}</div><div class="lastn">${esc(d.last)}${L.champions.driver === k ? ' <span class="crown">♛</span>' : ""}</div>
          <div class="first" style="margin-top:2px">${esc(t.name)}</div>
          <div class="meta"><div><span>Pos</span><b>P${posOf(k)}</b></div><div><span>Pts</span><b>${ptsOf(k)}</b></div><div><span>Wins</span><b>${wins[k] || 0}</b></div><div><span>Poles</span><b>${poles[k] || 0}</b></div></div>
          ${d.note ? `<div class="note">${esc(d.note)}</div>` : ""}</div></div>`; }).join("")}</div>`;
    },

    grid2027() {
      return `<div class="page-head"><h1>2027 Grid</h1><p>Confirmed drivers so far · Alpine becomes Renault, Racing Bulls becomes Lamborghini</p></div>
      <div class="grid3">${L.grid2027.map(g => { const t = T(g.team); return `
        <div class="tcard"><div class="head" style="background:${t.color};color:${t.ink}">${esc(t.name)}</div>
        ${g.drivers.map(n => `<div class="slot ${n === "TBC" ? "tbc" : ""}"><span>${esc(n)}</span>${n === "TBC" ? "" : '<span class="new">Confirmed</span>'}</div>`).join("")}</div>`; }).join("")}</div>`;
    }
  };

  function render() {
    const [route, param] = (location.hash.slice(1) || "home").split("/");
    const page = pages[route] ? route : "home";
    $app.innerHTML = pages[page](param);
    document.querySelectorAll(".nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + page));
    document.querySelector(".nav").classList.remove("open");
    $app.querySelectorAll("[data-go]").forEach(el => el.addEventListener("click", () => location.hash = el.dataset.go));
    $app.querySelectorAll(".tabs button[data-t]").forEach(b => b.addEventListener("click", () => {
      const group = b.parentElement;
      group.querySelectorAll("button").forEach(x => { x.classList.toggle("on", x === b); const p = document.getElementById("tab" + x.dataset.t); if (p) p.hidden = x !== b; });
    }));
    window.scrollTo(0, 0);
  }
  document.querySelector(".menu-btn").addEventListener("click", () => document.querySelector(".nav").classList.toggle("open"));
  window.addEventListener("hashchange", render);
  render();
})();
