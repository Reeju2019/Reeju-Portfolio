// Every claim here must be supported by the project's own repository.
// `repository` is optional: leave it out for a project whose source is private.
export const projects = [
  {
    slug: "foodvision-ai",
    title: "FoodVisionAI",
    kind: "Android app and AI service",
    year: "2025 to 2026",
    role: "Sole developer",
    featured: true,
    summary:
      "Take a photo of a meal and get an itemised nutrition estimate you can correct. Recognition runs on the phone, and saved meals reach Samsung Health.",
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
    slug: "restaurant-elt-pipeline",
    title: "Restaurant ELT Pipeline",
    kind: "Data engineering",
    year: "2025",
    role: "Sole developer",
    featured: true,
    summary:
      "Restaurant orders from CSV files and half a million support tickets from Azure, loaded into DuckDB and turned into tables a business can query.",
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
        body: "The notebook trains the model and saves it with its preprocessing. A small Flask app loads both, so new input is prepared exactly like the training data. Sphinx builds the code documentation.",
      },
    ],
    decisions: [
      "Preprocessing is saved with the model, so training and serving cannot drift apart.",
      "Docker makes the app run the same way on every computer.",
    ],
    limits: "This is a study project and not medical advice.",
    tech: ["Python", "Flask", "Scikit-learn", "Docker", "Sphinx"],
    repository: "https://github.com/Reeju2019/Python-final-project",
  },
];

export const getProject = (slug) =>
  projects.find((project) => project.slug === slug);
