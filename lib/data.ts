/* ------------------------------------------------------------------
   All site content lives here. Edit this file to update the portfolio.
   Items marked status "Building" / "Concept" / "Planned" are project
   ideas — swap links from "#" to real URLs once they ship.
------------------------------------------------------------------- */

export type Status =
  | "Shipped"
  | "Building"
  | "Concept"
  | "Published"
  | "Preprint"
  | "Planned";
export type FigureName = "cycle" | "imu" | "csi" | "report";

export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  tags: string[];
  category: string;
  status: Status;
  year: string;
  /** Research only: the explanatory sketch (components/site/Figure.tsx). */
  figure?: FigureName;
  /** Software only: a real screenshot in /public/images. Projects with one are shown large. */
  image?: { src: string; width: number; height: number };
  demo?: string;
  github?: string;
  paper?: string;
};

export const profile = {
  name: "Hossein Shahverdi",
  first: "Hossein",
  last: "Shahverdi",
  location: "Tabriz, Iran",
  timezone: "Asia/Tehran",
  email: "h.shahverdi1997@gmail.com",
  links: {
    github: "https://github.com/HosseinShahverdi",
    linkedin: "https://www.linkedin.com/in/hossein-shahverdi/",
    scholar: "https://scholar.google.com/citations?user=dL6DWiQAAAAJ&hl=en",
    lab: "https://nairg.org/",
  },
};

/* ============================ ENGINEERING ============================ */

export type Tier = "core" | "strong" | "learning";
export type Skill = { name: string; tier: Tier; group: string };

export const engineeringSkills: Skill[] = [
  { name: "Next.js", tier: "strong", group: "Frontend" },
  { name: "React", tier: "strong", group: "Frontend" },
  { name: "TypeScript", tier: "strong", group: "Frontend" },
  { name: "Tailwind CSS", tier: "core", group: "Frontend" },
  { name: "Three.js", tier: "strong", group: "Frontend" },
  { name: "Flutter", tier: "strong", group: "Frontend" },
  { name: "Python", tier: "core", group: "Backend" },
  { name: "FastAPI", tier: "core", group: "Backend" },
  { name: "Flask", tier: "strong", group: "Backend" },
  { name: "Django", tier: "strong", group: "Backend" },
  { name: "PHP / Laravel", tier: "strong", group: "Backend" },
  { name: "Node / Express", tier: "strong", group: "Backend" },
  { name: "Go", tier: "learning", group: "Backend" },
  { name: "MySQL", tier: "strong", group: "Data & infra" },
  { name: "MongoDB", tier: "strong", group: "Data & infra" },
  { name: "Linux", tier: "core", group: "Data & infra" },
  { name: "Git", tier: "core", group: "Data & infra" },
  { name: "Docker", tier: "learning", group: "Data & infra" },
  { name: "Kubernetes", tier: "learning", group: "Data & infra" },
  {
    name: "Kali toolchain",
   
    tier: "learning",
    group: "Data & infra",
  },
];

