export const googleCloudPdeBadgeUrl =
  "https://www.credly.com/badges/5ae93065-5fac-45eb-989a-9bbc3963b6d4/public_url";

export const profile = {
  name: "Somasekhar Addakula",
  shortName: "Somasekhar Addakula",
  title: "Data Engineer",
  summary:
    "Data engineer with 4+ years designing data models, warehouses, and ETL/ELT pipelines in SQL, Spark SQL, and Python on Snowflake, Databricks, AWS (Redshift, S3, Glue, Lambda), and GCP (BigQuery). I build customer service and support data, including a production Contact Center AI agent for service calls; security and fraud data intelligence with risk flags, anomaly detection, and access controls; and generative AI, agentic AI, and knowledge-graph data foundations. I own data quality, monitoring, on-call incident response, and root-cause analysis, follow security and compliance standards, work in Agile/Scrum teams, and mentor engineers.",
  location: "United States",
  email: "somasekhar.addakula@gmail.com",
  phone: "+1 716 604 4029",
  github: "https://github.com/somashekhar34",
  linkedin: "https://linkedin.com/in/somasekhar-addakula",
  blog: "https://somashekhar34.blogspot.com",
  resumeFile: "resume/Somasekhar_Addakula_Resume.pdf",
  // Bump this whenever the resume PDF is replaced so browsers/CDNs don't
  // keep serving a cached copy from the same URL.
  resumeVersion: "2026-12-09-3",
  badges: [
    { label: "Google Cloud Professional Data Engineer", url: googleCloudPdeBadgeUrl },
    { label: "4+ Years Experience" },
  ],
};

export type Company = {
  name: string;
  role: string;
  description: string;
  url?: string;
  logo?: string;
  invertDark?: boolean;
};

export const workedFor: Company[] = [
  {
    name: "Accuracast",
    role: "Freelance Web & API Developer",
    description:
      "A London-based international digital marketing agency (founded 2004) offering PPC, SEO, GEO, and social media marketing across industries.",
    url: "https://www.accuracast.com",
    logo: "logos/accuracast.png",
  },
  {
    name: "4142 Limited",
    role: "Founding Engineer (Part Time)",
    description:
      "A hosted AI platform for building and running AI businesses (~£8M valuation), building four products (Squidgy, FanatiQ, YEAA, and Handled), including Squidgy, an agentic automation platform.",
    url: "https://4142.ltd",
    logo: "logos/4142.webp",
    invertDark: true,
  },
  {
    name: "True Colors",
    role: "App Developer",
    description:
      '"The Dating App for the Self Aware." I worked as an app developer building features for this dating platform.',
    url: "https://truecolorsdate.com",
    logo: "logos/truecolors.png",
  },
  {
    name: "Blastmymarket",
    role: "Freelance Web & API Developer",
    description:
      "An AI agents & automated pipelines platform (virtual call centers, automated sales agents, and data-driven outreach), for which I built a browser extension and virtual handset with real-time engagement analytics.",
    url: "https://www.blastmymarket.com",
    logo: "logos/blastmymarket.png",
  },
  {
    name: "Quick3PL",
    role: "Developer",
    description:
      "An industrial equipment sourcing and 3PL fulfillment company across the USA & Canada. I worked on sales outreach and logistics/supply-chain integrations with ImportYeti.",
    url: "https://quick3pl.com",
    logo: "logos/quick3pl.webp",
    invertDark: true,
  },
  {
    name: "Hot Brass Orlando",
    role: "Web Developer & Maintainer",
    description:
      "An indoor shooting range in Orlando, FL offering machine gun experiences with real, fully automatic firearms, plus a free firearms museum. I developed their website from zero to launch and maintain it.",
    url: "https://hotbrassorlando.com",
    logo: "logos/hotbrass.png",
  },
];

export type Testimonial = {
  names: string;
  company: string;
  note: string;
  video?: string;
  poster?: string;
  avatar?: string;
  noVideoPlanned?: boolean;
};

