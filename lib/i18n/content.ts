import {
  engineeringProjects, researchProjects, engineeringTimeline, education, interestDetails, ongoingProjects, researchInterests,
  type Interest, type OngoingProject, type Project, type TimelineItem,
} from "@/lib/data";
import type { Locale } from "./config";

type ProjectDe = Pick<Project, "tagline" | "description" | "highlights" | "category">;

const PROJECTS_DE: Record<string, ProjectDe> = {
  "recon-console": {
    category: "Web + Sicherheit",
    tagline: "Angriffsflächen-Recon, das zeigt, was sich geändert hat.",
    description: "Ein Dashboard, das Ergebnisse von subfinder, amass und httpx bündelt, pro Scope speichert und bei jedem neuen Scan neue Subdomains automatisch markiert. Auf Änderungen filtern und in das nächste Werkzeug exportieren.",
    highlights: ["Passive und aktive Subdomain-Enumeration in einer Ansicht", "Vergleicht jeden Re-Scan mit gespeicherten Assets und markiert neue Hosts", "Live-Status, Port-, CDN- und Technologie-Fingerprinting", "Mit is:new auf das Neue filtern"],
  },
  phantomscope: {
    category: "Web + Sicherheit",
    tagline: "Angriffsflächen-Recon, den man wirklich lesen kann.",
    description: "Eine selbst gehostete Recon-Konsole mit Nmap und Service-Fingerprinting. Sie bildet erreichbare Hosts in einem Live-Graphen ab und gleicht Versionen mit öffentlichen CVE-Feeds ab, sodass aus einem Scan eine priorisierte To-do-Liste statt einer Textwand wird.",
    highlights: ["Asynchrone Scan-Worker hinter einer FastAPI-Job-Queue", "Live-Graph aus Hosts und Ports in Three.js", "CVE-Abgleich mit nach Schweregrad sortierten Funden", "Scope-Sperre nur für autorisierte Ziele, standardmäßig aktiv"],
  },
  vaultline: {
    category: "Web + Sicherheit",
    tagline: "Geheimnisse, die nach dem Lesen verbrennen.",
    description: "Zero-Knowledge-Austausch von Geheimnissen. Inhalte werden im Browser mit AES-GCM verschlüsselt, der Schlüssel verlässt nie das URL-Fragment, und der Geheimtext wird nach einmaligem Lesen oder per Timer zerstört. Der Server sieht nie Klartext.",
    highlights: ["Clientseitige Verschlüsselung mit der Web Crypto API", "Einmal-Links mit Ablauf, Abruflimit und optionaler Passphrase", "Rate Limiting und manipulationssicheres SHA-256-Audit-Log", "Lauffähige Express-Demo plus Laravel-11-Backend mit Tests"],
  },
  huci: {
    category: "Mobil",
    tagline: "Eine mobile App, veröffentlicht in einem echten App-Store.",
    description: "HUCI ist eine mobile App von ChanceFlip, veröffentlicht auf Cafe Bazaar. Ich leitete das App-Team, das sie gebaut und veröffentlicht hat.",
    highlights: ["Veröffentlicht auf Cafe Bazaar", "Leitung des App-Teams als App Team Lead", "Mit Flutter gegen eine REST-API gebaut"],
  },
  promptshield: {
    category: "KI + Sicherheit",
    tagline: "Eine Firewall für LLM-Prompts.",
    description: "Ein Drop-in-Proxy vor jeder LLM-API. Jede Anfrage wird auf Prompt-Injection, Jailbreak-Muster und Datenabfluss bewertet, bevor sie das Modell erreicht, und ein Dashboard zeigt, was blockiert wurde und warum.",
    highlights: ["OpenAI-kompatibler Reverse-Proxy in FastAPI", "Feinabgestimmter Transformer-Klassifikator plus Regelschicht", "Verständliche Begründung für jede Blockierung", "Richtlinien und Allow-Lists pro Schlüssel"],
  },
  kinetica: {
    category: "KI + Mobil",
    tagline: "Mein Transformer zur Aktivitätserkennung als mobiles SDK.",
    description: "Ein Flutter-Plugin, das einen parametereffizienten Transformer auf dem IMU-Datenstrom des Telefons ausführt und Aktivitätsereignisse in Echtzeit liefert. Kein Server, und keine Sensordaten verlassen das Gerät.",
    highlights: ["TFLite-Export mit int8-Quantisierung", "Streaming-Fenster für niedrige Latenz", "Platform Channels für Android und iOS", "Datenschutz zuerst: Inferenz vollständig auf dem Gerät"],
  },
  honeycomb: {
    category: "Sicherheit",
    tagline: "Beobachten, wie das Internet an die Tür klopft.",
    description: "Eine Flotte containerisierter Low-Interaction-Honeypots (SSH, HTTP), die jeden Anmeldeversuch und jede Payload auf einen 3D-Globus streamen und so Hintergrundrauschen in sichtbare Bedrohungsinformationen verwandeln.",
    highlights: ["Ein-Befehl-Docker-Deployment pro Sensor", "WebSocket-Eventstream zum Dashboard", "GeoIP- und ASN-Anreicherung", "Funde als STIX-Bundles exportieren"],
  },
  forgeline: {
    category: "Web + Infrastruktur",
    tagline: "Verteiltes Training aus einem Dashboard.",
    description: "Eine Steuerungsebene für PyTorch-DDP-Jobs auf Kubernetes: Multi-GPU-Läufe per Web-UI starten, Logs und Metriken live verfolgen und automatisch von Checkpoints fortsetzen, wenn ein Knoten ausfällt.",
    highlights: ["Kubernetes Jobs steuern torchrun", "Live-Loss- und GPU-Metriken über WebSockets", "Checkpoint-bewusste Neustarts", "Next.js-Dashboard mit rollenbasiertem Zugriff"],
  },
  "lite-transformer": {
    category: "Aktivitätserkennung",
    tagline: "Aktivitätserkennung, die auf ein Handy passt.",
    description: "Ein parametereffizienter Transformer für Inferenz auf dem Gerät mit gestreamten Smartphone-IMU-Daten, verglichen mit CNN- und LSTM-Baselines auf öffentlichen und selbst erhobenen Datensätzen. Vorgestellt auf der IHIET-FS 2025 in London.",
    highlights: ["Für Streaming-Inferenz auf dem Gerät entworfen", "Gegen CNN- und LSTM-Baselines getestet", "Auf öffentlichen und eigenen Datensätzen evaluiert"],
  },
  "csi-har": {
    category: "Signalverarbeitung",
    tagline: "Kantenerkennung auf WLAN-Kanalinformationen.",
    description: "Vorverarbeitung, die WLAN-CSI als Bild behandelt und Canny-Kantenmerkmale extrahiert, um Aktivitätsgrenzen vor der CNN-Klassifikation zu schärfen. Veröffentlicht in Information (MDPI) und auf der ABC 2022.",
    highlights: ["Gerätefreie Sensorik: keine Wearables nötig", "Canny-Kantenmerkmale verbessern die CNN-Genauigkeit", "Zwei Zeitschriftenartikel und ein Konferenzbeitrag"],
  },
  "dual-cyclegan": {
    category: "Medizinische Bildgebung",
    tagline: "MRT-Kontraste synthetisieren, die nie aufgenommen wurden.",
    description: "Mitentwicklung eines Dual-CycleGAN, das einen MRT-Kontrast aus einem anderen vorhersagt. Veröffentlicht im Egyptian Journal of Radiology and Nuclear Medicine.",
    highlights: ["Bild-zu-Bild-Übersetzung zwischen MRT-Kontrasten", "Zyklenkonsistenz in beide Richtungen"],
  },
  uphair: {
    category: "Erklärbare KI",
    tagline: "KI-Erklärungen, die Ärztinnen und Ärzte lesen können.",
    description: "Eine hybride Post-hoc-Erklärpipeline, die Radiomics mit LLM-generierten klinischen Berichten für die Vorhersage der IDH-Mutation bei Gliomen koppelt. Co-Autor; Preprint auf medRxiv.",
    highlights: ["Radiomics-Merkmale als Rückgrat der Erklärung", "Ein LLM macht aus Attributionen verständliche Berichte", "Für die Entscheidungsunterstützung in der Neuroonkologie gebaut"],
  },
};