export const engineeringProjects: Project[] = [
  {
    id: "recon-console",
    image: { src: "/images/recon-console.webp", width: 1880, height: 972 },
    title: "Recon Console",
    tagline: "Attack-surface recon that tells you what changed.",
    description:
      "A dashboard that combines subfinder, amass and httpx results, stores them per scope, and re-scans to flag new subdomains automatically. Filter to what changed and export it to your next tool.",
    highlights: [
      "Passive and active subdomain enumeration in one view",
      "Diffs each re-scan against stored assets and flags new hosts",
      "Live status, port, CDN and technology fingerprinting",
      "Filter with is:new to isolate what changed",
    ],
    tags: ["Python", "subfinder", "amass", "httpx", "Security"],
    category: "Web + Security",
    status: "Published",
    year: "2026",
    demo: "/demos/recon-console/",
    github: "https://github.com/HosseinShahverdi/recon_dashboard",
  },
  {
    id: "phantomscope",
    title: "PhantomScope",
    tagline: "Attack-surface recon you can actually read.",
    description:
      "A self-hosted recon console that runs Nmap and service fingerprinting, maps exposed hosts into a live graph, and matches versions against public CVE feeds — so a scan becomes a ranked to-do list instead of a wall of text.",
    highlights: [
      "Async scan workers behind a FastAPI job queue",
      "Live host and port graph rendered in Three.js",
      "CVE matching with severity-ranked findings",
      "Authorised-targets-only scope lock, on by default",
    ],
    tags: ["Next.js", "TypeScript", "FastAPI", "Nmap", "Three.js", "Docker"],
    category: "Web + Security",
    status: "Building",
    year: "2026",
  },
  {
    id: "huci",
    title: "HUCI (Human Cipher)",
    tagline: "A mobile app, shipped to a real app store.",
    description:
      "HUCI is a mobile app by ChanceFlip, published on Cafe Bazaar. I led the app team that built and released it.",
    highlights: [
      "Published on Cafe Bazaar",
      "Led the app team as App Team Lead",
      "Built with Flutter against a REST API",
    ],
    tags: ["Flutter", "Mobile", "REST API"],
    category: "Mobile",
    status: "Shipped",
    year: "2026",
    demo: "https://cafebazaar.ir/app/com.chanceflip.huci?l=en",
  },
  {
    id: "vaultline",
    image: { src: "/images/vaultline.webp", width: 1440, height: 900 },
    title: "VaultLine",
    tagline: "Secrets that burn after reading.",
    description:
      "Zero-knowledge secret sharing. Payloads are encrypted in the browser with AES-GCM, the key never leaves the URL fragment, and the ciphertext is destroyed after one read or a timer. The server never sees plaintext.",
    highlights: [
      "Client-side encryption with the Web Crypto API",
      "One-time links with expiry, view limits and optional passphrase",
      "Rate limiting and a tamper-evident SHA-256 audit log",
      "Runnable Express demo plus a Laravel 11 backend with tests",
    ],
    tags: ["React", "Web Crypto", "Express", "Laravel", "MySQL"],
    category: "Web + Security",
    status: "Published",
    year: "2026",
    github: "https://github.com/HosseinShahverdi/VaultLine",
  },
  {
    id: "promptshield",
    title: "PromptShield",
    tagline: "A firewall for LLM prompts.",
    description:
      "A drop-in proxy in front of any LLM API. Every request is scored for prompt injection, jailbreak patterns and data exfiltration before it reaches the model, and a dashboard shows what was blocked and why.",
    highlights: [
      "OpenAI-compatible reverse proxy in FastAPI",
      "Fine-tuned Transformer classifier plus a rule layer",
      "Human-readable reasons for every block",
      "Per-key policies and allow-lists",
    ],
    tags: ["Python", "FastAPI", "PyTorch", "Transformers", "React"],
    category: "AI + Security",
    status: "Concept",
    year: "2026",
  },
  {
    id: "kinetica",
    title: "Kinetica",
    tagline: "My activity-recognition Transformer as a mobile SDK.",
    description:
      "A Flutter plugin that runs a parameter-efficient Transformer on the phone's IMU stream and emits activity events in real time. No server, and no sensor data leaves the device.",
    highlights: [
      "TFLite export with int8 quantisation",
      "Streaming windowing tuned for low latency",
      "Platform channels for Android and iOS",
      "Privacy-first: fully on-device inference",
    ],
    tags: ["Flutter", "Dart", "TensorFlow Lite", "PyTorch"],
    category: "AI + Mobile",
    status: "Building",
    year: "2026",
  },
  {
    id: "honeycomb",
    title: "Honeycomb",
    tagline: "Watch the internet knock on your door.",
    description:
      "A fleet of containerised low-interaction honeypots (SSH, HTTP) that stream every login attempt and payload to a live 3D globe, turning background noise into threat intelligence you can see.",
    highlights: [
      "One-command Docker deploy per sensor",
      "WebSocket event stream to the dashboard",
      "GeoIP and ASN enrichment",
      "Export findings as STIX bundles",
    ],
    tags: ["Go", "Docker", "WebSockets", "Three.js", "MongoDB"],
    category: "Security",
    status: "Concept",
    year: "2026",
  },
  {
    id: "forgeline",
    title: "Forgeline",
    tagline: "Distributed training from one dashboard.",
    description:
      "A control plane for PyTorch DDP jobs on Kubernetes: launch multi-GPU runs from a web UI, stream logs and metrics live, and resume from checkpoints automatically when a node disappears.",
    highlights: [
      "Kubernetes Jobs driving torchrun",
      "Live loss and GPU metrics over WebSockets",
      "Checkpoint-aware restarts",
      "Next.js dashboard with role-based access",
    ],
    tags: ["Kubernetes", "Docker", "PyTorch", "Next.js"],
    category: "Web + Infra",
    status: "Building",
    year: "2026",
  },
];

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  text: string;
  tags?: string[];
};

