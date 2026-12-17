/* =========================================================
   RESEARCH, PUBLICATIONS and AWARDS
   ========================================================= */
window.DATA = window.DATA || {};

DATA.research = {
  question: "How can AI agents coordinate safely and transparently when their information is incomplete, uncertain or conflicting?",
  text: [
    "This question comes from MargDarshak. At the Kumbh Mela, route conditions change by the minute, reports from police, rail and volunteers disagree, and a wrong recommendation can put people at risk. One model answering one prompt is not enough.",
    "I want to understand how a team of specialised agents can share what they know, notice when they disagree, say how sure they are, and hand high-stakes decisions to a person.",
  ],
  interests: [
    ["Multi-agent coordination", "How specialised agents split work, share context and agree when each sees only part of the picture."],
    ["Uncertainty-aware decisions", "Agents that say how confident they are, and act differently when data is missing or conflicting."],
    ["Provenance and human oversight", "Tracing each recommendation to its evidence, and keeping a person in charge of consequential calls."],
    ["Agent interoperability", "Identity, discovery and protocols (MCP, A2A, NANDA) so agents built by different teams can work together safely."],
    ["Privacy and secure context", "Sharing only the context a task needs, with isolation between users and organisations."],
    ["AI for crowds and mobility", "Geospatial AI, crowd monitoring and route planning for large public events and transport."],
  ],
};

/* Add a url to show a "Paper" button, e.g. url: "https://doi.org/..." */
DATA.publications = [
  {
    // heading shown in bold above the description
    kind: "Peer-reviewed paper, IEEE PUNECON 2025 &ndash; co-author",
    title: "Smart Technologies for Managing Pilgrimage: A Review with Focus on the Kumbh Mela",
    authors: "S. Pote, A. Patil, <b>R. Wagh</b>, S. Tambe, B. A. Ahire, R. R. Tajanpure",
    venue: "8th IEEE Pune Section International Conference (IEEE PUNECON 2025), Pune, December 2025",
    url: "https://ieeexplore.ieee.org/document/11378497",
    button: "Read the paper",
    text: [
      "A review of how AI, IoT and mapping technology are used to manage large pilgrimages, comparing 16 earlier studies with a focus on the Kumbh Mela.",
      "We found three gaps: systems that do not work together, too few quantitative evaluations, and unresolved privacy concerns. The paper covers crowd counting (CSRNet, YOLO), surge prediction, AI health monitoring and multilingual chatbots, and argues for explainable AI, human&ndash;AI collaboration, federated learning and open data standards.",
      "My part: on-ground research, and the backend, frontend and AI for MargDarshak, the platform the paper describes.",
    ],
  },
];

DATA.awards = [
  { role: "IEEE YESIST12 Grand Finale, Indonesia", org: "3rd position (Honourable Mention), Innovation Challenge Track: 1,200+ teams, 45 global finalists", date: "2026" },
  { role: "IEEE YESIST12 Pilot Round", org: "1st Prize, Innovation Challenge Track, and Overall 2nd Prize, among 50+ teams", date: "2026" },
  { role: "Kumbhathon Hackathon, MIT-ADT University", org: "1st Prize (&#8377;50,000), Team PathFinder", date: "2026" },
  { role: "India Innovates 2026", org: "National finalist, about 1,200 teams from 25,000+ participants", date: "2026" },
  { role: "Synergy-2026, Institution of Engineers (India)", org: "Top 33 of 135+ teams from 28 colleges", date: "2026" },
  { role: "Insights, Sandip Foundation &middot; RSM Polytechnic TechFest", org: "1st Prize &middot; Runner-up", date: "2026" },
  { role: "State-level project competition, KVN Naik College of Engineering", org: "2nd place among 45+ projects", date: "2026" },
  { role: "Smart India Hackathon 2025", org: "Grand Finalist and team leader: top 5 of 500 teams", date: "2025" },
  { role: "Hackathons", org: "Seven wins as team leader", date: "" },
];
