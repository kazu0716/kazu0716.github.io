export type SkillGroup = {
  title: string;
  items: string[];
};

/** A bullet; `links` point to public evidence for it. */
export type Highlight =
  | string
  | { text: string; links: { label: string; url: string }[] };

/** One stint within an org; name is the full title, with the focus area if needed. */
export type Position = {
  name: string;
  period: string;
  /** e.g. "concurrent" for a role held alongside another. */
  note?: string;
  highlights: Highlight[];
};

/** One org, rendered as a timeline of positions (newest first). */
export type Experience = {
  org: string;
  orgUrl?: string;
  period: string;
  location: string;
  positions: Position[];
};

export type Project = {
  name: string;
  role?: string;
  period: string;
  description: string;
  tags: string[];
};

export type Certification = {
  name: string;
  note?: string;
};

export type OSSContribution = {
  name: string;
  url: string;
  description: string;
  tags: string[];
};

export type WritingKind = "Article" | "Blog" | "Patent" | "Paper" | "Talk" | "Interview" | "Quote";

export type WritingItem = {
  title: string;
  url: string;
  outlet: string;
  date: string;
  kind: WritingKind;
  lang?: "ja";
  /** What it covers, in one to three lines, plus my role if I did not write it. */
  note?: string;
  /** Secondary links shown next to the outlet (e.g. the event's session page). */
  links?: { label: string; url: string }[];
};

/** Opens a Japanese page already machine-translated into English. */
const inEnglish = (url: string) => ({
  label: "English (Google Translate)",
  url: `https://translate.google.com/translate?sl=ja&tl=en&hl=en&u=${encodeURIComponent(url)}`,
});

export const profile = {
  name: "Kazuki Odo",
  title: "Staff Software Engineer",
  subtitle: "AI Infrastructure",
  tags: ["Turing, Inc.", "Tokyo Area, Japan", "13+ years"],
  lead:
    "I build and operate GPU clusters and ML platforms on AWS, Google Cloud, and on-premises infrastructure. My background spans site reliability engineering, full-stack development, enterprise cloud architecture, and network security.",
  links: {
    linkedin: {
      label: "LinkedIn",
      handle: "/in/kazuki-odo-a6a204127",
      url: "https://www.linkedin.com/in/kazuki-odo-a6a204127/",
    },
    github: {
      label: "GitHub",
      handle: "@kazu0716",
      url: "https://github.com/kazu0716",
    },
    x: {
      label: "X",
      handle: "@kazu_kun0716",
      url: "https://x.com/kazu_kun0716",
    },
  },
} as const;