export const engineeringTimeline: TimelineItem[] = [
  {
    period: "2026 – now",
    title: "Full-stack developer and Claude Skills specialist",
    org: "Mouneskhah Studio",
    text: "I build websites and write Claude Skills for web and graphic design work.",
  },
  {
    period: "2026 – now",
    title: "Python and AI instructor",
    org: "Farasoo Sepidar Technical and Vocational Complex",
    text: "I teach Python and AI.",
  },
  {
    period: "2025 – now",
    title: "Python and AI instructor",
    org: "Mehr Azin Private School",
    text: "I teach Python and AI to school students.",
  },
  {
    period: "Now",
    title: "Building open-source AI and security tools",
    org: "Independent",
    text: "Building PhantomScope, VaultLine and Forgeline while going deep on Docker, Kubernetes and the Kali toolchain.",
    tags: ["Docker", "Kubernetes", "Nmap", "Burp Suite"],
  },
  {
    period: "2023 – 2024",
    title: "Research intern",
    org: "Biomedical and Neuroscience Research Laboratory",
    text: "Collected EEG and fMRI data for motor and control studies.",
    tags: ["EEG", "fMRI"],
  },
  {
    period: "2020 – 2023",
    title: "Graduate researcher",
    org: "NAIRG Lab, Shahid Beheshti University",
    text: "Designed a lightweight Transformer for on-device activity recognition and built Wi-Fi CSI preprocessing pipelines. Four papers came out of this work.",
    tags: ["PyTorch", "Transformers", "Wi-Fi CSI"],
  },
  {
    period: "2020 – now",
    title: "Language instructor, English and German",
    org: "Private tuition",
    text: "Six years of explaining hard things clearly, one student at a time.",
  },
  {
    period: "2018 – 2022",
    title: "Teaching assistant",
    org: "Sahand University of Technology, Shahid Beheshti University",
    text: "Digital signal processing, telecommunication networks, computer networks and convex optimisation.",
  },
];

/* ============================== RESEARCH ============================== */

export const researchInterests = [
  "Efficient deep learning",
  "Transformers for time series",
  "Explainable AI",
  "Distributed training",
  "Signal processing",
  "Medical imaging",
];

/** Interests that need a sentence or two, shown under the list above. */
export type Interest = { id: string; title: string; text: string };

export const interestDetails: Interest[] = [
  {
    id: "trustworthy-generative-ai",
    title: "Explainable and Trustworthy Generative AI in Medicine",
    text: "I am interested in making medical language and vision-language models easier to verify. Topics include reports grounded in image evidence, interpretability of medical foundation models, counterfactual explanations, clinical agents that abstain when uncertain, and bias auditing.",
  },
];