export type WrittenTestimonial = {
  name: string;
  company: string;
  quote: string;
  logo?: string;
};

export const writtenTestimonials: WrittenTestimonial[] = [
  {
    name: "Andy Serafine",
    company: "Hot Brass Orlando",
    logo: "logos/hotbrass-mark.png",
    quote:
      "It was a pleasure working with Soma on the development of my company's website. He demonstrated excellent technical knowledge, was extremely responsive, and consistently implemented changes quickly and effectively. I'm very impressed with the quality of his work and professionalism. I highly recommend Soma and believe he would be a valuable asset to any organization or project.",
  },
];

export const testimonials: Testimonial[] = [
  {
    names: "Seth Ward",
    company: "4142 Limited",
    note: "Worked together at 4142 Limited, where I helped build Squidgy, an agentic automation platform that helped win paying clients across the UK and Australia.",
    avatar: "testimonials/seth-avatar.jpg",
  },
  {
    names: "Farhad & Jerome Divecha",
    company: "Accuracast",
    note: "Worked together at Accuracast as a freelance web and API developer supporting digital marketing campaigns.",
    video: "testimonials/jerome.mp4",
    poster: "testimonials/jerome-poster.jpg",
    avatar: "testimonials/jerome-avatar.jpg",
  },
  {
    names: "Jeremy Chen",
    company: "Blastmymarket",
    note: "Worked together at Blastmymarket, where I built a browser extension and virtual handset with real-time engagement analytics.",
    avatar: "testimonials/jeremy-avatar.jpg",
    noVideoPlanned: true,
  },
  {
    names: "Ovi Corton",
    company: "Quick3PL",
    note: "Worked together at Quick3PL on sales outreach and logistics and supply-chain integrations with ImportYeti.",
    avatar: "testimonials/ovi-avatar.jpg",
  },
  {
    names: "Jarrod Knowles",
    company: "True Colors",
    note: "Worked together at True Colors, where I built app features for the dating platform.",
    avatar: "testimonials/jarrod-avatar.jpg",
    video: "testimonials/jarrod.mp4",
    poster: "testimonials/jarrod-poster.jpg",
  },
  {
    names: "Aaron & Andy",
    company: "Hot Brass Orlando",
    note: "Worked together at Hot Brass Orlando, where I built and maintain their website from zero to launch.",
    avatar: "testimonials/aaron-avatar.jpg",
    video: "testimonials/aaronandy.mp4",
    poster: "testimonials/aaronandy-poster.jpg",
  },
];

