export type ThumbnailKind = "traffic" | "classification" | "schedule";

export type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  thumbnail: ThumbnailKind;
  metrics: Metric[];
  details: string[];
  pipeline?: { step: string; note: string }[];
  tech: string[];
  /**
   * github / demo: a URL, null (shows a "soon" placeholder) or false (hidden).
   * notebooks: extra links such as Google Colab notebooks.
   * Never put a made-up URL here.
   */
  links: {
    github: string | null | false;
    demo: string | null | false;
    notebooks?: { label: string; url: string }[];
  };
  /** Short note shown next to the links, e.g. why there is no fixed demo URL. */
  linkNote?: string;
  /**
   * Real screenshots (files in /public/projects). The first one becomes the card cover.
   * Projects without screenshots fall back to a drawn, labelled illustration.
   */
  screenshots?: { src: string; alt: string; caption: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "smart-traffic-prediction-hyderabad",
    title: "Smart Traffic Prediction and Route Intelligence for Hyderabad",
    shortTitle: "Smart Traffic Prediction",
    tagline: "City-scale traffic forecasting and predictive routing",
    description:
      "An end-to-end traffic forecasting platform covering 16,242 road segments across approximately 7,200 km², built on a self-collected dataset because no public one existed.",
    thumbnail: "traffic",
    featured: true,
    metrics: [
      { value: "16,242", label: "road segments" },
      { value: "~7,200 km²", label: "area covered" },
      { value: "2.70 km/h", label: "MAE, 15–60 min horizons" },
      { value: "11", label: "models benchmarked" },
    ],
    details: [
      "Developed a self-collecting traffic data pipeline to address the lack of a pre-existing traffic dataset for the city.",
      "Collected 23 days of live traffic data while staying within a 2,500 requests/day API budget.",
      "Implemented bearing-constrained map matching, achieving 75% coverage with a 3.0 m offset.",
      "Benchmarked 11 classical and deep learning models, including LSTM, GRU, GCN, GAT, STGCN and DCRNN, on held-out days.",
      "Deployed an LSTM model achieving 2.70 km/h MAE across 15–60 minute prediction horizons.",
      "Integrated the forecasts into a Dijkstra-based routing engine for predictive route planning.",
      "Built a FastAPI and Leaflet dashboard for live congestion monitoring, traffic forecasts and turn-by-turn routing.",
    ],
    pipeline: [
      { step: "Collect", note: "23 days of live data on a 2,500 req/day budget" },
      { step: "Map-match", note: "Bearing-constrained, 75% coverage at 3.0 m" },
      { step: "Benchmark", note: "11 models from XGBoost to STGCN and DCRNN" },
      { step: "Forecast", note: "LSTM, 2.70 km/h MAE over 15–60 min" },
      { step: "Route", note: "Forecast-aware Dijkstra routing" },
      { step: "Serve", note: "FastAPI + Leaflet dashboard" },
    ],
    tech: ["Python", "Scikit-learn", "XGBoost", "PyTorch", "FastAPI", "GeoPandas", "NetworkX", "Leaflet"],
    // Self-hosted through Cloudflare Tunnel, so there is no permanent public demo URL.
    links: { github: "https://github.com/Hasin-chowdary/Smart-Traffic-Management-Hyderabad", demo: false },
    linkNote: "Self-hosted via Cloudflare Tunnel, so there's no fixed public demo URL.",
    screenshots: [
      {
        src: "/projects/traffic/network-overview.jpg",
        alt: "Hyderabad Traffic Intelligence dashboard showing live congestion colours across the city road network inside the ORR",
        caption: "Live network view: 14,436 segments colour-coded by speed, with network stats beside the map",
      },
      {
        src: "/projects/traffic/route-planner.jpg",
        alt: "Route from HITEC City to Charminar drawn on the map with turn-by-turn directions",
        caption: "Route planner: HITEC City to Charminar with travel time, delay vs free flow and turn-by-turn directions",
      },
      {
        src: "/projects/traffic/map-layers.jpg",
        alt: "Map layer controls with area options GHMC core, Inside ORR and Full HMDA, plus speed legend",
        caption: "Map layers: switch between GHMC core, inside ORR and full HMDA, with the congestion legend",
      },
      {
        src: "/projects/traffic/forecast-horizons.jpg",
        alt: "Forecast horizon selector from Now to +60 minutes and a list of the worst roads right now",
        caption: "Forecast horizons from now to +60 min, and the worst roads ranked by share of free-flow speed",
      },
      {
        src: "/projects/traffic/road-details.jpg",
        alt: "Zoomed map with popups showing a road's current speed against its free-flow speed",
        caption: "Per-road details: current speed against free-flow speed",
      },
    ],
  },
  {
    slug: "ml-disease-prediction",
    title: "Machine Learning Disease Prediction",
    shortTitle: "Disease Prediction",
    tagline: "Comparing classifiers across three medical datasets",
    description:
      "Classification models for Heart Disease, Diabetes and Autism prediction, with a side-by-side comparison of eight algorithms and a full evaluation suite.",
    thumbnail: "classification",
    metrics: [
      { value: "3", label: "prediction tasks" },
      { value: "8", label: "algorithms compared" },
      { value: "ROC", label: "curves and confusion matrices" },
    ],
    details: [
      "Built classification models for Heart Disease, Diabetes and Autism prediction using publicly available Kaggle datasets.",
      "Handled preprocessing and feature preparation before model training.",
      "Implemented and compared Logistic Regression, Decision Tree, Random Forest, Gradient Boosting, AdaBoost, SVM, Gaussian Naive Bayes and KNN.",
      "Evaluated models using Accuracy, Precision, Recall, F1-score and Confusion Matrices.",
      "Produced comparative visualisations and ROC curves with Matplotlib and Seaborn.",
    ],
    tech: ["Python", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn"],
    // Built in Google Colab rather than a GitHub repository.
    links: {
      github: false,
      demo: false,
      notebooks: [
        { label: "Diabetes notebook", url: "https://colab.research.google.com/drive/1dwkwj2pT7JiDIWottVIolYlvAtVEEQHp" },
        { label: "Heart disease notebook", url: "https://colab.research.google.com/drive/1MFtUkqyTm9o5pNZoibMh0MO6tXOhS4OJ" },
        { label: "Autism notebook", url: "https://colab.research.google.com/drive/1k7jKefrwpdNHE65FwOgI80sdG0kGRQiy" },
      ],
    },
  },
  {
    slug: "bvrit-gym-management-portal",
    title: "BVRIT Gym Management Portal",
    shortTitle: "Gym Management Portal",
    tagline: "Booking and fitness portal for a campus gym",
    description:
      "A gym management portal with student and admin roles, slot booking with capacity-based scheduling, and fitness content backed by Supabase.",
    thumbnail: "schedule",
    metrics: [
      { value: "2", label: "roles: student and admin" },
      { value: "Supabase", label: "auth and storage" },
    ],
    details: [
      "Student and admin authentication.",
      "Registration, slot booking, cancellation and capacity-based scheduling.",
      "Supabase for authentication and persistent data storage.",
      "Announcements, workout tutorials, personalised diet plans and calorie tracking.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "React.js", "Supabase"],
    links: { github: "https://github.com/Hasin-chowdary/bvrit-gym-buddy", demo: "https://bvrit-gym.netlify.app/" },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