export type OngoingProject = {
  id: string;
  title: string;
  collaborator: string;
  summary: string;
  /** One string per paragraph. */
  description: string[];
  keywords: string[];
};

export const ongoingProjects: OngoingProject[] = [
  {
    id: "reliable-uncertainty",
    title: "Reliable Uncertainty for Medical Image Segmentation Across Hospitals",
    collaborator: "Dr. Reza Shahbazian",
    summary:
      "Testing whether the uncertainty guarantees of medical segmentation models still hold at hospitals they were not trained on, and how to restore them.",
    description: [
      "A segmentation model trained at one hospital can lose accuracy on images from another, and its uncertainty estimates may stop being trustworthy too. This project asks whether the statistical guarantees of conformal prediction survive that shift, and what it takes to restore them.",
      "We train models on a single hospital's data and test them on the others, using optic disc and cup segmentation across five public fundus datasets (REFUGE, Drishti-GS, ORIGA, BinRushed and Magrabia). The work combines domain generalization through data augmentation, uncertainty estimation, conformal risk control and visual explanations. We are now studying why guarantees fail at new hospitals and how to recover them with little or no new labelled data.",
    ],
    keywords: ["Domain generalization", "Conformal risk control", "Uncertainty quantification", "Medical image segmentation", "Explainable AI"],
  },
  {
    id: "consistent-faults",
    title: "Robust GNSS/IMU Fusion Under Consistent Faults",
    collaborator: "Dr. Elham Ahmadi, University of Vaasa",
    summary:
      "Studying why robust GNSS/IMU fusion can miss satellite faults that agree with each other, and how to detect them.",
    description: [
      "In dense cities, blocked and reflected satellite signals can cause large positioning errors. Robust estimators reduce these errors by down-weighting satellites that disagree with the rest. This project asks what happens when faulty measurements agree with each other and therefore look healthy.",
      "We build a tightly coupled GNSS/IMU factor graph on real urban driving data (UrbanNav, Hong Kong) and inject controlled faults, from single-satellite outliers to errors consistent with a false position. We use these tests to compare robust losses (Huber, Cauchy, Barron) and detectors based on inertial data. Next steps are online, per-epoch measurement weighting and the use of signal authentication as independent evidence of trust.",
    ],
    keywords: ["GNSS/IMU fusion", "Factor graph optimization", "Robust estimation", "Fault detection", "Resilient navigation"],
  },
];

