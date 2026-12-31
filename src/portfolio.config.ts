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
    title: 'From notebook to *production.*',
    intro: 'I take AI from a clever demo to something people can rely on, then build the cloud that keeps it standing.',
    backdropWord: 'LIKHITH',
    video: '',
    poster: 'media/hero.jpg',
    videoTransparent: '',
    posterTransparent: '',
    primaryCta: { label: 'See my work', href: '#work' },
    secondaryCta: { label: 'View resume', href: RESUME },
    quickFacts: [
      { value: '4+ yrs', label: 'shipping software for real companies' },
      { value: '101M', label: 'parameters in a model I trained from scratch' },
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
    title: 'My *toolbox,* explained.',
    subtitle: "Every tile is a tool I've actually shipped with. Tap one for the what and the where.",
    groups: [
      { id: 'ai', label: 'AI', blurb: 'The brains. Making language models read your data, take action, and get smarter from feedback.' },
      { id: 'ml', label: 'ML', blurb: 'The crystal ball. Predicting what happens next from data, and showing the reasoning, not just the guess.' },
      { id: 'code', label: 'Code', blurb: 'My native tongues. The programming languages I think in.' },
      { id: 'web', label: 'Web', blurb: 'The front door. APIs and websites people actually touch. The full stack part.' },
      { id: 'cloud', label: 'Cloud', blurb: 'The engine room. Shipping software to servers automatically and keeping it alive. The DevOps part.' },
      { id: 'data', label: 'Data', blurb: 'The plumbing. Moving data reliably, live as it happens or on a schedule.' },
      { id: 'monitor', label: 'Monitor', blurb: 'The smoke alarm. Spotting trouble on a dashboard before any user does.' },
    ],
    elements: [
      { symbol: 'Ll', name: 'LLMs', group: 'ai', note: 'Large language models, the tech behind ChatGPT. I build products on them at Ipser Labs.' },
      { symbol: 'Rg', name: 'RAG', group: 'ai', note: 'Lets an AI answer from your own documents and show its sources. Part of my work at Ipser Labs.' },
      { symbol: 'Ag', name: 'AI Agents', group: 'ai', note: 'AI that works through tasks step by step and uses tools to get things done. Part of my work at Ipser Labs.' },
      { symbol: 'Pt', name: 'PyTorch', group: 'ai', note: 'The main library for building neural networks. I trained my own 101M model with it.' },
      { symbol: 'Hf', name: 'Hugging Face', group: 'ai', note: 'The home of open AI models. My own models are published there.' },
      { symbol: 'Lo', name: 'LoRA', group: 'ai', note: 'A cheap way to fine tune a big model on your own data. Used in AutoLearn.' },
      { symbol: 'Sk', name: 'sklearn', group: 'ml', note: 'The standard Python toolkit for classic machine learning. Used in TalentPulse.' },
      { symbol: 'Xg', name: 'XGBoost', group: 'ml', note: 'A fast, accurate model for spreadsheet style data. It powers TalentPulse.' },
      { symbol: 'Sh', name: 'SHAP', group: 'ml', note: 'Explains why a model made each prediction. It gives TalentPulse its plain English reasons.' },
      { symbol: 'Pd', name: 'pandas', group: 'ml', note: 'For cleaning and shaping data in Python. In almost every data project here.' },
      { symbol: 'Py', name: 'Python', group: 'code', note: 'My main language, from AI models to APIs and data pipelines.' },
      { symbol: 'Ts', name: 'TypeScript', group: 'code', note: 'JavaScript with safety checks built in. This website is written in it.' },
      { symbol: 'Jv', name: 'Java', group: 'code', note: 'Backend services for large enterprise clients at Infosys.' },
      { symbol: 'Go', name: 'Go', group: 'code', note: 'A fast language for servers. I wrote GateKeeper, a load balancer, in it.' },
      { symbol: 'Sq', name: 'SQL', group: 'code', note: 'The language of databases. I sped up slow queries at Infosys.' },
      { symbol: 'Fa', name: 'FastAPI', group: 'web', note: 'A Python framework for building APIs. It serves the models in AutoLearn.' },
      { symbol: 'Re', name: 'React', group: 'web', note: 'The most used library for web interfaces. This site and my AI assistant use it.' },
      { symbol: 'Nx', name: 'Next.js', group: 'web', note: 'A React framework for full websites. I built an earlier version of this site with it.' },
      { symbol: 'No', name: 'Node.js', group: 'web', note: 'JavaScript on the server. The API in my deployment pipeline project.' },
      { symbol: 'Aw', name: 'AWS', group: 'cloud', note: "Amazon's cloud. I moved services onto it at Globus Medical." },
      { symbol: 'Dk', name: 'Docker', group: 'cloud', note: 'Packages software so it runs the same everywhere. In almost every project.' },
      { symbol: 'K8', name: 'Kubernetes', group: 'cloud', note: 'Runs and scales apps across many machines. I deployed a full app on it with Helm.' },
      { symbol: 'Tf', name: 'Terraform', group: 'cloud', note: 'Creates cloud servers from code instead of clicks. Used at Globus Medical.' },
      { symbol: 'Gh', name: 'GitHub Actions', group: 'cloud', note: 'Tests and deploys every change automatically. I built these pipelines at Globus Medical.' },
      { symbol: 'Ac', name: 'ArgoCD', group: 'cloud', note: 'Keeps a Kubernetes cluster in sync with Git on its own. My GitOps project.' },
      { symbol: 'Pg', name: 'PostgreSQL', group: 'data', note: 'A popular database. It stores the results of my Kafka and Airflow pipelines.' },
      { symbol: 'Kf', name: 'Kafka', group: 'data', note: 'Moves live streams of events between services. It powers my live sales pipeline.' },
      { symbol: 'Af', name: 'Airflow', group: 'data', note: 'Runs data jobs on a schedule. It runs my crypto market pipeline.' },
      { symbol: 'Rd', name: 'Redis', group: 'data', note: 'A very fast cache, so the database is not asked the same thing twice.' },
      { symbol: 'Pr', name: 'Prometheus', group: 'monitor', note: 'Collects numbers on how software is doing. I set it up at Globus Medical.' },
      { symbol: 'Gf', name: 'Grafana', group: 'monitor', note: 'Turns those numbers into live dashboards and alerts. Set up at Globus Medical.' },
    ],
  },

  experience: {
    title: 'Four teams, *one habit.*',
    subtitle: 'Backend at L&T and Infosys, cloud at Globus Medical, AI at Ipser Labs. The habit: caring about software after it ships.',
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
    title: "Numbers I'm *proud of.*",
    subtitle: 'Each one has a story. Ask me about it.',
    items: [
      { value: '1st', title: 'Top of 120 at the Boston AI Hackathon', detail: 'With an AI study assistant that turns lecture notes into personalised quizzes.' },
      { value: '101', unit: 'M', title: 'Parameters, trained by me', detail: 'A language model I built and trained from scratch on free Kaggle GPUs.' },
      { value: '21,900', unit: 'req/s', title: 'From my own load balancer', detail: 'GateKeeper, written in Go, with zero errors in testing.' },
      { value: '25', unit: 'students', title: 'Tutored', detail: 'In maths and computer science, over three years.' },
      { value: '20', unit: 'x', title: 'Faster, almost as accurate', detail: 'A small model against DistilBERT on customer reviews.' },
    ],
  },

  contact: {
    title: 'Got a hard *problem?*',
    text: "Hiring, dreaming up a product, or wrestling a bug that won't quit? My inbox is open.",
    email: 'likith.yog@gmail.com',
    links: [
      { label: 'LinkedIn', href: LINKEDIN },
      { label: 'GitHub', href: GITHUB },
      { label: 'Resume', href: RESUME },
    ],
  },
};

export default config;
