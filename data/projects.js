/* =========================================================
   PROJECTS: shown in this order. Copy a block to add one.
             links: [{ label: "GitHub", url: "https://..." }]
   ========================================================= */
window.DATA = window.DATA || {};

DATA.projects = [
  {
    id: "margdarshak", tag: "MargDarshak",
    title: "MargDarshak: AI Navigation and Crowd Management for Large Public Events",
    who: "<b>Rohit Wagh</b> (technical lead) with the Malvion Technologies team",
    where: "Malvion Technologies &middot; 2025 &ndash; present",
    badges: ["3rd, IEEE YESIST12 2026", "Govt. of India copyright"],
    text: "An AI app that gives authorities and pilgrims live navigation updates and congestion alerts at the Kumbh Mela. Before building it, I met police, Indian Railways and government departments to understand the real problem. I lead product design, backend, APIs and AI, and led the team through 15+ competitions. Early simulations suggested the routing engine could handle 80,000&ndash;100,000 concurrent requests under ideal network conditions.",
    stack: "Flutter · Node.js · Python · Firebase · Google Maps · Gemini API · Docker",
  },
  {
    id: "aria", tag: "Ask Aria",
    title: "Ask Aria: AI Agent for Hospitality Businesses",
    who: "<b>Rohit Wagh</b>, AI Intern", where: "Vishverse.ai &middot; 2026", badges: [],
    text: "Helped ship an AI agent that creates bookings, logs complaints and arranges shift cover once the user confirms. Found and fixed a flaw that let one business see another&rsquo;s data, and added automated tests that keep each business&rsquo;s data isolated.",
    stack: "AI agents · Backend security · Automated testing",
  },
  {
    id: "pathfinder", tag: "PathFinder",
    title: "PathFinder: Real-Time Public Transport for Small Cities",
    who: "<b>Rohit Wagh</b> (team leader) with Team PathFinder", where: "Smart India Hackathon 2025",
    badges: ["SIH Grand Finalist", "Kumbhathon 1st Prize"],
    text: "Connects passengers, drivers and transport authorities on one platform: live GPS tracking, ETAs, alerts, tickets, SOS, a voice assistant and SMS support. Built over a 36-hour national final in Bathinda, Punjab.",
    stack: "React Native · Node.js · Firebase",
  },
  {
    id: "heritage", tag: "Rail Heritage",
    title: "Indian Rail Heritage Digital Platform",
    who: "<b>Rohit Wagh</b>, research and technical lead", where: "Indian Railways, via Malvion &middot; 2026", badges: [],
    text: "Technical proposal, working prototype and pilot roadmap for a platform that finds heritage sites using GPS and geofencing, works offline, and proposes a conversational heritage assistant with voice.",
    stack: "Flutter · React · Firebase · Cloud Functions",
  },
  {
    id: "drones", tag: "GeoAI",
    title: "Drone Imagery and GeoAI for Crowds and Railway Inspection",
    who: "<b>Rohit Wagh</b>, AI/ML and GeoAI intern", where: "Passenger Drone Research (PDRL) &middot; 2025 &ndash; 2026", badges: [],
    text: "Drone image analysis with object and anomaly detection for crowd monitoring at large events and railway-track inspection, plus a study of smart barricading with real-time monitoring.",
    stack: "Computer vision · Object detection · GeoAI",
  },
];