type TimeDe = Pick<TimelineItem, "title" | "org" | "text"> & { period?: string };

const ENG_TIMELINE_DE: TimeDe[] = [
  { period: "2026 – heute", title: "Full-Stack-Entwickler und Spezialist für Claude Skills", org: "Mouneskhah Studio", text: "Ich baue Websites und schreibe Claude Skills für Web- und Grafikdesign." },
  { period: "2026 – heute", title: "Dozent für Python und KI", org: "Farasoo Sepidar, Zentrum für technische und berufliche Bildung", text: "Ich unterrichte Python und KI." },
  { period: "2025 – heute", title: "Lehrer für Python und KI", org: "Privatschule Mehr Azin", text: "Ich unterrichte Schülerinnen und Schüler in Python und KI." },
  { period: "Jetzt", title: "Open-Source-Werkzeuge für KI und Sicherheit", org: "Selbstständig", text: "PhantomScope, VaultLine und Forgeline entstehen öffentlich, während ich mich in Docker, Kubernetes und die Kali-Toolchain vertiefe." },
  { period: "2023 – 2024", title: "Forschungspraktikum", org: "Labor für biomedizinische und neurowissenschaftliche Forschung", text: "Erhebung von EEG- und fMRT-Daten für Studien zu Motorik und Kontrolle." },
  { period: "2020 – 2023", title: "Wissenschaftlicher Mitarbeiter", org: "NAIRG Lab, Shahid-Beheshti-Universität", text: "Entwurf eines leichtgewichtigen Transformers zur Aktivitätserkennung auf dem Gerät und Aufbau von WLAN-CSI-Vorverarbeitung. Daraus entstanden vier Veröffentlichungen." },
  { period: "2020 – heute", title: "Sprachlehrer für Englisch und Deutsch", org: "Privatunterricht", text: "Sechs Jahre lang schwierige Dinge klar erklärt, Schüler für Schüler." },
  { period: "2018 – 2022", title: "Tutor und Lehrassistent", org: "Sahand-Technische-Universität, Shahid-Beheshti-Universität", text: "Digitale Signalverarbeitung, Telekommunikationsnetze, Rechnernetze und konvexe Optimierung." },
];

