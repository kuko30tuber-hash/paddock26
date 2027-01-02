// Paddock26 · Social feed
// Hand-written posts (Paddock Insider tweets etc.). Driver posts after each Grand Prix
// are generated automatically in app.js from LEAGUE27.results.
//   showAfter: the post appears once this many rounds are done (round - 1 for pre-race posts)
//   author: "insider" or a driver key (norris, leclerc, …)
window.SOCIAL = {
  accounts: {
    insider: { name: "Paddock Insider", handle: "paddockinsider", avatar: "PI", img: "img/social/insider.webp", color: "#000" }
  },
  posts: [
    { showAfter: 4, date: "2027-04-11T22:24", author: "insider", text: "P6 on the grid. P20 at the flag. Championship lead gone. 😳\n\nLando Norris left Hanoi without speaking to the media. Told the debrief went on long into the evening and it wasn't a happy one.\n\n#F1 #VietnamGP", likes: 18400, reposts: 2100 },
    { showAfter: 4, date: "2027-04-12T16:05", author: "insider", text: "👀 Red Bull are keeping a close eye on Franco Colapinto after his P5 for Renault in Hanoi.\n\nHis name keeps coming up in Milton Keynes. Nothing concrete yet, but one to watch.\n\n#F1 #VietnamGP", likes: 9700, reposts: 1300 },
    { showAfter: 4, date: "2027-04-13T19:12", author: "insider", text: "Max Verstappen's body language after Hanoi said everything. 😬\n\nSources say his camp have quietly started asking questions about the performance clause in his Red Bull contract.\n\n#F1 #VietnamGP", likes: 31200, reposts: 4800 },
    { showAfter: 5, date: "2027-04-27T11:48", author: "insider", text: "McLaren's team principal on Lando Norris's future:\n\n\"We're not worried. Lando knows what this team means to him and what he means to us. We'll sit down when the time is right.\"\n\nNot exactly a yes… 🤔\n\n#F1 #ChineseGP", likes: 14100, reposts: 1700 },
    { showAfter: 5, date: "2027-04-30T15:30", author: "insider", text: "Mercedes confirm they will make a decision on their 2028 driver line-up \"before the summer break\".\n\nBoth seats are officially open. Russell and Antonelli have been told nothing is guaranteed. 👀\n\n#F1", likes: 22600, reposts: 3300 },
    { showAfter: 6, date: "2027-05-21T09:38", author: "insider", text: "👀 Max Verstappen and Toto Wolff seen deep in conversation on a yacht in the Monaco harbour last night.\n\nNeither camp has commented.\n\n#F1 #MonacoGP", likes: 40300, reposts: 7200 },
    { showAfter: 7, date: "2027-06-08T10:15", author: "insider", text: "👀 Leaked: McLaren have told their staff that from now on, Oscar Piastri is the team's priority in the title fight.\n\nLando Norris found out from the media.\n\n#F1 #SpanishGP", likes: 74200, reposts: 16900 },
    { showAfter: 8, date: "2027-06-08T20:47", author: "insider", text: "👀 Told Fernando Alonso was spotted back at Aston Martin's Silverstone factory this week.\n\nAn announcement is expected before Portimão. Keep an eye on that one.\n\n#F1 #PortugueseGP", likes: 27500, reposts: 3900 },
    { showAfter: 9, date: "2027-06-26T14:15", author: "insider", text: "🚨 EXCLUSIVE: Max Verstappen has held advanced talks with Mercedes over a 2028 seat.\n\nSources say a deal could be done before the summer break. Red Bull are aware.\n\n#F1 #CanadianGP", likes: 88100, reposts: 21400 },
    { showAfter: 9, date: "2027-06-29T18:42", author: "insider", text: "🚨 George Russell's future at Mercedes is in serious doubt.\n\nWith Verstappen AND Norris both in talks for 2028, there may be no seat left for George. His management have already opened talks elsewhere.\n\n#F1", likes: 35600, reposts: 5100 },
    { showAfter: 9, date: "2027-06-30T09:05", author: "insider", text: "🚨 Lando Norris has been linked with a shock move to Mercedes for 2028.\n\nTold the Piastri deal changed everything. After being told Oscar is McLaren's priority, Lando no longer sees his future there. 🤯\n\n#F1", likes: 61900, reposts: 12800 },
    { showAfter: 11, date: "2027-07-13T11:20", author: "insider", text: "🚨 McLaren have identified Kimi Antonelli as their top target to replace Lando Norris in 2028.\n\nTalks with his management are understood to be at an early stage.\n\n#F1", likes: 29800, reposts: 4400 }
  ]
};
