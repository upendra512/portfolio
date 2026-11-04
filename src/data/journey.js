export const chapters = [
  { id: "intro", num: "00", label: "The Introduction" },
  { id: "beginning", num: "01", label: "The Beginning" },
  { id: "growth", num: "02", label: "Building for Growth" },
  { id: "experience", num: "03", label: "Exploring New Frontiers" },
  { id: "community", num: "04", label: "Bringing People Together" },
  { id: "skills", num: "05", label: "Skills" },
  { id: "next", num: "06", label: "What Comes Next" },
  { id: "contact", num: "07", label: "The Conversation" },
];

export const navLinks = [
  { label: "Journey", href: "#beginning" },
  { label: "Experience", href: "#experience" },
  { label: "Community", href: "#community" },
  { label: "Skills", href: "#skills" },
  { label: "Growth Idea", href: "#next" },
  { label: "Contact", href: "#contact" },
];

export const skills = [
  { name: "JavaScript", group: "Languages", tagline: "Interfaces that move with intent." },
  { name: "TypeScript", group: "Languages", tagline: "Systems with clearer edges." },
  { name: "HTML", group: "Web", tagline: "Structure before surface." },
  { name: "CSS", group: "Web", tagline: "The visual system in code." },
  { name: "Tailwind", group: "Web", tagline: "Fast, consistent interfaces." },
  { name: "Python", group: "AI & Data", tagline: "From experiment to automation." },
  { name: "React", group: "Web", tagline: "Composable product surfaces." },
  { name: "Next.js", group: "Web", tagline: "Products ready to ship." },
  { name: "Vue", group: "Web", tagline: "Simple, expressive frontends." },
  { name: "Node.js", group: "Backend", tagline: "The connective tissue." },
  { name: "PHP", group: "Backend", tagline: "Reliable production foundations." },
  { name: "Odoo", group: "Systems", tagline: "Business workflows made useful." },
  { name: "PostgreSQL", group: "Data", tagline: "Decisions grounded in data." },
  { name: "Docker", group: "Infrastructure", tagline: "Repeatable environments." },
  { name: "Git", group: "Workflow", tagline: "Building in public, carefully." },
];

export const intro = {
  eyebrow: "Upendra Singh — GTM Engineering / AI Products / Community Building / Web3 Explorer / Developer",
  headlineA: "I build systems that help ideas find their way into the world.",
  headlineB: "",
  para: "I work at the intersection of go-to-market engineering, AI products and emerging technology. I enjoy finding the signal in a noisy market, turning repetitive growth work into systems and bringing people together around ideas worth building.",
  pixelHint: "Click to assemble",
};

export const beginning = {
  paras: [
    "I started in mechanical engineering and manufacturing science at IIT Kharagpur, with a micro-specialisation in artificial intelligence and applications.",
    "The foundation matters less for the machines and more for the habit of mind: complex systems become approachable when you break them into constraints, components and testable decisions. Robotics, mechatronics and battery modelling taught me to respect the gap between a model and reality — and to close it with measurement and iteration.",
  ],
  pull: "Constraints, components, testable decisions.",
  after: "That habit now runs through everything I build: research before output, working versions before polished ones, systems before stunts.",
};

export const gtm = {
  role: "Founding GTM Engineering & AI Product Lead",
  intro:
    "My work here was primarily GTM-side: connecting research, prospect intelligence and AI-assisted creative workflows into a repeatable engine for adoption.",
  learned:
    "A product does not grow because it has more features. It grows when the right people discover it, understand its value quickly and have a reason to come back. So I treat GTM as a system: data in, insight out, action across channels, feedback into the product.",
};

export const gtmStages = [
  {
    key: "research",
    title: "Research",
    text: "Public-data research and competitor study — markets, brands, ad patterns and creative examples collected into usable inputs.",
  },
  {
    key: "discovery",
    title: "Prospect discovery",
    text: "Compliant public-data research and lead discovery — finding the right people and context so outreach can be relevant instead of generic.",
  },
  {
    key: "intelligence",
    title: "Lead intelligence",
    text: "Connecting research and prospect signals into repeatable inputs for brand-intelligence and creative-generation workflows.",
  },
  {
    key: "outreach",
    title: "Outreach",
    text: "LinkedIn, email and WhatsApp outreach automation — repeatable multi-channel reach-out and follow-up workflows.",
  },
  {
    key: "learning",
    title: "Follow-up & learning",
    text: "Follow-up sequences and feedback loops — what the market answered feeding back into research and creative direction.",
  },
];

export const productContext = {
  attribution:
    "Product/team-reported figures from the public DVYB case study and the OpenflowAI product page — not personal performance metrics.",
  dvyb: {
    name: "DVYB",
    desc: "An AI platform for creators and brands that learns a brand's or user's vibe and generates on-tone content, ads and campaigns.",
    figures: [
      { value: "200+", label: "brands onboarded" },
      { value: "20,000+", label: "creatives created" },
    ],
  },
  openflow: {
    name: "OpenflowAI",
    desc: "An open-source creative-strategy workflow, moving from research to brief, ad production and performance iteration.",
    facts: [
      "Four specialist domains — Customer, Brand, Presentation and Performance.",
      "Five-step research-to-ad workflow: add research sources → agent synthesis → write the brief → ship the ad → analyse and iterate.",
    ],
  },
};

