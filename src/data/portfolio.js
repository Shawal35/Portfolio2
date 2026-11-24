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
  initials: 'HS',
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
  // `featured` groups render as the larger cards.
  groups: [
    {
      icon: 'sparkles',
      title: 'Generative AI and LLMs',
      featured: true,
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
      featured: true,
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
      featured: true,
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
      items: [
        'SQL Server',
        'pymssql',
        'MySQL',
        'SQLite',
        'EDI 837/270/271 Claims Data',
        'ETL and Batch Data Pipelines',
      ],
    },
    { icon: 'code', title: 'Languages', items: ['Python', 'SQL', 'Java', 'JavaScript', 'C++'] },
    {
      icon: 'wrench',
      title: 'Frontend and Tooling',
      items: ['React', 'JavaScript', 'Git', 'GitHub', 'Linux', 'Jupyter'],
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
  description: 'Recently updated public repositories, fetched from the GitHub API.',
  username: 'Shawal35',
  perPage: 6,
  fallbackLabel: 'See all repositories on GitHub',
};

export const education = {
  title: 'Education',
  items: [
    {
      degree: 'BS Computer Science',
      school: 'National University of Technology (NUTECH)',
      location: 'Islamabad, Pakistan',
      period: 'Nov 2021 to Jul 2025',
    },
  ],
};

export const contact = {
  title: "Let's build something intelligent.",
  description:
    'Have a role, a project or a question about ML and LLM systems? Send a message and I will get back to you.',
  form: {
    nameLabel: 'Name',
    emailLabel: 'Email',
    messageLabel: 'Message',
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