const EDUCATION_DE: TimeDe[] = [
  { title: "M.Sc. Telekommunikationstechnik", org: "Shahid-Beheshti-Universität", text: "Abschlussarbeit zur Erkennung von Aktivitäten aus Bewegungssensoren von Smartphones, mit gestapeltem Denoising-Autoencoder und SHAP-Merkmalsauswahl, bewertet mit 20/20. Drittbester Notenschnitt des Jahrgangs. Zulassung nach Platz 312 von über 50.000 in der landesweiten Aufnahmeprüfung." },
  { title: "B.Sc. Elektrotechnik", org: "Sahand-Technische-Universität", text: "Abschlussprojekt zur Objektverfolgung mit Partikelfiltern. Top 4 % von über 500.000 in der landesweiten Aufnahmeprüfung." },
];

const INTERESTS_DE: Record<string, Pick<Interest, "title" | "text">> = {
  "trustworthy-generative-ai": {
    title: "Erklärbare und vertrauenswürdige generative KI in der Medizin",
    text: "Mich interessiert, wie sich medizinische Sprach- und Vision-Language-Modelle leichter überprüfen lassen. Dazu gehören in Bildbefunden verankerte Berichte, die Interpretierbarkeit medizinischer Foundation-Modelle, kontrafaktische Erklärungen, klinische Agenten, die sich bei Unsicherheit enthalten, und die Prüfung auf Verzerrungen.",
  },
};