export const researchProjects: Project[] = [
  {
    id: "lite-transformer",
    figure: "imu",
    paper: "https://doi.org/10.54941/ahfe1005972",
    title: "Lightweight Transformer for HAR",
    tagline: "Activity recognition that fits on a phone.",
    description:
      "A parameter-efficient Transformer for on-device inference on streaming smartphone IMU data, benchmarked against CNN and LSTM baselines on public and self-collected datasets. Presented at IHIET-FS 2025 in London.",
    highlights: [
      "Designed for on-device, streaming inference",
      "Benchmarked against CNN and LSTM baselines",
      "Evaluated on public and self-collected datasets",
    ],
    tags: ["PyTorch", "Transformers", "Time series", "Edge AI"],
    category: "Activity recognition",
    status: "Published",
    year: "2023 – 2025",
  },
  {
    id: "csi-har",
    figure: "csi",
    title: "Seeing motion in Wi-Fi",
    tagline: "Edge detection on channel state information.",
    description:
      "Preprocessing pipelines that treat Wi-Fi CSI as an image and extract Canny edge features, sharpening activity boundaries before CNN classification. Published in Information (MDPI) and at ABC 2022.",
    highlights: [
      "Device-free sensing: no wearables required",
      "Canny edge features improve CNN accuracy",
      "Two journal papers and one conference paper",
    ],
    tags: ["Wi-Fi CSI", "CNN", "OpenCV", "Signal processing"],
    category: "Signal processing",
    status: "Published",
    year: "2020 – 2023",
    paper: "https://doi.org/10.3390/info14070404",
  },
  {
    id: "dual-cyclegan",
    github: "https://github.com/HosseinShahverdi/3D-Dual-CycleGAN",
    figure: "cycle",
    paper: "https://doi.org/10.1186/s43055-024-01287-y",
    title: "3D Dual-CycleGAN",
    tagline: "Synthesising MRI contrasts that were never acquired.",
    description:
      "Co-developed a Dual-CycleGAN that predicts one MRI contrast from another. Published in the Egyptian Journal of Radiology and Nuclear Medicine.",
    highlights: [
      "Image-to-image translation between MRI contrasts",
      "Cycle consistency in both directions",
    ],
    tags: ["GANs", "TensorFlow", "MRI"],
    category: "Medical imaging",
    status: "Published",
    year: "2023 – 2024",
  },
  {
    id: "uphair",
    figure: "report",
    paper: "https://doi.org/10.64898/2026.05.01.26349658",
    title: "UPhAIR",
    tagline: "AI explanations a clinician can read.",
    description:
      "A hybrid post-hoc explanation pipeline that couples radiomics with LLM-generated clinical reports for glioma IDH-mutation prediction. Co-author; preprint on medRxiv.",
    highlights: [
      "Radiomics features as the explanation backbone",
      "LLM turns attributions into plain-language reports",
      "Built for neuro-oncology decision support",
    ],
    tags: ["XAI", "Radiomics", "LLMs", "Neuro-oncology"],
    category: "Explainable AI",
    status: "Preprint",
    year: "2025 – 2026",
  },
];

export type Publication = {
  year: number;
  title: string;
  authors: string;
  venue: string;
  type: "Journal" | "Conference" | "Preprint" | "Abstract";
  url?: string;
};

export const publications: Publication[] = [
  {
    year: 2026,
    title:
      "UPhAIR: A hybrid pipeline for generating understandable post-hoc AI reports in glioma IDH mutation status prediction",
    authors:
      "Gorji, A., Shahverdi, H., Saberi, A., Gheiji, B., Farahani, S., Azemi, G., & Di Ieva, A.",
    venue: "medRxiv",
    type: "Preprint",
    url: "https://doi.org/10.64898/2026.05.01.26349658",
  },
  {
    year: 2025,
    title:
      "Lightweight Transformer for robust human activity recognition using smartphone IMU data",
    authors: "Shahverdi, H. & Ghorashi, S. A.",
    venue: "IHIET-FS 2025, University of East London",
    type: "Conference",
    url: "https://doi.org/10.54941/ahfe1005972",
  },
  {
    year: 2024,
    title:
      "Assessing the efficacy of 3D Dual-CycleGAN for multi-contrast MRI synthesis",
    authors:
      "Mahboubisarighieh, A., Shahverdi, H., Jafarpoor Nesheli, S., Alipoor Kermani, M., Niknam, M., Torkashvand, M., & Rezaeijo, S. M.",
    venue: "Egyptian Journal of Radiology and Nuclear Medicine, 55(1)",
    type: "Journal",
    url: "https://doi.org/10.1186/s43055-024-01287-y",
  },
  {
    year: 2024,
    title: "A CSI-based human activity recognition using Canny edge detector",
    authors:
      "Shahverdi, H., Fard Moshiri, P., Nabati, M., Asvadi, R., & Ghorashi, S. A.",
    venue: "ABC 2022, CRC Press / Taylor & Francis",
    type: "Conference",
    url: "https://doi.org/10.1201/9781032636054-5",
  },
  {
    year: 2023,
    title:
      "Enhancing CSI-based human activity recognition by edge-detection techniques",
    authors:
      "Shahverdi, H., Nabati, M., Fard Moshiri, P., Asvadi, R., & Ghorashi, S. A.",
    venue: "Information, 14(7)",
    type: "Journal",
    url: "https://doi.org/10.3390/info14070404",
  },
  {
    year: 2023,
    title:
      "Convolutional neural networks for CSI-based human activity recognition",
    authors:
      "Shahverdi, H., Shahbazian, R., Fard Moshiri, P., Asvadi, R., & Ghorashi, S. A.",
    venue: "Int. Journal of Information & Communication Technology Research",
    type: "Journal",
    url: "https://ijict.itrc.ac.ir/article-1-513",
  },
  {
    year: 2023,
    title:
      "Use of deep image-to-image translations to assess complementary value of imaging modalities: PET and CT in head and neck cancer",
    authors:
      "Rezaeijo, S. M., Mahboubisarighieh, A., Jafarpoor Nesheli, S., Shahverdi, H., Hosseinzadeh, M., Hacihaliloglu, I., Rahmim, A., & Salmanpour, M. R.",
    venue: "Journal of Nuclear Medicine, 64(S1)",
    type: "Abstract",
    url: "https://jnm.snmjournals.org/content/64/supplement_1/P1585",
  },
  {
    year: 2023,
    title:
      "Enhancing multi-contrast MRI synthesis: a novel 3D Dual-CycleGAN approach",
    authors:
      "Mahboubisarighieh, A., Shahverdi, H., Jafarpoor Nesheli, S., Niknam, M., Torkashvand, M., & Rezaeijo, S. M.",
    venue: "Research Square",
    type: "Preprint",
    url: "https://doi.org/10.21203/rs.3.rs-3290544/v1",
  },
];