/** Side-work availability shown in Contact. */
export const advisory = {
  title: "Open to technical advisory work",
  // Keep the two languages sentence-for-sentence equivalent.
  en: "I'm open to technical advisory and consulting work on the side. My focus areas are SRE and observability, multi-cloud platform design, and GPU/ML infrastructure. I can commit up to 10 hours per month per engagement, and 15 hours per month across all engagements. Each engagement requires prior approval from my employer based on the scope of work.",
  ja: "副業として、技術顧問や技術コンサルティングのご相談を受け付けています。専門分野は SRE・オブザーバビリティ、マルチクラウド基盤の設計、GPU・ML 基盤です。稼働時間は1案件あたり月10時間以内、全案件の合計で月15時間以内です。お受けする際は、案件ごとに業務内容に応じた勤務先の事前承認が必要です。",
} as const;

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#writing", label: "Writing & Talks" },
  { href: "#open-source", label: "Open Source" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Side Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;

export const about: string[] = [
  "I'm a software engineer specializing in AI infrastructure — GPU clusters and ML platforms. At Turing, I joined the MLOps team in October 2025 and moved to the infrastructure team in July 2026. Our small team builds and operates Slurm-based training infrastructure with more than 1,000 GPUs across on-prem, a domestic GPU cloud, AWS, and Google Cloud for fully autonomous driving development.",
  "Before Turing, I worked across SRE at Splunk (Cisco), ML platform engineering at Preferred Networks on MATLANTIS, customer engineering at Google Cloud, and backend / SRE / security engineering at Recruit and NTT Communications.",
  "Along the way, I've led agile teams, worked as a Scrum Master, and collaborated with globally distributed teams across the US, the UK, China (Hong Kong), and Australia.",
];

export const experience: Experience[] = [
  {
    org: "Turing, Inc.",
    orgUrl: "https://tur.ing/en/",
    period: "Oct 2025 — Present",
    location: "Tokyo",
    positions: [
      {
        name: "Staff Software Engineer (AI Infrastructure)",
        period: "Jul 2026 — Present",
        highlights: [
          "Build and operate Slurm-based GPU training clusters — 1,000+ GPUs across on-prem, a domestic GPU cloud, AWS, and Google Cloud — with a small infrastructure team supporting fully autonomous driving development.",
          "Lead the extension of configuration management, IaC, and CI/CD (Ansible, Terraform, Terragrunt, GitHub Actions) from AWS and Google Cloud to the existing on-premises and domestic GPU cloud environments — splitting node configuration across boot images (Packer), startup scripts, and Ansible, and rolling out changes by draining nodes first to limit impact on training jobs.",
          "Worked with AWS to isolate FSx for Lustre I/O stalls on SageMaker HyperPod and cut over to a rebuilt cluster on custom AMIs; completed a blue-green migration of the Google Cloud cluster's Managed Lustre to a larger instance.",
          "Lead observability improvements — monitoring as code (Datadog), runbooks built from incident records, and AI-assisted first-pass investigation — with operators still assessing impact on shared infrastructure and deciding what to adopt.",
          "Share platform knowledge through user guides written for both people and AI agents, and internal infrastructure study sessions.",
        ],
      },
      {
        name: "Staff Software Engineer (MLOps)",
        period: "Oct 2025 — Jun 2026",
        highlights: [
          "Carried out the initial build of both cloud GPU clusters for autonomous-driving model training, then operated them: a SageMaker HyperPod + Slurm + FSx for Lustre cluster on AWS (AWS CDK, Terraform), and a 240-GPU (NVIDIA H200) Slurm cluster on Google Cloud stood up in two weeks (Cluster Toolkit, Terraform / Terragrunt, Packer, Ansible).",
          "Designed and developed a dataset-management system for large-scale training, including automated downloads to cluster storage; worked with training data in Amazon S3 and Databricks.",
          "Proposed and built the initial prototype for streaming video training data directly from S3 — parallel-fetch benchmarks and the initial pipeline design — before moving to the infrastructure team; other MLOps engineers completed the system and described it on the Turing Tech Blog.",
          "Set up monitoring for the cloud clusters with New Relic and Datadog, using logs and metrics to diagnose failures and reduce unnecessary VM recreation.",
          "Configured and operated SageMaker HyperPod's automatic node recovery, handling cases that required manual replacement.",
        ],
      },
    ],
  },
  {
    org: "Splunk (Cisco)",
    orgUrl: "https://www.splunk.com/",
    period: "Jun 2024 — Sep 2025",
    location: "Tokyo (Sydney & US teams)",
    positions: [
      {
        name: "Senior Site Reliability Engineer",
        period: "Jun 2024 — Sep 2025",
        highlights: [
          "Worked from Tokyo as the first Japan-based SRE on the Sydney-based APAC team. Later also joined the US-based Fulfillment Engineering team as its first engineer in APAC, and served on both teams concurrently until I left.",
          "Maintained and improved Splunk Cloud infrastructure across AWS, GCP, and Azure. Automated upgrades and delivery, and built health checks on Argo Workflows with internal CLI tools in Python and Go.",
          "Designed a Professional Services offering for provisioning ISMAP-compliant Splunk Cloud instances (Japanese government cloud security program).",
          "Supported the operation of customer environments with account managers, solution engineers, Professional Services, and Technical Support.",
          "Contributed to incident response and operational excellence across APAC.",
        ],
      },
    ],
  },
  {
    org: "Preferred Networks",
    orgUrl: "https://www.preferred.jp/en/",
    period: "Apr 2023 — May 2024",
    location: "Tokyo",
    positions: [
      {
        name: "Senior Software Engineer",
        period: "Apr 2023 — May 2024",
        highlights: [
          {
            text: "Developed MATLANTIS, an enterprise-scale atomic-level simulation platform, as a full-stack engineer, project lead, and project owner.",
            links: [{ label: "MATLANTIS", url: "https://matlantis.com/en/" }],
          },
          "Led the development of multi-GPU inference workloads across multiple Kubernetes clusters and cloud providers.",
          "Built infrastructure and tooling using Terraform, Kubernetes, and Bazel, and contributed to the Loki-based logging platform.",
          "Delivered backend systems and data pipelines supporting product and business use cases.",
        ],
      },
    ],
  },
  {
    org: "Google Cloud Japan",
    orgUrl: "https://cloud.google.com/",
    period: "Jun 2021 — Mar 2023",
    location: "Tokyo",
    positions: [
      {
        name: "Customer Engineer (Gaming, Media & Entertainment)",
        period: "Jun 2021 — Mar 2023",
        highlights: [
          "Advised enterprise customers on cloud architecture, migration strategy and tooling, and modernization.",
          "Resolved 200+ technical issues across customer engagements.",
          "Managed the technical side of go-to-market strategy, identifying customers' key objections and resolving technical blockers.",
          "Designed, prototyped, and demonstrated Google Cloud integrations for application and ML workloads in customer and partner environments.",
          "Proposed solutions using Redis, Dataflow, and TensorFlow for customer workloads.",
          "Built a Cloud Spanner load-testing demo, and automated integration testing with GitHub Actions for an Agones and Open Match game-server orchestration demo.",
        ],
      },
    ],
  },
  {
    org: "Recruit",
    orgUrl: "https://www.recruit.co.jp/",
    period: "Oct 2017 — May 2021",
    location: "Tokyo",
    positions: [
      {
        name: "Cloud Architect",
        period: "Oct 2019 — May 2021",
        note: "full-time from Mar 2021",
        highlights: [
          "Led cloud adoption strategy across AWS and GCP, focusing on security architecture and enterprise-scale rollout.",
          "Advised engineers across the Recruit group on cloud-native architecture.",
        ],
      },
      {
        name: "Lead Site Reliability Engineer",
        period: "Mar 2019 — Mar 2021",
        highlights: [
          "Started and led the SRE team for two matchmaking services, Zexy Enmusubi and Zexy Koimusubi; promoted in 2019 for building the team and introducing monitoring.",
          "Led migration from private cloud (VMware) to AWS, moving from a VM-based to a cloud-native architecture and improving scalability and operational efficiency; the data migration involved Aurora and Redis.",
          "Established monitoring and alert response practices across the services, and tuned application performance.",
          "Served as the team's Scrum Master and analyzed its ways of working.",
        ],
      },
      {
        name: "Software Engineer",
        period: "Oct 2018 — Mar 2019",
        highlights: [
          {
            text: "Designed, built from scratch (Python, Flask), and operated the AI-based fraud detection system for Zexy Enmusubi, launched in March 2019. It built on my log analysis in Splunk and used image matching to find images reused by fraudulent users.",
            links: [
              {
                label: "Nikkei",
                url: "https://www.nikkei.com/article/DGXMZO42393730T10C19A3000000/",
              },
              {
                label: "image matching post",
                url: "https://kazu0716.hatenablog.com/entry/2018/12/02/212419",
              },
            ],
          },
          "Developed new features for Zexy Enmusubi and Zexy Koimusubi, with Spring Boot on the backend and React on the frontend.",
          "Migrated full-text search from the database to Elasticsearch.",
        ],
      },
      {
        name: "Security Engineer",
        period: "Oct 2017 — Sep 2018",
        highlights: [
          "Led a penetration-testing project to evaluate a security appliance against account-takeover attacks, and did the testing myself with a senior colleague as an advisor. Planned the test scenarios, arranged the equipment with the vendor, built the attack tools (Python, Selenium) and the target application, and ran password list attacks in many patterns to see how the appliance responded.",
          "Analyzed access, application, and authentication logs in Splunk to detect credential stuffing and fraudulent activity that the web application firewall missed, using heuristics, statistics, and classical machine learning.",
        ],
      },
    ],
  },
  {
    org: "NTT Communications (NTT Docomo Business)",
    orgUrl: "https://www.ntt.com/en/index.html",
    period: "Apr 2013 — Sep 2017",
    location: "Tokyo",
    positions: [
      {
        name: "Network Research Engineer",
        period: "Aug 2015 — Sep 2017",
        highlights: [
          {
            text: "Led a sub-team working with engineers in Myanmar to design and develop a traffic control system for DDoS protection, cloud WAF, and content caching. Co-invented the patented method.",
            links: [
              {
                label: "US 11,582,142",
                url: "https://patents.google.com/patent/US11582142B2/en",
              },
            ],
          },
          "Researched and tested BGP Flowspec for mitigating cyber attacks with several universities, for a report to Japan's Ministry of Internal Affairs and Communications (Sep 2015 – Mar 2017).",
          {
            text: "Operated the trial of a pre-production DDoS protection service for multi-homed environments (announced in June 2015) and supported its customers, analyzing DDoS attacks with NetFlow / sFlow.",
            links: [
              {
                label: "press release",
                url: "https://www.ntt.com/about-us/press-releases/news/article/2015/20150604.html",
              },
              {
                label: "IEICE article",
                url: "https://app.journal.ieice.org/trial/100_3/k100_3_180/index.html",
              },
            ],
          },
          "Built systems from scratch with Flask, developed a system for operating network protocols with Django, and set up IPsec connections.",
        ],
      },
      {
        name: "Infrastructure Engineer",
        period: "Aug 2013 — Sep 2017",
        note: "concurrent, ~20% time",
        highlights: [
          "As team leader, designed, built, and operated a Kubernetes-based container platform from scratch. It was a long-running production environment for the research engineering department, used for research and for evaluations by other departments.",
          {
            text: "Designed, built, and operated network and server infrastructure in AS38639 as both an individual contributor and a team leader. Operated email, DNS, NTP, and KVM servers.",
            links: [
              { label: "AS38639", url: "https://bgp.he.net/AS38639" },
            ],
          },
          "From Oct 2013 to Apr 2015, starting in my first year, built and operated a VMware-based replica of NTT Com's Biz Hosting Enterprise Cloud (renamed Enterprise Cloud in 2015, also known as ECL 1.0), including racking and other physical work. Like the Kubernetes platform, it was a long-running production environment for research and evaluations.",
        ],
      },
      {
        name: "Security Research Engineer",
        period: "Aug 2013 — Jul 2015",
        highlights: [
          "Designed, developed, and operated a system for collecting and analyzing cyber-attack traffic, and reported the analysis results internally.",
          "Managed team members at overseas branches building systems to collect cyber-attack traffic worldwide.",
          "Collected honeypot logs with Fluentd and made them available for analysis in Elasticsearch and Kibana.",
        ],
      },
    ],
  },
];

/** Core skills, always visible. */
export const skillGroups: SkillGroup[] = [
  {
    title: "GPU & ML Infrastructure",
    items: [
      "Slurm",
      "SageMaker HyperPod",
      "Cluster Toolkit",
      "Lustre",
      "Vertex AI",
    ],
  },
  {
    title: "Cloud & IaC",
    items: [
      "AWS",
      "GCP",
      "Azure",
      "Kubernetes",
      "Docker",
      "Terraform",
      "Terragrunt",
      "Packer",
      "CDK",
      "Ansible",
    ],
  },
  {
    title: "Observability & Reliability",
    items: [
      "Datadog",
      "Splunk",
      "Prometheus",
      "Grafana",
      "Incident Response",
    ],
  },
  {
    title: "Languages",
    items: [
      "Python",
      "Go",
      "Java",
      "TypeScript",
      "SQL",
    ],
  },
  {
    title: "Backend & Data",
    items: [
      "Spring Boot",
      "FastAPI",
      "gRPC",
      "PostgreSQL",
      "Elasticsearch",
      "BigQuery",
      "Cloud Spanner",
    ],
  },
  {
    title: "Networking",
    items: [
      "BGP",
      "BGP Flowspec",
      "OSPF",
      "IPv6",
    ],
  },
  {
    title: "Security",
    items: [
      "Penetration Testing",
      "DDoS Mitigation",
      "Fraud Detection",
      "Security Log Analysis",
    ],
  },
];

/** Hands-on experience outside the core set; folded in Skills. */
export const moreSkills: string[] = [
  "JavaScript",
  "PHP",
  "REST",
  "NestJS",
  "Gin",
  "Flask",
  "Django",
  "Aurora",
  "Redis",
  "Databricks",
  "Dataflow",
  "TensorFlow",
  "New Relic",
  "Loki",
  "Fluentd",
  "IPsec",
  "NetFlow / sFlow",
  "Agile / Scrum",
];

export const projects: Project[] = [
  {
    name: "Technical Advisor — E-commerce Platform for Trading Card Games",
    role: "Technical Advisor",
    period: "2023 — Present",
    description:
      "Designed and built an e-commerce platform using NestJS, AWS, and PostgreSQL, and advised on architecture and engineering strategy. Now in occasional contact as an advisor.",
    tags: ["NestJS", "PHP", "AWS", "PostgreSQL", "Architecture"],
  },
  {
    name: "Backend Services — Real Estate Tech",
    role: "Full-Stack Engineer",
    period: "Aug 2020 — Oct 2021",
    description:
      "Built backend services for a new product at a real estate tech company. Go (Gin) and Python (FastAPI) on GCP — GKE, Cloud Run, Cloud SQL, Cloud Functions.",
    tags: [
      "Go",
      "Gin",
      "Python",
      "FastAPI",
      "GCP",
      "GKE",
      "Cloud Run",
      "Cloud SQL",
      "Cloud Functions",
    ],
  },
  {
    name: "Healthcare Prototype Platform",
    role: "Full-Stack Engineer",
    period: "2020",
    description:
      "Designed and built part of an early-stage prototype for a healthcare-related workflow, including mobile and backend components.",
    tags: [
      "React Native",
      "TypeScript",
      "GraphQL",
      "AWS",
      "Firebase",
      "Terraform",
    ],
  },
  {
    name: "Marketing Data Analysis",
    role: "ML Engineer / Data Analyst",
    period: "2019",
    description:
      "Performed exploratory data analysis for a life-science marketing use case.",
    tags: ["Python", "Jupyter", "Pandas", "Matplotlib", "scikit-learn"],
  },
];

export const education = {
  school: "Tokyo University of Science",
  schoolUrl: "https://www.tus.ac.jp/en/fac/riko/man.html",
  degree: "B.E. in Industrial and Systems Engineering",
  period: "Apr 2009 — Mar 2013",
  thesis: {
    title:
      "Researched automated music composition using an interactive genetic algorithm",
    note: "Bachelor's thesis — implemented the algorithm and the full system from scratch with PHP, JavaScript, MySQL, and CentOS.",
  },
};

export const oss: OSSContribution[] = [
  {
    name: "DataDog/integrations-core",
    url: "https://github.com/DataDog/integrations-core/issues?q=is%3Aissue%20author%3Akazu0716",
    description:
      "Reported bugs in the Lustre and Slurm integrations found while monitoring GPU clusters — missing client stats on FSx for Lustre (Lustre 2.15.x) and noisy Slurm error logging. Both were fixed upstream (Agent 7.83 / 7.85).",
    tags: ["Datadog", "Lustre", "Slurm", "Observability"],
  },
  {
    name: "cloudspannerecosystem/spanner-stress-test-demo",
    url: "https://github.com/cloudspannerecosystem/spanner-stress-test-demo",
    description: "Stress-testing demo for Cloud Spanner workloads.",
    tags: ["Python", "Locust", "Cloud Spanner", "Load testing"],
  },
  {
    name: "googleforgames/space-agon",
    url: "https://github.com/googleforgames/space-agon",
    description:
      "Integration demo for Agones and Open Match — multiplayer game-server orchestration on Kubernetes. Automated its integration testing with GitHub Actions.",
    tags: ["Go", "Kubernetes", "Agones", "Open Match"],
  },
];

export const writing: WritingItem[] = [
  {
    title:
      "1,000GPU超・4環境の運用をどうスケールさせるか ─ IaC・構成管理の横展開とAI活用",
    url: "https://www.youtube.com/watch?v=4cYvJT7Dpk4",
    outlet: "Turing Tech Talk #48 (YouTube)",
    date: "2026-12",
    kind: "Talk",
    lang: "ja",
    note: "A conversation with Turing's CTO about running more than 1,000 GPUs across four environments with a team of four: networking and storage for training, streaming data from S3, infrastructure as code, observability, and AI agents.",
    links: [
      { label: "transcript", url: "https://turipo.tur.ing/techtalk48/" },
      inEnglish("https://turipo.tur.ing/techtalk48/"),
    ],
  },
  {
    title:
      "この規模を、このスピードで、学習を加速する基盤へ。——チューリングのインフラをつくる二人",
    url: "https://turipo.tur.ing/infrastructure-interview-202610/",
    outlet: "Turipo (Turing official media)",
    date: "2026-10",
    kind: "Interview",
    lang: "ja",
    note: "A fellow infrastructure engineer and I talk about why we joined Turing, how we investigate stalled training jobs across the application, storage, and network, and how running each cluster shapes the next design.",
    links: [inEnglish("https://turipo.tur.ing/infrastructure-interview-202610/")],
  },
  {
    title:
      "Google Cloud Managed Lustre: how Turing feeds training data to its autonomous driving models",
    url: "https://cloud.google.com/products/managed-lustre#business-case",
    outlet: "Google Cloud product page — customer quote",
    date: "2026-10",
    kind: "Quote",
    note: "My quote on why Turing uses Managed Lustre: training data stays in Cloud Storage, about 4.4 million objects are imported in under an hour, and training jobs then read them at high speed.",
  },
  {
    title:
      "Slurm運用に慣れた私たちが、AWSのマネージドSlurm運用でつまずいた6つのこと",
    url: "https://zenn.dev/turing_motors/articles/hyperpod-again-part2-hyperpod-slurm",
    outlet: "Zenn (Turing Tech Blog)",
    date: "2026-10",
    kind: "Article",
    lang: "ja",
    note: "Six problems we hit running Slurm on Amazon SageMaker HyperPod, including skipped setup steps, overwritten settings, leftover processes, and memory limits. Covers what we changed and which results we could confirm at the time of writing.",
    links: [inEnglish("https://zenn.dev/turing_motors/articles/hyperpod-again-part2-hyperpod-slurm")],
  },
  {
    title:
      "Full-Managed のその奥は？ FSx for Lustre の I/O 問題を AWS と一緒に切り分ける",
    url: "https://zenn.dev/turing_motors/articles/hyperpod-again-part1-efa-lustre",
    outlet: "Zenn (Turing Tech Blog)",
    date: "2026-09",
    kind: "Article",
    lang: "ja",
    note: "How we worked with AWS to separate three I/O problems on FSx for Lustre: failures on the EFA network path, metadata lock contention, and stalls on specific storage targets. Covers why we moved clients to TCP, the monitoring we added, and what is still unexplained.",
    links: [inEnglish("https://zenn.dev/turing_motors/articles/hyperpod-again-part1-efa-lustre")],
  },
  {
    title:
      "3人で1000GPU超を統合運用する？マルチクラウド＆オンプレを跨ぐ、構築と運用のリアル！",
    url: "https://speakerdeck.com/kazukun0716/3-hito-de-1000gpu-chou-o-tougou-unyou-suru-o-matagu-kouchiku-to-unyou-no-riaru",
    outlet: "Platform Engineering Kaigi 2026",
    date: "2026-09",
    kind: "Talk",
    lang: "ja",
    note: "How a small team runs more than 1,000 GPUs across on-premises and cloud clusters: a shared three-layer configuration design (boot image, startup script, Ansible), changes that do not interrupt training jobs, and where AI agents help.",
    links: [
      {
        label: "session",
        url: "https://www.cnia.io/pek2026/sessions/b824c064-cd52-428d-a00d-cd62470e9093/",
      },
      inEnglish(
        "https://www.cnia.io/pek2026/sessions/b824c064-cd52-428d-a00d-cd62470e9093/",
      ),
    ],
  },
  {
    title:
      "今度はムンバイだ！Google Cloudだ！240 GPUのSlurmクラスタを2週間で立ち上げ、4ヶ月運用してみてわかった話",
    url: "https://zenn.dev/turing_motors/articles/fd34d82e0e56d7",
    outlet: "Zenn (Turing Tech Blog)",
    date: "2026-07",
    kind: "Article",
    lang: "ja",
    note: "How I built a 240-GPU (NVIDIA H200) Slurm cluster on Google Cloud in two weeks and ran it for four months: scaling Managed Lustre from 36 TB to 144 TB before moving to a new 504 TB instance, learning that recreating a VM does not guarantee a new physical GPU, and rebuilding the whole cluster.",
    links: [inEnglish("https://zenn.dev/turing_motors/articles/fd34d82e0e56d7")],
  },
  {
    title:
      "Tokyo 30の舞台裏？AWSで作る！フルマネージドな大規模GPUクラスターの構築/運用のリアル",
    url: "https://zenn.dev/turing_motors/articles/588954c08dccc0",
    outlet: "Zenn (Turing Tech Blog)",
    date: "2026-02",
    kind: "Article",
    lang: "ja",
    note: "How we moved a GPU cluster on Amazon SageMaker HyperPod to another AWS region and ran it, and what our mistakes taught us about infrastructure as code, cost, and observability. The cluster trained the model behind Turing's 30-minute drive in Tokyo.",
    links: [inEnglish("https://zenn.dev/turing_motors/articles/588954c08dccc0")],
  },
  {
    title:
      "DMM.com：これからのビジネスを担う動画配信サービスの提供と、データ分析基盤のモダナイズを Google Cloud で実施",
    url: "https://cloud.google.com/blog/ja/topics/customers/dmmcom-modernising-the-data-analytics-infrastructure-with-google-cloud",
    outlet: "Google Cloud Blog — customer story",
    note: "How DMM.com built its video streaming service, DMM TV, on GKE and Cloud Spanner and began moving its data analytics to BigQuery, with Looker for reporting. As a Google Cloud Customer Engineer, I supported DMM.com from the earliest stage of the sales process through product launch.",
    date: "2023-04",
    kind: "Article",
    lang: "ja",
    links: [inEnglish("https://cloud.google.com/blog/ja/topics/customers/dmmcom-modernising-the-data-analytics-infrastructure-with-google-cloud")],
  },
  {
    title:
      "Communication control method, communication control device, and computer program",
    url: "https://patents.google.com/patent/US11582142B2/en",
    outlet: "US Patent 11,582,142 (co-inventor) — NTT Communications Corporation",
    date: "2023-02",
    kind: "Patent",
    note: "A routing method that splits the path between a customer's network and the Internet, so that some traffic passes through a processing device, for example to block DDoS attacks, and the rest goes directly.",
    links: [
      { label: "JP 6416839", url: "https://patents.google.com/patent/JP6416839B2/en" },
      { label: "EP 3499814", url: "https://patents.google.com/patent/EP3499814B1/en" },
    ],
  },
  {
    title: "Google Cloud で、決まった時刻にjobを実行する、2つの方法",
    url: "https://zenn.dev/google_cloud_jp/articles/e35fbe793efb5b",
    outlet: "Zenn (Google Cloud Japan)",
    date: "2022-12",
    kind: "Article",
    lang: "ja",
    note: "A beginner's guide to running jobs at a set time on Google Cloud with Cloud Tasks and Cloud Scheduler. It also explains how Cloud Tasks differs from Pub/Sub.",
    links: [inEnglish("https://zenn.dev/google_cloud_jp/articles/e35fbe793efb5b")],
  },
  {
    title:
      "自分のこと、それなりのエンジニアだと思ってたけど、緑コーダーになるのに1年かかった話",
    url: "https://kazu0716.hatenablog.com/entry/2022/05/03/232335",
    outlet: "EAFP (personal blog)",
    date: "2022-05",
    kind: "Blog",
    lang: "ja",
    note: "What I learned in the year it took me to reach green rank on AtCoder, a competitive programming site: how I studied algorithms and data structures, where I got stuck, and how I fit it around work and family.",
    links: [inEnglish("https://kazu0716.hatenablog.com/entry/2022/05/03/232335")],
  },
  {
    title: "serverless frameworkを使って、cloud functionを立ち上げてみた",
    url: "https://kazu0716.hatenablog.com/entry/2020/09/21/003222",
    outlet: "EAFP (personal blog)",
    date: "2020-09",
    kind: "Blog",
    lang: "ja",
    note: "Deploying a Google Cloud Function with the Serverless Framework, and why I prefer it to Zappa: it supports several clouds and languages.",
    links: [inEnglish("https://kazu0716.hatenablog.com/entry/2020/09/21/003222")],
  },
  {
    title: "FaaSのIaCに関して「Zappa」で立ち向かってみる",
    url: "https://kazu0716.hatenablog.com/entry/2019/12/19/145918",
    outlet: "EAFP (Recruit Engineers Advent Calendar 2019)",
    date: "2019-12",
    kind: "Blog",
    lang: "ja",
    note: "Managing AWS Lambda functions as code with Zappa, using a scheduled job that checks whether external sites are up and sends the results to Datadog.",
    links: [inEnglish("https://kazu0716.hatenablog.com/entry/2019/12/19/145918")],
  },
  {
    title: "大量の画像の中から同一画像を探す方法",
    url: "https://kazu0716.hatenablog.com/entry/2018/12/02/212419",
    outlet: "EAFP (Recruit Engineers Advent Calendar 2018)",
    date: "2018-12",
    kind: "Blog",
    lang: "ja",
    note: "Finding identical images with perceptual hashing, using the image-match library and Elasticsearch. Ten searches over about 21,000 images took about 1.4 seconds on a local machine.",
    links: [inEnglish("https://kazu0716.hatenablog.com/entry/2018/12/02/212419")],
  },
  {
    title: "Black Hat USA 2018 / DEFCON 26 へ参加して来ました",
    url: "https://techblog.recruit.co.jp/article-148/",
    outlet: "Recruit Tech Blog",
    date: "2018-08",
    kind: "Article",
    lang: "ja",
    note: "My report from Black Hat USA 2018 and DEF CON 26 in Las Vegas: a two-day training course on machine learning for security, and sessions on stealing data from air-gapped PCs and on social engineering.",
    links: [inEnglish("https://techblog.recruit.co.jp/article-148/")],
  },
  {
    title:
      "小特集 3-2 バックボーンネットワークにおけるセキュリティの現状と対策",
    url: "https://app.journal.ieice.org/trial/100_3/k100_3_180/index.html",
    outlet: "The Journal of the IEICE",
    date: "2017-03",
    kind: "Paper",
    lang: "ja",
    note: "\"DDoS Attacks Today and Protection at Backbone Network\": how DDoS attacks work, how NTT Communications protected its Internet backbone against them, and examples of real responses. I was the first author.",
  },
  {
    title: "More posts on EAFP",
    url: "https://kazu0716.hatenablog.com/?page=1616949973",
    outlet: "EAFP (personal blog archive)",
    date: "—",
    kind: "Blog",
    lang: "ja",
    note: "More posts from my personal blog, mostly my Python solutions to AtCoder contests.",
    links: [inEnglish("https://kazu0716.hatenablog.com/?page=1616949973")],
  },
];

export const certifications: Certification[] = [
  { name: "TOEIC IP 865 / 990", note: "Issued Oct 2024" },
  { name: "Splunk Core Certified Consultant", note: "expires May 2028" },
  { name: "Splunk Cloud Certified Admin", note: "expires Feb 2028" },
  { name: "Splunk Enterprise Certified Architect", note: "expires Aug 2027" },
  { name: "Information Security Specialist (IPA Japan)", note: "Issued Oct 2014" },
  { name: "Google Cloud Certified Professional Cloud Developer", note: "expired Nov 2023" },
];