const ONGOING_DE: Record<string, Pick<OngoingProject, "title" | "collaborator" | "summary" | "description">> = {
  "reliable-uncertainty": {
    title: "Verlässliche Unsicherheit für die medizinische Bildsegmentierung über Krankenhäuser hinweg",
    collaborator: "Dr. Reza Shahbazian",
    summary: "Prüft, ob die Unsicherheitsgarantien medizinischer Segmentierungsmodelle in Krankenhäusern gelten, auf deren Daten sie nicht trainiert wurden, und wie sie sich wiederherstellen lassen.",
    description: [
      "Ein Segmentierungsmodell, das in einem Krankenhaus trainiert wurde, kann auf Bildern aus einem anderen an Genauigkeit verlieren, und auch seine Unsicherheitsschätzungen sind dann möglicherweise nicht mehr vertrauenswürdig. Dieses Projekt fragt, ob die statistischen Garantien der konformen Vorhersage diese Verschiebung überstehen und was nötig ist, um sie wiederherzustellen.",
      "Wir trainieren Modelle mit den Daten eines einzigen Krankenhauses und testen sie auf den übrigen, anhand der Segmentierung von Sehnervenkopf und Exkavation in fünf öffentlichen Fundus-Datensätzen (REFUGE, Drishti-GS, ORIGA, BinRushed und Magrabia). Die Arbeit verbindet Domänengeneralisierung durch Datenaugmentierung, Unsicherheitsschätzung, konforme Risikokontrolle und visuelle Erklärungen. Derzeit untersuchen wir, warum Garantien in neuen Krankenhäusern versagen und wie sie sich mit wenigen oder ganz ohne neue annotierte Daten zurückgewinnen lassen.",
    ],
  },
  "consistent-faults": {
    title: "Robuste GNSS/IMU-Fusion bei konsistenten Fehlern",
    collaborator: "Dr. Elham Ahmadi, Universität Vaasa",
    summary: "Untersucht, warum robuste GNSS/IMU-Fusion Satellitenfehler übersehen kann, die miteinander übereinstimmen, und wie man sie erkennt.",
    description: [
      "In dicht bebauten Städten können blockierte und reflektierte Satellitensignale große Positionsfehler verursachen. Robuste Schätzer verringern diese Fehler, indem sie Satelliten, die von den übrigen abweichen, schwächer gewichten. Dieses Projekt fragt, was geschieht, wenn fehlerhafte Messungen miteinander übereinstimmen und deshalb gesund aussehen.",
      "Wir bauen einen eng gekoppelten GNSS/IMU-Faktorgraphen auf realen städtischen Fahrdaten (UrbanNav, Hongkong) und fügen kontrollierte Fehler ein, von Ausreißern einzelner Satelliten bis zu Fehlern, die zu einer falschen Position passen. Mit diesen Tests vergleichen wir robuste Verlustfunktionen (Huber, Cauchy, Barron) und Detektoren auf Basis von Inertialdaten. Die nächsten Schritte sind eine Online-Gewichtung der Messungen pro Epoche und die Nutzung von Signalauthentifizierung als unabhängiger Vertrauensnachweis.",
    ],
  },
};

const TAGS_DE: Record<string, string> = { Security: "Sicherheit", Mobile: "Mobil", "Time series": "Zeitreihen", "Signal processing": "Signalverarbeitung", Transformers: "Transformer", 
  "Efficient deep learning": "Effizientes Deep Learning", "Transformers for time series": "Transformer für Zeitreihen", "Explainable AI": "Erklärbare KI", "Distributed training": "Verteiltes Training", "Medical imaging": "Medizinische Bildgebung",
  "Domain generalization": "Domänengeneralisierung", "Conformal risk control": "Konforme Risikokontrolle", "Uncertainty quantification": "Unsicherheitsquantifizierung", "Medical image segmentation": "Medizinische Bildsegmentierung",
  "GNSS/IMU fusion": "GNSS/IMU-Fusion", "Factor graph optimization": "Faktorgraph-Optimierung", "Robust estimation": "Robuste Schätzung", "Fault detection": "Fehlererkennung", "Resilient navigation": "Resiliente Navigation", "Wi-Fi CSI": "WLAN-CSI" };

const tag = (text: string, locale: Locale) => (locale === "en" ? text : (TAGS_DE[text] ?? text));

const mapProject = (p: Project, locale: Locale): Project => {
  if (locale === "en") return p;
  const d = PROJECTS_DE[p.id];
  return d ? { ...p, ...d, tags: p.tags.map((t) => TAGS_DE[t] ?? t) } : p;
};
const mapTimeline = (items: TimelineItem[], de: TimeDe[], locale: Locale): TimelineItem[] =>
  locale === "en" ? items : items.map((it, i) => ({ ...it, ...de[i], period: de[i]?.period ?? it.period, tags: it.tags?.map((t) => TAGS_DE[t] ?? t) }));

export function getContent(locale: Locale) {
  return {
    engineeringProjects: engineeringProjects.map((p) => mapProject(p, locale)),
    researchProjects: researchProjects.map((p) => mapProject(p, locale)),
    engineeringTimeline: mapTimeline(engineeringTimeline, ENG_TIMELINE_DE, locale),
    researchInterests: researchInterests.map((i) => tag(i, locale)),
    interestDetails: interestDetails.map((i) => (locale === "en" ? i : { ...i, ...INTERESTS_DE[i.id] })),
    ongoingProjects: ongoingProjects.map((p) => (locale === "en" ? p : { ...p, ...ONGOING_DE[p.id], keywords: p.keywords.map((k) => tag(k, locale)) })),
    education: mapTimeline(education, EDUCATION_DE, locale),
  };
}