export const experience = [
  {
    id: "deakin",
    org: "Deakin University",
    role: "Research Intern",
    status: "Completed",
    field: "Quantum Machine Learning",
    title: "QAttn-Health: Quantum Attention-Guided Feature Selection",
    summary:
      "Developed a quantum attention-guided feature-selection method that used quantum-state fidelity to learn feature importance — selecting a six-feature panel from 26 preprocessed clinical features in the Wisconsin Diagnostic Breast Cancer dataset.",
    metrics: ["94.95% ± 2.17% accuracy", "95.98% ± 1.76% F1-score", "98.82% ± 0.76% AUROC"],
    metricsNote: "Across 25 stratified runs of the downstream quantum neural network.",
    expanded: {
      approach:
        "The Wisconsin Diagnostic Breast Cancer dataset contains 30 clinical measurements. After preprocessing and correlation filtering, 26 features remained. QAttn-Health learned feature importance using quantum-state fidelity and selected a six-feature panel for the downstream quantum neural network. The training objective combined classification loss, feature sparsity, attention concentration, circuit-depth cost and noise sensitivity.",
      bullets: [
        "Reduced the downstream feature panel from 26 to 6 clinical features while maintaining 94.95% mean accuracy, measured across 25 stratified runs, by developing QAttn-Health, a trainable quantum-fidelity attention mechanism for feature selection.",
        "Achieved 94.95% ± 2.17% accuracy, 95.98% ± 1.76% F1-score and 98.82% ± 0.76% AUROC, measured over 25 stratified runs, by training a downstream quantum neural network on the selected six-feature panel.",
        "Compared quantum-fidelity attention with a classical learned-attention selector under matched preprocessing, classifier, feature budget and data splits, measuring mean accuracies of 0.9495 and 0.9326 respectively.",
        "Characterised the feature-budget/noise trade-off in a separate experiment, measuring 0.9523 ideal accuracy for the k=8 configuration and 0.5700 at noise level p=0.10, across four feature/qubit budgets and five noise levels — distinct from the selected six-feature configuration.",
        "Investigated feature-selection stability under controlled redundancy, measuring Jaccard similarity, Kendall correlation, accuracy, F1-score and AUROC across 25 seeds on synthetic datasets.",
        "Tracked attention concentration during training, observing the effective rank decrease from 3.216 to 2.354 over 60 epochs through singular-value-spectrum analysis.",
        "Ran a representative hardware execution: a six-qubit QNN transpiled and run on IBM ibm_marrakesh, with circuit depth 231 and 76 two-qubit gates — a representative execution, not a 25-run hardware benchmark.",
      ],
      note: "Resource-aware quantum feature selection evaluated through simulation, IBM calibration-informed noise models and a representative IBM Quantum hardware execution. This work does not claim quantum advantage. The k=8 noise experiment is separate from the selected six-feature configuration.",
      methods:
        "Qiskit · quantum-state fidelity · variational QNNs · stratified repeated evaluation · AUROC / F1 · Pareto analysis · ablation & stability analysis · IBM Quantum · circuit transpilation & gate-count analysis",
    },
  },
  {
    id: "tesseris",
    org: "Tesseris",
    role: "AI & Web3 Product Intern",
    summary:
      "Worked on product strategy and tokenomics considerations for AI-powered Web3 products — tokenised RWA-agent concepts across a six-product ecosystem, rewards and community-growth mechanics, and pre-TGE ecosystem, governance and engagement planning.",
    expanded: {
      bullets: [
        "Worked on product strategy and tokenomics considerations for AI-powered Web3 products.",
        "Worked on tokenised real-world-asset agent concepts across the Tessflow, TessPay, TessX, TessStudio, TessIndex and TessChain ecosystem.",
        "Contributed to rewards systems and community-growth mechanics across Discord, Telegram, X, LinkedIn and Farcaster.",
        "Contributed to pre-TGE ecosystem strategy and DAO-phase governance and engagement planning.",
      ],
      note: "Role context only — no product outcomes, adoption metrics or token-launch claims.",
    },
  },
];

export const community = {
  paras: [
    "At IIT Kharagpur I found the other half of building: people. I helped build and lead student communities around blockchain and emerging technology — growing from member to coordinator roles in the Kharagpur Blockchain Society, the Algorand Blockchain Club and related campus initiatives.",
  ],
  eibs: "The largest of these was the East India Blockchain Summit — East India's largest student-run blockchain hackathon. A 50+ member organising team brought together 1,000+ attendees and 500+ project submissions, on a ₹5L+ budget carried through sponsorship conversations, logistics, event tracks and stakeholder coordination. Ecosystem partners included Bybit, Avalanche, Arbitrum, ICP and the IEEE Blockchain Community, among others.",
  after:
    "What I take from it: adoption is built through people as much as through technology. Giving students spaces to learn, experiment and collaborate — and doing the unglamorous coordination that makes events actually happen — is its own kind of engineering.",
};

export const growthIdea = {
  label: "Proposed concept — not an executed campaign",
  name: "Speak to Ship",
  thesis: "Your next useful idea doesn't need to start with a blank document. It can start with your voice.",
  desc: "A proposed voice-first creation challenge for students, founders, developers and startup builders in India — using voice to move from first thought to useful output: a product concept, a PRD, a campaign, an outreach draft, a prototype, a launch story.",
  loop: "Activation → habit → sharing → referral, distributed through creator and campus communities.",
};

export const contact = {
  links: [
    { label: "LinkedIn", handle: "upendra-singh-69642a18b", href: "https://www.linkedin.com/in/upendra-singh-69642a18b" },
    { label: "X", handle: "@upendras29", href: "https://x.com/upendras29" },
    { label: "GitHub", handle: "upendra512", href: "https://github.com/upendra512" },
    { label: "Email", handle: "upendrasingh6537@gmail.com", href: "mailto:upendrasingh6537@gmail.com" },
  ],
};
