// ---------------------------------------------------------------------------
// All site content lives in this file. Edit text, links, skills and projects
// here; no component needs to change.
//
// Empty strings are treated as "not available yet": the UI hides the related
// button or element until you fill the value in. Search for TODO to find them.
// ---------------------------------------------------------------------------

export const site = {
  name: 'Hafiz M Shawal Nasir',
  shortName: 'Shawal Nasir',
  initials: 'SN',
  role: 'Junior AI Engineer',
  company: 'CareCloud MTBC',
  location: 'Islamabad, Pakistan',
};

export const links = {
  github: 'https://github.com/Shawal35/',
  linkedin: 'https://www.linkedin.com/in/shawalnasir/',
  email: 'shawalnasir353@gmail.com',
  phone: '+92-309-8671656',
  showPhone: false, // set to true to show the phone number in Contact
  cv: '/Shawal_Nasir_Resume_AI.pdf', // the resume PDF in public/
};

// Order here drives the navbar and the "01 / About" numbering on headings.
export const sections = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  greeting: "Hi, I'm",
  name: site.name,
  roleLine: 'Junior AI Engineer at CareCloud MTBC',
  typedLabel: 'Working on',
  typedPhrases: [
    'LLM Workflows',
    'Prompt Engineering',
    'Gradient-Boosted Models',
    'AI Agents',
    'RAG Systems',
    'Computer Vision',
  ],
  tagline:
    'I build machine learning models and LLM workflows that turn data into reliable, actionable predictions.',
  buttons: {
    projects: 'View Projects',
    cv: 'Download Resume',
    contact: 'Contact Me',
  },
  // Rendered as a JSON "structured output" card next to the intro.
  profileCard: {
    filename: 'profile.json',
    fields: [
      ['name', site.name],
      ['role', site.role],
      ['company', site.company],
      ['focus', ['Machine Learning', 'LLM Workflows', 'AI Agents', 'RAG', 'Computer Vision']],
      ['experience', '1.5+ years'],
      ['based_in', site.location],
    ],
  },
};

export const about = {
  title: 'Models and prompts, built to be relied on',
  paragraphs: [
    'I am a Junior AI Engineer with 1.5+ years of experience building ML and LLM systems at CareCloud (MTBC), a US healthcare technology company.',
    'I train and evaluate gradient-boosted models (CatBoost, XGBoost, LightGBM) on large-scale claims data, including an XGBoost classifier over 1M+ records at 95% accuracy and a two-stage CatBoost pipeline over 171 engineered features. On the LLM side, I design workflows with structured prompts and outputs, built a GPT-4 agent with LangChain and LangGraph that runs in a live claims workflow, and build RAG systems for document Q&A.',
    'I serve models as production FastAPI services with MLflow tracking and versioning, async pipelines (asyncio, aiohttp, pymssql) over SQL Server, and Streamlit dashboards. I also have a strong deep learning and computer vision background, including an end-to-end ViT and ResNet ensemble with a React and FastAPI application, and I work with domain experts to turn requirements into model features and prompts.',
  ],
  // `counter` facts animate from zero; only use it for real numbers.
  facts: [
    {
      icon: 'clock',
      counter: { value: 1.5, decimals: 1, suffix: '+' },
      label: 'Years building ML and LLM systems',
    },
    {
      icon: 'database',
      counter: { value: 1, suffix: 'M+' },
      label: 'Medical records processed by an XGBoost claims classifier',
    },
    {
      icon: 'target',
      counter: { value: 95, suffix: '%' },
      label: 'Accuracy of that classifier on balanced datasets',
    },
    {
      icon: 'trendingDown',
      counter: { value: 40, suffix: '%' },
      label: 'Less manual analyst workload from that system',
    },
  ],
};

