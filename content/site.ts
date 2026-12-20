/**
 * Everything on the site that is not a project lives here.
 * Edit the words freely; keep every number real and defensible.
 */

export const site = {
  name: "Gagan Shivanna",
  url: "https://gagann-shivanna.vercel.app",
  location: "Los Angeles, CA",
  email: "gaganshivannaofficial@gmail.com",
  resume: "/Gagan_Shivanna_Resume.pdf",
  /** Which design the whole site uses: "trace" (your career as one distributed trace), "vantage" (dark, point cloud) or "cobalt" (light, engineering doc). All stay previewable at /trace, /vantage and /cobalt. */
  template: "vantage" as "trace" | "vantage" | "cobalt",
  links: {
    github: "https://github.com/GaganShivanna",
    linkedin: "https://www.linkedin.com/in/gaganshivanna",
  },
  /** The hero: a head of seven words or fewer and one sentence of twelve or fewer. */
  hero: {
    headline: "Systems that keep models running.",
    lede: "I'm Gagan, building AI infrastructure, inference, agents and distributed backends.",
  },
  availability: "Graduating May 2027. Open to new-grad software engineering roles across AI infrastructure, inference, agent systems and backend.",
  description:
    "Gagan Shivanna, MS Computer Science at USC. AI infrastructure, inference, distributed systems and backend engineering.",
};

/** What the work is about. Each area lists the projects that show it (by slug). */
export const focus = [
  {
    title: "Training that survives failure",
    body: "A lost worker should cost minutes, not the run.",
    stack: ["PyTorch DDP", "Go", "Kubernetes"],
    projects: ["aegis"],
  },
  {
    title: "Inference on a latency budget",
    body: "Retrieval, ranking and checks inside one request.",
    stack: ["FAISS", "Redis", "FastAPI"],
    projects: ["two-tower-recsys", "stride"],
  },
  {
    title: "Agents you can audit",
    body: "Multi-step agents that show their sources, routing and checkpoints.",
    stack: ["LangGraph", "MCP", "FastAPI"],
    projects: ["searchrank", "crisisbridge"],
  },
  {
    title: "Storage and services that stay up",
    body: "Replicated, streamed and tested by killing peers.",
    stack: ["Go", "gRPC", "Prometheus"],
    projects: ["p2p-storage"],
  },
];

export const experience: { short?: string; role: string; org: string; start: string; end: string; when: string; line: string }[] = [
  {
    role: "Software Developer Intern",
    org: "Supraja Technologies",
    start: "2024-02",
    end: "2024-07",
    when: "Feb to Jul 2024",
    line: "Python and FastAPI backend for a Chrome extension handling 200+ URLs. Page load latency down 30%.",
  },
  {
    role: "Software Developer Intern",
    org: "Cranes Varsity",
    start: "2023-03",
    end: "2023-07",
    when: "Mar to Jul 2023",
    line: "Real-time ingestion of 100+ sensor readings a second to AWS. Leak alert response time down 70%.",
  },
  {
    short: "Rooman, ambassador",
    role: "Campus Ambassador",
    org: "Rooman Technologies",
    start: "2024-09",
    end: "2025-02",
    when: "Sep 2024 to Feb 2025",
    line: "Led student volunteers for technical and networking events.",
  },
  {
    short: "Orientation leader",
    role: "Viterbi Graduate Orientation Leader",
    org: "University of Southern California",
    start: "2025-12",
    end: "now",
    when: "Dec 2025 to now",
    line: "",
  },
];

/** Newest first. */
export const education = [
  { id: "usc", short: "USC", start: "2025-08", end: "2027-05", school: "University of Southern California", degree: "MS, Computer Science", when: "Aug 2025 to May 2027" },
  { id: "vtu", short: "VTU", start: "2021-08", end: "2025-05", school: "Visvesvaraya Technological University", degree: "BE, Computer Science and Engineering", when: "Aug 2021 to May 2025" },
];

/** Hackathon wins: shown big on the home page. `figure` is the headline number, `unit` what it counts. */
export const wins = [
  { figure: "50,000+", unit: "teams", title: "Smart India Hackathon, Grand Finale winner", detail: "#1 in the Blockchain domain, from 500 finalists", year: "2023", date: "2023-12", approx: true },
  { figure: "2×", unit: "champion", title: "USC TieHub hackathons", detail: "Including winning Origin Weekend Impact, sponsored by Google", year: "", date: "2026-02", approx: true },
  { figure: "Top 25", unit: "of 400", title: "FKCCI Manthan business plan", detail: "For Secure Sky Connect, drone blood delivery", year: "", date: "2023-09", approx: true },
];
// Years left blank where they weren't on the old site: fill them in.
