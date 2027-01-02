(() => {
  const L26 = window.LEAGUE, L27 = window.LEAGUE27;
  const CUR = L27.season;                       // current season
  const SHARED = { news: L26.news, gallery: L26.gallery, grid2027: L26.grid2027 };
  const SEASONS = { 2026: L26, 2027: Object.assign(L27, SHARED) };
  let L = SEASONS[CUR];
  const $app = document.getElementById("app");
  document.getElementById("updated").textContent = `${CUR} season · ${L27.updatedAfter}`;
  const started27 = L27.calendar.some(r => r.winner);
  const cta = document.querySelector(".util-cta");
  if (cta) cta.innerHTML = started27 ? `Updated after <b>${L27.updatedAfter}</b>` : `<b>Pre-season</b> · Round 1 ${L27.calendar[0].name}, ${L27.calendar[0].date}`;
  const us = document.getElementById("useason"); if (us) us.textContent = CUR + " season";

  const T = k => L.teams[k] || { name: k, color: "#666", ink: "#fff" };
  const D = k => L.drivers[k];
  const full = k => `${D(k).first} ${D(k).last}`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let lastRound = 0, wins = {}, poles = {};
  const Y = () => L.season === CUR ? "" : "/" + L.season;   // hash suffix for the archive season
  const head = k => D(k).head || `img/drivers/heads/${k}.webp`;
  function useSeason(y) {
    L = SEASONS[y] || SEASONS[CUR];
    const done = L.calendar.filter(r => r.winner).map(r => r.round);
    lastRound = done.length ? Math.max(...done) : 0;
    wins = {}; poles = {};
    L.calendar.forEach(r => { if (r.winner) wins[r.winner] = (wins[r.winner] || 0) + 1; if (r.pole) poles[r.pole] = (poles[r.pole] || 0) + 1; });
  }
  const isChamp = k => L.champions.driver === k;

  const drvCell = (k, teamOverride) => {
    const d = D(k), t = T(teamOverride || d.team);
    return `<div class="drv"><span class="bar" style="background:${t.color}"></span>
      <div><div><b>${esc(d.first)}</b> <span class="last">${esc(d.last)}</span>${L.champions.driver === k ? ' <span class="crown">♛</span>' : ""}</div>
      <div class="team">${esc(t.name)}</div></div></div>`;
  };
  const mv = m => m > 0 ? `<span class="mv up">▲${m}</span>` : m < 0 ? `<span class="mv down">▼${-m}</span>` : `<span class="mv same">–</span>`;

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
        <td><span class="st-who"><span class="st-av" style="--tc:${T(d.team).color};background-image:url('${head(k)}')"></span>${esc(d.first)} ${esc(d.last)}${L.champions.driver === k ? ' <span class="st-crown">♛</span>' : ""}</span></td>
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
      <div class="cal-ymenu">${Object.keys(SEASONS).map(y => `<a href="#${base}${y == CUR ? "" : "/" + y}"${cur == y ? ' class="on"' : ""}>${y}</a>`).join("")}</div></details>`;
  }
  const newsList = n => `<div class="news">${L.news.slice(0, n || 999).map(x => `
    <a class="news-item" href="#story/${L.news.indexOf(x)}">${x.img ? `<span class="news-img" style="background-image:url('${x.img}')"></span>` : ""}<span class="tag ${x.tag === "2027" ? "t2027" : x.tag}">${esc(x.tag)}</span>
    <div><h3>${esc(x.title)}</h3>${x.body ? `<p>${esc(x.body)}</p>` : ""}</div>
    <span class="when">${x.round ? "After R" + x.round : (x.season || "") + " pre-season"}</span></a>`).join("")}</div>`;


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

  const ISO = { GBR:"gb", AUS:"au", MON:"mc", ITA:"it", NED:"nl", NZL:"nz", ESP:"es", THA:"th", FRA:"fr", ARG:"ar", GER:"de", BRA:"br", USA:"us", CAN:"ca", MEX:"mx", FIN:"fi", SWE:"se", COL:"co" };
  const flag = iso => `<img class="rc-flag" src="https://flagcdn.com/w80/${iso}.png" alt="">`;
  const trophy = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v2h3v3a5 5 0 0 1-4.6 5A5 5 0 0 1 13 15.9V18h3v3H8v-3h3v-2.1A5 5 0 0 1 8.6 13 5 5 0 0 1 4 8V5h3zm0 4H6v1a3 3 0 0 0 1.4 2.5A7 7 0 0 1 7 8zm10 0v1a7 7 0 0 1-.4 2.5A3 3 0 0 0 18 8V7z"/></svg>`;
  const headWithMenu = (title, sub, base) => `<div class="page-head dr-head"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}</div>${yearMenu(L.season, base)}</div>`;

  function heroFinished() {   // a completed season: champion hero
    const ch = L.champions.driver;
    return `<section class="champ" style="--tc:${T(D(ch).team).color}">
        <div class="champ-num">${D(ch).num != null ? D(ch).num : ""}</div>
        <div class="champ-txt">
          <div class="champ-badge">${trophy}${L.season} World Champion</div>
          <h1><span class="f">${esc(D(ch).first)}</span><span class="l">${esc(D(ch).last)}</span></h1>
          <div class="champ-sub">${esc(T(D(ch).team).name)} · Back-to-back champion · Clinched ${esc(L.champions.clinched)}</div>
          <p>${esc(full(ch))} is a back-to-back World Champion, ending the season with victory in Abu Dhabi, and ${esc(T(L.champions.constructor).name)} are Constructors' Champions.</p>
          <div class="champ-stats">
            <div><b>${wins[ch] || 0}</b><span>Wins</span></div>
            <div><b>${poles[ch] || 0}</b><span>Poles</span></div>
            <div><b>${ptsOf(ch)}</b><span>Points</span></div>
            <div><b>+${ptsOf(ch) - ptsOf(L.driverStandings[1][0])}</b><span>Margin</span></div>
          </div>
          <a class="champ-next" href="#calendar">See the ${CUR} calendar →</a>
        </div>
        <img class="champ-img" src="img/hero-norris.webp" alt="${esc(full(ch))}">
      </section>`;
  }
  function heroLive() {       // current season: leader (or defending champion before round 1)
    const next = L.calendar.find(r => !r.winner);
    const started = lastRound > 0;
    const k = started ? L.driverStandings[0][0] : L.champions.defending.driver;
    const d = D(k), t = T(d.team);
    const rookies = Object.values(L.drivers).filter(x => x.rookie).length;
    const badge = started ? `Championship leader · after Round ${lastRound}` : `Defending World Champion`;
    const sub = started ? `${esc(t.name)} · ${ptsOf(k)} points` : `${esc(t.name)} · Chasing a third straight title`;
    const p = started
      ? `${esc(full(k))} leads the ${L.season} championship after ${lastRound} of ${L.calendar.length} rounds.`
      : `The ${L.season} season starts in ${esc(next.name)} on ${esc(next.date)}. Eleven teams, ${Object.keys(L.drivers).length} drivers, ${rookies} rookies, and two new names on the grid: Renault and Lamborghini.`;
    const stats = started
      ? `<div><b>${wins[k] || 0}</b><span>Wins</span></div><div><b>${poles[k] || 0}</b><span>Poles</span></div><div><b>${ptsOf(k)}</b><span>Points</span></div><div><b>+${ptsOf(k) - ptsOf(L.driverStandings[1][0])}</b><span>Lead</span></div>`
      : `<div><b>${L.calendar.length}</b><span>Rounds</span></div>${L.calendar.some(r => r.sprint) ? `<div><b>${L.calendar.filter(r => r.sprint).length}</b><span>Sprints</span></div>` : `<div><b>${Object.keys(L.teams).length}</b><span>Teams</span></div>`}<div><b>${Object.keys(L.drivers).length}</b><span>Drivers</span></div><div><b>${rookies}</b><span>Rookies</span></div>`;
    const img = k === "norris" ? "img/hero-norris.webp" : d.photo;
    return `<section class="champ" style="--tc:${t.color}">
        <div class="champ-num">${d.num != null ? d.num : ""}</div>
        <div class="champ-txt">
          <div class="champ-badge">${trophy}${badge}</div>
          <h1><span class="f">${esc(d.first)}</span><span class="l">${esc(d.last)}</span></h1>
          <div class="champ-sub">${sub}</div>
          <p>${p}</p>
          <div class="champ-stats">${stats}</div>
          ${next ? `<a class="champ-next" href="#calendar">Next: Round ${next.round} · ${esc(next.name)}${next.date ? " · " + esc(next.date) : ""} →</a>` : ""}
        </div>
        <img class="champ-img" src="${img}" alt="${esc(full(k))}">
      </section>`;
  }

  const pages = {
    home() {
      return `${L.champions.driver ? heroFinished() : heroLive()}
      ${newsHub()}
      <div class="section-title" style="margin-top:40px"><h2>${L.season} Standings</h2><a href="#standings">Full standings →</a></div>
      <div class="grid2">
        <div class="st-home"><div class="st-ph"><span>Drivers</span><a href="#standings">View all →</a></div>${stDrivers(10, true)}</div>
        <div class="st-home"><div class="st-ph"><span>Teams</span><a href="#standings">View all →</a></div>${stTeams(11)}</div>
      </div>
      ${galleryRow()}`;
    },

    standings() {
      const after = lastRound ? `After ${esc(L.updatedAfter)}` : `Before Round 1 · ${esc(L.calendar[0].name)}, ${esc(L.calendar[0].date)}`;
      return `<div class="st-top"><div class="tabs st-tabs"><button class="on" data-t="d">Drivers</button><button data-t="t">Teams</button></div>${yearMenu(L.season, "standings")}</div>
      <div id="tabd"><h1 class="st-h">${L.season} Drivers' Standings</h1><p class="st-sub">${after}</p>${stDrivers()}</div>
      <div id="tabt" hidden><h1 class="st-h">${L.season} Teams' Standings</h1><p class="st-sub">${after}</p>${stTeams()}</div>`;
    },

    results(param) {
      const done = L.calendar.filter(r => r.winner || L.results[r.round]);
      if (!done.length) {
        const n = L.calendar[0];
        return `${headWithMenu("Results", `${L.season} season`, "results")}
        <p class="empty">No results yet. The ${L.season} season starts with Round 1 in ${esc(n.name)} (${esc(n.circuit)}, ${esc(n.date)}). Results from last season are under <a href="#results/${L.season - 1}">${L.season - 1}</a>.</p>`;
      }
      const sel = Number(param) || Math.max(...done.map(r => r.round));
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
        <p class="empty">Full classification not on file for this round.</p>`;
      }
      return `${headWithMenu(`Round ${sel} · ${esc(r.name)}`, `${L.season} · ${esc(r.circuit)}`, "results")}
      <div class="tabs">${done.map(x => `<button class="${x.round === sel ? "on" : ""}" data-go="#results/${x.round}${Y()}">R${x.round}</button>`).join("")}</div>
      ${body}`;
    },

    calendar() {
      const next = L.calendar.find(r => !r.winner);
      const code = k => D(k).last.normalize("NFD").replace(/[̀-ͯ]/g, "").slice(0, 3).toUpperCase();
      const ord = ["1ST", "2ND", "3RD"];
      const slot = (k, label, sub) => { const t = T(D(k).team); return `
        <div class="rc-slot" style="--tc:${t.color}">
          <span class="rc-pos">${label}</span>
          <span class="rc-av" style="background-image:url('${head(k)}')"></span>
          <span class="rc-who"><b>${code(k)}</b><i>${esc(sub)}</i></span>
        </div>`; };
      const card = r => {
        const done = !!r.winner, isNext = next && next.round === r.round;
        const res = L.results[r.round];
        const last = r.round === L.calendar.length;
        let strip;
        if (res && !res.race.length) strip = slot(r.pole, "POLE", T(D(r.pole).team).name) + `<div class="rc-slot rc-tbd">Race on Sunday</div>`;
        else if (res) strip = res.race.slice(0, 3).map((x, i) => slot(x[0], ord[i], `${x[1]} PTS`)).join("");
        else if (done) strip = slot(r.winner, "WIN", T(D(r.winner).team).name) + slot(r.pole, "POLE", T(D(r.pole).team).name);
        else strip = `<div class="rc-slot rc-tbd">${r.sprint ? '<span class="rc-sprint">Sprint weekend</span>' : isNext ? (r.round === 1 ? "Season opener" : last ? "Season finale" : "Next race") : "Grand Prix weekend"}</div>`;
        return `<article class="rc ${done ? "rc-done" : ""} ${isNext ? "rc-next" : ""}" ${res ? `data-go="#results/${r.round}${Y()}"` : ""}>
          <div class="rc-top"><span class="rc-round">Round ${r.round}</span>
            <span class="rc-pill">${isNext ? "Up next" + (r.date ? " · " + esc(r.date) : "") : done ? "&#9873; Finished" : r.date ? esc(r.date) : "Upcoming"}</span></div>
          <h3 class="rc-title">${r.iso ? flag(r.iso) : `<span>${r.flag || ""}</span>`}${esc(r.name)}</h3>
          <div class="rc-circ">${esc(r.circuit)}${r.note ? ` · <span class="rc-note">${esc(r.note)}</span>` : ""}</div>
          <div class="rc-strip">${strip}</div>
        </article>`;
      };
      const cx = c => `<article class="rc rc-cx">
          <div class="rc-top"><span class="rc-round">Cancelled</span><span class="rc-pill">&#10005; Cancelled</span></div>
          <h3 class="rc-title">${flag(c.iso)}${esc(c.name)}</h3>
          <div class="rc-circ">${esc(c.circuit)}</div>
          <div class="rc-strip"><div class="rc-slot rc-tbd">Race cancelled</div></div>
        </article>`;
      const testingStory = L.season === 2027 && L.news.find(n => n.title === "Leclerc tops 2027 pre-season testing at Albert Park");
      const testingCard = testingStory ? `<article class="rc rc-done" data-go="#story/${sid(testingStory)}">
          <div class="rc-top"><span class="rc-round">Pre-season</span><span class="rc-pill">&#9873; Finished</span></div>
          <h3 class="rc-title">${flag("au")}Testing</h3>
          <div class="rc-circ">Albert Park · Australia</div>
          <div class="rc-strip">${slot("leclerc", "1ST", "1:21.775")}${slot("norris", "2ND", "+0.058")}${slot("hadjar", "3RD", "+0.581")}</div>
        </article>` : "";
      const doneCount = L.calendar.filter(r => r.winner).length;
      const C = L.calendar;
      const ns = C.filter(r => r.sprint).length;
      const extra = C[0].date ? `${ns ? ` · ${ns} sprints` : " · no sprints"} · ${C[0].date} – ${C[C.length - 1].date}` : "";
      return `<section class="cal-banner"><div class="cal-inner">
          ${yearMenu(L.season)}
          <h1>${L.season} Formula One World Championship Race Calendar</h1>
          <div class="cal-prog"><span>${doneCount} of ${C.length} rounds completed${extra}</span><div class="rc-progress"><span style="width:${doneCount / C.length * 100}%"></span></div></div>
        </div></section>
      <div class="rc-grid">${testingCard}${C.map(r => (L.cancelled || []).filter(c => c.before === r.round).map(cx).join("") + card(r)).join("")}</div>`;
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
        <div class="story-meta">${n.season || 2026} season · ${n.season && n.season !== 2026 ? (n.round ? "After Round " + n.round : "Pre-season") : "After Round " + n.round}</div>
        ${n.img ? `<img class="story-img" src="${n.img}" alt="">` : ""}${(n.extra || []).map(x => `<img class="story-img" src="${x}" alt="" loading="lazy">`).join("")}
        <div class="story-body">${paras.filter(Boolean).map(p => `<p>${esc(p)}</p>`).join("")}</div>
      </article>
      <div class="section-title" style="margin-top:40px"><h2>More stories</h2><a href="#news">View all →</a></div>
      <div class="nh-grid story-more">${more.map(m => `<a class="nh-card" href="#story/${L.news.indexOf(m)}">${m.img ? `<div class="nh-img" style="background-image:url('${m.img}')"></div>` : `<div class="nh-img nh-noimg"><span>${esc(m.tag)}</span></div>`}<h4>${esc(m.title)}</h4></a>`).join("")}</div>`;
    },

    news() {
      return `<div class="page-head"><h1>News</h1><p>Every breaking story from the league</p></div>${newsList()}`;
    },

    social() {
      const S = window.SOCIAL || { accounts: {}, posts: [] }, LL = SEASONS[CUR];
      const done = LL.calendar.filter(r => LL.results[r.round]).map(r => r.round);
      const last = done.length ? Math.max(...done) : 0;
      const MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
      const rng = seed => { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0; const f = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; for (let i = 0; i < 8; i++) f(); return f; };
      const pick = (r, arr) => { r.used = r.used || new Set(); const free = arr.filter(x => !r.used.has(x)); const s = (free.length ? free : arr)[Math.floor(r() * (free.length || arr.length))]; r.used.add(s); return s; };
      const raceDay = c => { const m = String(c.date).match(/(\d+)\s*([A-Z][a-z]{2})\s*$/); return m ? new Date(CUR, MON[m[2]], +m[1], 18, 0) : new Date(CUR, 0, 1); };
      const tag = c => "#" + String(c.name).replace(/[^A-Za-z]/g, "") + "GP";
      const posts = [];
      // Auto driver posts after every Grand Prix
      done.forEach(rd => {
        const c = LL.calendar.find(x => x.round === rd), res = LL.results[rd], race = res.race.map(x => x[0]);
        const grid = res.qualifying || [], gp = k => grid.indexOf(k) + 1, fp = k => race.indexOf(k) + 1;
        const before = {}; done.filter(x => x < rd).forEach(x => LL.results[x].race.forEach(([k, p]) => before[k] = (before[k] || 0) + p));
        const r = rng("paddock26 round " + rd * 7919), base = raceDay(c), ht = `#F125 ${tag(c)}`, where = c.circuit || c.name;
        const seen = new Set(), dnf = res.dnf || [];
        const add = (k, text, mins) => D(k) && !seen.has(k) && seen.add(k) && posts.push({ author: k, text: text + "\n\n" + ht, t: new Date(base.getTime() + mins * 60000), likes: Math.round(20000 + r() * 90000), reposts: Math.round(800 + r() * 9000), auto: true, round: rd });
        const [w, p2, p3] = race;
        add(w, pick(r, [
          `WHAT A DAY!! 🏆 Winning in ${c.name} feels unreal. Massive thanks to everyone at the team, we did it together.`,
          `P1 in ${c.name} 🏆 Couldn't be prouder of this team. Let's keep this going!`,
          `${c.name} winner 🏆 Sometimes everything just clicks. Thank you team, thank you fans!`,
          `Top step in ${c.name}! 🏆🍾 One of the best days of my career.`]), 35 + Math.round(r() * 60));
        if (p2) add(p2, pick(r, [`P2 in ${c.name} 🥈 Strong race, great points. We keep pushing.`, `Podium! 🥈 Really happy with P2 today. The car felt great.`, `Second place and a trophy to take home 🥈 Good job team!`]), 80 + Math.round(r() * 60));
        if (p3) add(p3, pick(r, [`Back on the podium 🥉 ${gp(p3) > 3 ? `From P${gp(p3)} to P3, ` : ""}great work from everyone today.`, `P3 🥉 Happy with that. Points on the board and a podium to celebrate.`, `Podium in ${c.name}! 🥉 Thanks team.`]), 100 + Math.round(r() * 60));
        if (grid[0] && grid[0] !== w && fp(grid[0]) > 3) add(grid[0], pick(r, [`Pole yesterday, P${fp(grid[0])} today. Not the Sunday we wanted. We'll learn from it and come back stronger.`, `Tough one. We had the pace on Saturday but it didn't come together today. On to the next one.`]), 140);
        let gainer = null, gain = 4;
        race.slice(3, 10).forEach(k => { const g = gp(k) - fp(k); if (gp(k) && g > gain) { gain = g; gainer = k; } });
        if (gainer) add(gainer, pick(r, [`P${gp(gainer)} ➡️ P${fp(gainer)}. Love a comeback drive! 💪`, `+${gain} places today 💪 Great strategy and a really fun race.`, `Started P${gp(gainer)}, finished P${fp(gainer)}. That's how you do it 😎`]), 120);
        res.race.forEach(([k, p]) => { if (p > 0 && !before[k] && rd > 1 && k !== w && k !== p2 && k !== p3) add(k, pick(r, [`FIRST POINTS OF THE SEASON! 🙌 Been waiting for this one. Thanks team!`, `Finally on the board this year 🙌 P${fp(k)} in ${c.name}. Much more to come.`, `P${fp(k)} and my first points of 2027 ✅ Big thanks to the whole team.`, `Points! 🙌 P${fp(k)} today. That one's for everyone back at the factory.`]), 160 + Math.round(r() * 40)); });
        dnf.forEach(k => add(k, pick(r, [`DNF. Not how we wanted ${c.name} to go. Nothing more to say today.`, `Out of the race in ${c.name}. Frustrating. We need to sort things out, fast.`, `Early end to the day. Gutted for the team.`]), 190));
        race.forEach(k => { if (!dnf.includes(k) && gp(k) && gp(k) <= 6 && fp(k) >= 15 && k !== grid[0]) add(k, pick(r, [`Not our day. Started P${gp(k)} and finished P${fp(k)}. Head down, we go again.`, `Difficult race in ${c.name}. P${fp(k)} isn't where we belong. We'll look at what went wrong 💪`, `That one hurts. Sorry team, we'll bounce back.`]), 200 + Math.round(r() * 60)); });
        if (res.fastestLap && D(res.fastestLap.driver)) add(res.fastestLap.driver, `Fastest lap in ${c.name} ⏱️ ${res.fastestLap.time}. Small win on a busy day!`, 90);
      });
      // Hand-written posts (Paddock Insider etc.)
      S.posts.filter(p => p.showAfter <= last).forEach(p => posts.push(Object.assign({}, p, { t: new Date(p.date) })));
      posts.sort((a, b) => b.t - a.t);
      const fmt = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + "K" : String(n);
      const when = d => d.toLocaleString("en-GB", { hour: "2-digit", minute: "2-digit" }) + " · " + d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
      const body = s => esc(s).replace(/(#\w+|@\w+)/g, '<span class="so-tag">$1</span>').replace(/\n/g, "<br>");
      const card = p => {
        let av, name, sub;
        if (S.accounts[p.author]) { const a = S.accounts[p.author]; av = a.img ? `<span class="so-av so-av-logo" style="background:${a.color}"><img src="${esc(a.img)}" alt=""></span>` : `<span class="so-av so-av-txt" style="background:${a.color}">${esc(a.avatar)}</span>`; name = a.name; sub = "@" + a.handle; }
        else { const d = L27.drivers[p.author], t = L27.teams[d.team] || {}; av = `<span class="so-av" style="--tc:${t.color || "#666"}"><img src="${esc(d.head || "img/drivers/heads/" + p.author + ".webp")}" alt="" onerror="this.remove()"></span>`; name = d.first + " " + d.last; sub = t.name || ""; }
        return `<article class="so-card${p.author === "insider" ? " so-insider" : ""}">${av}<div class="so-main">
          <div class="so-head"><b>${esc(name)}</b><span class="so-tick">✓</span><span class="so-sub">${esc(sub)}</span></div>
          <p class="so-text">${body(p.text)}</p>
          <div class="so-foot"><span>${when(p.t)}</span><span>🔁 ${fmt(p.reposts || 0)}</span><span>♥ ${fmt(p.likes || 0)}</span></div></div></article>`;
      };
      return `<div class="page-head"><h1>Social</h1><p>What the paddock is saying · posts from inside our ${CUR} F1 25 save (fan fiction)</p></div>
      ${posts.length ? `<div class="so-feed">${posts.map(card).join("")}</div>` : `<p class="empty">No posts yet. The feed fills up after Round 1.</p>`}`;
    },

    drivers() {
      const helmet = `<svg class="dc-ph" viewBox="0 0 200 220" aria-hidden="true"><path d="M100 18c-46 0-78 34-78 82 0 30 10 52 24 66h108c16-12 30-34 30-60 0-50-36-88-84-88z" fill="currentColor"/><path d="M40 92c20-8 52-12 86-10 18 1 34 6 44 12v26c-22-6-52-9-86-7-18 1-34 4-44 8z" fill="rgba(0,0,0,.35)"/><path d="M30 190c18-14 44-20 70-20s52 6 70 20v30H30z" fill="currentColor"/></svg>`;
      const order = L.driverStandings.map(r => r[0]);
      const rookies = order.filter(k => D(k).rookie).length;
      const sub = lastRound
        ? `${order.length} drivers · ${L.season} season · ordered by championship position`
        : `${order.length} drivers on the ${L.season} grid${rookies ? ` · ${rookies} rookies` : ""} · ordered by team`;
      return `${headWithMenu("Drivers", sub, "drivers")}
      <div class="dgrid">${order.map(k => { const d = D(k), t = T(d.team), iso = ISO[d.nat];
        const champ = isChamp(k) || (!lastRound && L.champions.defending && L.champions.defending.driver === k);
        const title = lastRound || L.champions.driver ? `P${posOf(k)} · ${ptsOf(k)} pts · ${wins[k] || 0} wins · ${poles[k] || 0} poles` : (d.rookie ? "Rookie" : t.name);
        const photo = d.photo || "img/drivers/" + k + ".webp";
        return `
        <div class="dc" style="--tc:${t.color}" title="${esc(title)}" data-go="#driver/${k}${Y()}">
          <div class="dc-txt">
            <div class="dc-first">${esc(d.first)}</div>
            <div class="dc-last">${esc(d.last)}${champ ? " ♛" : ""}</div>
            <div class="dc-team">${esc(t.name)}</div>
            <div class="dc-num">${d.num != null ? d.num : ""}${d.rookie ? ' <span class="dc-rookie">Rookie</span>' : ""}</div>
          </div>
          <img class="dc-img" data-k="${k}" src="${esc(photo)}" alt="${esc(d.first + " " + d.last)}" loading="lazy" onerror="this.remove()">${helmet}
          ${iso ? `<img class="dc-flag" src="https://flagcdn.com/w80/${iso}.png" alt="${esc(d.nat)}" loading="lazy">` : ""}
        </div>`; }).join("")}</div>`;
    },

    driver(param) {
      const k = param, d = D(k);
      if (!d) return `<p class="empty">Driver not found. <a href="#drivers">Back to drivers</a></p>`;
      const t = T(d.team), iso = ISO[d.nat];
      const NAT = { GBR:"United Kingdom", AUS:"Australia", MON:"Monaco", ITA:"Italy", NED:"Netherlands", NZL:"New Zealand", ESP:"Spain", THA:"Thailand", FRA:"France", ARG:"Argentina", GER:"Germany", BRA:"Brazil", USA:"United States", CAN:"Canada", MEX:"Mexico", FIN:"Finland", SWE:"Sweden", COL:"Colombia" };
      const ord = n => n + (["th","st","nd","rd"][(n % 100 - 20) % 10] || ["th","st","nd","rd"][n % 100] || "th");
      // per-season stats from the league data
      const seasonStats = S => {
        const st = S.driverStandings.findIndex(r => r[0] === k);
        const s = { pos: st + 1, pts: st >= 0 ? S.driverStandings[st][1] : 0, races: 0, wins: 0, poles: 0, podiums: 0, top10: 0, fl: 0, best: null, rows: [] };
        S.calendar.forEach(r => {
          const res = S.results[r.round];
          const raced = r.winner || (res && res.race.length);
          if (r.pole === k) s.poles++;
          if (r.winner === k) s.wins++;
          let pos = null, q = null;
          if (res) {
            const i = res.race.findIndex(x => x[0] === k); if (i >= 0) pos = i + 1;
            const j = (res.qualifying || []).indexOf(k); if (j >= 0) q = j + 1;
            if (res.fastestLap && res.fastestLap.driver === k) s.fl++;
          } else if (r.winner === k) pos = 1;
          if (raced && st >= 0) s.races++;
          if (pos) { if (pos <= 3) s.podiums++; if (pos <= 10) s.top10++; s.best = s.best ? Math.min(s.best, pos) : pos; }
          if (raced || q) s.rows.push({ r, pos, q, full: !!(res && res.race.length), pts: res && res.race.find(x => x[0] === k) ? res.race.find(x => x[0] === k)[1] : null });
        });
        return s;
      };
      const all = Object.values(SEASONS).filter(S => S.drivers[k] && S.driverStandings.some(r => r[0] === k)).sort((x, y) => x.season - y.season);
      const stats = all.map(S => [S, seasonStats(S)]);
      const cur = seasonStats(L);
      const sum = f => stats.reduce((n, [, s]) => n + s[f], 0);
      const titles = all.filter(S => S.champions && S.champions.driver === k).map(S => S.season);
      const bestChamp = stats.filter(([S, s]) => s.pos > 0 && S.champions && S.champions.driver).map(([, s]) => s.pos);
      const dnfs = S => S.calendar.reduce((n, r) => n + ((S.results[r.round] || {}).dnf || []).filter(x => x === k).length, 0);
      const gridPos = S => S.calendar.map(r => ((S.results[r.round] || {}).qualifying || []).indexOf(k) + 1).filter(Boolean).concat(S.calendar.filter(r => r.pole === k && !(S.results[r.round] || {}).qualifying).map(() => 1));
      const finPos = S => S.calendar.map(r => { const res = S.results[r.round]; if (res) { const i = res.race.findIndex(x => x[0] === k); return i >= 0 ? i + 1 : 0; } return r.winner === k ? 1 : 0; }).filter(Boolean);
      const bestX = arr => arr.length ? `${Math.min(...arr)} (x${arr.filter(x => x === Math.min(...arr)).length})` : "–";
      const cell = (l, v) => `<div class="dp-c"><span>${l}</span><b>${v}</b></div>`;
      const row = (l, v) => `<div class="dp-r"><span>${l}</span><b>${v}</b></div>`;
      const started = L.calendar.some(r => r.winner) || Object.keys(L.results).length;
      const photo = d.photo || `img/drivers/${k}.webp`;
      const bands = [62, 80, 48, 92, 70, 56, 86, 40, 74, 95, 60, 82, 52, 68].map((w, i) => `<i style="top:${i * 7.2}%;width:${w}%;opacity:${(.35 + (i % 4) * .15).toFixed(2)}"></i>`).join("");
      const allF = all.flatMap(S => finPos(S)), allG = all.flatMap(S => gridPos(S));
      return `<section class="dp-hero" style="--tc:${t.color}">
        <div class="dp-bands">${bands}</div>
        <div class="dp-num">${d.num != null ? d.num : ""}</div>
        <img class="dp-img" src="${esc(photo)}" alt="${esc(full(k))}" onerror="this.remove()">
        <div class="dp-txt">
          <span class="dp-bar dp-bar-top"></span>
          <div class="dp-first">${esc(d.first)}</div>
          <div class="dp-last">${esc(d.last)}</div>
          <div class="dp-meta">${iso ? `<img src="https://flagcdn.com/w40/${iso}.png" alt="">` : ""}<span>${esc(NAT[d.nat] || d.nat || "")}</span><i></i><span>${esc(t.name)}</span>${d.num != null ? `<i></i><span>${d.num}</span>` : ""}</div>
          <span class="dp-bar dp-bar-bot"></span>
        </div>
      </section>
      <div class="dp-wrap">
        <div class="dp-season">
          <h2 class="dp-h">Statistics</h2>
          <h3 class="dp-h2">${L.season} Season</h3>
          ${started ? `<div class="dp-grid">${cell("Season Position", cur.pos ? ord(cur.pos) : "–")}${cell("Season Points", cur.pts)}</div>
          <div class="dp-grid">${cell("Grand Prix Races", cur.races)}${cell("Grand Prix Points", cur.pts)}${cell("Grand Prix Wins", cur.wins)}${cell("Grand Prix Podiums", cur.podiums)}${cell("Grand Prix Poles", cur.poles)}${cell("Grand Prix Top 10s", cur.top10)}${cell("Fastest Laps", cur.fl)}${cell("DNFs", dnfs(L))}</div>
          <button class="dp-pill" id="dp-toggle">Full season results</button>
          <div class="dp-table" id="dp-table" hidden><div class="card"><table><thead><tr><th>Round</th><th>Grand Prix</th><th class="r">Grid</th><th class="r">Finish</th><th class="r">Pts</th></tr></thead><tbody>
            ${cur.rows.map(x => `<tr data-go="#results/${x.r.round}${Y()}"><td class="pos">R${x.r.round}</td><td>${esc(x.r.name)}</td><td class="pts">${x.q ? "P" + x.q : x.r.pole === k ? "P1" : "–"}</td><td class="pts">${((L.results[x.r.round] || {}).dnf || []).includes(k) ? "DNF" : x.pos ? "P" + x.pos : x.full ? "–" : x.r.winner ? "–" : "TBC"}</td><td class="pts">${x.pts != null ? x.pts : x.full ? 0 : x.r.winner === k ? 25 : "–"}</td></tr>`).join("") || `<tr><td colspan="5">No races yet</td></tr>`}
          </tbody></table></div></div>`
          : `<p class="empty">The ${L.season} season hasn't started yet. Round 1 is ${esc(L.calendar[0].name)}, ${esc(L.calendar[0].date)}.</p>`}
          <div class="dp-years">${yearMenu(L.season, "driver/" + k)}</div>
        </div>
        <aside class="dp-career">
          <h2 class="dp-h">Career Stats</h2>
          ${row("Grands Prix Entered", sum("races"))}
          ${row("Career Points", sum("pts"))}
          ${row("Highest Race Finish", bestX(allF))}
          ${row("Podiums", sum("podiums"))}
          ${row("Highest Grid Position", bestX(allG))}
          ${row("Pole Positions", sum("poles"))}
          ${row("World Championships", titles.length)}
          ${row("DNFs", all.reduce((n, S) => n + dnfs(S), 0))}
          <a class="dp-pill dp-pill-o" href="#results${Y()}">Results archive</a>
        </aside>
      </div>`;
    },

    grid2027() {
      const G = L27.grid2028 || [], filled = G.reduce((n, [, s]) => n + s.filter(Boolean).length, 0);
      const seat = k => { if (!k) return `<div class="g8-seat g8-tbd"><span class="g8-av g8-av-empty">?</span><div><b>To be decided</b><small>Seat open</small></div></div>`;
        const d = L27.drivers[k]; return `<div class="g8-seat" data-go="#driver/${k}"><span class="g8-av"><img src="${esc(d.head || "img/drivers/heads/" + k + ".webp")}" alt="" onerror="this.remove()"></span><div><b>${esc(d.first)} <span>${esc(d.last)}</span></b><small>Confirmed</small></div></div>`; };
      return `<div class="page-head"><h1>2028 Grid</h1><p>Confirmed seats for next season · ${filled} of 22 filled · teams in championship order</p></div>
      <img class="lu-img" src="img/lineup-2028.webp" alt="2028 driver line-up">
      <div class="section-title" style="margin-top:40px"><h2>2027 line-up</h2></div>
      <img class="lu-img" src="img/lineup-2027-v11.webp" alt="2027 driver line-up">`;
    }
  };

  function render() {
    const parts = (location.hash.slice(1) || "home").split("/");
    const year = parts.find(x => SEASONS[x]);
    const rest = parts.filter(x => !SEASONS[x]);
    const route = rest[0] || "home", param = rest[1];
    useSeason(year || CUR);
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
    const tg = document.getElementById("dp-toggle"); if (tg) tg.addEventListener("click", () => { const tb = document.getElementById("dp-table"); tb.hidden = !tb.hidden; tg.textContent = tb.hidden ? "Full season results" : "Hide season results"; });
    window.scrollTo(0, 0);
  }
  document.querySelector(".menu-btn").addEventListener("click", () => document.querySelector(".nav").classList.toggle("open"));
  window.addEventListener("hashchange", render);
  render();
})();