export const skills = {
  title: 'What I work with',
  description:
    'A stack shaped by shipping: most of what is below runs in production at CareCloud, the rest powers my research and personal builds.',
  legend: 'Shipped to production',
  // Skills listed here get the glowing "shipped to production" marker. Every
  // entry is taken from the Experience section; keep the two in sync.
  production: [
    'Large Language Models (LLMs)',
    'GPT-4',
    'LangChain',
    'LangGraph',
    'AI Agents',
    'Prompt Engineering',
    'Structured Outputs',
    'LLM Workflow Design',
    'Prompt Testing and Evaluation',
    'CatBoost',
    'XGBoost',
    'LightGBM',
    'Supervised Learning',
    'Classification',
    'Feature Engineering',
    'Class Balancing',
    'Hyperparameter Tuning',
    'Model Evaluation',
    'Error Analysis',
    'MLflow',
    'Experiment Tracking',
    'Model Versioning',
    'Streamlit Dashboards',
    'Model Inference Services',
    'FastAPI',
    'Async Programming',
    'asyncio',
    'aiohttp',
    'SQL Server',
    'pymssql',
    'EDI 837/270/271 Claims Data',
    'ETL and Batch Data Pipelines',
    'Python',
    'SQL',
  ],
  // Bento layout. `size` is 'hero' (large card), 'half' or 'third'; groups
  // with size 'tools' are shown together as icon tiles in the last card.
  // `visual` picks the animated illustration in src/components/ui/SkillVisuals.jsx:
  // 'agent', 'boosting', 'vision', 'pipeline', 'api' or 'data'.
  groups: [
    {
      icon: 'sparkles',
      title: 'Generative AI and LLMs',
      size: 'hero',
      visual: 'agent',
      proof: 'GPT-4 agent built with LangChain and LangGraph, running live in a claims workflow.',
      items: [
        'Large Language Models (LLMs)',
        'GPT-4',
        'LangChain',
        'LangGraph',
        'AI Agents',
        'RAG Systems',
        'Prompt Engineering',
        'Structured Outputs',
        'LLM Workflow Design',
        'Prompt Testing and Evaluation',
        'Groq',
      ],
    },
    {
      icon: 'chart',
      title: 'Machine Learning',
      size: 'half',
      visual: 'boosting',
      proof: 'XGBoost classifier over 1M+ claims records at 95% accuracy.',
      items: [
        'CatBoost',
        'XGBoost',
        'LightGBM',
        'scikit-learn',
        'pandas',
        'Supervised Learning',
        'Classification',
        'Feature Engineering',
        'Ensemble Learning',
        'Class Balancing',
        'Hyperparameter Tuning',
        'Model Evaluation',
        'Error Analysis',
      ],
    },
    {
      icon: 'scan',
      title: 'Deep Learning and Computer Vision',
      size: 'half',
      visual: 'vision',
      proof: 'ViT and ResNet ensemble classifying brain MRI scans into four classes.',
      items: [
        'PyTorch',
        'TensorFlow',
        'Vision Transformers (ViT)',
        'CNNs',
        'RNNs',
        'ResNet',
        'DenseNet',
        'YOLO',
        'OpenCV',
      ],
    },
    {
      icon: 'cloud',
      title: 'Cloud and MLOps',
      size: 'third',
      visual: 'pipeline',
      proof: 'MLflow tracking and versioning across concurrent model efforts.',
      items: [
        'Microsoft Azure',
        'MLflow',
        'Experiment Tracking',
        'Model Versioning',
        'Streamlit Dashboards',
        'Model Inference Services',
      ],
    },
    {
      icon: 'server',
      title: 'Backend and APIs',
      size: 'third',
      visual: 'api',
      proof: 'FastAPI inference services handling 100+ daily transactions.',
      items: [
        'FastAPI',
        'RESTful APIs',
        'Node.js',
        'Async Programming',
        'asyncio',
        'aiohttp',
        'Microservices',
        'Postman',
      ],
    },
    {
      icon: 'database',
      title: 'Data and Databases',
      size: 'third',
      visual: 'data',
      proof: 'Async SQL Server pipelines processing thousands of records per run.',
      items: [
        'SQL Server',
        'pymssql',
        'MySQL',
        'SQLite',
        'EDI 837/270/271 Claims Data',
        'ETL and Batch Data Pipelines',
      ],
    },
    {
      icon: 'code',
      title: 'Languages',
      size: 'tools',
      items: ['Python', 'SQL', 'Java', 'JavaScript', 'C++'],
    },
    {
      icon: 'wrench',
      title: 'Frontend and Tooling',
      size: 'tools',
      items: ['React', 'Git', 'GitHub', 'Linux', 'Jupyter'],
    },
  ],
  // Scrolling strip of technology names. `icon` keys map to brand icons in
  // src/components/ui/iconMap.js; an unknown key simply shows the name.
  marquee: [
    { name: 'Python', icon: 'python' },
    { name: 'PyTorch', icon: 'pytorch' },
    { name: 'TensorFlow', icon: 'tensorflow' },
    { name: 'scikit-learn', icon: 'scikitlearn' },
    { name: 'LangChain', icon: 'langchain' },
    { name: 'MLflow', icon: 'mlflow' },
    { name: 'FastAPI', icon: 'fastapi' },
    { name: 'Streamlit', icon: 'streamlit' },
    { name: 'OpenCV', icon: 'opencv' },
    { name: 'pandas', icon: 'pandas' },
    { name: 'Jupyter', icon: 'jupyter' },
    { name: 'React', icon: 'react' },
    { name: 'Node.js', icon: 'nodejs' },
    { name: 'MySQL', icon: 'mysql' },
    { name: 'SQLite', icon: 'sqlite' },
    { name: 'JavaScript', icon: 'javascript' },
    { name: 'Linux', icon: 'linux' },
    { name: 'Git', icon: 'git' },
    { name: 'GitHub', icon: 'github' },
    { name: 'Postman', icon: 'postman' },
  ],
};

