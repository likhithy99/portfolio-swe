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
    eyebrow: 'AI Engineer / Data Engineer / Full Stack Engineer',
    title: 'From notebook to *production.*',
    intro: 'Plenty of AI demos impress on day one. I build the ones that still work on day one hundred.',
    backdropWord: 'LIKHITH',
    video: '',
    poster: 'media/hero-ink.webp',
    yoyoAnchor: [0.152, 0.556],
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
      "Before that I built Generative AI applications on Azure at Infosys and clinical AI at Globus Medical, started out with Python and IoT data at Larsen & Toubro, and earned my MS in Information Systems at Northeastern. I care about the whole journey. I don't just want a model that works in a notebook, I want a product people can rely on.",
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
        { label: 'Stack', value: 'Python, PyTorch, Azure' },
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
      { id: 'cloud', label: 'Cloud', blurb: "The landlords. Where software lives: Microsoft's, Amazon's and Google's clouds." },
      { id: 'devops', label: 'DevOps', blurb: 'The engine room. Shipping software automatically and keeping it alive.' },
      { id: 'data', label: 'Data', blurb: 'The plumbing. Moving data reliably, live as it happens or on a schedule.' },
      { id: 'dash', label: 'Dashboards', blurb: 'The window. Dashboards that show how the software, and the business, are doing.' },
    ],
    elements: [
      { symbol: 'Ll', name: 'LLMs', group: 'ai', note: 'Large language models, the tech behind ChatGPT. I build products on them at Ipser Labs.', usedAt: ['Globus Medical', 'Northeastern University'] },
      { symbol: 'Rg', name: 'RAG', group: 'ai', note: 'Lets an AI answer from your own documents and show its sources.', usedAt: ['Globus Medical'] },
      { symbol: 'Ag', name: 'AI Agents', group: 'ai', note: 'AI that works through tasks step by step and uses tools to get things done.' },
      { symbol: 'Mo', name: 'MLOps', group: 'ai', note: 'Shipping models to production and keeping them healthy once they are there.', usedAt: ['Globus Medical'] },
      { symbol: 'Pt', name: 'PyTorch', group: 'ai', note: 'The main library for building neural networks. I trained my own 101M model with it.' },
      { symbol: 'Tn', name: 'TensorFlow', group: 'ai', note: "Google's deep learning library, the other big one next to PyTorch." },
      { symbol: 'Lc', name: 'LangChain', group: 'ai', note: 'Glue for building LLM apps. Used for RAG at Globus Medical and Infosys.' },
      { symbol: 'Li', name: 'LlamaIndex', group: 'ai', note: 'Connects LLMs to your data. Used for RAG pipelines at Infosys.' },
      { symbol: 'Hf', name: 'Hugging Face', group: 'ai', note: 'The home of open AI models. My own models are published there.' },
      { symbol: 'Sk', name: 'sklearn', group: 'ml', note: 'The standard Python toolkit for classic machine learning.' },
      { symbol: 'Xg', name: 'XGBoost', group: 'ml', note: 'A fast, accurate model for spreadsheet style data. It powers TalentPulse.' },
      { symbol: 'Sh', name: 'SHAP', group: 'ml', note: 'Explains why a model made each prediction. It gives TalentPulse its plain English reasons.' },
      { symbol: 'Pd', name: 'pandas', group: 'ml', note: 'For cleaning and shaping data in Python. In almost every data project here.' },
      { symbol: 'Np', name: 'NumPy', group: 'ml', note: 'Fast number crunching in Python, under almost every model.' },
      { symbol: 'Lo', name: 'LoRA', group: 'ml', note: 'A cheap way to fine tune a big model on your own data.' },
      { symbol: 'Py', name: 'Python', group: 'code', note: 'My main language, from AI models to APIs and data pipelines.', usedAt: ['Globus Medical', 'Infosys', 'Northeastern University'] },
      { symbol: 'Ts', name: 'TypeScript', group: 'code', note: 'JavaScript with safety checks built in. This website is written in it.', usedAt: ['Infosys'] },
      { symbol: 'Js', name: 'JavaScript', group: 'code', note: 'The language of the web.', usedAt: ['Infosys'] },
      { symbol: 'Jv', name: 'Java', group: 'code', note: 'A backend language I used on enterprise projects.', usedAt: ['Infosys'] },
      { symbol: 'Go', name: 'Go', group: 'code', note: 'A fast language for servers. I wrote GateKeeper, a load balancer, in it.', usedAt: ['Larsen & Toubro'] },
      { symbol: 'Sq', name: 'SQL', group: 'code', note: 'The language of databases. Every data pipeline here speaks it.', usedAt: ['Globus Medical', 'Infosys'] },
      { symbol: 'Fa', name: 'FastAPI', group: 'web', note: 'A Python framework for building APIs. It serves the models in AutoLearn.' },
      { symbol: 'Fl', name: 'Flask', group: 'web', note: 'A small, simple Python web framework.', usedAt: ['Larsen & Toubro'] },
      { symbol: 'Re', name: 'React', group: 'web', note: 'The most used library for web interfaces.', usedAt: ['Infosys'] },
      { symbol: 'Nx', name: 'Next.js', group: 'web', note: 'A React framework for full websites. I built an earlier version of this site with it.' },
      { symbol: 'No', name: 'Node.js', group: 'web', note: 'JavaScript on the server. The API in my deployment pipeline project.' },
      { symbol: 'Az', name: 'Azure', group: 'cloud', note: "Microsoft's cloud. Where I shipped AI at Globus Medical and Infosys." },
      { symbol: 'Aw', name: 'AWS', group: 'cloud', note: "Amazon's cloud.", usedAt: ['Globus Medical', 'Infosys', 'Northeastern University'] },
      { symbol: 'Gc', name: 'GCP', group: 'cloud', note: "Google's cloud. I'm a certified Google Cloud Professional Cloud Architect.", usedAt: ['Infosys', 'Northeastern University'] },
      { symbol: 'Dk', name: 'Docker', group: 'devops', note: 'Packages software so it runs the same everywhere. In almost every project.', usedAt: ['Globus Medical', 'Infosys'] },
      { symbol: 'K8', name: 'Kubernetes', group: 'devops', note: 'Runs and scales apps across many machines. I deployed a full app on it with Helm.', usedAt: ['Globus Medical', 'Infosys'] },
      { symbol: 'Tf', name: 'Terraform', group: 'devops', note: 'Creates cloud servers from code instead of clicks.' },
      { symbol: 'Gh', name: 'GitHub Actions', group: 'devops', note: 'Tests and deploys every change automatically.' },
      { symbol: 'Jk', name: 'Jenkins', group: 'devops', note: 'The classic server for automated builds and deploys.', usedAt: ['Infosys'] },
      { symbol: 'Ac', name: 'ArgoCD', group: 'devops', note: 'Keeps a Kubernetes cluster in sync with Git on its own. My GitOps project.' },
      { symbol: 'Gi', name: 'Git', group: 'devops', note: 'Version control for every line of code I write.' },
      { symbol: 'Pg', name: 'PostgreSQL', group: 'data', note: 'A popular database. It stores the results of my Kafka and Airflow pipelines.' },
      { symbol: 'Kf', name: 'Kafka', group: 'data', note: 'Moves live streams of events between services. It powers my live sales pipeline.' },
      { symbol: 'Af', name: 'Airflow', group: 'data', note: 'Runs data jobs on a schedule. It runs my crypto market pipeline.' },
      { symbol: 'Sp', name: 'Spark', group: 'data', note: 'Processes huge datasets across many machines at once.' },
      { symbol: 'Db', name: 'dbt', group: 'data', note: 'Turns raw warehouse tables into clean, tested models using SQL.' },
      { symbol: 'Rd', name: 'Redis', group: 'data', note: 'A very fast cache, so the database is not asked the same thing twice.' },
      { symbol: 'Pr', name: 'Prometheus', group: 'dash', note: 'Collects numbers on how software is doing. The heart of my monitoring project.' },
      { symbol: 'Gf', name: 'Grafana', group: 'dash', note: 'Turns those numbers into live dashboards and alerts.' },
      { symbol: 'Pb', name: 'Power BI', group: 'dash', note: "Microsoft's dashboards for business data." },
      { symbol: 'Tb', name: 'Tableau', group: 'dash', note: 'Interactive charts and dashboards for business data.' },
    ],
  },

  experience: {
    title: 'Five teams, *one habit.*',
    subtitle: 'The problems kept changing: IoT data at L&T, computer vision and NLP at InMovidu, enterprise AI at Infosys, clinical AI at Globus Medical, AI products at Ipser Labs. The habit never did. I care what happens after the code ships.',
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
        role: 'Software Engineering Intern',
        company: 'Globus Medical',
        location: 'Audubon, PA',
        start: '09/2025',
        end: '12/2025',
        summary: 'LLM based AI on Azure for real time clinical document processing.',
        highlights: [
          'Designed, developed, and deployed LLM based AI solutions on Azure for real time clinical document processing, leveraging RAG with LangChain and vector database retrieval to surface relevant insights for decision makers 65% faster.',
          'Contributed to the development of robust AI applications using Python and LangGraph style orchestration frameworks, implementing prompt engineering and model validation to ensure accuracy and performance before production deployment.',
          'Collected, cleaned, and preprocessed structured and unstructured clinical data for AI model training, applying ETL pipelines in Python to standardize 5 data sources and improve model input quality for downstream LLM tasks.',
          'Maintained and monitored deployed Azure AI solutions, identifying and resolving model drift and performance issues, and applying MLOps best practices with CI/CD pipelines using GitHub Actions for continuous delivery.',
          'Participated in Agile scrum ceremonies, collaborating with senior engineers and data scientists to implement AI solutions under guidance, testing and debugging AI components across 3 sprint cycles with zero production regressions.',
        ],
        stack: ['Azure', 'LangChain', 'RAG', 'Python', 'MLOps', 'GitHub Actions'],
      },
      {
        role: 'Senior Systems Engineer',
        company: 'Infosys',
        location: 'Bangalore, India',
        start: '08/2021',
        end: '12/2023',
        summary: 'Generative AI applications on Azure for enterprise and financial services teams.',
        highlights: [
          'Built and deployed LLM based Generative AI applications on Azure using Python, LangChain, and LlamaIndex, implementing RAG pipelines with vector database retrieval that improved information access for 200+ analysts by 40%.',
          'Developed scalable AI solutions leveraging AutoGen style multi agent orchestration and LangGraph workflows, contributing to prototype to production delivery of 3 Generative AI proof of concept projects for enterprise stakeholders.',
          'Applied MLOps and LLMOps best practices using Azure ML, CI/CD pipelines, and GitHub repos: implemented continuous integration, model versioning, and automated deployment for AI solutions serving financial services workflows.',
          'Fine tuned transformer models and built embedding pipelines using Python and Azure AI services, optimizing prompt engineering techniques to improve classification precision from 71% to 89% on document processing tasks.',
          'Collected, cleaned, and preprocessed large scale financial data for AI model training, applying Python data science techniques to standardize inputs across 5 data sources and improve downstream model accuracy by 18%.',
        ],
        stack: ['Azure ML', 'LangChain', 'LlamaIndex', 'RAG', 'Python', 'LLMOps'],
      },
      {
        role: 'Intern',
        company: 'InMovidu Technology',
        location: 'Delhi, India · Remote',
        start: '05/2021',
        end: '08/2021',
        summary: 'Computer vision and NLP models in PyTorch, from raw data to a model in the product.',
        highlights: [
          'Built and trained computer vision and NLP models in PyTorch, then evaluated and tuned them for accuracy before they shipped into the product.',
          'Prepared and cleaned image and text data with NumPy, and built reusable data and training pipelines the team kept using.',
          'Ran experiments and benchmarks to compare models, then optimized the best approach so training and inference ran faster.',
          'Automated manual data preparation steps with Python scripts, cutting repetitive work for the team.',
          'Owned a prototype end to end, from idea to working demo, presented the findings to senior engineers, and documented the models and experiments.',
        ],
        stack: ['PyTorch', 'NumPy', 'Python', 'Computer Vision', 'NLP'],
      },
      {
        role: 'Software Developer Intern',
        company: 'Larsen & Toubro',
        location: 'Mysore, India',
        start: '05/2020',
        end: '08/2020',
        summary: 'Python AI and ML applications on real time IoT sensor data.',
        highlights: [
          'Developed Python AI/ML applications processing real time IoT sensor data, applying data preprocessing and model validation to ensure accuracy across 12 production environments with 99.9% uptime.',
          'Implemented CI/CD pipelines using GitHub for AI solution deployment, applying LLMOps best practices to 3 production releases.',
          'Participated in Agile scrum development, collaborating with senior engineers to test, debug, and validate AI solutions under guidance.',
        ],
        stack: ['Python', 'IoT', 'CI/CD', 'GitHub'],
      },
    ],
    education: [
      { degree: 'MS, Information Systems', school: 'Northeastern University', years: 'Jan 2024 to Apr 2026 · Boston, MA' },
      { degree: 'BE, Computer Science', school: 'NMAM University', years: 'Aug 2017 to Jun 2021 · Bangalore, India' },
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
        "Everyone uses AI through someone else's API. I wanted to know what happens on the other side, so I built the whole thing, model included.",
      story:
        "Here's the question that started it: what actually happens after you hit send in ChatGPT? Reading about it wasn't enough, so I built my own version from the ground up. AutoLearn is an AI platform a company could pay for. It speaks the same language as OpenAI's tools, answers questions from a company's own documents, and quietly gets better from feedback. Under the hood runs a language model I trained myself, on an engine I wrote myself. You can chat with it right now, and it runs entirely in your browser, so nothing you type ever leaves your device.",
      built: [
        'Wrote every part of the language model myself, from cleaning the training text to the training loop, and trained a 101 million parameter version on free Kaggle GPUs.',
        'Built my own engine for running models. Answering several people in a single pass made it 1.9 times faster, and it can guarantee JSON answers are always valid.',
        'Made it learn from feedback safely: a new version only goes live if it beats the current one on questions it has never seen.',
        'Set it up to run as a real business, with API keys, usage limits, Stripe payments and monitoring.',
      ],
      stack: ['Python', 'PyTorch', 'LLM', 'FastAPI', 'RAG'],
      status: 'Live',
      link: { label: 'Try the live chat', href: 'https://likhithy99.github.io/autolearn-chat' },
      github: 'https://github.com/likhithy99/autolearn-api',
      images: [
        { src: 'projects/autolearn-chat-poem.webp', caption: 'Asking the 101M model I trained for a poem' },
        { src: 'projects/autolearn-chat.webp', caption: 'AutoLearn Chat runs right in your browser' },
        { src: 'projects/autolearn-arch.webp', caption: 'How the platform fits together', fit: 'contain' },
      ],
    },
    {
      title: 'TalentPulse',
      tagline: 'Who might leave, and why.',
      description:
        'Companies usually find out someone is leaving when the resignation letter lands. TalentPulse tries to spot it months earlier, and explains why.',
      story:
        "A resignation rarely comes out of nowhere. The signs are usually there: long hours, a pay gap, a promotion that never came. My teammate and I built TalentPulse to read those signs across 1,470 employees in IBM's public HR data. It doesn't just hand HR a scary percentage. It explains each person's risk in plain words, ranks who matters most to keep, and lets you play out what if: give someone a raise and watch their risk drop from 64% to 49%.",
      built: [
        'Trained an XGBoost model and tuned it so a 60% risk really means about 60%.',
        'Used SHAP to explain every score in plain words, like "works overtime" or "no recent promotion".',
        'Built a what if simulator that rescores an employee live as you change their pay, overtime or promotion timing.',
        'Ranked people by risk and by what losing them would cost, so HR knows where to start.',
      ],
      stack: ['Python', 'XGBoost', 'SHAP', 'Streamlit'],
      status: 'Live',
      link: { label: 'Open the dashboard', href: 'https://talent-pulse-01.streamlit.app' },
      github: 'https://github.com/likhithy99/talent-pulse',
      images: [
        { src: 'projects/talentpulse-overview.webp', caption: 'The live dashboard: risk across 1,470 employees' },
        { src: 'projects/talentpulse-whatif.webp', caption: 'The what if simulator' },
        { src: 'projects/talentpulse-drilldown.webp', caption: 'Why one employee is flagged' },
        { src: 'projects/talentpulse-shap.webp', caption: 'What drives attrition across the company', fit: 'contain' },
      ],
    },
    {
      title: 'Portfolio AI Assistant',
      tagline: 'A chatbot that never guesses.',
      description:
        "Recruiters have questions at midnight. I'm asleep. So I built a chatbot that answers for me, and only ever says true things.",
      story:
        "Recruiters often have one quick question a resume can't answer, usually at an hour when I'm offline. So I built a chatbot that answers for me. The part I cared about most: it must never make things up. It only answers from facts I wrote myself, and when it doesn't know something it says so and offers to book a call instead of guessing. It's live, so go ahead and ask it anything about my work.",
      built: [
        'Made it find the few facts about me that best match each question, and hand only those to Google Gemini to write the answer.',
        'Kept the AI key on the server so it never reaches the browser.',
        "Skipped a database on purpose. One person's background is small, so a single file is faster and costs nothing.",
        'Designed five visual themes, each with a light and dark mode, plus a Book a call button.',
      ],
      stack: ['RAG', 'Gemini', 'React', 'Vercel'],
      status: 'Live',
      link: { label: 'Ask it something', href: 'https://likhith-ai-assistant.vercel.app/' },
      github: 'https://github.com/likhithy99/portfolio-ai-assistant',
      images: [
        { src: 'projects/paa-live-answer.webp', caption: 'The live assistant answering a real question' },
        { src: 'projects/paa-live-home.webp', caption: 'Suggested questions and a Book a call button' },
        { src: 'projects/paa-synthwave.webp', caption: 'Same chat in the Synthwave theme' },
      ],
    },
    {
      title: 'GateKeeper',
      tagline: '21,900 requests a second. Zero errors.',
      description:
        'Every big website has a traffic cop deciding which server handles your request. I wrote my own in Go to see how it thinks.',
      story:
        "Load balancers are the invisible traffic cops of the internet. You configure one and forget it. I wanted to understand what goes on inside, so I wrote my own in Go. GateKeeper sits in front of several servers, picks one for every request, and quietly moves on when a server goes down. Then I threw 10,000 requests at it from 50 clients at once. It handled about 21,900 requests a second without a single error, and 99% of requests finished in under 6.4 milliseconds.",
      built: [
        'Kept connections to every server open, so no request waits for a new one.',
        'Added two ways to pick a server, switchable while it runs: take turns, or choose the least busy.',
        'Made it fail over automatically when a server stops answering.',
        'Reported every request, timing and server switch to Prometheus.',
      ],
      stack: ['Go', 'gRPC', 'Protocol Buffers', 'Prometheus'],
      status: 'Open source',
      link: { label: 'View on GitHub', href: 'https://github.com/likhithy99/gatekeeper' },
      images: [{ src: 'projects/gatekeeper.webp', caption: 'GateKeeper in front of three servers, with load test results', fit: 'contain' }],
    },
    {
      title: 'Private Document Q&A',
      tagline: 'Answers with sources, fully offline.',
      description:
        'Ask your documents a question and get an answer with its sources, from an AI that never leaves your laptop.',
      story:
        "AI chatbots have a confidence problem: they'll make things up and sound sure about it. One fix is to make the AI look things up first. This project does exactly that, entirely on my own machine. It reads your documents, finds the pieces that match your question, and has a local Llama 3.2 model answer only from those, with the sources shown underneath. No data leaves the laptop, and there's no bill per question. The core works today, and I'm now getting it ready to run on Kubernetes.",
      built: [
        'Cut documents into small overlapping pieces and stored each one by its meaning in ChromaDB.',
        'Made every question pull up the closest pieces and pass them to a local Llama 3.2 model.',
        'Returned the sources with every answer, so you can check where it came from.',
      ],
      stack: ['RAG', 'FastAPI', 'ChromaDB', 'Ollama'],
      status: 'In progress',
      link: { label: 'View on GitHub', href: 'https://github.com/likhithy99/rag-llm-platform' },
      images: [{ src: 'projects/rag.webp', caption: 'How a question becomes an answer with sources', fit: 'contain' }],
    },
    {
      title: 'Customer Review Classifier',
      tagline: 'Is the big model worth it?',
      description:
        'Everyone reaches for the biggest AI model. I measured whether it is actually worth it. Mostly, it is not.',
      story:
        'There is a habit in AI right now: use the biggest model you can. I wanted to know if that really pays off, so I sorted customer reviews by mood and product type with two models, a simple fast one and a fine tuned DistilBERT. The big model won, but only just: 0.899 against 0.889, while being about 20 times slower and 79 times larger. Where they disagreed, sarcasm and phrases like "not bad at all" tripped up the small one. My take: start small, and only pay for size when that last point of accuracy really matters.',
      built: [
        'Tested both models on exactly the same reviews, so the comparison is fair.',
        'Dug into the real mistakes and measured how often sarcasm and negation caused them.',
        'Served the model through a small FastAPI service with health checks and monitoring.',
        'Turned predictions into business findings, with statistical checks so noise is not mistaken for a trend.',
      ],
      stack: ['Python', 'NLP', 'DistilBERT', 'LightGBM'],
      status: 'Open source',
      link: { label: 'View on GitHub', href: 'https://github.com/likhithy99/nlp-review-insights' },
      images: [
        { src: 'projects/reviews-by-category.webp', caption: 'The mood of reviews in each product category', fit: 'contain' },
        { src: 'projects/reviews-negative-drivers.webp', caption: 'Where the unhappy customers are', fit: 'contain' },
        { src: 'projects/reviews-confusion.webp', caption: 'Where the bigger model gets it right and wrong', fit: 'contain' },
      ],
    },
    {
      title: 'Live Sales Pipeline',
      tagline: 'Totals that stay right, even with messy data.',
      description:
        'Real data shows up late, out of order and sometimes twice. This pipeline keeps the totals right anyway.',
      story:
        'Live numbers sound simple until you meet real data. Orders arrive late. Services crash halfway through. Messages get delivered twice. I built this pipeline to keep a running total of sales per product while all of that happens. Three small services pass the work along through Kafka: one creates orders, one adds them up in short time windows, and one saves the totals. Late orders still count, and a crash never makes anything count twice.',
      built: [
        'Split the work into three independent services that only talk through Kafka.',
        'Gave every time window a short grace period, so slightly late orders still count.',
        'Made saving safe to repeat, so a crash and a resend never double count.',
      ],
      stack: ['Kafka', 'Python', 'PostgreSQL', 'Docker'],
      status: 'Open source',
      link: { label: 'View on GitHub', href: 'https://github.com/likhithy99/kafka-streaming-etl' },
      images: [{ src: 'projects/kafka.webp', caption: 'How orders flow through the pipeline', fit: 'contain' }],
    },
    {
      title: 'Crypto Market Pipeline',
      tagline: 'It would rather stop than be wrong.',
      description:
        'A report is only as good as the data behind it. This pipeline would rather stop than publish something wrong.',
      story:
        "Bad data is sneaky. It doesn't crash anything, it just quietly ends up in a report someone trusts. I built this pipeline the way a careful data team would. Every scheduled run pulls live crypto prices, keeps an untouched copy, cleans them, and then checks everything: missing values, negative prices, odd row counts, stale data. If a single check fails, nothing gets published.",
      built: [
        'Organised the data in three layers in PostgreSQL: raw, cleaned, and ready for reports.',
        'Made every run process only what is new and never create duplicates, so it is always safe to rerun.',
        'Wrote unit tests for the cleaning and checking logic, with automatic retries and alerts.',
      ],
      stack: ['Airflow', 'Python', 'PostgreSQL', 'pandas'],
      status: 'Open source',
      link: { label: 'View on GitHub', href: 'https://github.com/likhithy99/airflow-batch-etl' },
      images: [{ src: 'projects/airflow.webp', caption: 'The five steps that run on every schedule', fit: 'contain' }],
    },
    {
      title: 'Kubernetes with Helm',
      tagline: 'Every piece by hand, then one command.',
      description:
        'Most people copy Kubernetes commands until something works. I built every piece by hand first, so I would know why it works.',
      story:
        "Kubernetes runs most of the modern internet, and it's easy to use it without really understanding it. I didn't want that. I deployed a full to do app on a small cluster on my laptop and wrote every piece by hand: deployments, storage that survives restarts, settings kept out of the code, and one front door for all traffic. Then I broke it on purpose. When the API started before the database was ready, Kubernetes noticed, restarted it, and it healed itself. Finally I packaged it all with Helm, so installing, upgrading or rolling back takes one command.",
      built: [
        'Gave each part of the app its own deployment, with passwords and settings kept out of the code.',
        'Set up one entry point that sends website traffic and API traffic to the right place.',
        'Added health checks so the app recovers on its own when something starts too early.',
        'Packaged everything as a Helm chart for one command installs, upgrades and rollbacks.',
      ],
      stack: ['Kubernetes', 'Helm', 'Docker', 'NGINX'],
      status: 'Open source',
      link: { label: 'View on GitHub', href: 'https://github.com/likhithy99/kubernetes-deployment' },
      images: [{ src: 'projects/kubernetes.webp', caption: 'How the app runs on Kubernetes', fit: 'contain' }],
    },
    {
      title: 'Automated Deployment Pipeline',
      tagline: 'From git push to live server, hands off.',
      description:
        'If shipping software needs a checklist, someone will eventually skip a step. So I made every step automatic.',
      story:
        'Every team has a story about the release that went wrong because someone forgot a step. I wanted a setup where there are no steps to forget. The app is a simple to do list split into five parts, each in its own container. Terraform creates the server, Ansible sets it up, and GitHub Actions tests every change, ships it live and checks the site is healthy. From a git push to a running server, nobody touches anything.',
      built: [
        'Split the app into a React site, a Node.js API, MongoDB, a Redis cache and Nginx at the front.',
        'Used Terraform to create the server, so switching clouds means changing one small block.',
        'Used Ansible to install updates, basic security, Docker and the app itself.',
        'Set GitHub Actions to test every push and deploy every change to main automatically.',
      ],
      stack: ['Terraform', 'Ansible', 'GitHub Actions', 'Docker'],
      status: 'Open source',
      link: { label: 'View on GitHub', href: 'https://github.com/likhithy99/multi-service-pipeline' },
      images: [{ src: 'projects/pipeline.webp', caption: 'How code gets from a push to the live server', fit: 'contain' }],
    },
    {
      title: 'GitOps with ArgoCD',
      tagline: 'Push to Git. The cluster does the rest.',
      description:
        'What if deploying meant just pushing to Git, and the servers fixed themselves whenever someone meddled with them?',
      story:
        "Here's a fun test: change a live server by hand and see if anyone notices. With GitOps, the system notices. I set up ArgoCD to watch a folder in my Git repository and keep a Kubernetes cluster matching it at all times. I deployed the app without typing a single deploy command. When I scaled it up by hand, ArgoCD quietly scaled it back down to match Git. When I pushed a change, it rolled it out on its own. Undoing a mistake is as easy as reverting a commit.",
      built: [
        'Deployed the app straight from Git, with no manual deploy commands.',
        'Watched ArgoCD undo a manual change to put the cluster back the way Git says.',
        'Pushed a change and let ArgoCD notice it and roll it out by itself.',
      ],
      stack: ['ArgoCD', 'Kubernetes', 'GitOps'],
      status: 'Open source',
      link: { label: 'View on GitHub', href: 'https://github.com/likhithy99/gitops-argocd' },
      images: [
        { src: 'projects/argocd-application.webp', caption: 'The app inside ArgoCD' },
        { src: 'projects/argocd-tree.webp', caption: 'Everything ArgoCD manages' },
        { src: 'projects/argocd-autosync.webp', caption: 'ArgoCD rolling out a new commit by itself' },
      ],
    },
    {
      title: 'Server Monitoring',
      tagline: 'Hear about trouble before your users do.',
      description:
        'You should hear about a crash from a dashboard, not from an angry user. One command starts this whole setup.',
      story:
        "The worst way to learn your app is down is from a customer. I built a monitoring setup that makes sure you hear first. One command starts everything: Prometheus collects CPU, memory, traffic and response times every 15 seconds, Grafana turns them into live dashboards, and four alerts fire when something looks wrong. They wait a moment before firing, so a two second spike doesn't wake anyone up. There's even a stress test that sets the alerts off on purpose, so you can watch it all work.",
      built: [
        'Collected CPU, memory, disk, traffic and response times every 15 seconds.',
        'Built live Grafana dashboards and saved them as code, so they come back identical every time.',
        'Wrote four alerts: high CPU, high memory, server down and too many errors.',
      ],
      stack: ['Prometheus', 'Grafana', 'Docker'],
      status: 'Open source',
      link: { label: 'View on GitHub', href: 'https://github.com/likhithy99/monitoring-prometheus-grafana' },
      images: [
        { src: 'projects/monitoring-dashboard.webp', caption: 'Live Grafana dashboard' },
        { src: 'projects/monitoring-targets.webp', caption: 'Everything Prometheus is watching' },
      ],
    },
  ],

  // New public repos created from this date on appear in Work automatically (see src/github.ts)
  githubAuto: { username: 'likhithy99', since: '2026-12-31', exclude: ['portfolio-swe'] },

  moments: {
    title: 'More than *code.*',
    subtitle:
      "Writing code is half the job. The other half is people: teaching them, rallying them, and speaking up for them. Here's where I've done both.",
    stats: [
      { value: '2', label: 'student leadership roles' },
      { value: '33+', label: 'students tutored and mentored' },
      { value: '1st', label: 'of 120 at a hackathon' },
    ],
    items: [
      { kind: 'Team win', value: '1st', unit: 'of 120', title: 'Boston AI Hackathon', detail: 'My team took first with an AI study assistant that turns lecture notes into personalised quizzes.' },
      { kind: 'Leadership', value: 'VP', title: 'Robotics and AI Society', detail: 'I helped run the society, which mostly meant getting people excited and keeping projects moving.' },
      { kind: 'Leadership', value: 'Rep', title: 'Graduate Student Council', detail: 'I represented my classmates on the council and got a real look at how decisions get made.' },
      { kind: 'Teaching', value: '2', unit: 'years', title: 'Volunteer instructor, Code for Good', detail: 'Taught high school students the basics of programming and how to make sense of data. Watching someone run their first program never gets old.' },
      { kind: 'Mentoring', value: '8', unit: 'first years', title: 'Mentored for two years', detail: "Helped them plan coursework, fix bugs they'd been stuck on for hours, and figure out what to work on next." },
      { kind: 'Teaching', value: '25', unit: 'students', title: 'Tutored in maths and CS', detail: 'Over three years. Most of the job was helping them stop being scared of the subject.' },
      { kind: 'Impact', value: '200+', unit: 'analysts', title: 'Faster answers at Infosys', detail: 'The AI search I built on Azure improved their access to information by 40%.' },
      { kind: 'Engineering', value: '101', unit: 'M', title: 'Parameters, trained by me', detail: 'A language model I built and trained from scratch on free Kaggle GPUs.' },
      { kind: 'Engineering', value: '21,900', unit: 'req/s', title: 'From my own load balancer', detail: 'GateKeeper, written in Go, with zero errors in testing.' },
    ],
  },

  contact: {
    title: 'Got a hard *problem?*',
    text: "Hiring, dreaming up a product, or wrestling a bug that won't quit? My inbox is open.",
    email: 'likith.yog@gmail.com',
    links: [
      { label: 'LinkedIn', href: LINKEDIN, note: 'The quickest way to say hi' },
      { label: 'GitHub', href: GITHUB, note: 'Every project on this page' },
      { label: 'Resume', href: RESUME, note: 'PDF on Google Drive' },
    ],
  },
};

export default config;
