import auditQuestions from "../assets/ai-governance-scoring/questionnaire.webp";
import auditReport from "../assets/ai-governance-scoring/report.webp";
import daybookChat from "../assets/daybook/chat.webp";
import daybookToday from "../assets/daybook/today.webp";
import bioSearch from "../assets/bioinformatics-search/search.webp";
import foodMeal from "../assets/foodvision-ai/meal.webp";
import foodToday from "../assets/foodvision-ai/today.webp";
import heartForm from "../assets/heart-disease-prediction/form.webp";
import iotDags from "../assets/iot-smoke-detection/dags.webp";
import iotTraining from "../assets/iot-smoke-detection/training.webp";
import eltLineage from "../assets/restaurant-elt-pipeline/lineage.webp";
import provenAnswer from "../assets/provenbugs/answer.webp";
import provenBars from "../assets/provenbugs/bars.webp";
import reader from "../assets/health-tracker/reader.png";
import today from "../assets/health-tracker/today.png";

// Every claim here must be supported by the project's own repository.
// `repository` is optional: leave it out for a project whose source is private.
// `demo` links to a page in public/.
export const projects = [
  {
    slug: "provenbugs",
    title: "provenbugs",
    kind: "Open source benchmark for AI code reviewers",
    year: "2026",
    role: "Sole developer",
    featured: true,
    summary:
      "Can an AI model that says “this is a bug” prove it? Five open models reviewed 48 code changes, and only findings with a working test counted.",
    images: [
      {
        src: provenBars,
        alt: "Bars for proven bugs, false alarms and solved pairs of several models, each with its range",
        caption: "Each model was asked in three ways. The thin lines show how far off a score may be.",
      },
      {
        src: provenAnswer,
        alt: "The same function with a bug and without it, and below each a model's comment and its test",
        caption: "Every answer can be opened. Here the model points at the right line, but its test asks for the wrong number of pages.",
      },
    ],
    demo: { label: "Open the results", path: "/provenbugs/index.html" },
    highlights: [
      { value: "42 to 8", label: "of 48 bugs: where one model pointed, and what it could prove" },
      { value: "116 to 35", label: "false alarms over five models, once their own test had to fail" },
      { value: "12 of 48", label: "bugs that no model proved in any way" },
    ],
    flow: [
      { title: "Change", detail: "A small Python change, with a bug or as its correct twin" },
      { title: "Review", detail: "A model names the line, the problem, and a test that shows it" },
      { title: "Sandbox", detail: "The test runs on both versions, without network or rights" },
      { title: "Score", detail: "It counts if it fails with the bug and passes without it" },
    ],
    sections: [
      {
        title: "The problem",
        body: "AI reviewers sound sure even when they are wrong, and some benchmarks ask another AI to judge them. Here a finding has to prove itself: its own test must fail because of the bug and pass on a correct twin that looks almost the same.",
      },
      {
        title: "What came out",
        body: "Pointing at a bug is much easier than proving it. The best result came from a model that went through two examples before it answered: 23 bugs proven, and 11 pairs without any mistake. When the models saw what their own tests did, three took back many false alarms and mostly kept their proofs. The other two took back everything, also the 20 bugs they had just proven.",
      },
      {
        title: "What was wrong at first",
        body: "The first version did not count correct tests in the usual pytest style. A perfect reviewer who wrote its tests that way would have scored zero. A second look at the draft found this. Now a made-up perfect reviewer has to solve all 48 pairs in the project’s own tests, and reviewers that understand nothing have to solve none.",
      },
      {
        title: "Also a tool",
        body: "The same check works on your own code. One command lets a model on your computer review a branch, and hides every finding whose test does not fail.",
      },
    ],
    decisions: [
      "No AI judges another AI. Scores come from running tests, so the same answers always get the same score.",
      "A test must also work on copies of the code that are written differently, so a lucky or copied test does not count.",
      "Only free, open models that run on an ordinary computer. No key, no cost, and no code leaves the machine.",
    ],
    limits:
      "48 short Python changes with textbook bugs are few, so close scores mean nothing. The one question fixed in advance, whether self-correction solves more pairs, has no clear answer yet.",
    tech: ["Python", "Ollama", "Docker", "pytest", "GitHub Actions", "Statistics"],
    repository: "https://github.com/Reeju2019/provenbugs",
  },
  {
    slug: "foodvision-ai",
    title: "FoodVisionAI",
    kind: "Android app and AI service",
    year: "2025 to 2026",
    role: "Sole developer",
    featured: true,
    summary:
      "Take a photo of a meal and get an itemised nutrition estimate you can correct. Recognition runs on the phone, and saved meals reach Samsung Health.",
    images: [
      {
        src: foodToday,
        alt: "Start screen with a mountain trail for the day's meals, buttons to add a photo, and earlier meals",
        caption: "The day as a trail from breakfast to dinner, with earlier meals below.",
      },
      {
        src: foodMeal,
        alt: "A bowl of milk rice with cherries, its calories and nutrients, and two matched foods with editable weights",
        caption: "A saved meal. Each part names its USDA food, and its weight can be changed.",
      },
    ],
    highlights: [
      { value: "13,653", label: "USDA foods bundled in the app" },
      { value: "0.3 to 7 s", label: "per photo, recognised on the phone" },
      { value: "826", label: "German food images used to train the LoRA adapter" },
    ],
    flow: [
      { title: "Photo", detail: "Taken, chosen or shared from another app" },
      { title: "Gemini Nano", detail: "Names the items and estimates their weight, on the phone" },
      { title: "USDA match", detail: "Each item is matched to a named food, or marked as an AI estimate" },
      { title: "Review", detail: "The person corrects weights, foods and time before saving" },
      { title: "Health Connect", detail: "Samsung Health reads the meal from here" },
    ],
    sections: [
      {
        title: "The problem",
        body: "Logging food by hand is slow, and a single number from a photo hides where it came from. This app shows its working: every value is either a named USDA food or labelled as an AI estimate.",
      },
      {
        title: "How it grew",
        body: "It began as a Python service for a deep learning course. BLIP-2 with a LoRA adapter, trained in 3.5 hours on a 4 GB laptop GPU, suggests ingredients, and Gemini names the dish. In 2026 it became a native Kotlin app that needs no key or internet for recognition.",
      },
      {
        title: "What did not work",
        body: "The first plan was to train a network from scratch on Recipe1M+. It failed: the classes were too uneven and the laptop GPU ran out of memory. Fine-tuning a model that already understood pictures fitted the same laptop.",
      },
    ],
    decisions: [
      "Photos stay on the phone by default. Cloud recognition is optional, uses the person's own key, and strips location from the photo first.",
      "The app shows a likely range for portion weight, because one photo cannot give an exact one.",
      "Edits and deletions update Health Connect too, so both stay in step.",
    ],
    limits:
      "Recognition accuracy has not been measured. In a check with 16 web photos it misread some dishes, such as masala dosa, which is why the review step exists.",
    tech: ["Kotlin", "Gemini Nano", "Health Connect", "Python", "PyTorch", "BLIP-2", "LoRA", "FastAPI"],
    repository: "https://github.com/Reeju2019/FoodVisionAI",
  },
  {
    slug: "health-tracker",
    title: "Health tracker",
    kind: "Offline Android app",
    year: "2026",
    role: "Sole developer",
    featured: true,
    summary:
      "Turns fitness goals into small daily targets, shown as a climb up a mountain trail, and keeps training PDFs at hand. It never asks for internet access.",
    images: [
      { src: today, alt: "Today screen with a mountain trail above four exercise cards" },
      { src: reader, alt: "A training table open in the PDF reader" },
    ],
    highlights: [
      { value: "0", label: "network calls, accounts, ads or trackers" },
      { value: "4", label: "goal types, several at once" },
      { value: "320 px", label: "smallest screen it is designed for" },
    ],
    flow: [
      { title: "Goal", detail: "An amount, a total by a date, active days or a body weight" },
      { title: "Today's targets", detail: "They start from what the person can do now" },
      { title: "Log", detail: "One tap adds repetitions or distance" },
      { title: "Tomorrow", detail: "A met target rises a little, a missed one eases" },
    ],
    sections: [
      {
        title: "The problem",
        body: "Big fitness goals are easy to set and easy to drop, and many plans punish a missed day by asking for more the next day. This app never adds missed work to later targets.",
      },
      {
        title: "The approach",
        body: "The rules for targets are pure TypeScript functions with their own tests. React draws the screens, and Capacitor packs them into an Android app with access to files, sharing and the back gesture.",
      },
      {
        title: "PDFs next to the plan",
        body: "Training programs often come as PDFs. The app keeps them on the phone and opens them in its own reader, so the plan and the daily targets are in one place, also without a connection.",
      },
    ],
    decisions: [
      "The internet permission is removed from the Android manifest, so the promise to stay offline is enforced by the system.",
      "A day's targets are stored when the day starts, so new rules never rewrite the past.",
      "Large PDFs are copied in 3 MB pieces and read page by page, so memory use does not grow with the file.",
    ],
    limits:
      "Android only. The PDF reader shows pages as pictures, without text search, and backups do not include PDFs.",
    tech: ["React", "TypeScript", "Vite", "Capacitor", "PDF.js", "Android"],
  },
  {
    slug: "daybook",
    title: "Daybook",
    kind: "Private planner for Android",
    year: "2026",
    role: "Sole developer",
    featured: true,
    summary:
      "A planner that fits tasks, habits and appointments into the free time that is really there, and replans the day after a short night.",
    images: [
      {
        src: daybookToday,
        alt: "Today screen with a mountain trail, the next task and a list",
        caption: "Today, with made-up tasks. Each finished task moves the hiker up the trail.",
      },
      {
        src: daybookChat,
        alt: "Chat in which an expense is corrected and a reminder is added",
        caption: "Plain sentences become expenses, tasks and reminders.",
      },
    ],
    highlights: [
      { value: "AES-256", label: "encryption on the device before anything syncs" },
      { value: "0", label: "ads, trackers or paid services" },
    ],
    flow: [
      { title: "Say it", detail: "Type a task in plain words and check the preview" },
      { title: "Rules first", detail: "Built-in rules read it, and an optional AI on the phone helps with the rest" },
      { title: "Plan", detail: "Tasks go into free time around appointments and sleep" },
      { title: "Learn", detail: "Later plans use how long things really took" },
    ],
    sections: [
      {
        title: "The problem",
        body: "Tasks, habits, appointments and sleep usually live in different apps, so no single one can say what fits into today.",
      },
      {
        title: "The approach",
        body: "Everything is stored on the phone and works offline. The web app and the Android app share one TypeScript core, and Kotlin code adds reminders, a widget and Health Connect data.",
      },
      {
        title: "Talking to it",
        body: "A sentence such as “spent 12 euro at Musterladen” becomes an expense to check, and “no, it was 14” corrects it. Additions can be undone with one tap, and money is only saved after the person agrees.",
      },
    ],
    decisions: [
      "The AI model is optional and runs on the phone. Dates and sums always come from code, not from the model.",
      "Missing watch data counts as unknown, never as zero.",
      "The sync server only stores encrypted records, and the key stays on the devices.",
    ],
    limits:
      "Built for one person. The Android app is in use, but syncing through a deployed server has not been tested yet.",
    tech: ["TypeScript", "React", "Capacitor", "Kotlin", "IndexedDB", "Cloudflare Workers", "Health Connect"],
  },
  {
    slug: "ai-governance-scoring",
    title: "AI Governance Scoring",
    kind: "Master's thesis prototype",
    year: "2026",
    role: "Sole developer and researcher",
    featured: true,
    summary:
      "Assesses how well an organisation governs an AI system: people and documents provide the evidence, and fixed rules calculate the score.",
    images: [
      {
        src: auditQuestions,
        alt: "Governance self-assessment with a maturity choice from 0 to 4 for each control",
        caption: "A person rates every control from 0, absent, to 4, optimised. The company shown is made up.",
      },
      {
        src: auditReport,
        alt: "Governance report with a fail verdict, maturity percentages and risk tier",
        caption: "The report for the same made-up company. It fails, because without evidence from its documents no control may score above 1.",
      },
    ],
    highlights: [
      { value: "38", label: "governance controls in 6 domains" },
      { value: "0 to 4", label: "maturity scale for each control" },
    ],
    flow: [
      { title: "Documents", detail: "Policies and reports as PDF, Word or Excel" },
      { title: "Risk tier", detail: "A questionnaire based on the EU AI Act" },
      { title: "Evidence", detail: "A language model reads the documents and suggests a level for each control" },
      { title: "Scoring", detail: "Fixed rules weigh that against the person's own answers" },
      { title: "Report", detail: "Gaps and scores, for people and as JSON" },
    ],
    sections: [
      {
        title: "The problem",
        body: "Organisations preparing for the EU AI Act need to know whether their governance is good enough. Checking by hand across several frameworks is slow, and two reviewers can disagree.",
      },
      {
        title: "The approach",
        body: "The prototype splits the work. People rate each control, and a language model checks the documents and says how confident it is. A rule engine combines both, so the same inputs always give the same score.",
      },
      {
        title: "A strict audit, on purpose",
        body: "The made-up company in the screenshots rates itself mostly 3 out of 4 and has all its paperwork listed. It still fails, because this run had no language model to confirm any of it from the documents. A good self-rating alone is never enough.",
      },
    ],
    decisions: [
      "Strong evidence can lower a self-rating but never raise it, so documents have to back up the claim.",
      "Without convincing evidence, a control scores 1 out of 4 at most.",
      "Results can be exported and compared with expert scores using Cohen's kappa.",
    ],
    limits: "This is a research prototype. It does not give legal advice or replace an expert review.",
    tech: ["Python", "FastAPI", "SQLite", "Claude API", "Pydantic", "Pytest"],
  },
  {
    slug: "restaurant-elt-pipeline",
    title: "Restaurant ELT Pipeline",
    kind: "Data engineering",
    year: "2025",
    role: "Sole developer",
    featured: true,
    summary:
      "Restaurant orders from CSV files and half a million support tickets from Azure, loaded into DuckDB and turned into tables a business can query.",
    images: [
      {
        src: eltLineage,
        alt: "Dagster graph linking seven raw tables to seven cleaned tables and three business tables",
        caption: "The pipeline in Dagster. Each box is a table, from raw data on the left to business figures on the right.",
      },
    ],
    highlights: [
      { value: "500,000", label: "support tickets loaded from Azure" },
      { value: "63,148", label: "orders modelled" },
      { value: "3", label: "layers, from raw to business-ready" },
    ],
    flow: [
      { title: "Sources", detail: "Six CSV files and JSONL tickets in Azure Blob Storage" },
      { title: "Bronze", detail: "Raw tables, loaded as they arrive" },
      { title: "Silver", detail: "Typed, renamed and deduplicated with SQL" },
      { title: "Gold", detail: "Order facts, tickets per order and KPIs" },
    ],
    sections: [
      {
        title: "The problem",
        body: "Orders and support tickets live in different places and formats, so a simple question such as how many tickets an order causes has no direct answer.",
      },
      {
        title: "The approach",
        body: "Load first, transform later. Raw data lands unchanged in DuckDB, and every transformation after that is a plain SQL file. Dagster assets describe how the tables depend on each other and define a daily run at 06:00 Berlin time.",
      },
      {
        title: "What it answers",
        body: "The gold layer has one row per order with its total and number of items, a count of support tickets for each order, and two figures for the business: the average order value and the average number of tickets per order.",
      },
    ],
    decisions: [
      "DuckDB keeps the whole warehouse in one file, so anyone can reproduce it without a server.",
      "The transformations live in SQL files, apart from the orchestration code, so they can be read and reviewed alone.",
      "A setup check confirms the source files and the Azure link before a run starts.",
    ],
    limits:
      "This was a data management course project on a fixed dataset from 2016 and 2017. The main runner executes the same SQL directly, next to the Dagster version.",
    tech: ["Python", "SQL", "Dagster", "DuckDB", "Pandas", "Azure Blob Storage"],
    repository: "https://github.com/Reeju2019/Resturant_ELT_Pipeline",
  },
  {
    slug: "iot-smoke-detection",
    title: "IoT Smoke Detection Pipeline",
    kind: "Streaming data and MLOps",
    year: "2025",
    role: "Team project: batch processing, streaming and machine learning",
    featured: true,
    summary:
      "Simulated smoke sensors stream through Kafka, get checked for anomalies and scored by a model, while Airflow handles batch work and retraining.",
    images: [
      {
        src: iotDags,
        alt: "Airflow list with six workflows and their schedules",
        caption: "Six scheduled workflows in Airflow, covering daily batches, data quality, training and model checks.",
      },
      {
        src: iotTraining,
        alt: "Airflow graph from checking training data to training, validating, deploying, cleaning up and notifying",
        caption: "The training workflow. A new model is only deployed after the validation step.",
      },
    ],
    highlights: [
      { value: "2", label: "paths, streaming and batch" },
      { value: "6", label: "Airflow DAG files, from daily batches to model checks" },
      { value: "1", label: "command to start the stack with Docker Compose" },
    ],
    flow: [
      { title: "Sensors", detail: "A producer sends simulated readings" },
      { title: "Kafka", detail: "Carries the stream" },
      { title: "Spark", detail: "Cleans and aggregates the stream" },
      { title: "Detection", detail: "Threshold rules and a scikit-learn model" },
      { title: "API and dashboards", detail: "Flask predictions, Prometheus metrics, Grafana" },
    ],
    sections: [
      {
        title: "The problem",
        body: "A smoke alert is only useful right away, but a good model needs history. The system has to do both: react to each reading, and learn from all of them.",
      },
      {
        title: "The approach",
        body: "One path handles live readings through Kafka. The other uses Airflow for daily aggregation, data quality checks, training and model monitoring.",
      },
      {
        title: "Retraining with a safety check",
        body: "The training workflow is set to run every night. A new model must reach at least 0.80 accuracy and 0.75 F1 before it replaces the current one, and only the five newest models are kept.",
      },
    ],
    decisions: [
      "Fixed sensor thresholds run next to the model, so a dangerous reading does not depend on a prediction alone.",
      "Data quality and model performance have their own scheduled checks.",
      "Metrics go to Prometheus, so the pipeline's health is visible and not only its output.",
    ],
    limits:
      "The sensor stream is simulated from a public Kaggle dataset. It has not run with real devices.",
    tech: ["Python", "Kafka", "Airflow", "Spark", "Scikit-learn", "Flask", "Prometheus", "Docker"],
    repository: "https://github.com/Reeju2019/Data_Pipeline_IOT_Smoke_Detection",
  },
  {
    slug: "bioinformatics-search",
    title: "Bioinformatics Semantic Search",
    kind: "AI search agent",
    year: "2025",
    role: "Team project: MCP integration, error handling and tests",
    summary:
      "Describe an analysis in plain words and get the bioinformatics tools that fit, found by meaning and not by keyword.",
    images: [
      {
        src: bioSearch,
        alt: "Search page with a question box and example questions such as finding tools for DNA sequence alignment",
        caption: "The start page. People can ask in their own words or begin with an example.",
      },
    ],
    highlights: [
      { value: "3", label: "tool collections: Biopython, Bioconductor and bio.tools" },
      { value: "2", label: "kinds of source, a local vector store and live servers" },
    ],
    flow: [
      { title: "Question", detail: "“Analyse RNA-seq data for differential expression”" },
      { title: "Agent", detail: "A LangChain agent decides where to look" },
      { title: "ChromaDB and MCP", detail: "Local vector search and live tool servers" },
      { title: "Ranked tools", detail: "Suggestions with sources and similar tools" },
    ],
    sections: [
      {
        title: "The problem",
        body: "Researchers know what they want to analyse, but not always the name of the package that does it. Keyword search does not help with that.",
      },
      {
        title: "My part",
        body: "I worked on the connection to Model Context Protocol servers, how the agent handles their very different replies and failures, and the tests and documentation around it.",
      },
      {
        title: "Checking its own results",
        body: "The agent does not trust its first answer. It grades whether each tool fits the question and whether its advice is backed by the sources. If the quality is low, it rewrites the question and searches again.",
      },
    ],
    decisions: [
      "Replies can arrive as JSON, HTML or plain text, so the client handles all three.",
      "When a live server fails, the error is reported and the local index can still answer.",
    ],
    limits: "This is a student team prototype. Live results depend on outside services and their keys.",
    tech: ["Python", "LangChain", "ChromaDB", "MCP", "Gemini"],
    repository: "https://github.com/omiydevstudents/Bioinformatics-Semantic-Search-Engine",
  },
  {
    slug: "heart-disease-prediction",
    title: "Heart Disease Prediction",
    kind: "Machine learning web app",
    year: "2025",
    role: "Team project, main contributor",
    summary:
      "A form for clinical values such as age and cholesterol, a trained classifier behind it, and a Docker image that runs both.",
    images: [
      {
        src: heartForm,
        alt: "Form with nine fields, including age, chest pain type, cholesterol and maximum heart rate, filled with made-up values",
        caption: "The input form, filled with made-up values.",
      },
    ],
    highlights: [
      { value: "1", label: "container for the interface and the model" },
      { value: "5", label: "test modules covering routes, model and output" },
    ],
    flow: [
      { title: "Form", detail: "Nine values, such as age, cholesterol and heart rate" },
      { title: "Flask", detail: "Checks and prepares the input" },
      { title: "Model", detail: "Saved preprocessors and classifier" },
      { title: "Result", detail: "A risk prediction in the browser" },
    ],
    sections: [
      {
        title: "The problem",
        body: "A model in a notebook helps nobody else. The goal was to take one all the way to something a person can open and use.",
      },
      {
        title: "The approach",
        body: "A notebook prepares the data and trains the model. A small Flask app loads the saved model, takes the values from a form and shows the result on its own page. Sphinx builds the code documentation.",
      },
      {
        title: "The model",
        body: "Logistic regression, trained on 918 patient records. It is a simple model whose weights can be read, which suits a project about the whole path from data to a web page.",
      },
    ],
    decisions: [
      "The model is trained once and saved, so the web app only has to load it and answer.",
      "Docker makes the app run the same way on every computer.",
    ],
    limits: "This is a study project and not medical advice.",
    tech: ["Python", "Flask", "Scikit-learn", "Docker", "Sphinx"],
    repository: "https://github.com/Reeju2019/Python-final-project",
  },
];

export const getProject = (slug) =>
  projects.find((project) => project.slug === slug);
