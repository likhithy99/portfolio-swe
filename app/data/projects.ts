// Project write-ups. House style: plain, first person, no dashes.
// hook:   one line for the card, says why the project is interesting
// story:  a short paragraph, starts with why I built it
// built:  3 or 4 short "what I built / learned" points

export type ChartBar = { label: string; value: number };

export type Project = {
  id: string;
  layer: string; // shown on the card, also used for the filter
  kicker: string; // short phrase above the title in the story panel
  title: string;
  hook: string;
  highlights: string[]; // two short facts for the card
  story: string;
  built: string[];
  chart?: { caption: string; unit: string; bars: ChartBar[] };
  status: "completed" | "in-progress";
  tags: string[];
  github: string | null;
  liveUrl?: string | null;
  screenshots: string[];
  screenshotLabels?: string[];
};

export const projects: Project[] = [
  {
    id: "01",
    layer: "AI / LLM Platform",
    kicker: "An AI platform, built from the ground up",
    title: "AutoLearn",
    hook: "I wanted to know how tools like ChatGPT really work, so I built my own, including the language model inside it.",
    highlights: ["Own 101M model", "Live chat demo"],
    story:
      "I built AutoLearn to understand AI products from the inside instead of just calling someone else's API. It is a service a company could pay for: a chat API that works with OpenAI's own libraries, answers questions from the company's documents, and keeps getting better from feedback. Underneath it runs a language model I trained myself, on an engine I wrote myself. You can chat with the model on the live demo, and it runs entirely in your browser, so nothing you type leaves your device.",
    built: [
      "I wrote every part of the language model myself, from cleaning the training text to the training loop, and trained a 101 million parameter version on free Kaggle GPUs.",
      "I built my own engine for running models. Answering several people at once in a single pass made it 1.9 times faster, and it can guarantee that JSON answers are always valid.",
      "I made it learn from feedback safely: a new version only goes live if it beats the current one on questions it has never seen.",
      "I set it up to run as a business, with API keys, usage limits, Stripe payments and Prometheus monitoring.",
    ],
    status: "completed",
    tags: ["Python", "PyTorch", "LLM", "FastAPI", "RAG", "LoRA", "DPO", "Stripe", "Docker", "Prometheus"],
    github: "https://github.com/likhithy99/autolearn-api",
    liveUrl: "https://likhithy99.github.io/autolearn-chat",
    screenshots: [],
  },
  {
    id: "02",
    layer: "AI / Full Stack",
    kicker: "A chatbot about me",
    title: "Portfolio AI Assistant",
    hook: "Recruiters have quick questions a résumé can't answer. This chatbot answers them, using only facts I wrote myself.",
    highlights: ["Never guesses", "Book a call"],
    story:
      "I built this so anyone curious about my background could just ask. It only answers from information I wrote down myself, and when it doesn't know something it says so and offers to connect you with me instead of making something up. A \"Book a call\" button opens my calendar right inside the chat.",
    built: [
      "I made it find the few facts about me that best match each question and hand only those to Google's Gemini model to write the answer.",
      "I kept the AI key on the server so it never reaches the browser.",
      "I skipped a database on purpose. One person's background is small, so a single file is faster and costs nothing to run.",
      "I designed five visual themes, each with a light and dark mode.",
    ],
    status: "in-progress",
    tags: ["RAG", "Gemini", "React", "Vite", "JavaScript", "Vercel"],
    github: "https://github.com/likhithy99/portfolio-ai-assistant",
    screenshots: [],
  },
  {
    id: "03",
    layer: "Observability",
    kicker: "A monitoring setup",
    title: "Server Monitoring with Prometheus and Grafana",
    hook: "You should hear about a problem from a dashboard, not from an unhappy user. One command starts this whole setup.",
    highlights: ["4 alert rules", "One command"],
    story:
      "I built this to learn how teams keep an eye on their systems. It watches a server and a small web app, draws live dashboards, and sends an alert when something goes wrong. Everything starts with a single command, so anyone can try it.",
    built: [
      "I set Prometheus to collect CPU, memory, disk, traffic and response times every 15 seconds.",
      "I built live Grafana dashboards and saved them as code, so they come back the same every time.",
      "I wrote four alerts (high CPU, high memory, server down, too many errors) that wait a moment before firing, so a short spike doesn't wake anyone up.",
      "I added a stress test that sets off the alerts on purpose, so you can watch the whole thing work.",
    ],
    status: "completed",
    tags: ["Prometheus", "Grafana", "Alertmanager", "Docker", "Docker Compose", "PromQL", "Node.js"],
    github: "https://github.com/likhithy99/monitoring-prometheus-grafana",
    screenshots: ["/monitoring-dashboard.png", "/monitoring-targets.png"],
    screenshotLabels: ["Dashboard", "What it watches"],
  },
  {
    id: "04",
    layer: "Deployment Pipeline",
    kicker: "Code to live server, automatically",
    title: "Automated Deployment Pipeline",
    hook: "Nothing should depend on someone remembering the right steps. Here every step from code to a live server is automatic.",
    highlights: ["5 services", "Zero manual steps"],
    story:
      "I wanted to automate everything between writing code and having it run on a real server. The app is a simple to do list split into five parts, each in its own container. Terraform creates the server, Ansible sets it up, and GitHub Actions tests and ships every change.",
    built: [
      "I split the app into a React site, a Node.js API, MongoDB, a Redis cache so the database isn't asked the same thing twice, and Nginx at the front.",
      "I used Terraform to create the server. Moving to AWS, DigitalOcean or Google Cloud only means changing one small block.",
      "I used Ansible to install updates, basic security, Docker and the app.",
      "I set GitHub Actions to test every push and deploy every change to main, then check that the live site is healthy.",
    ],
    status: "completed",
    tags: ["Docker", "Terraform", "Ansible", "GitHub Actions", "Nginx", "Node.js", "MongoDB", "Redis"],
    github: "https://github.com/likhithy99/multi-service-pipeline",
    screenshots: [],
  },
  {
    id: "05",
    layer: "Orchestration",
    kicker: "Learning Kubernetes properly",
    title: "Kubernetes Deployment with Helm",
    hook: "I set up every Kubernetes piece by hand to understand it, then packaged it all so it installs with one command.",
    highlights: ["Heals itself", "One command install"],
    story:
      "Most modern apps run on Kubernetes, so I wanted to understand it rather than copy commands. I deployed the same to do app on a small cluster on my laptop, writing every piece by hand first. Once it worked, I packaged everything with Helm, which is how teams actually ship to Kubernetes.",
    built: [
      "I gave each part of the app its own deployment, kept settings and passwords out of the code, and gave the database storage that survives restarts.",
      "I set up one entry point that sends website traffic to the frontend and /api traffic to the API.",
      "I added health checks. If the API starts before the database is ready, Kubernetes restarts it and it recovers on its own.",
      "I packaged it all with Helm, so installing, upgrading or rolling back is a single command.",
    ],
    status: "completed",
    tags: ["Kubernetes", "Helm", "kind", "Docker", "Ingress", "NGINX", "MongoDB", "Redis"],
    github: "https://github.com/likhithy99/kubernetes-deployment",
    screenshots: [],
  },
  {
    id: "06",
    layer: "GitOps",
    kicker: "Deploying by pushing to Git",
    title: "GitOps with ArgoCD",
    hook: "Change a file, push it, and the cluster updates itself. Undoing a mistake is as simple as reverting a commit.",
    highlights: ["Fixes drift", "Full history in Git"],
    story:
      "I built this to see what deploying looks like when nobody runs deploy commands at all. ArgoCD watches a folder in my Git repository and keeps the Kubernetes cluster matching it. Every change is recorded, and if someone edits the cluster by hand, ArgoCD quietly puts it back.",
    built: [
      "I deployed the app without typing a single deploy command. ArgoCD read it straight from Git.",
      "I scaled the app up by hand, and ArgoCD scaled it back down to match Git.",
      "I pushed a change, and ArgoCD noticed it and rolled it out by itself.",
    ],
    status: "completed",
    tags: ["ArgoCD", "GitOps", "Kubernetes", "kind", "Git"],
    github: "https://github.com/likhithy99/gitops-argocd",
    screenshots: ["/argocd-application.png", "/argocd-tree.png", "/argocd-autosync.png"],
    screenshotLabels: ["The app in ArgoCD", "Everything it manages", "Syncing a new change"],
  },
  {
    id: "07",
    layer: "AI / MLOps",
    kicker: "Private document answers",
    title: "Private Document Q&A",
    hook: "Ask questions about your documents and get answers with sources, from an AI that runs entirely on your own machine.",
    highlights: ["Runs offline", "Shows sources"],
    story:
      "AI models sometimes make things up. I built this so answers come only from your own documents, with the sources shown next to them. The model runs on my own machine through Ollama, so nothing leaves it and there is no cost per question. The core works today, and I'm now getting it ready to run on Kubernetes.",
    built: [
      "I cut documents into small overlapping pieces and stored each one by its meaning in ChromaDB.",
      "I made each question pull up the closest pieces and pass them to a local Llama 3.2 model to write the answer.",
      "I return the source pieces with every answer, so you can check where it came from.",
    ],
    status: "in-progress",
    tags: ["RAG", "LLM", "FastAPI", "ChromaDB", "Sentence Transformers", "Ollama", "Python"],
    github: "https://github.com/likhithy99/rag-llm-platform",
    screenshots: [],
  },
  {
    id: "08",
    layer: "Backend / gRPC",
    kicker: "A load balancer, written from scratch",
    title: "GateKeeper",
    hook: "Something has to decide which server handles each request. I wrote my own in Go, and it handled about 21,900 requests a second.",
    highlights: ["21,900 requests/sec", "Zero errors"],
    story:
      "Load balancers are usually a box you configure and forget. I wrote one myself in Go to understand what happens inside. GateKeeper sits in front of several servers, picks one for each request, and moves on to a healthy server when one goes down.",
    built: [
      "I kept connections to every server open, so no request waits for a new connection.",
      "I added two ways to choose a server, switchable while it runs: take turns, or pick the least busy one.",
      "I made it report requests, timing and every server switch to Prometheus.",
      "I load tested it with 50 clients sending 10,000 requests to 3 servers: zero errors.",
    ],
    chart: {
      caption: "How quickly requests finished, measured on my laptop with ghz",
      unit: "ms",
      bars: [
        { label: "Half finished within", value: 1.55 },
        { label: "95% finished within", value: 3.48 },
        { label: "99% finished within", value: 6.37 },
      ],
    },
    status: "completed",
    tags: ["Go", "gRPC", "Protocol Buffers", "Load Balancing", "Prometheus", "ghz"],
    github: "https://github.com/likhithy99/gatekeeper",
    screenshots: [],
  },
  {
    id: "09",
    layer: "Data Engineering",
    kicker: "Live data, as it happens",
    title: "Live Sales Pipeline with Kafka",
    hook: "Orders stream in nonstop, and sales per product stay up to date within minutes, even when some orders arrive late.",
    highlights: ["Handles late data", "No duplicates"],
    story:
      "A lot of businesses need numbers that update as things happen, not once a day. I built a pipeline that takes a nonstop stream of shop orders and keeps a running total of sales for each product. It is made of three small services that only talk to each other through Kafka.",
    built: [
      "I split the work into three services: one creates orders, one adds them up in short time windows, and one saves the totals to PostgreSQL.",
      "I made each window wait a short grace period before closing, so slightly late orders still count.",
      "I made saving safe to repeat. Even if the service crashes and Kafka resends data, the totals never double count.",
    ],
    status: "completed",
    tags: ["Kafka", "Python", "PostgreSQL", "Stream Processing", "Docker"],
    github: "https://github.com/likhithy99/kafka-streaming-etl",
    screenshots: [],
  },
  {
    id: "10",
    layer: "Data Engineering",
    kicker: "A scheduled data pipeline",
    title: "Crypto Market Pipeline with Airflow",
    hook: "Bad data should never reach a report. This pipeline checks everything first and stops if anything looks wrong.",
    highlights: ["Quality checks", "Safe to rerun"],
    story:
      "Most company data moves in scheduled batches. I built this one the way a real data team would. On a schedule, it pulls live crypto prices, saves them untouched, cleans them, checks them, and only then publishes the final table.",
    built: [
      "I organised the data in three layers in PostgreSQL: raw, cleaned, and ready for reports.",
      "I made each run process only what's new and never create duplicates, so it's always safe to rerun.",
      "I added checks for missing values, negative prices, odd row counts and stale data. If one fails, nothing gets published.",
      "I wrote unit tests for the cleaning and checking logic, and added automatic retries with alerts.",
    ],
    status: "completed",
    tags: ["Airflow", "Python", "PostgreSQL", "pandas", "Data Quality", "Docker"],
    github: "https://github.com/likhithy99/airflow-batch-etl",
    screenshots: [],
  },
  {
    id: "11",
    layer: "Data Science / ML",
    kicker: "A live analytics app",
    title: "TalentPulse",
    hook: "It predicts who might leave a company, explains why in plain words, and lets HR test what a raise or promotion would change.",
    highlights: ["1,470 employees", "Live app"],
    story:
      "Losing good people is expensive, and HR often finds out too late. I built TalentPulse with a teammate so a risk score comes with reasons and options, not just a number. It uses IBM's public HR data on 1,470 employees, and it's live on Streamlit.",
    built: [
      "I trained an XGBoost model and tuned it so a 60% risk really means about 60%.",
      "I used SHAP to explain each person's score in plain words, like \"works overtime\" or \"no recent promotion\".",
      "I built a what if simulator. Giving one employee a raise, for example, drops their risk from 64% to 49%.",
      "I ranked people by risk and by what losing them would cost, so HR knows where to start.",
    ],
    status: "completed",
    tags: ["Python", "XGBoost", "SHAP", "Streamlit", "Plotly", "pandas"],
    github: "https://github.com/likhithy99/talent-pulse",
    liveUrl: "https://talent-pulse-01.streamlit.app",
    screenshots: [],
  },
  {
    id: "12",
    layer: "Data Science / NLP",
    kicker: "Big model or small model?",
    title: "Customer Review Classifier",
    hook: "Is a big AI model really worth it? I measured it. The small model was almost as accurate and 20 times faster.",
    highlights: ["20x faster", "55 tests"],
    story:
      "It's tempting to use the biggest model for everything, so I measured whether that pays off. This project sorts customer reviews by mood and product type with two models: a simple, fast one and a fine tuned DistilBERT. The bigger model only scored 0.899 against 0.889, while being about 20 times slower and 79 times larger. It did win every disagreement, mostly sarcasm and phrases like \"not bad at all\". My take: use the small one unless that last bit of accuracy really matters.",
    built: [
      "I tested both models on exactly the same reviews, so the comparison is fair.",
      "I looked at the actual mistakes, and measured how often sarcasm and negation caused them.",
      "I served the model through a small FastAPI service with health checks and monitoring.",
      "I turned predictions into business findings, like which product types have the most unhappy customers, with statistical checks so noise isn't mistaken for a trend.",
    ],
    status: "completed",
    tags: ["Python", "NLP", "DistilBERT", "sklearn", "LightGBM", "FastAPI", "SQL"],
    github: "https://github.com/likhithy99/nlp-review-insights",
    screenshots: [],
  },
];
