/** UI strings. English is the source of truth; German must keep the same shape. */
export const en = {
  meta: {
    title: "Hossein Shahverdi, AI researcher and software engineer",
    description: "Hossein Shahverdi builds AI for sensor signals and medical images and tests when its answers can be trusted. Publications, software and contact.",
  },
  a11y: { skip: "Skip to content", langSwitch: "Language", main: "Main", menu: "Menu", newTab: "opens in a new tab" },
  nav: { research: "Research", ongoing: "Ongoing", papers: "Publications", software: "Software", experience: "Experience", contact: "Contact" },
  hero: {
    lead: "I build AI for sensor signals and medical images, and I test when its answers can be trusted.",
    status: "I am applying for PhD positions in efficient and trustworthy AI.",
    research: "See my research",
    software: "See my software",
  },
  crew: {
    hint: "Drag them, throw them, poke them.",
    pip: "I'm Pip. I can feel how your phone moves.",
    wave: "I'm Wave. I see people move in Wi-Fi signals.",
    iris: "I'm Iris. I study eye scans from hospitals I have never seen.",
    nori: "I'm Nori. I turn one brain scan into another.",
    sat: "I'm Sat. I always look the wrong way. Did you notice?",
  },
  facts: [
    { value: "8 publications", label: "4 as first author" },
    { value: "20/20", label: "M.Sc. thesis grade" },
    { value: "312th of 50,000+", label: "in the national M.Sc. entrance exam" },
  ],
  research: {
    title: "Research",
    description: "How do you make a learning system smaller and clearer, and how do you know when to believe it?",
    sketch: "The drawings are concept sketches, not data.",
  },
  interests: { title: "Research Interests" },
  ongoing: { title: "Ongoing Projects", label: "Ongoing", collaborator: "Collaborator", more: "Read more", less: "Read less" },
  papers: {
    title: "Publications",
    types: { Journal: "Journal article", Conference: "Conference paper", Preprint: "Preprint", Abstract: "Abstract" },
    first: "First author",
    scholar: "See Google Scholar",
  },
  software: {
    title: "Software",
    description: "Finished work you can open or read the source of.",
    demo: "Open the live demo",
    store: "See it on Cafe Bazaar",
    source: "Read the source",
    paper: "Read the paper",
    code: "See the code",
    nextTitle: "In progress and ideas",
    nextText: "These are not finished. I list them to show where I am heading.",
    more: "See everything on GitHub",
  },
  toolkit: {
    title: "Tools I use",
    learning: "Learning now",
    groups: { ml: "Machine learning", signals: "Signals", Frontend: "Web and mobile", Backend: "Backend", "Data & infra": "Data and infrastructure" },
  },
  experience: { title: "Experience", work: "Work and teaching", education: "Education" },
  contact: {
    title: "Get in touch",
    text: "If your research group works on efficient or trustworthy AI, or you have a project that needs careful engineering, I would like to hear from you.",
    copy: "Copy the address",
    copied: "Copied",
    location: "Based in Tabriz, Iran",
    links: { github: "GitHub", linkedin: "LinkedIn", scholar: "Google Scholar", lab: "NAIRG Lab" },
  },
  status: { Shipped: "Released", Building: "In progress", Concept: "Idea", Published: "Published", Preprint: "Preprint", Planned: "Planned" },
};

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? Widen<U>[] : T extends object ? { [K in keyof T]: Widen<T[K]> } : T;
export type Dict = Widen<typeof en>;

