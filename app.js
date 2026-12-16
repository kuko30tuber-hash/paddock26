(() => {
  const L = window.LEAGUE;
  const $app = document.getElementById("app");
  document.getElementById("updated").textContent = L.updatedAfter;
  const u2=document.getElementById("updated2"); if(u2) u2.textContent = L.updatedAfter;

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
  const tdot = k => `<span class="st-dot" style="--tc:${T(k).color}"></span>`;
  function stDrivers(limit, compact) {
    return `<div class="st-card"><table class="st"><thead><tr><th>Pos.</th><th>Driver</th>${compact ? "" : '<th class="hide-sm">Nationality</th>'}<th class="hide-sm">Team</th><th class="r">Pts.</th></tr></thead><tbody>
      ${L.driverStandings.slice(0, limit || 99).map(([k, p], i) => { const d = D(k); return `<tr><td>${i + 1}</td>
        <td><span class="st-who"><span class="st-av" style="--tc:${T(d.team).color};background-image:url('img/drivers/heads/${k}.webp')"></span>${esc(d.first)} ${esc(d.last)}${L.champions.driver === k ? ' <span class="st-crown">♛</span>' : ""}</span></td>
        ${compact ? "" : `<td class="hide-sm">${esc(d.nat)}</td>`}
        <td class="hide-sm"><span class="st-who">${tdot(d.team)}${esc(T(d.team).name)}</span></td>
        <td class="r">${p}</td></tr>`; }).join("")}
    </tbody></table></div>`;
  }
  function stTeams(limit) {
    return `<div class="st-card"><table class="st"><thead><tr><th>Pos.</th><th>Team</th><th class="r">Pts.</th></tr></thead><tbody>
      ${L.teamStandings.slice(0, limit || 99).map(([k, p], i) => `<tr><td>${i + 1}</td><td><span class="st-who">${tdot(k)}${esc(T(k).name)}${L.champions.constructor === k ? ' <span class="st-crown">♛</span>' : ""}</span></td><td class="r">${p}</td></tr>`).join("")}
    </tbody></table></div>`;
  }
  function yearMenu(cur, base) {
    base = base || "calendar";
    return `<details class="cal-ydd"><summary class="cal-year">${cur} <svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></summary>
      <div class="cal-ymenu"><a href="#${base}"${cur == 2026 ? ' class="on"' : ""}>2026</a><a href="#${base}/2027"${cur == 2027 ? ' class="on"' : ""}>2027</a></div></details>`;
  }
  function calendar27() {
    const C = L.calendar2027;
    const card = r => `<article class="rc rc27">
        <div class="rc-top"><span class="rc-round">Round ${r.round}</span><span class="rc-pill">${esc(r.date)}</span></div>
        <h3 class="rc-title"><img class="rc-flag" src="https://flagcdn.com/w80/${r.iso}.png" alt="">${esc(r.name)}</h3>
        <div class="rc-circ">${esc(r.circuit)}${r.tag ? ` · <span class="rc-note">${esc(r.tag)}</span>` : ""}</div>
        <div class="rc-strip"><div class="rc-slot rc-tbd">${r.sprint ? '<span class="rc-sprint">Sprint weekend</span>' : "Grand Prix weekend"}</div></div>
      </article>`;
    return `<section class="cal-banner"><div class="cal-inner">${yearMenu(2027)}
        <h1>${L.season + 1} Formula One World Championship Race Calendar</h1>
        <div class="cal-prog"><span>${C.length} rounds · ${C.filter(r => r.sprint).length} sprints · ${C[0].date} – ${C[C.length - 1].date}</span></div>
      </div></section>
      <div class="rc-grid">${C.map(card).join("")}</div>`;
  }
  const newsList = n => `<div class="news">${L.news.slice(0, n || 999).map(x => `
    <a class="news-item" href="#story/${L.news.indexOf(x)}">${x.img ? `<span class="news-img" style="background-image:url('${x.img}')"></span>` : ""}<span class="tag ${x.tag === "2027" ? "t2027" : x.tag}">${esc(x.tag)}</span>
    <div><h3>${esc(x.title)}</h3>${x.body ? `<p>${esc(x.body)}</p>` : ""}</div>
    <span class="when">After R${x.round}</span></a>`).join("")}</div>`;


  const sid = n => L.news.indexOf(n);
  const NI = L.news.filter(n => n.img);
  const NT = L.news.filter(n => !n.img || NI.indexOf(n) > 4);
  function newsHub() {
    const [lead, ...rest] = NI; const grid = rest.slice(0, 4);
    const list = L.news.filter(n => n !== lead && !grid.includes(n)).slice(0, 5);
    return `<div class="section-title"><h2>Latest news</h2><a href="#news">View all →</a></div>
    <div class="nh">
      <a class="nh-lead" href="#story/${sid(lead)}" style="background-image:url('${lead.img}')"><div class="nh-lead-txt"><span class="nh-tag">${esc(lead.tag)}</span><h3>${esc(lead.title)}</h3></div></a>
      <div class="nh-grid">${grid.map(n => `<a class="nh-card" href="#story/${sid(n)}"><div class="nh-img" style="background-image:url('${n.img}')"></div><h4>${esc(n.title)}</h4></a>`).join("")}</div>
      <div class="nh-list">${list.map(n => `<a class="nh-row" href="#story/${sid(n)}"><h4>${esc(n.title)}</h4>${n.img ? `<span class="nh-thumb" style="background-image:url('${n.img}')"></span>` : `<span class="nh-thumb nh-thumb-tag">${esc(n.tag)}</span>`}</a>`).join("")}</div>
    </div>`;
  }
  function galleryRow() {
    return `<div class="section-title" style="margin-top:40px"><h2>Graphics</h2><div class="gal-ctrl"><button data-gal="-1" aria-label="Scroll left">‹</button><button data-gal="1" aria-label="Scroll right">›</button></div></div>
    <div class="gal">${L.gallery.map(g => `<a class="gal-item" href="${g.img}" target="_blank" rel="noopener"><div class="gal-img" style="background-image:url('${g.img}')"><span class="gal-r">R${g.round}</span></div><h4>${esc(g.title)}</h4></a>`).join("")}</div>`;
  }

  const pages = {
    home() {
      const ch = L.champions.driver;
      return `
      <section class="champ" style="--tc:${T(D(ch).team).color}">
        <div class="champ-num">${D(ch).num != null ? D(ch).num : ""}</div>
        <div class="champ-txt">
          <div class="champ-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v2h3v3a5 5 0 0 1-4.6 5A5 5 0 0 1 13 15.9V18h3v3H8v-3h3v-2.1A5 5 0 0 1 8.6 13 5 5 0 0 1 4 8V5h3zm0 4H6v1a3 3 0 0 0 1.4 2.5A7 7 0 0 1 7 8zm10 0v1a7 7 0 0 1-.4 2.5A3 3 0 0 0 18 8V7z"/></svg>${L.season} World Champion</div>
          <h1><span class="f">${esc(D(ch).first)}</span><span class="l">${esc(D(ch).last)}</span></h1>
          <div class="champ-sub">${esc(T(D(ch).team).name)} · Back-to-back champion · Clinched ${esc(L.champions.clinched)}</div>
          <p>${esc(full(ch))} is a back-to-back World Champion, ending the season with victory in Abu Dhabi, and ${esc(T(L.champions.constructor).name)} are Constructors' Champions.</p>
          <div class="champ-stats">
            <div><b>${wins[ch] || 0}</b><span>Wins</span></div>
            <div><b>${poles[ch] || 0}</b><span>Poles</span></div>
            <div><b>${ptsOf(ch)}</b><span>Points</span></div>
            <div><b>+${ptsOf(ch) - ptsOf(L.driverStandings[1][0])}</b><span>Lead</span></div>
          </div>
          ${L.calendar[lastRound] ? `<a class="champ-next" href="#calendar">Next: Round ${lastRound + 1} · ${esc(L.calendar[lastRound].name)} →</a>` : `<a class="champ-next" href="#calendar/2027">Season complete · See the 2027 calendar →</a>`}
        </div>
        <img class="champ-img" src="img/hero-norris.webp" alt="${esc(full(ch))}">
      </section>
      ${newsHub()}
      <div class="section-title" style="margin-top:40px"><h2>Standings</h2><a href="#standings">Full standings →</a></div>
      <div class="grid2">
        <div class="st-home"><div class="st-ph"><span>Drivers</span><a href="#standings">View all →</a></div>${stDrivers(10, true)}</div>
        <div class="st-home"><div class="st-ph"><span>Teams</span><a href="#standings">View all →</a></div>${stTeams(11)}</div>
      </div>
      ${galleryRow()}`;
    },

    standings() {
      return `<div class="tabs st-tabs"><button class="on" data-t="d">Drivers</button><button data-t="t">Teams</button></div>
      <div id="tabd"><h1 class="st-h">${L.season} Drivers' Standings</h1><p class="st-sub">After ${esc(L.updatedAfter)}</p>${stDrivers()}</div>
      <div id="tabt" hidden><h1 class="st-h">${L.season} Teams' Standings</h1><p class="st-sub">After ${esc(L.updatedAfter)}</p>${stTeams()}</div>`;
    },

    results(param) {
      const done = L.calendar.filter(r => r.winner || L.results[r.round]);
      const sel = Number(param) || lastRound;
      const r = L.calendar.find(x => x.round === sel);
      const res = L.results[sel];
      let body;
      if (res) {
        const hasRace = res.race.length > 0;
        body = `<div class="tabs">${hasRace ? '<button class="on" data-t="race">Race</button><button data-t="quali">Qualifying</button>' : '<button class="on" data-t="quali">Qualifying</button>'}</div>
        <div id="tabrace"${hasRace ? "" : " hidden"}><div class="card"><table><thead><tr><th>Pos</th><th>Driver</th><th class="r">Pts</th></tr></thead><tbody>
          ${res.race.map(([k, p], i) => `<tr><td class="pos">${i + 1}</td><td>${drvCell(k)}</td><td class="pts">${p}</td></tr>`).join("")}
        </tbody></table></div>${res.fastestLap ? `<p style="color:var(--muted);margin-top:10px">Fastest lap: <b style="color:#c77dff">${esc(full(res.fastestLap.driver))}</b> — ${esc(res.fastestLap.time)}</p>` : ""}</div>
        <div id="tabquali"${hasRace ? " hidden" : ""}><div class="card"><table><thead><tr><th>Pos</th><th>Driver</th>${res.qualiTimes ? '<th class="r">Time / Gap</th>' : ""}</tr></thead><tbody>
          ${res.qualifying.map((k, i) => `<tr><td class="pos">${i + 1}</td><td>${drvCell(k)}</td>${res.qualiTimes ? `<td class="pts">${esc(res.qualiTimes[i])}</td>` : ""}</tr>`).join("")}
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

    calendar(param) {
      if (param === "2027") return calendar27();
      const next = L.calendar.find(r => !r.winner);
      const code = k => D(k).last.normalize("NFD").replace(/[\u0300-\u036f]/g, "").slice(0, 3).toUpperCase();
      const ord = ["1ST", "2ND", "3RD"];
      const slot = (k, label, sub) => { const t = T(D(k).team); return `
        <div class="rc-slot" style="--tc:${t.color}">
          <span class="rc-pos">${label}</span>
          <span class="rc-av" style="background-image:url('img/drivers/heads/${k}.webp')"></span>
          <span class="rc-who"><b>${code(k)}</b><i>${esc(sub)}</i></span>
        </div>`; };
      const card = r => {
        const done = !!r.winner, isNext = next && next.round === r.round;
        const res = L.results[r.round];
        let strip;
        if (res && !res.race.length) strip = slot(r.pole, "POLE", T(D(r.pole).team).name) + `<div class="rc-slot rc-tbd">Race on Sunday</div>`;
        else if (res) strip = res.race.slice(0, 3).map((x, i) => slot(x[0], ord[i], `${x[1]} PTS`)).join("");
        else if (done) strip = slot(r.winner, "WIN", T(D(r.winner).team).name) + slot(r.pole, "POLE", T(D(r.pole).team).name);
        else strip = `<div class="rc-slot rc-tbd">${isNext ? "Lights out soon · season finale" : "Coming up"}</div>`;
        return `<article class="rc ${done ? "rc-done" : ""} ${isNext ? "rc-next" : ""}" ${res ? `data-go="#results/${r.round}"` : ""}>
          <div class="rc-top"><span class="rc-round">Round ${r.round}</span>
            <span class="rc-pill">${isNext ? "Up next" : done ? "&#9873; Finished" : "Upcoming"}</span></div>
          <h3 class="rc-title">${r.iso ? `<img class="rc-flag" src="https://flagcdn.com/w80/${r.iso}.png" alt="">` : `<span>${r.flag || ""}</span>`}${esc(r.name)}</h3>
          <div class="rc-circ">${esc(r.circuit)}${r.note ? ` · <span class="rc-note">${esc(r.note)}</span>` : ""}</div>
          <div class="rc-strip">${strip}</div>
        </article>`;
      };
      const cx = c => `<article class="rc rc-cx">
          <div class="rc-top"><span class="rc-round">Cancelled</span><span class="rc-pill">&#10005; Cancelled</span></div>
          <h3 class="rc-title"><img class="rc-flag" src="https://flagcdn.com/w80/${c.iso}.png" alt="">${esc(c.name)}</h3>
          <div class="rc-circ">${esc(c.circuit)}</div>
          <div class="rc-strip"><div class="rc-slot rc-tbd">Race cancelled</div></div>
        </article>`;
      const doneCount = L.calendar.filter(r => r.winner).length;
      return `<section class="cal-banner"><div class="cal-inner">
          ${yearMenu(L.season)}
          <h1>${L.season} Formula One World Championship Race Calendar</h1>
          <div class="cal-prog"><span>${doneCount} of ${L.calendar.length} rounds completed</span><div class="rc-progress"><span style="width:${doneCount / L.calendar.length * 100}%"></span></div></div>
        </div></section>
      <div class="rc-grid">${L.calendar.map(r => (L.cancelled || []).filter(c => c.before === r.round).map(cx).join("") + card(r)).join("")}</div>`;
    },

    story(param) {
      const i = Number(param), n = L.news[i];
      if (!n) return `<p class="empty">Story not found. <a href="#news">Back to news</a></p>`;
      const paras = (window.STORIES || {})[n.title] || [n.body || ""];
      const more = L.news.filter((x, j) => j !== i).slice(0, 4);
      return `<article class="story">
        <a class="story-back" href="#news">← All news</a>
        <span class="nh-tag">${esc(n.tag)}</span>
        <h1 class="story-title">${esc(n.title)}</h1>
        <div class="story-meta">${L.season} season · After Round ${n.round}</div>
        ${n.img ? `<img class="story-img" src="${n.img}" alt="">` : ""}${(n.extra || []).map(x => `<img class="story-img" src="${x}" alt="" loading="lazy">`).join("")}
        <div class="story-body">${paras.filter(Boolean).map(p => `<p>${esc(p)}</p>`).join("")}</div>
      </article>
      <div class="section-title" style="margin-top:40px"><h2>More stories</h2><a href="#news">View all →</a></div>
      <div class="nh-grid story-more">${more.map(m => `<a class="nh-card" href="#story/${L.news.indexOf(m)}">${m.img ? `<div class="nh-img" style="background-image:url('${m.img}')"></div>` : `<div class="nh-img nh-noimg"><span>${esc(m.tag)}</span></div>`}<h4>${esc(m.title)}</h4></a>`).join("")}</div>`;
    },

    news() {
      return `<div class="page-head"><h1>News</h1><p>Every breaking story from the ${L.season} season</p></div>${newsList()}`;
    },

    drivers(param) {
      const ISO = { GBR:"gb", AUS:"au", MON:"mc", ITA:"it", NED:"nl", NZL:"nz", ESP:"es", THA:"th", FRA:"fr", ARG:"ar", GER:"de", BRA:"br", USA:"us", CAN:"ca", MEX:"mx", FIN:"fi", SWE:"se", COL:"co" };
      const helmet = `<svg class="dc-ph" viewBox="0 0 200 220" aria-hidden="true"><path d="M100 18c-46 0-78 34-78 82 0 30 10 52 24 66h108c16-12 30-34 30-60 0-50-36-88-84-88z" fill="currentColor"/><path d="M40 92c20-8 52-12 86-10 18 1 34 6 44 12v26c-22-6-52-9-86-7-18 1-34 4-44 8z" fill="rgba(0,0,0,.35)"/><path d="M30 190c18-14 44-20 70-20s52 6 70 20v30H30z" fill="currentColor"/></svg>`;
      const card = (k, d, teamKey, title, extra, photo) => { const t = T(teamKey), iso = ISO[d.nat]; return `
        <div class="dc" style="--tc:${t.color}"${title ? ` title="${title}"` : ""}>
          <div class="dc-txt">
            <div class="dc-first">${esc(d.first)}</div>
            <div class="dc-last">${esc(d.last)}${extra || ""}</div>
            <div class="dc-team">${esc(t.name)}</div>
            <div class="dc-num">${d.rookieBadge ? '<span class="dc-rookie">Rookie</span>' : d.num != null ? d.num : ""}</div>
          </div>
          ${photo ? `<img class="dc-img" data-k="${k}" src="${esc(photo)}" alt="${esc(d.first + " " + d.last)}" loading="lazy" onerror="this.remove()">` : ""}${helmet}
          ${iso ? `<img class="dc-flag" src="https://flagcdn.com/w80/${iso}.png" alt="${esc(d.nat)}" loading="lazy">` : ""}
        </div>`; };
      if (param === "2027") {
        const list = [];
        L.grid2027.forEach(g => g.drivers.forEach(k => { if (k !== "TBC") list.push([k, g.team]); }));
        const rookies = list.filter(([k]) => (L.drivers27[k] || {}).rookie).length;
        return `<div class="page-head dr-head"><div><h1>Drivers</h1><p>${list.length} drivers on the ${L.season + 1} grid · ${rookies} rookies · ordered by team</p></div>${yearMenu(2027, "drivers")}</div>
        <div class="dgrid">${list.map(([k, team]) => {
          const base = D(k) || L.drivers27[k];
          const d = Object.assign({}, base, { num: D(k) ? D(k).num : null });
          const photo = (L.card27 || {})[k] || (D(k) ? (D(k).photo || "img/drivers/" + k + ".webp") : null);
          const moved = D(k) && D(k).team !== team ? " · new team" : "";
          d.rookieBadge = !!(L.drivers27[k] || {}).rookie;
          return card(k, d, team, d.rookieBadge ? "Rookie" : esc(T(team).name) + moved, "", photo);
        }).join("")}</div>`;
      }
      const order = L.driverStandings.map(r => r[0]);
      return `<div class="page-head dr-head"><div><h1>Drivers</h1><p>${order.length} drivers raced in ${L.season} · ordered by championship position</p></div>${yearMenu(2026, "drivers")}</div>
      <div class="dgrid">${order.map(k => { const d = D(k);
        return card(k, d, d.team, `P${posOf(k)} · ${ptsOf(k)} pts · ${wins[k] || 0} wins · ${poles[k] || 0} poles`, L.champions.driver === k ? " ♛" : "", d.photo || "img/drivers/" + k + ".webp"); }).join("")}</div>`;
    },

    grid2027() {
      return `<div class="page-head"><h1>2027 Grid</h1><p>Driver line-up for next season · Alpine becomes Renault, Racing Bulls becomes Lamborghini</p></div>
      <img class="lu-img" src="img/lineup-2027-v11.webp" alt="2027 driver line-up">`;
    }
  };

  function render() {
    const [route, param] = (location.hash.slice(1) || "home").split("/");
    const page = pages[route] ? route : "home";
    $app.innerHTML = pages[page](param);
    document.querySelectorAll(".nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + (page === "story" ? "news" : page)));
    document.querySelector(".nav").classList.remove("open");
    $app.querySelectorAll("[data-go]").forEach(el => el.addEventListener("click", () => location.hash = el.dataset.go));
    $app.querySelectorAll(".tabs button[data-t]").forEach(b => b.addEventListener("click", () => {
      const group = b.parentElement;
      group.querySelectorAll("button").forEach(x => { x.classList.toggle("on", x === b); const p = document.getElementById("tab" + x.dataset.t); if (p) p.hidden = x !== b; });
    }));
    $app.querySelectorAll("[data-gal]").forEach(b => b.addEventListener("click", () => { const g = $app.querySelector(".gal"); g.scrollBy({ left: Number(b.dataset.gal) * g.clientWidth * .8, behavior: "smooth" }); }));
    window.scrollTo(0, 0);
  }
  document.querySelector(".menu-btn").addEventListener("click", () => document.querySelector(".nav").classList.toggle("open"));
  window.addEventListener("hashchange", render);
  render();
})();
