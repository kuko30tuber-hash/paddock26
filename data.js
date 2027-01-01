// All league data lives here. Update this file after each round.
window.LEAGUE = {
  name: "PADDOCK 26",
  season: 2026,
  updatedAfter: "Round 10 — Abu Dhabi",

  teams: {
    mclaren:      { name: "McLaren",          color: "#FF8000", ink: "#111" },
    ferrari:      { name: "Ferrari",          color: "#E8002D", ink: "#fff" },
    mercedes:     { name: "Mercedes",         color: "#00D7B6", ink: "#111" },
    redbull:      { name: "Red Bull Racing",  color: "#1E2A78", ink: "#fff" },
    williams:     { name: "Williams",         color: "#1868DB", ink: "#fff" },
    alpine:       { name: "Alpine",           color: "#0093CC", ink: "#fff" },
    haas:         { name: "Haas",             color: "#D9DADC", ink: "#111" },
    audi:         { name: "Audi",             color: "#D7001D", ink: "#fff" },
    astonmartin:  { name: "Aston Martin",     color: "#006F62", ink: "#fff" },
    racingbulls:  { name: "Racing Bulls",     color: "#3554D1", ink: "#fff" },
    cadillac:     { name: "Cadillac",         color: "#9EA2A8", ink: "#111" },
    renault:      { name: "Renault F1 Team",  color: "#FFD100", ink: "#111" },
    lamborghini:  { name: "Lamborghini F1",   color: "#62D246", ink: "#111" }
  },

  drivers: {
    norris:     { num: 1, first: "Lando",     last: "Norris",     team: "mclaren",     nat: "GBR" },
    piastri:    { num: 81, first: "Oscar",     last: "Piastri",    team: "mclaren",     nat: "AUS" },
    leclerc:    { num: 16, first: "Charles",   last: "Leclerc",    team: "ferrari",     nat: "MON" },
    hamilton:   { num: 44, first: "Lewis",     last: "Hamilton",   team: "ferrari",     nat: "GBR" },
    russell:    { num: 63, first: "George",    last: "Russell",    team: "mercedes",    nat: "GBR" },
    antonelli:  { num: 12, first: "Kimi",      last: "Antonelli",  team: "mercedes",    nat: "ITA" },
    verstappen: { num: 3, first: "Max",       last: "Verstappen", team: "redbull",     nat: "NED" },
    lawson:     { num: 30, first: "Liam",      last: "Lawson",     team: "redbull",     nat: "NZL", note: "Swapped seats with Hadjar mid-season" },
    sainz:      { num: 55, first: "Carlos",    last: "Sainz",      team: "williams",    nat: "ESP" },
    albon:      { num: 23, first: "Alexander", last: "Albon",      team: "williams",    nat: "THA" },
    gasly:      { num: 10, first: "Pierre",    last: "Gasly",      team: "alpine",      nat: "FRA", note: "Leaving Alpine at season end" },
    colapinto:  { num: 43, first: "Franco",    last: "Colapinto",  team: "alpine",      nat: "ARG" },
    bearman:    { num: 87, first: "Oliver",    last: "Bearman",    team: "haas",        nat: "GBR" },
    ocon:       { num: 31, first: "Esteban",   last: "Ocon",       team: "haas",        nat: "FRA" },
    hulkenberg: { num: 27, first: "Nico",      last: "Hülkenberg", team: "audi",        nat: "GER", note: "Retiring at season end" },
    bortoleto:  { num: 5, first: "Gabriel",   last: "Bortoleto",  team: "audi",        nat: "BRA" },
    alonso:     { num: 14, first: "Fernando",  last: "Alonso",     team: "astonmartin", nat: "ESP", note: "Retiring at season end" },
    crawford:   { first: "Jak",       last: "Crawford",   team: "astonmartin", nat: "USA", note: "Replaced Stroll from Round 8" },
    stroll:     { num: 18, first: "Lance",     last: "Stroll",     team: "astonmartin", nat: "CAN", note: "Released after Round 7" },
    hadjar:     { num: 6, first: "Isack",     last: "Hadjar",     team: "racingbulls", nat: "FRA", note: "Swapped seats with Lawson mid-season" },
    lindblad:   { num: 41, first: "Arvid",     last: "Lindblad",   team: "racingbulls", nat: "GBR", note: "Misses the final two rounds" },
    marti:      { first: "Pepe",      last: "Martí",      team: "racingbulls", nat: "ESP", note: "Stood in for Verstappen (R4–R5), Racing Bulls from R9" },
    perez:      { num: 11, first: "Sergio",    last: "Pérez",      team: "cadillac",    nat: "MEX", note: "Retiring at season end" },
    bottas:     { num: 77, first: "Valtteri",  last: "Bottas",     team: "cadillac",    nat: "FIN" }
  },

  champions: { driver: "norris", constructor: "mclaren", clinched: "Round 9 — Germany" },

  calendar: [
    { round: 1, iso: "au", name: "Australia", flag: "🇦🇺",  circuit: "Albert Park",                  pole: "piastri",    winner: "norris" },
    { round: 2, iso: "bh", name: "Bahrain", flag: "🇧🇭",    circuit: "Bahrain International Circuit", pole: "norris",     winner: "russell" },
    { round: 3, iso: "at", name: "Austria", flag: "🇦🇹",    circuit: "Red Bull Ring",                pole: "norris",     winner: "norris" },
    { round: 4, iso: "it", name: "Italy", flag: "🇮🇹",      circuit: "Monza",                        pole: "leclerc",    winner: "leclerc" },
    { round: 5, iso: "us", name: "Las Vegas", flag: "🇺🇸",  circuit: "Las Vegas Strip Circuit",      pole: "leclerc",    winner: "leclerc" },
    { round: 6, iso: "es", name: "Spain", flag: "🇪🇸",      circuit: "Madring, Madrid",              pole: "verstappen", winner: "norris" },
    { round: 7, iso: "tr", name: "Türkiye", flag: "🇹🇷",    circuit: "Istanbul Park",                pole: "norris",     winner: "norris" },
    { round: 8, iso: "mx", name: "Mexico", flag: "🇲🇽",     circuit: "Autódromo Hermanos Rodríguez", pole: "hamilton",   winner: "russell" },
    { round: 9, iso: "de", name: "Germany", flag: "🇩🇪",    circuit: "Hockenheimring",               pole: "norris",     winner: "norris" },
    { round: 10, iso: "ae", name: "Abu Dhabi", flag: "🇦🇪", circuit: "Yas Marina Circuit",           pole: "norris",         winner: "norris", note: "Season finale" }
  ],

  // 2027 calendar (sprint: true = sprint weekend)
  calendar2027: [
    { round: 1,  iso: "au", name: "Australia",     circuit: "Albert Park",                  date: "12–14 Mar", tag: "Returns" },
    { round: 2,  iso: "sa", name: "Saudi Arabia",  circuit: "Jeddah Corniche Circuit",      date: "19–21 Mar" },
    { round: 3,  iso: "my", name: "Malaysia",      circuit: "Sepang International Circuit", date: "2–4 Apr", tag: "Returns" },
    { round: 4,  iso: "vn", name: "Vietnam",       circuit: "Hanoi Street Circuit",         date: "9–11 Apr", tag: "New" },
    { round: 5,  iso: "cn", name: "China",         circuit: "Shanghai International Circuit", date: "23–25 Apr", sprint: true },
    { round: 6,  iso: "mc", name: "Monaco",        circuit: "Circuit de Monaco",            date: "21–23 May" },
    { round: 7,  iso: "es", name: "Spain",         circuit: "Madring, Madrid",              date: "4–6 Jun" },
    { round: 8,  iso: "pt", name: "Portugal",      circuit: "Portimão",                     date: "11–13 Jun", sprint: true, tag: "Returns" },
    { round: 9,  iso: "ca", name: "Canada",        circuit: "Circuit Gilles Villeneuve",    date: "25–27 Jun" },
    { round: 10, iso: "at", name: "Austria",       circuit: "Red Bull Ring",                date: "2–4 Jul", sprint: true },
    { round: 11, iso: "gb", name: "Great Britain", circuit: "Silverstone",                  date: "9–11 Jul" },
    { round: 12, iso: "de", name: "Germany",       circuit: "Nürburgring",                  date: "23–25 Jul" },
    { round: 13, iso: "fr", name: "France",        circuit: "Circuit Paul Ricard",          date: "27–29 Aug", tag: "Returns" },
    { round: 14, iso: "it", name: "Italy",         circuit: "Monza",                        date: "3–5 Sep" },
    { round: 15, iso: "tr", name: "Türkiye",       circuit: "Istanbul Park",                date: "17–19 Sep", sprint: true },
    { round: 16, iso: "ae", name: "Abu Dhabi",     circuit: "Yas Marina Circuit",           date: "15–17 Oct" }
  ],

  // Cancelled events (shown on the schedule only, placed before the given round)
  cancelled: [ { before: 9, name: "Qatar", iso: "qa", circuit: "Lusail International Circuit" } ],

  // Full classifications we have on file (others show winner + pole only)
  results: {
    8: {
      qualifying: ["hamilton","verstappen","piastri","leclerc","russell","sainz","antonelli","norris","albon","lawson","ocon","hulkenberg","alonso","hadjar","lindblad","perez","bottas","colapinto","bearman","bortoleto","crawford","gasly"],
      race: [
        ["russell",25],["verstappen",18],["hamilton",15],["norris",12],["antonelli",10],["piastri",8],["albon",6],["sainz",4],["leclerc",2],["lawson",1],
        ["ocon",0],["alonso",0],["hulkenberg",0],["perez",0]
      ],
      fastestLap: { driver: "antonelli", time: "1:18.222" }
    },
    10: {
      qualifying: ["norris","russell","piastri","leclerc","hamilton","sainz","verstappen","albon","lawson","antonelli","alonso","bottas","perez","bearman","ocon","hadjar","gasly","bortoleto","crawford","colapinto","marti","hulkenberg"],
      qualiTimes: ["1:23.737","+0.131","+0.538","+0.623","+0.635","+0.647","+0.703","+0.796","+1.098","+1.158","+1.295","+1.523","+1.545","+1.616","+1.640","+1.796","+1.825","+1.891","+1.994","+2.480","+2.597","+3.015"],
      race: [
        ["norris",25],["verstappen",18],["russell",15],["piastri",12],["hamilton",10],["antonelli",8],["sainz",6],["leclerc",4],["gasly",2],["lawson",1],
        ["ocon",0],["alonso",0],["albon",0],["marti",0],["hadjar",0],["hulkenberg",0],["bearman",0],["bortoleto",0],["colapinto",0],["crawford",0],["perez",0],["bottas",0]
      ],
      fastestLap: { driver: "norris", time: "1:27.476" }
    },
    9: {
      qualifying: ["norris","leclerc","hamilton","piastri","russell","albon","verstappen","gasly","hulkenberg","lawson","bearman","sainz","antonelli","marti","bortoleto","perez","alonso","bottas","ocon","colapinto","hadjar","crawford"],
      race: [
        ["norris",25],["piastri",18],["leclerc",15],["hamilton",12],["russell",10],["verstappen",8],["sainz",6],["albon",4],["lawson",2],["gasly",1],
        ["hulkenberg",0],["colapinto",0],["antonelli",0],["bearman",0],["marti",0],["ocon",0],["perez",0],["alonso",0],["hadjar",0],["bortoleto",0],["crawford",0],["bottas",0]
      ],
      fastestLap: { driver: "norris", time: "1:15.099" }
    }
  },

  // Standings after the latest round. move: +up / -down / 0 same
  driverStandings: [
    ["norris",196,0],["russell",157,0],["piastri",130,1],["leclerc",125,-1],["hamilton",118,0],["verstappen",96,0],
    ["sainz",56,0],["antonelli",56,0],["albon",26,0],["gasly",16,0],["hadjar",13,0],["lawson",6,0],
    ["alonso",4,0],["bearman",4,0],["hulkenberg",4,0],["colapinto",2,0],["ocon",1,0],
    ["bottas",0,0],["lindblad",0,0],["marti",0,0],["bortoleto",0,0],["perez",0,0],["stroll",0,0],["crawford",0,0]
  ],
  teamStandings: [
    ["mclaren",326],["ferrari",243],["mercedes",213],["redbull",113],["williams",82],["alpine",18],
    ["haas",5],["audi",4],["astonmartin",4],["racingbulls",2],["cadillac",0]
  ],

  news: [
    { tag: "Race",      title: "Leclerc converts pole into Bahrain Grand Prix victory", img: "img/f1-winner-leclerc-bahrain.webp", body: "Charles Leclerc wins from pole in Sakhir, 0.453s ahead of Lando Norris, with Oscar Piastri third.", season: 2027, round: 2 },
    { tag: "Qualifying", title: "Leclerc takes back-to-back poles with Bahrain Grand Prix pole", img: "img/f1-pole-leclerc-bahrain.webp", extra: ["img/quali-bahrain-2027.webp"], body: "Charles Leclerc beats Max Verstappen by 0.202s to take pole for Round 2 at Sakhir.", season: 2027, round: 2 },
    { tag: "Tyres",     title: "Bahrain Grand Prix tyre compounds confirmed", img: "img/tyre-compounds-bahrain-grand-prix.webp", body: "Hard, Medium and Soft are the dry compounds for Round 2 in Sakhir.", season: 2027, round: 2 },
    { tag: "Race",      title: "Race week: Bahrain hosts Round 2", img: "img/race-poster-bahrain.webp", body: "The Bahrain International Circuit hosts Round 2 on 19–21 March, one week after the season opener in Australia.", season: 2027, round: 2 },
    { tag: "Standings", title: "Sainz leads the 2027 drivers’ championship after Australia", img: "img/f1-driver-standings-australian-grand-prix-2027-1-10.webp", body: "Carlos Sainz tops the standings with 25 points, seven clear of George Russell after the opening round.", season: 2027, round: 1 },
    { tag: "Race",      title: "Fornaroli scores his first Formula 1 point on debut in Australia", img: "img/points-leonardo-fornaroli.webp", body: "Leonardo Fornaroli finishes tenth at Albert Park to score on his Formula 1 debut for Williams.", season: 2027, round: 1 },
    { tag: "Race",      title: "Norris climbs from P13 to P4 in Australian Grand Prix recovery", img: "img/start-to-finish.webp", body: "Lando Norris gains nine places at Albert Park, finishing fourth and securing 12 points for McLaren.", season: 2027, round: 1 },
    { tag: "Race",      title: "Sainz wins the 2027 Australian Grand Prix on his Ferrari return", img: "img/f1-winner-sainz-australia.webp", extra: ["img/f1-results-australia.webp"], body: "Carlos Sainz wins on his Ferrari return, ahead of George Russell and Max Verstappen in Melbourne.", season: 2027, round: 1 },
    { tag: "Qualifying", title: "Leclerc takes pole for the 2027 Australian Grand Prix", img: "img/f1-pole-leclerc-australia.webp", body: "Charles Leclerc claims the first pole position of 2027 for Ferrari at Albert Park.", season: 2027, round: 1 },
    { tag: "Tyres",     title: "Australian Grand Prix tyre compounds confirmed", img: "img/tyre-compounds-australian-grand-prix.webp", body: "C3 Soft, C4 Super Soft and C5 Ultra Soft have been selected for the 2027 season opener at Albert Park.", season: 2027 },
    { tag: "Race",      title: "Race week: Australia opens the 2027 season", img: "img/race-poster-australia.webp", body: "The 2027 season gets underway at Albert Park on 12–14 March, with 22 drivers and 11 teams ready for Round 1.", season: 2027 },
    { tag: "Testing",   title: "Leclerc tops 2027 pre-season testing at Albert Park", img: "img/testing-2027.png", body: "Charles Leclerc sets the pace in Melbourne with a 1:21.775, just 0.058s clear of Lando Norris.", season: 2027 },
    { tag: "Breaking",  title: "Albert Park to host 2027 pre-season testing", img: "img/albert-park-testing-2027.webp", body: "Melbourne will welcome the teams for pre-season testing ahead of the opening round of 2027.", season: 2027 },
    { tag: "Breaking",  title: "Bahrain Grand Prix to be Round 2 in 2027", img: "img/bahrain-round2-2027.webp", body: "Bahrain takes the slot left by Saudi Arabia, and the calendar goes back to 16 rounds.", season: 2027 },
    { tag: "Breaking",  title: "Saudi Arabian Grand Prix cancelled for 2027", img: "img/saudi-cancelled-2027.webp", body: "The 2027 calendar drops to 15 rounds after the race in Jeddah is called off.", season: 2027 },
    { tag: "Breaking",  title: "Australian Grand Prix to open the 2027 season", img: "img/australia-opener-2027.webp", body: "Albert Park in Melbourne will host the first race of the 2027 season.", season: 2027 },
    { tag: "Breaking",  title: "No sprint races in 2027", img: "img/no-sprints-2027.webp", body: "All 16 rounds of the 2027 season will be standard Grand Prix weekends.", season: 2027 },
    { tag: "Contract",  title: "Oscar Piastri stays at McLaren for 2027", img: "img/piastri-mclaren.webp", body: "The 2026 championship third-placed finisher stays alongside Lando Norris.", round: 10 },
    { tag: "Grid",      title: "The 2027 grid is complete: Piastri stays at McLaren", img: "img/lineup-2027-v11.webp", body: "Oscar Piastri stays alongside Lando Norris, filling the last seat on the 2027 grid.", round: 10 },
    { tag: "Grid",      title: "The 2027 grid takes shape: 21 of 22 seats confirmed", img: "img/lineup-2027-v10.webp", body: "Only the second McLaren seat alongside Lando Norris is still open.", round: 10 },
    { tag: "Contract",  title: "Gabriel Bortoleto stays at Audi for 2027", img: "img/bortoleto-audi.webp", body: "Bortoleto stays at Audi and will partner Esteban Ocon.", round: 10 },
    { tag: "Contract",  title: "Oliver Bearman stays at Haas for 2027", img: "img/bearman-haas.webp", body: "Bearman stays at Haas and becomes team leader alongside rookie Dino Beganovic.", round: 10 },
    { tag: "Contract",  title: "Alex Albon stays at Williams for 2027", img: "img/albon-williams.webp", body: "Albon stays at Williams and will lead the team alongside rookie Leonardo Fornaroli.", round: 10 },
    { tag: "Contract",  title: "Franco Colapinto stays at Renault for 2027", img: "img/colapinto-renault.webp", body: "Colapinto stays on and partners Gabriele Minì in Renault's new era.", round: 10 },
    { tag: "Contract",  title: "Gabriele Minì joins Renault for 2027", img: "img/mini-renault.webp", body: "The Alpine Academy graduate is the first driver confirmed for the new Renault F1 Team.", round: 10 },
    { tag: "Contract",  title: "Liam Lawson joins Cadillac for 2027", img: "img/lawson-cadillac.webp", body: "Lawson leaves the Red Bull family to partner Valtteri Bottas at Cadillac.", round: 10 },
    { tag: "Contract",  title: "Esteban Ocon joins Audi for 2027", img: "img/ocon-audi.webp", body: "Ocon moves from Haas to partner Gabriel Bortoleto at Audi.", round: 10 },
    { tag: "Contract",  title: "Dino Beganovic joins Haas for 2027", img: "img/beganovic-haas.webp", body: "The Ferrari junior makes his F1 debut alongside Oliver Bearman.", round: 10 },
    { tag: "Contract",  title: "Pierre Gasly joins Aston Martin for 2027", img: "img/gasly-astonmartin.webp", body: "Gasly leaves Alpine to partner Jak Crawford at Aston Martin.", round: 10 },
    { tag: "Contract",  title: "Sebastian Montoya joins Lamborghini for 2027", img: "img/montoya-lamborghini.webp", body: "The Red Bull junior completes Lamborghini's first line-up alongside Arvid Lindblad.", round: 10 },
    { tag: "Contract",  title: "Arvid Lindblad to drive for Lamborghini in 2027", img: "img/lindblad-lamborghini.webp", body: "Lindblad is the first driver confirmed for the rebranded Racing Bulls team.", round: 10 },
    { tag: "Contract",  title: "Leonardo Fornaroli joins Williams for 2027", img: "img/fornaroli-williams.webp", body: "The reigning Formula 2 champion steps up to F1 alongside Alexander Albon.", round: 10 },
    { tag: "Contract",  title: "Carlos Sainz returns to Ferrari for 2027", img: "img/sainz-ferrari.webp", body: "Sainz replaces the retiring Lewis Hamilton alongside Charles Leclerc.", round: 10 },
    { tag: "Contract",  title: "Isack Hadjar to drive for Red Bull in 2027", img: "img/hadjar-rbr.webp", body: "Hadjar returns to the senior team to partner Max Verstappen.", round: 10 },
    { tag: "Contract",  title: "Kimi Antonelli stays at Mercedes for 2027", img: "img/antonelli-stays.webp", body: "Mercedes keep an unchanged line-up for next season alongside George Russell.", round: 10 },
    { tag: "Retirement",title: "Lewis Hamilton to retire from Formula 1", img: "img/hamilton-retire.webp", extra: ["img/hamilton-goat.webp"], body: "The seven-time World Champion calls time on his career, leaving a Ferrari seat open for 2027.", round: 10 },
    { tag: "2027",      title: "FIA and FOM bring back the old tyre allocation for 2027", img: "img/tyres-2027.webp", body: "The colour-coded range from superhard to hypersoft returns next season.", round: 10 },
    { tag: "Testing",   title: "Leclerc fastest in Abu Dhabi post-season testing", img: "img/testing-abu.webp", body: "Charles Leclerc tops the timesheet with a 1:27.176, two tenths clear of Lando Norris.", round: 10 },
    { tag: "Race",      title: "Norris ends his title season with victory in Abu Dhabi", img: "img/winner-abu.webp", extra: ["img/results-abu.webp"], body: "A lights-to-flag win and the fastest lap at Yas Marina. Verstappen climbs from sixth to second and Russell secures runner-up in the championship.", round: 10 },
    { tag: "Qualifying", title: "Norris on pole for the finale, Russell alongside", img: "img/pole-abu.webp", body: "Lando Norris takes his fifth pole of the season by 0.131s from George Russell, with Oscar Piastri third.", round: 10 },
    { tag: "Race",      title: "Race week: the season finale in Abu Dhabi", img: "img/poster-abu.webp", body: "Norris is already champion, but second place in both championships is still up for grabs at Yas Marina.", round: 10 },
    { tag: "2027", title: "2027 calendar revealed: 16 rounds, Hanoi debut and four returning venues", img: "img/calendar-2027.webp", body: "Bahrain opens the season on 12–14 March and Abu Dhabi closes it on 15–17 October, with four Sprint weekends.", round: 9 },
    { tag: "Champion",  title: "Lando Norris is the 2026 World Champion", img: "img/champion.webp", body: "Pole, victory and fastest lap in Germany seal his second consecutive title.", round: 9 },
    { tag: "Race",      title: "Norris wins from pole at Hockenheim as McLaren take a 1-2", img: "img/norris-win-ger.webp", round: 9 },
    { tag: "Champion",  title: "McLaren are Constructors' Champions", img: "img/mclaren-constructors.webp", body: "A 1-2 at Hockenheim puts McLaren out of reach with a round to spare.", round: 9 },
    { tag: "Contract",  title: "Valtteri Bottas stays at Cadillac for 2027 and beyond", img: "img/bottas-stays.webp", round: 9 },
    { tag: "Contract",  title: "George Russell stays at Mercedes for 2027 and beyond", img: "img/russell-stays.webp", round: 9 },
    { tag: "Contract",  title: "Charles Leclerc stays at Ferrari for 2027 and beyond", img: "img/leclerc-stays.webp", round: 9 },
    { tag: "Contract",  title: "Max Verstappen stays at Red Bull for 2027 and beyond", img: "img/verstappen-stays.webp", round: 9 },
    { tag: "Driver",    title: "Pepe Martí to drive for Racing Bulls in the last two races", img: "img/marti-rb.webp", body: "Replaces Arvid Lindblad.", round: 9 },
    { tag: "Driver",    title: "Arvid Lindblad to miss the last two races of the season", img: "img/lindblad-out.webp", round: 9 },
    { tag: "Calendar",  title: "German Grand Prix replaces the Qatar Grand Prix", img: "img/german-gp.webp", round: 8 },
    { tag: "Calendar",  title: "Qatar Grand Prix will not take place in 2026", img: "img/qatar-off.webp", round: 8 },
    { tag: "2027",      title: "Racing Bulls to become Lamborghini F1 in 2027", round: 7 },
    { tag: "Contract",  title: "Jak Crawford confirmed at Aston Martin for 2027", round: 7 },
    { tag: "Driver",    title: "Jak Crawford replaces Lance Stroll for the rest of the season", round: 7 },
    { tag: "Driver",    title: "Lance Stroll released by Aston Martin with immediate effect", round: 7 },
    { tag: "2027",      title: "Alpine to become Renault F1 Team in 2027", round: 6 },
    { tag: "Contract",  title: "Lando Norris stays at McLaren for 2027", round: 6 },
    { tag: "Driver",    title: "Liam Lawson and Isack Hadjar swap seats", round: 6 },
    { tag: "Driver",    title: "Pepe Martí stands in for Max Verstappen at Monza and Las Vegas", round: 4 },
    { tag: "Retirement",title: "Alonso, Hülkenberg and Pérez to retire at the end of 2026", round: 3 },
    { tag: "Driver",    title: "Pierre Gasly to leave Alpine at the end of the season", round: 3 }
  ],

  gallery: [
    { title: "Race winner — Leclerc, Bahrain", img: "img/f1-winner-leclerc-bahrain.webp", round: 2 },
    { title: "Pole position — Leclerc, Bahrain", img: "img/f1-pole-leclerc-bahrain.webp", round: 2 },
    { title: "Qualifying — Bahrain", img: "img/quali-bahrain-2027.webp", round: 2 },
    { title: "Tyre compounds — Bahrain", img: "img/tyre-compounds-bahrain-grand-prix.webp", round: 2 },
    { title: "Race week — Bahrain", img: "img/race-poster-bahrain.webp", round: 2 },
    { title: "Drivers’ standings — Australia 2027", img: "img/f1-driver-standings-australian-grand-prix-2027-1-10.webp", round: 1 },
    { title: "First F1 point — Fornaroli, Australia", img: "img/points-leonardo-fornaroli.webp", round: 1 },
    { title: "Start to finish — Norris, Australia", img: "img/start-to-finish.webp", round: 1 },
    { title: "Race results — Australia", img: "img/f1-results-australia.webp", round: 1 },
    { title: "Race winner — Sainz, Australia", img: "img/f1-winner-sainz-australia.webp", round: 1 },
    { title: "Pole position — Leclerc, Australia", img: "img/f1-pole-leclerc-australia.webp", round: 1 },
    { title: "Tyre compounds — Australia", img: "img/tyre-compounds-australian-grand-prix.webp", round: 1 },
    { title: "Race week — Australia", img: "img/race-poster-australia.webp", round: 1 },
    { title: "Pre-season testing — Albert Park", img: "img/testing-2027.png", round: 10 },
    { title: "Breaking — Albert Park pre-season testing", img: "img/albert-park-testing-2027.webp", round: 10 },
    { title: "Breaking — Bahrain as Round 2", img: "img/bahrain-round2-2027.webp", round: 10 },
    { title: "Breaking — Saudi Arabian GP cancelled", img: "img/saudi-cancelled-2027.webp", round: 10 },
    { title: "Breaking — Australia to open 2027", img: "img/australia-opener-2027.webp", round: 10 },
    { title: "Breaking — No sprints in 2027", img: "img/no-sprints-2027.webp", round: 10 },
    { title: "Breaking — Piastri stays at McLaren", img: "img/piastri-mclaren.webp", round: 10 },
    { title: "2027 Driver Line-up — complete", img: "img/lineup-2027-v11.webp", round: 10 },
    { title: "Breaking — Bortoleto stays at Audi", img: "img/bortoleto-audi.webp", round: 10 },
    { title: "Breaking — Bearman stays at Haas", img: "img/bearman-haas.webp", round: 10 },
    { title: "Breaking — Albon stays at Williams", img: "img/albon-williams.webp", round: 10 },
    { title: "Breaking — Colapinto stays at Renault", img: "img/colapinto-renault.webp", round: 10 },
    { title: "Breaking — Minì to Renault", img: "img/mini-renault.webp", round: 10 },
    { title: "Breaking — Lawson to Cadillac", img: "img/lawson-cadillac.webp", round: 10 },
    { title: "Breaking — Ocon to Audi", img: "img/ocon-audi.webp", round: 10 },
    { title: "Breaking — Beganovic to Haas", img: "img/beganovic-haas.webp", round: 10 },
    { title: "Breaking — Gasly to Aston Martin", img: "img/gasly-astonmartin.webp", round: 10 },
    { title: "Breaking — Montoya to Lamborghini", img: "img/montoya-lamborghini.webp", round: 10 },
    { title: "Breaking — Lindblad to Lamborghini", img: "img/lindblad-lamborghini.webp", round: 10 },
    { title: "Breaking — Fornaroli to Williams", img: "img/fornaroli-williams.webp", round: 10 },
    { title: "Greatest of all time — Lewis Hamilton", img: "img/hamilton-goat.webp", round: 10 },
    { title: "Breaking — Hamilton to retire", img: "img/hamilton-retire.webp", round: 10 },
    { title: "Breaking — old tyre allocation returns in 2027", img: "img/tyres-2027.webp", round: 10 },
    { title: "Post-season testing — Abu Dhabi", img: "img/testing-abu.webp", round: 10 },
    { title: "Final driver standings 2026", img: "img/standings-drivers-abu.webp", round: 10 },
    { title: "Final team standings 2026", img: "img/standings-teams-abu.webp", round: 10 },
    { title: "Race winner — Norris, Abu Dhabi", img: "img/winner-abu.webp", round: 10 },
    { title: "Race results — Abu Dhabi", img: "img/results-abu.webp", round: 10 },
    { title: "Pole position — Norris, Abu Dhabi", img: "img/pole-abu.webp", round: 10 },
    { title: "Qualifying — Abu Dhabi", img: "img/quali-abu.webp", round: 10 },
    { title: "Race week — Abu Dhabi", img: "img/poster-abu.webp", round: 10 },
    { title: "2027 Calendar", img: "img/calendar-2027.webp", round: 9 },
    { title: "Constructors' Champions — McLaren", img: "img/mclaren-constructors.webp", round: 9 },
    { title: "Title scenario — Germany", img: "img/winif-ger.webp", round: 9 },
    { title: "Pole — Norris, Germany", img: "img/pole-norris-ger.webp", round: 9 },
    { title: "Race week — Germany", img: "img/poster-ger.webp", round: 9 },
    { title: "Winner — Russell, Mexico", img: "img/win-russell.webp", round: 8 },
    { title: "Race result — Mexico", img: "img/results-mex.webp", round: 8 },
    { title: "Starting grid — Mexico", img: "img/grid-mex.webp", round: 8 },
    { title: "Qualifying — Mexico", img: "img/quali-mex.webp", round: 8 },
    { title: "Pole — Hamilton, Mexico", img: "img/pole-ham.webp", round: 8 },
    { title: "Title scenario — Mexico", img: "img/winif-mex.webp", round: 8 },
    { title: "Race week — Mexico", img: "img/poster-mex.webp", round: 8 }
  ],

  // 2027 line-up (driver keys, or "TBC"). photo27 = 2027-suit photo where we have one.
  grid2027: [
    { team: "mclaren",     drivers: ["norris", "piastri"] },
    { team: "ferrari",     drivers: ["leclerc", "sainz"] },
    { team: "redbull",     drivers: ["verstappen", "hadjar"] },
    { team: "mercedes",    drivers: ["russell", "antonelli"] },
    { team: "astonmartin", drivers: ["crawford", "gasly"] },
    { team: "renault",     drivers: ["mini", "colapinto"] },
    { team: "haas",        drivers: ["bearman", "beganovic"] },
    { team: "lamborghini", drivers: ["lindblad", "montoya"] },
    { team: "williams",    drivers: ["albon", "fornaroli"] },
    { team: "audi",        drivers: ["ocon", "bortoleto"] },
    { team: "cadillac",    drivers: ["bottas", "lawson"] }
  ],
  // Drivers new to the grid in 2027 (not in the 2026 drivers list)
  drivers27: {
    fornaroli:  { first: "Leonardo",  last: "Fornaroli",  nat: "ITA", rookie: true },
    montoya:    { first: "Sebastian", last: "Montoya",    nat: "COL", rookie: true },
    beganovic:  { first: "Dino",      last: "Beganovic",  nat: "SWE", rookie: true },
    mini:       { first: "Gabriele",  last: "Minì",       nat: "ITA", rookie: true }
  },
  card27: { fornaroli: "img/drivers/27/fornaroli.webp", montoya: "img/drivers/27/montoya.webp", lawson: "img/drivers/27/lawson.webp", sainz: "img/drivers/27/sainz.webp", ocon: "img/drivers/27/ocon.webp", gasly: "img/drivers/27/gasly.webp", hadjar: "img/drivers/27/hadjar.webp", beganovic: "img/drivers/27/beganovic.webp", mini: "img/drivers/27/mini.webp", colapinto: "img/drivers/27/colapinto.webp", lindblad: "img/drivers/27/lindblad.webp" },
  photo27: { montoya: "img/drivers/bust/montoya27.png", fornaroli: "img/drivers/bust/fornaroli27.png", hadjar: "img/drivers/bust/hadjar27.webp", lindblad: "img/drivers/bust/lindblad27.webp" }
};