export const aiSkills: {
  group: string;
  items: { name: string; tier: Tier }[];
}[] = [
  {
    group: "Machine learning",
    items: [
      { name: "PyTorch", tier: "core" },
      { name: "TensorFlow", tier: "core" },
      { name: "Transformers", tier: "core" },
      { name: "Time-series modelling", tier: "core" },
      { name: "GANs", tier: "strong" },
      { name: "Explainable AI", tier: "strong" },
      { name: "scikit-learn", tier: "strong" },
      { name: "OpenCV", tier: "strong" },
    ],
  },
  {
    group: "Signals",
    items: [
      { name: "IMU and sensor streams", tier: "core" },
      { name: "Wi-Fi CSI", tier: "core" },
      { name: "EEG", tier: "strong" },
      { name: "MATLAB", tier: "strong" },
      { name: "Particle filters", tier: "strong" },
    ],
  },
  {
    group: "Security and systems",
    items: [
      { name: "Network protocols", tier: "core" },
      { name: "Linux", tier: "core" },
      { name: "Nmap and Wireshark", tier: "learning" },
      { name: "Burp Suite", tier: "learning" },
      { name: "Metasploit", tier: "learning" },
      { name: "Docker and Kubernetes", tier: "learning" },
    ],
  },
];

export const education: TimelineItem[] = [
  {
    period: "2019 – 2023",
    title: "M.Sc. in Telecommunications Engineering",
    org: "Shahid Beheshti University",
    text: "Thesis on recognising activities from phone motion sensors, with a stacked denoising autoencoder and SHAP feature selection, graded 20/20. Third-highest GPA in the cohort. Admitted after ranking 312 of more than 50,000 in the national entrance exam.",
  },
  {
    period: "2016 – 2020",
    title: "B.Sc. in Electrical Engineering",
    org: "Sahand University of Technology",
    text: "Final project on object tracking with particle filters. Top 4% of more than 500,000 in the national entrance exam.",
  },
];

export const references = [
  {
    name: "Prof. Seyed Ali Ghorashi",
    role: "M.Sc. thesis advisor",
    org: "University of East London",
  },
  {
    name: "Dr. Reza Shahbazian",
    role: "Research collaborator",
    org: "University of Calabria",
  },
  {
    name: "Dr. Arman Gorji",
    role: "Supervisor and Collaborator",
    org: "Hamadan University of Medical Sciences and Health Services",
  },
];