export const de: Dict = {
  meta: {
    title: "Hossein Shahverdi, KI-Forscher und Softwareentwickler",
    description: "Hossein Shahverdi entwickelt KI für Sensorsignale und medizinische Bilder und prüft, wann man ihren Antworten trauen kann. Publikationen, Software und Kontakt.",
  },
  a11y: { skip: "Zum Inhalt springen", langSwitch: "Sprache", main: "Hauptnavigation", menu: "Menü", newTab: "öffnet in neuem Tab" },
  nav: { research: "Forschung", ongoing: "Laufend", papers: "Publikationen", software: "Software", experience: "Erfahrung", contact: "Kontakt" },
  hero: {
    lead: "Ich entwickle KI für Sensorsignale und medizinische Bilder und prüfe, wann man ihren Antworten trauen kann.",
    status: "Ich bewerbe mich auf Promotionsstellen in effizienter und vertrauenswürdiger KI.",
    research: "Zur Forschung",
    software: "Zur Software",
  },
  crew: {
    hint: "Ziehen, werfen, anstupsen: alles erlaubt.",
    pip: "Ich bin Pip. Ich spüre, wie sich dein Handy bewegt.",
    wave: "Ich bin Wave. Ich sehe Bewegung in WLAN-Signalen.",
    iris: "Ich bin Iris. Ich untersuche Augen-Scans aus Kliniken, die ich nie gesehen habe.",
    nori: "Ich bin Nori. Ich mache aus einem Hirn-Scan einen anderen.",
    sat: "Ich bin Sat. Ich schaue immer in die falsche Richtung. Schon bemerkt?",
  },
  facts: [
    { value: "8 Publikationen", label: "4 davon als Erstautor" },
    { value: "20/20", label: "Note der Masterarbeit" },
    { value: "Platz 312 von 50.000+", label: "in der landesweiten Master-Aufnahmeprüfung" },
  ],
  research: {
    title: "Forschung",
    description: "Wie macht man ein lernendes System kleiner und verständlicher, und woher weiß man, wann man ihm glauben darf?",
    sketch: "Die Zeichnungen sind Konzeptskizzen, keine Daten.",
  },
  interests: { title: "Forschungsinteressen" },
  ongoing: { title: "Laufende Projekte", label: "Laufend", collaborator: "Zusammenarbeit", more: "Mehr lesen", less: "Weniger anzeigen" },
  papers: {
    title: "Publikationen",
    types: { Journal: "Zeitschriftenartikel", Conference: "Konferenzbeitrag", Preprint: "Preprint", Abstract: "Abstract" },
    first: "Erstautor",
    scholar: "Zu Google Scholar",
  },
  software: {
    title: "Software",
    description: "Fertige Arbeiten, die man öffnen oder im Quellcode lesen kann.",
    demo: "Live-Demo öffnen",
    store: "Auf Cafe Bazaar ansehen",
    source: "Quellcode lesen",
    paper: "Paper lesen",
    code: "Code ansehen",
    nextTitle: "In Arbeit und Ideen",
    nextText: "Diese Projekte sind nicht fertig. Sie zeigen, wohin ich mich entwickle.",
    more: "Alles auf GitHub ansehen",
  },
  toolkit: {
    title: "Meine Werkzeuge",
    learning: "Lerne ich gerade",
    groups: { ml: "Maschinelles Lernen", signals: "Signale", Frontend: "Web und Mobil", Backend: "Backend", "Data & infra": "Daten und Infrastruktur" },
  },
  experience: { title: "Erfahrung", work: "Arbeit und Lehre", education: "Ausbildung" },
  contact: {
    title: "Kontakt",
    text: "Wenn Ihre Forschungsgruppe an effizienter oder vertrauenswürdiger KI arbeitet oder Sie ein Projekt haben, das sorgfältige Entwicklung braucht, freue ich mich über eine Nachricht.",
    copy: "Adresse kopieren",
    copied: "Kopiert",
    location: "Wohnhaft in Täbris, Iran",
    links: { github: "GitHub", linkedin: "LinkedIn", scholar: "Google Scholar", lab: "NAIRG Lab" },
  },
  status: { Shipped: "Veröffentlicht", Building: "In Arbeit", Concept: "Idee", Published: "Publiziert", Preprint: "Preprint", Planned: "Geplant" },
};