export type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages & Advanced SQL",
    skills: [
      "Python", "SQL", "PySpark", "Spark SQL", "TypeScript", "JavaScript", "C", "PHP", "HTML", "CSS",
      "BigQuery TVFs", "Views", "MERGE/UPDATE DML", "Aggregations", "Property Graphs",
    ],
  },
  {
    title: "Cloud Platforms",
    skills: [
      "AWS (S3, Glue, EMR, Athena, Redshift, Lambda, Kinesis, Firehose, DynamoDB, Step Functions, CloudWatch, IAM)",
      "GCP (BigQuery, Dataflow, Dataproc, Pub/Sub, Cloud Composer, Cloud Run, Cloud Functions, Cloud Storage, IAM)",
      "Azure (Data Factory, Databricks, Synapse, Data Lake Storage, Event Hubs, Entra ID)",
    ],
  },
  {
    title: "Warehousing & Databases",
    skills: [
      "Snowflake", "Databricks (PySpark, Spark SQL)", "BigQuery", "Redshift", "PostgreSQL", "MySQL", "Oracle",
      "Firestore", "Supabase", "Neo4j", "Redis", "Pinecone",
    ],
  },
  {
    title: "Orchestration & Transformation",
    skills: ["dbt", "Airflow / Cloud Composer", "Dagster", "Azure Data Factory", "Cloud Scheduler", "n8n"],
  },
  {
    title: "Generative & Conversational AI",
    skills: [
      "LLMs & LangChain", "GPT / Gemini / BERT", "Prompt Engineering", "Vector Retrieval",
      "Claude Code", "Codex", "Citadel", "Scale AI Data Labeling",
      "Dialogflow CX", "Google Contact Center AI (CCAI)", "ElevenLabs", "GoHighLevel", "Hugging Face Transformers",
    ],
  },
  {
    title: "Web, APIs & Backend",
    skills: ["Flask", "FastAPI", "Node.js", "React", "Angular", "WebSockets", "WebRTC", "Twilio", "REST/OpenAPI", "Postman"],
  },
  {
    title: "ML, BI & DevOps",
    skills: [
      "Machine Learning", "scikit-learn", "TensorFlow", "Keras", "OpenCV", "Pillow", "NLTK", "spaCy",
      "Tableau", "Power BI", "Looker Studio", "KPI Scorecards", "Data Visualization",
      "Terraform", "Git", "pytest", "Black", "Flake8", "Botium", "Locust", "Kafka", "Cron Scheduling", "Render",
    ],
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  period?: string;
  location: string;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Data Engineer",
    company: "Egen Inc",
    period: "2024 - Present",
    location: "Illinois, United States",
    bullets: [
      "Built a fraud detection platform for a state unemployment insurance agency on Snowflake and Databricks, combining LogRocket clickstream streams with batch claims, wage, and employer data.",
      "Engineered an event-driven LogRocket pipeline processed with PySpark on Databricks into Snowflake, made idempotent with MERGE loads, retries, and alerting, feeding session- and user-level anomaly flags.",
      "Developed a SQL rules engine in Snowflake with versioned flag history behind an investigator portal with Document AI ID checks, plus a Neo4j graph solution on BigQuery and GCP to find cross-matches between linked claimants.",
      "Built a Google Contact Center AI voice agent automating employer service calls, integrated with backend data via OpenAPI and webhooks on Cloud Run, and load-tested with Locust.",
      "For Caliber Collision, built a real-time streaming pipeline predicting whether a vehicle needs calibration after repair, using BERT/Gemini to fill missing parts codes.",
    ],
  },
  {
    role: "Big Data Engineer / ETL Developer",
    company: "Infosys Limited",
    period: "2021 - 2023",
    location: "India",
    bullets: [
      "Built a data platform optimizing sales and ad spend across Amazon Ads (Sponsored Products, Amazon DSP), Facebook, Pinterest, Teads, DV360, The Trade Desk, Google Analytics, and other ad platforms, unifying campaign, click, conversion, and spend data.",
      "Ingested platform data via scheduled batch jobs (Dagster DAGs, Azure Data Factory) and streaming feeds, processing it with PySpark and Spark SQL on Azure Databricks.",
      "Modeled cross-channel campaign performance (ROAS, cost per acquisition, spend pacing) with dbt, with validation and reconciliation checks so spend matched across platforms.",
      "Delivered Tableau dashboards showing which channels, campaigns, and creatives drove sales, helping the client's marketing team shift budget to the best-performing platforms.",
      "Kept pipelines reliable and tested with Git, code review, pytest, black, and flake8, and led ingestion workstreams with the client's marketing and analytics teams across regions.",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Spero Institute",
    period: "Jan 2024 - May 2024",
    location: "Texas, United States",
    bullets: [
      "Built a mental healthcare analytics platform bridging patients, providers, and insurers to ensure patients receive the right care and documentation.",
      "Integrated a predictive model recommending the required level of care from symptoms and measurement-based care metrics, learning from outcomes over time.",
      "Built ETL pipelines on AWS (S3, Glue, Redshift, Lambda) with PySpark, plus Kafka streaming between backend and ML services, processing clinical data using HL7 and FHIR standards.",
      "Added generative AI features with GPT-3, prompt templates, LangChain, and the Pinecone vector database, using Scale AI labeling to validate output quality for clinicians.",
      "Deployed backend and model services on AWS Lambda and Elastic Beanstalk, with data stored in S3 and modeled in Redshift for reporting to providers, insurers, and clinical teams.",
    ],
  },
  {
    role: "Founding Engineer (Part Time)",
    company: "4142 Limited",
    location: "London, United Kingdom",
    bullets: [
      "Founding engineer of a startup valued at ~£8M, building four AI products (Squidgy, FanatiQ, YEAA, Handled).",
      "Built the Squidgy agentic platform (Python, PostgreSQL, Supabase, n8n, MCP), helping win 5 paying clients across the UK and Australia and supporting partnerships with NatWest and a bounty-based agentic freelancer platform.",
      "Delivered ElevenLabs voice agents and GoHighLevel sales funnels for clients, generating qualified leads and cutting turnaround times.",
    ],
  },
];