export const experience = {
  title: 'Where I do the work',
  roles: [
    {
      role: 'Junior AI Engineer',
      company: 'CareCloud MTBC',
      location: 'Islamabad, Pakistan',
      period: 'Jun 2025 to Present',
      highlights: [
        {
          title: 'Claims Classification at Scale',
          text: 'Developed an XGBoost-based classification system processing 1M+ medical records at 95% accuracy on balanced datasets, reducing manual analyst workload by 40% and improving first-pass claim submission rates.',
        },
        {
          title: 'Data Analysis and Feature Engineering',
          text: 'Analysed raw EDI claims data and engineered 171 features for a two-stage CatBoost classification pipeline (a binary parent model feeding a multiclass child model), with per-class probability encoding and calibrated confidence thresholds (90% parent, 80% child) controlling automated versus human-reviewed decisions.',
        },
        {
          title: 'Gradient-Boosted Model Development',
          text: 'Trained and evaluated CatBoost, XGBoost and LightGBM classifiers on large-scale historical claims data, owning data preparation, feature engineering, training, hyperparameter tuning, class balancing and evaluation end to end.',
        },
        {
          title: 'AI Claim Denial Prediction Models',
          text: 'Built two supervised CatBoost classification models on large-scale historical claims data: one predicts claims carrying an invalid Place of Service (POS) code, the other flags inconsistent CPT and ICD-10 code combinations. Covered feature engineering, training, evaluation and error analysis to target denials that cause rework and delayed payment.',
        },
        {
          title: 'End-to-End ML Model Testing Pipeline',
          text: 'Built a pipeline where all models plug in and run end to end on claims, with every result stored in a database so several models can be compared in one place. Added multi-threading and worker processes so claims are tested in parallel on large volumes, making testing runs faster.',
        },
        {
          title: 'LLM-Powered Analysis Agent',
          text: 'Built a GPT-4 agent using LangChain and LangGraph to provide structured claim rejection reasoning and resubmission recommendations, integrated into the live claims workflow as a downstream step after the ML prediction pipeline.',
        },
        {
          title: 'LLM Workflows and Structured Outputs',
          text: 'Designed LLM workflows with structured prompts that return a prediction, the likely reason and prevention steps in a consistent, machine-readable format. Iterated on instructions, context and output format through systematic prompt testing to improve consistency, accuracy and actionability.',
        },
        {
          title: 'MLOps and Model Lifecycle',
          text: 'Used MLflow throughout for experiment tracking, model versioning and reproducibility across multiple concurrent model development efforts. Maintained FastAPI-based inference services with monitoring via Streamlit dashboards processing 100+ daily transactions.',
        },
        {
          title: 'Data Pipelines and SQL',
          text: 'Built async concurrent data pipelines in Python (asyncio, aiohttp, pymssql) running SQL workflows across SQL Server databases, with configurable batch sizing, audit logging and retry logic, processing thousands of records per run.',
        },
      ],
      tags: [
        'XGBoost',
        'CatBoost',
        'LightGBM',
        'GPT-4',
        'LangChain',
        'LangGraph',
        'MLflow',
        'FastAPI',
        'Streamlit',
        'SQL Server',
        'Python',
      ],
    },
  ],
};

