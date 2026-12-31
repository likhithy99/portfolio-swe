import type { PortfolioConfig } from './types.ts';

/*
  ============================================================
  THIS IS THE ONLY FILE YOU NEED TO EDIT.
  ============================================================
  Every word on the site comes from here. Wrap a word in *asterisks*
  in any title to make it italic serif. House style: plain words, no dashes.
*/

const RESUME = 'https://drive.google.com/file/d/12JWA7mUdDsblbMG_6XZqPGgFpKu1TWn_/view?usp=drive_link';
const LINKEDIN = 'https://linkedin.com/in/likhithy99';
const GITHUB = 'https://github.com/likhithy99';

const config: PortfolioConfig = {
  site: {
    title: 'Likhith Yogesh | AI Engineer and Full Stack Engineer',
    description:
      'Likhith Yogesh, AI Engineer and Full Stack Engineer in Boston. I build AI products, and the cloud systems that keep them running.',
    logo: 'Likhith Yogesh',
    accent: '#2563EB',
    showCredit: true,
  },

  hero: {
    eyebrow: 'AI Engineer / Full Stack Engineer',
    title: 'AI and Full Stack *Engineer.*',
    intro: 'I build AI products, and the cloud systems that keep them running.',
    backdropWord: 'LIKHITH',
    video: '',
    poster: 'media/hero.jpg',
    videoTransparent: '',
    posterTransparent: '',
    primaryCta: { label: 'See my work', href: '#work' },
    secondaryCta: { label: 'View resume', href: RESUME },
    quickFacts: [
      { value: '3+ yrs', label: 'building software at real companies' },
      { value: '1st', label: 'of about 120 at the Boston AI Hackathon' },
    ],
  },

  about: {
    greeting: "Hi, I'm *Likhith.*",
    paragraphs: [
      "I'm an AI and full stack engineer. Right now I build AI products at Ipser Labs: search over company data, AI agents, fine tuned models, and the cloud systems that run them.",
      "Before that I wrote backend services at Infosys and Larsen & Toubro, did cloud and DevOps work at Globus Medical, and earned my MS in Information Systems at Northeastern. I care about the whole journey. I don't just want a model that works in a notebook, I want a product people can rely on.",
      'Outside work, a lot of my time goes into teaching. I volunteered with Code for Good, tutored about 25 students, and mentored first years. Most weekends you will find me playing five a side football, and I am a big anime fan.',
    ],
    buttons: [
      { label: 'Connect on LinkedIn', href: LINKEDIN },
      { label: 'View GitHub', href: GITHUB },
    ],
    facts: [
      { label: 'Based in', value: 'Boston, MA' },
      { label: 'Currently', value: 'AI Software Engineer, Ipser Labs' },
      { label: 'Focus', value: 'AI products and cloud' },
      { label: 'Education', value: 'MS Information Systems, Northeastern' },
    ],
    badge: {
      org: 'AI Engineering',
      photo: 'media/headshot.jpg',
      role: 'AI Engineer',
      idNumber: 'LY 2026 BOS',
      back: [
        { label: 'Based in', value: 'Boston, MA' },
        { label: 'Stack', value: 'Python, PyTorch, AWS' },
        { label: 'Hackathon', value: '1st place, Boston AI' },
        { label: 'Shipping since', value: '2020' },
      ],
    },
  },

  skills: {
    title: 'Tools of the *trade.*',
    subtitle: 'My periodic table. Hover any element.',
    groups: [
      { id: 'ai', label: 'AI' },
      { id: 'ml', label: 'ML' },
      { id: 'code', label: 'Code' },
      { id: 'web', label: 'Web' },
      { id: 'cloud', label: 'Cloud' },
      { id: 'data', label: 'Data' },
      { id: 'observe', label: 'Observe' },
    ],
    elements: [
      { symbol: 'Ll', name: 'LLMs', group: 'ai', note: 'Building AI products at Ipser Labs.' },
      { symbol: 'Rg', name: 'RAG', group: 'ai', note: 'Search over company data, with sources.' },
      { symbol: 'Ag', name: 'AI Agents', group: 'ai' },
      { symbol: 'Pt', name: 'PyTorch', group: 'ai', note: 'Trained a 101M parameter model from scratch.' },
      { symbol: 'Hf', name: 'Hugging Face', group: 'ai' },
      { symbol: 'Lo', name: 'LoRA', group: 'ai' },
      { symbol: 'Sk', name: 'sklearn', group: 'ml' },
      { symbol: 'Xg', name: 'XGBoost', group: 'ml', note: 'Powers TalentPulse.' },
      { symbol: 'Sh', name: 'SHAP', group: 'ml' },
      { symbol: 'Pd', name: 'pandas', group: 'ml' },
      { symbol: 'Py', name: 'Python', group: 'code', note: 'My main language.' },
      { symbol: 'Ts', name: 'TypeScript', group: 'code' },
      { symbol: 'Jv', name: 'Java', group: 'code' },
      { symbol: 'Go', name: 'Go', group: 'code', note: 'Wrote a gRPC load balancer in it.' },
      { symbol: 'Sq', name: 'SQL', group: 'code' },
      { symbol: 'Fa', name: 'FastAPI', group: 'web' },
      { symbol: 'Re', name: 'React', group: 'web' },
      { symbol: 'Nx', name: 'Next.js', group: 'web' },
      { symbol: 'No', name: 'Node.js', group: 'web' },
      { symbol: 'Aw', name: 'AWS', group: 'cloud' },
      { symbol: 'Dk', name: 'Docker', group: 'cloud' },
      { symbol: 'K8', name: 'Kubernetes', group: 'cloud', note: 'Helm, health checks and GitOps.' },
      { symbol: 'Tf', name: 'Terraform', group: 'cloud', note: 'Used at Globus Medical.' },
      { symbol: 'Gh', name: 'GitHub Actions', group: 'cloud' },
      { symbol: 'Ac', name: 'ArgoCD', group: 'cloud' },
      { symbol: 'Pg', name: 'PostgreSQL', group: 'data' },
      { symbol: 'Kf', name: 'Kafka', group: 'data', note: 'Live pipeline that handles late data.' },
      { symbol: 'Af', name: 'Airflow', group: 'data' },
      { symbol: 'Rd', name: 'Redis', group: 'data' },
      { symbol: 'Pr', name: 'Prometheus', group: 'observe' },
      { symbol: 'Gf', name: 'Grafana', group: 'observe' },
    ],
  },

  experience: {
    title: 'From backend code to *AI.*',
    subtitle: 'Four roles across AI, cloud, DevOps and backend engineering.',
    jobs: [
      {
        role: 'AI Software Engineer',
        company: 'Ipser Labs',
        start: '06/2026',
        end: 'Present',
        summary: 'I build AI products end to end, and the cloud systems that run them for real users.',
        highlights: [
          'Build AI features that answer questions from company data, covering every step from cleaning and splitting documents to embeddings, vector search and ranking the best results.',
          'Build AI agents that work through tasks step by step, calling tools and APIs to get real work done instead of just chatting.',
          'Make AI answers trustworthy with automated quality tests, guardrails against prompt injection and unsafe output, and monitoring once features are live.',
          'Fine tune models on our own data, and build the datasets we use to train and test them.',
          'Ship it all to production, deploying and scaling the AI services in the cloud with Docker, Kubernetes and CI/CD while keeping them fast and affordable.',
          'Build the data pipelines that feed the AI, plus the product features and APIs people actually use.',
        ],
        stack: ['LLMs', 'RAG', 'AI Agents', 'Python', 'Docker', 'Kubernetes'],
      },
      {
        role: 'Software Engineer Intern',
        company: 'Globus Medical',
        start: '09/2025',
        end: '12/2025',
        summary: 'Cloud and DevOps for backend services on AWS.',
        highlights: [
          'Built GitHub Actions pipelines that build, test and deploy every change, so releases no longer depended on manual steps.',
          'Packaged our backend services with Docker and moved them to AWS, so they ran the same way on every laptop and in the cloud.',
          'Set up our cloud infrastructure with Terraform, so any environment could be rebuilt exactly and every change was tracked.',
          'Added monitoring and alerts with Prometheus and Grafana, so we found out about problems sooner.',
        ],
        stack: ['Docker', 'AWS', 'GitHub Actions', 'Terraform', 'Prometheus', 'Grafana'],
      },
      {
        role: 'Senior Systems Engineer',
        company: 'Infosys',
        location: 'Bangalore, India',
        start: '08/2021',
        end: '12/2023',
        summary: 'Backend engineering for large enterprise clients, plus the deployment automation around it.',
        highlights: [
          'Built and looked after backend services in Java and Python for large enterprise clients.',
          'Automated deployments and routine operations work with shell scripts and CI/CD, cutting down on manual release work.',
          'Rewrote slow SQL queries and improved database designs to make applications faster.',
          'Split parts of client applications into microservices, so they were easier to change and scale.',
          'Worked with other teams to fix production issues and make systems more stable.',
        ],
        stack: ['Java', 'Python', 'SQL', 'Microservices', 'CI/CD'],
      },
      {
        role: 'Software Engineer Intern',
        company: 'Larsen & Toubro',
        location: 'Mumbai, India',
        start: '05/2020',
        end: '08/2020',
        highlights: [
          'Wrote Python scripts that took care of repetitive engineering tasks automatically.',
          "Helped build application features, following the team's coding and version control practices.",
        ],
        stack: ['Python', 'Automation'],
      },
    ],
    education: [
      { degree: 'MS, Information Systems', school: 'Northeastern University', years: '2024 to 2026' },
      { degree: 'BE, Computer Science', school: 'NMAM University', years: '2017 to 2021' },
    ],
  },

  certifications: [
    { name: 'AWS Certified Cloud Practitioner', issuer: 'AWS', year: '' },
    { name: 'Google Cloud Professional Cloud Architect', issuer: 'Google Cloud', year: '' },
    { name: 'Microsoft Technical Associate', issuer: 'Microsoft', year: '' },
  ],

  projects: [
    {
      title: 'AutoLearn',
      tagline: 'An AI platform with a model I trained myself.',
      description:
        'I wanted to know how tools like ChatGPT really work, so I built my own, including the language model inside it. You can chat with my 101M parameter model right in your browser.',
      stack: ['Python', 'PyTorch', 'LLM', 'FastAPI', 'RAG'],
      status: 'Live',
      link: { label: 'Try the live chat', href: 'https://likhithy99.github.io/autolearn-chat' },
    },
    {
      title: 'TalentPulse',
      tagline: 'Who might leave, and why.',
      description:
        'Predicts which employees might leave, explains why in plain words, and lets HR test what a raise or promotion would change. Built on data for 1,470 employees.',
      stack: ['Python', 'XGBoost', 'SHAP', 'Streamlit'],
      status: 'Live',
      link: { label: 'Open the dashboard', href: 'https://talent-pulse-01.streamlit.app' },
    },
    {
      title: 'Portfolio AI Assistant',
      tagline: 'A chatbot that never guesses.',
      description:
        "Recruiters have quick questions a resume can't answer. This chatbot answers them, using only facts I wrote myself, and offers a call when it doesn't know.",
      stack: ['RAG', 'Gemini', 'React', 'Vercel'],
      status: 'Live',
      link: { label: 'Ask it something', href: 'https://likhith-ai-assistant.vercel.app/' },
    },
    {
      title: 'GateKeeper',
      tagline: '21,900 requests a second. Zero errors.',
      description:
        'A load balancer I wrote in Go to understand what happens inside one. It spreads gRPC requests across servers and moves on when one goes down.',
      stack: ['Go', 'gRPC', 'Prometheus'],
      status: 'Open source',
      link: { label: 'View on GitHub', href: 'https://github.com/likhithy99/gatekeeper' },
    },
    {
      title: 'Live Sales Pipeline',
      tagline: 'Totals that stay right, even with late data.',
      description:
        'Orders stream in nonstop through Kafka, and sales per product stay up to date within minutes. Saving is safe to repeat, so nothing ever counts twice.',
      stack: ['Kafka', 'Python', 'PostgreSQL', 'Docker'],
      status: 'Open source',
      link: { label: 'View on GitHub', href: 'https://github.com/likhithy99/kafka-streaming-etl' },
    },
    {
      title: 'Crypto Market Pipeline',
      tagline: 'Bad data never reaches a report.',
      description:
        'A scheduled Airflow pipeline that pulls live prices, cleans them and checks them. If any check fails, nothing gets published.',
      stack: ['Airflow', 'Python', 'PostgreSQL', 'pandas'],
      status: 'Open source',
      link: { label: 'View on GitHub', href: 'https://github.com/likhithy99/airflow-batch-etl' },
    },
    {
      title: 'Kubernetes with Helm',
      tagline: 'Every piece by hand, then one command.',
      description:
        'I set up every Kubernetes piece by hand to understand it, then packaged it all with Helm so it installs, upgrades and rolls back with one command.',
      stack: ['Kubernetes', 'Helm', 'Docker', 'NGINX'],
      status: 'Open source',
      link: { label: 'View on GitHub', href: 'https://github.com/likhithy99/kubernetes-deployment' },
    },
    {
      title: 'Customer Review Classifier',
      tagline: 'Is the big model worth it?',
      description:
        'I measured it. The small model was almost as accurate as DistilBERT and about 20 times faster, so it is the better pick unless every point of accuracy matters.',
      stack: ['Python', 'NLP', 'DistilBERT', 'LightGBM'],
      status: 'Open source',
      link: { label: 'View on GitHub', href: 'https://github.com/likhithy99/nlp-review-insights' },
    },
  ],

  moments: {
    title: 'Proud *moments.*',
    subtitle: 'Keep scrolling.',
    items: [
      { value: '1st', title: 'Boston AI Hackathon', detail: 'Out of about 120 people, with an AI study assistant that turns lecture notes into quizzes.' },
      { value: '101', unit: 'M', title: 'Parameters, trained by me', detail: 'A language model I built and trained from scratch on free Kaggle GPUs.' },
      { value: '21,900', unit: 'req/s', title: 'From my own load balancer', detail: 'GateKeeper, written in Go, with zero errors in testing.' },
      { value: '25', unit: 'students', title: 'Tutored', detail: 'In maths and computer science, over three years.' },
      { value: '20', unit: 'x', title: 'Faster, almost as accurate', detail: 'A small model against DistilBERT on customer reviews.' },
    ],
  },

  contact: {
    title: "Let's *talk.*",
    text: "Hiring, building something, or stuck on a hard problem? I'd like to hear about it.",
    email: 'likith.yog@gmail.com',
    links: [
      { label: 'LinkedIn', href: LINKEDIN },
      { label: 'GitHub', href: GITHUB },
      { label: 'Resume', href: RESUME },
    ],
  },
};

export default config;