export const education = {
  degree: "Master of Science in Data Science",
  school: "State University of New York at Buffalo",
  period: "Jan 2023 - Jun 2024",
  location: "Buffalo, New York, United States",
  gpa: "3.75",
};

export type Certification = { name: string; url?: string };

export const certifications: Certification[] = [
  {
    name: "Google Cloud Professional Data Engineer",
    url: googleCloudPdeBadgeUrl,
  },
  { name: "Microsoft Azure AZ-900" },
  { name: "Udacity: Data Analyst Nanodegree" },
  { name: "Udacity: Intro to Machine Learning with TensorFlow" },
  { name: "Udacity: Natural Language Processing" },
  { name: "Infosys Certified: Python and SQL" },
  { name: "DeepLearning.AI: Generative AI for Everyone" },
  { name: "DeepLearning.AI: ChatGPT Prompt Engineering" },
];

export type CredlyBadge = { name: string; url: string };
export type CredlyChallenge = { title: string; badges: CredlyBadge[] };
export type CredlyCategory = { title: string; badges?: CredlyBadge[]; challenges?: CredlyChallenge[] };

export const credlyBadges: CredlyCategory[] = [
  {
    title: "Professional certificate",
    badges: [
      {
        name: "Professional Data Engineer",
        url: googleCloudPdeBadgeUrl,
      },
    ],
  },
  {
    title: "Certified Partner Specialist",
    challenges: [
      {
        title: "Gemini Deployment Challenge",
        badges: [
          {
            name: "Deploy Gemini with Workspace Data Sources and Model Armor",
            url: "https://www.credly.com/badges/cdbdad96-cada-4862-8a28-388f17534ad7/public_url",
          },
          {
            name: "Govern Agent Access with Gemini platform",
            url: "https://www.credly.com/badges/e602ab50-46a9-4902-9f71-0f2f7c62e554/public_url",
          },
          {
            name: "Connect Agents and MCP Servers to Gemini",
            url: "https://www.credly.com/badges/80479b51-4a76-4251-8837-f3ea29652a45/public_url",
          },
        ],
      },
      {
        title: "Gemini Agent Development Challenge",
        badges: [
          {
            name: "Accelerate Development with Antigravity",
            url: "https://www.credly.com/badges/f01fbf31-b696-46e9-805d-91a055dace4b/public_url",
          },
          {
            name: "Evaluate and Improve Agent Development Kit Agents",
            url: "https://www.credly.com/badges/c2a60d0b-53d7-403e-85d3-f39b94a9f8a5/public_url",
          },
          {
            name: "Serve and Query Authenticated A2A Agents with ADK",
            url: "https://www.credly.com/badges/1d4f59b5-1a21-4334-90a3-b6dce0e178c2/public_url",
          },
        ],
      },
    ],
  },
];

export const publication = {
  title: "Augmented Reality: Published Research Paper",
  venue: "IJNIET (UGC-approved journal)",
  date: "January 2020",
  url: "http://www.ijniet.org/wp-content/uploads/2020/02/20.pdf",
};