export const projects = {
  title: 'Things I have built',
  // `art` picks the generated illustration: 'rag' or 'vision'.
  // Leave `repoUrl` or `demoUrl` empty to hide that button.
  items: [
    {
      title: 'RAG Document Q&A Chatbot',
      context: 'Personal Project',
      art: 'rag',
      description:
        'A retrieval-augmented generation (RAG) chatbot that answers questions grounded in source documents, using document chunking and retrieval to give the LLM relevant context. Built on a FastAPI backend with a SQLite data layer and Groq-hosted LLM inference.',
      tags: ['Python', 'FastAPI', 'SQLite', 'Groq', 'RAG', 'Prompt Engineering'],
      repoUrl: '', // TODO: add the repository URL to show the Code button
      demoUrl: '', // TODO: add a live demo URL
    },
    {
      title: 'BrainViT: Ensemble Brain Tumor Classification',
      context: 'Final Year Project',
      art: 'vision',
      description:
        'An ensemble of Vision Transformer and ResNet models that classifies MRI scans into four classes (glioma, meningioma, pituitary, no tumor), served through a FastAPI backend and React frontend for real-time predictions with automatically generated PDF diagnostic reports.',
      tags: ['TensorFlow', 'Vision Transformer (ViT)', 'ResNet', 'scikit-learn', 'FastAPI', 'React'],
      // Shown as labels inside the illustration.
      artLabels: ['glioma', 'meningioma', 'pituitary', 'no tumor'],
      repoUrl: 'https://github.com/Shawal35/Brain-Tumor-Classification-Ensemble',
      demoUrl: '', // TODO: add a live demo URL
    },
  ],
};

export const github = {
  title: 'Live from GitHub',
  description:
    'My public work, pulled live from the GitHub API: featured repositories, the languages I write in and how active I am.',
  username: 'Shawal35',
  // Repositories shown as cards, in this order (names as on GitHub). Leave the
  // list empty to show the most recently pushed repositories instead.
  featured: ['Brain-Tumor-Classification-Ensemble', 'Rag-Based-Chatbot', 'HisabKitab', 'Rag-Chatbot'],
  perPage: 4, // maximum number of repository cards
  fallbackLabel: 'See all repositories on GitHub',
  allReposLabel: 'See all repositories',
  // Shown with the same design when the GitHub API is unavailable or rate
  // limited (60 requests an hour per visitor), so the section never goes empty.
  fallback: {
    publicRepos: 10,
    repos: [
      {
        name: 'Brain-Tumor-Classification-Ensemble',
        description: 'Ensemble of Vision Transformer (ViT) and ResNet models for brain tumor MRI classification.',
        language: 'Jupyter Notebook',
      },
      {
        name: 'Rag-Based-Chatbot',
        description: 'A lightweight RAG-based chatbot using SQLite, SentenceTransformer embeddings and Groq.',
        language: null,
      },
      {
        name: 'HisabKitab',
        description: 'Personal expense and bill splitting app with contact integration and OCR receipt scanning.',
        language: 'JavaScript',
      },
      { name: 'Rag-Chatbot', description: null, language: null },
    ],
  },
  followLabel: 'Follow on GitHub',
};

export const education = {
  title: 'Education',
  description: 'Where the foundations were built, from algorithms to the deep learning research behind my final year project.',
  items: [
    {
      degree: 'BS Computer Science',
      school: 'National University of Technology (NUTECH)',
      location: 'Islamabad, Pakistan',
      period: 'Nov 2021 to Jul 2025',
      startYear: 2021,
      endYear: 2025,
      status: 'Graduated',
      highlightLabel: 'Final year project',
      highlight: 'BrainViT, an ensemble of Vision Transformer and ResNet models for brain tumor MRI classification.',
      highlightHref: '#projects',
    },
  ],
};

export const contact = {
  title: "Let's build something intelligent.",
  description:
    'Have a role, a project or a question about ML and LLM systems? Send a message and I will get back to you.',
  // Availability card beside the form. Keep these true to your situation.
  availability: 'Open to new opportunities',
  timeZone: 'Asia/Karachi', // shows your live local time to visitors
  helpWith: ['ML model development', 'LLM agents and RAG', 'MLOps and model APIs', 'Computer vision'],
  form: {
    heading: 'Send a message',
    nameLabel: 'Name',
    emailLabel: 'Email',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell me a little about the role or project...',
    maxLength: 2000,
    submit: 'Send message',
    sending: 'Sending',
    success: 'Message sent',
    error: 'Not sent. Try again',
    successNote: 'Thanks for reaching out. I will reply by email.',
    errorNote: 'The message could not be sent. You can email me directly instead:',
    mailtoNote: 'Sending opens your email app with this message filled in.',
  },
};

export const footer = {
  note: 'Designed and built with React, Tailwind CSS and Framer Motion.',
};
