import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Download } from "lucide-react";
import creditWorkflow from "../assets/portfolio/evidence/credit-workflow.png";
import creditInstance from "../assets/portfolio/evidence/credit-instance.png";
import creditDeploymentCode from "../assets/portfolio/evidence/credit-deployment-code.png";
import creditCloudwatchLogs from "../assets/portfolio/evidence/credit-cloudwatch-logs.png";
import creditFormPrimary from "../assets/portfolio/evidence/credit-form-primary.png";
import creditFormSecondary from "../assets/portfolio/evidence/credit-form-secondary.png";
import creditPredictionOutput from "../assets/portfolio/evidence/credit-prediction-output.png";
import cherryConfusionMatrix from "../assets/portfolio/evidence/cherry-confusion-matrix.png";
import cherryAccuracyCurve from "../assets/portfolio/evidence/cherry-accuracy-curve.png";
import cganGeneratedSamples from "../assets/portfolio/evidence/cgan-generated-samples.png";
import cganLossCurves from "../assets/portfolio/evidence/cgan-loss-curves.png";
import clusteringSilhouette from "../assets/portfolio/evidence/clustering-silhouette.png";
import clusteringPca from "../assets/portfolio/evidence/clustering-pca.png";
import musicCorrelation from "../assets/portfolio/evidence/music-correlation.png";
import musicRecommendOutput from "../assets/portfolio/evidence/music-recommend-output.png";
import salesDashboard from "../assets/portfolio/evidence/sales-dashboard.png";
import forecastVsActual from "../assets/portfolio/evidence/forecast-vs-actual.png";
import shapFeatureImportance from "../assets/portfolio/evidence/shap-feature-importance.png";
import stockGooglHistory from "../assets/portfolio/evidence/stock-googl-history.png";
import stockIntcHistory from "../assets/portfolio/evidence/stock-intc-history.png";
import stockGooglSplit from "../assets/portfolio/evidence/stock-googl-split.png";
import stockIntcSplit from "../assets/portfolio/evidence/stock-intc-split.png";
import stockGooglBaselineLoss from "../assets/portfolio/evidence/stock-googl-baseline-loss.png";
import stockIntcBaselineLoss from "../assets/portfolio/evidence/stock-intc-baseline-loss.png";
import stockGooglModifiedLoss from "../assets/portfolio/evidence/stock-googl-modified-loss.png";
import stockIntcModifiedLoss from "../assets/portfolio/evidence/stock-intc-modified-loss.png";
import stockGooglPredictions from "../assets/portfolio/evidence/stock-googl-predictions.png";
import stockIntcPredictions from "../assets/portfolio/evidence/stock-intc-predictions.png";
import wildfireSummary from "../assets/portfolio/evidence/wildfire-summary.png";
import wildfireHistory from "../assets/portfolio/evidence/wildfire-history.png";
import wildfireRegions from "../assets/portfolio/evidence/wildfire-regions.png";
import wildfireIntensity from "../assets/portfolio/evidence/wildfire-intensity.png";
import wildfireCurrent from "../assets/portfolio/evidence/wildfire-current.png";
import { useEffect, useRef, useState } from "react";
import { StockResults } from "../components/stock-results";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Neilson Christopher — Data Science Portfolio" },
      { name: "description", content: "Eight data science case studies by Neilson Christopher, spanning machine learning, computer vision, generative modelling, recommendations, demand and stock-price forecasting, and BI." },
      { property: "og:title", content: "Neilson Christopher — Data Science Portfolio" },
      { property: "og:description", content: "Applied machine learning and analytics projects built at BINUS University." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CV_FILES = [
  { role: "Data Analyst", file: "CV_Neilson_Christopher_Data_Analyst.pdf" },
  { role: "Data Scientist", file: "CV_Neilson_Christopher_Data_Scientist.pdf" },
];

async function downloadCV(file: string) {
  const url = `/${file}`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("fetch failed");
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = file;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(objectUrl);
  } catch {
    window.open(url, "_blank");
  }
}

// Header "Download CV" opens a small menu so visitors pick the CV that fits the role.
function CvMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen(value => !value)} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 font-mono text-xs uppercase transition-colors hover:border-accent hover:text-accent md:px-5 md:py-3">
        Download CV <Download aria-hidden="true" className="size-3.5" />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-2xl border border-line bg-paper p-1.5 shadow-lg">
          {CV_FILES.map(cv => (
            <button key={cv.file} type="button" onClick={() => { setOpen(false); downloadCV(cv.file); }} className="flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left font-mono text-xs uppercase transition-colors hover:bg-background hover:text-accent">
              {cv.role} <Download aria-hidden="true" className="size-3.5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

type Category = "ml" | "dashboard";

type Evidence = { src: string; alt: string; caption: string; featured?: boolean };

type Project = {
  id: string;
  no: string;
  category: Category;
  title: string;
  field: string;
  metric: string;
  description: string;
  approach: string;
  lesson: string;
  tags: string;
  evidence: Evidence[];
  link?: { href: string; label: string };
};

const projectList: Omit<Project, "no">[] = [
  { id: "credit", category: "ml", title: "Credit score prediction", field: "MLOps", metric: "Deployed", description: "A machine learning prototype predicting Poor, Standard, or Good credit-score categories from financial and repayment features.", approach: "Compared Random Forest, XGBoost, and CatBoost, logged validation metrics with MLflow, then packaged the model for a SageMaker endpoint.", lesson: "Model packaging, compatible preprocessing, and request formats determine whether an experiment becomes usable software.", tags: "Python · scikit-learn · XGBoost · CatBoost · MLflow · Streamlit · AWS", evidence: [
    { src: creditWorkflow, alt: "Credit score prediction workflow from data preparation through cloud inference", caption: "End-to-end model and deployment flow", featured: true },
    { src: creditInstance, alt: "Cloud instance status showing the credit deployment running", caption: "Running cloud instance" },
    { src: creditDeploymentCode, alt: "Deployment terminal showing the endpoint smoke test response", caption: "Endpoint deployment and smoke test" },
    { src: creditCloudwatchLogs, alt: "CloudWatch application logs showing successful ping requests", caption: "Observable endpoint activity" },
    { src: creditFormPrimary, alt: "First half of the Streamlit credit score input form", caption: "Customer input interface · part 1" },
    { src: creditFormSecondary, alt: "Second half of the Streamlit credit score input form", caption: "Customer input interface · part 2" },
    { src: creditPredictionOutput, alt: "Credit score result showing a Standard prediction and class probabilities", caption: "Predicted class and probabilities", featured: true },
  ] },
  { id: "forecasting", category: "ml", title: "SKU demand forecasting", field: "Time series", metric: "0.618 WRMSSE", description: "A hierarchical demand forecasting pipeline predicting 28-day SKU demand across 30,490 item-store series from the M5 Walmart retail dataset.", approach: "Built leakage-safe lag, rolling, and EWM features, trained LightGBM with direct multi-horizon forecasting, and validated through nested temporal validation against a seasonal-naive baseline.", lesson: "Recent demand history dominated model explanations, temporal validation is critical for forecasting, and a strong baseline makes improvement measurable.", tags: "Python · pandas · NumPy · LightGBM · SHAP · Matplotlib · M5 Forecasting", evidence: [
    { src: forecastVsActual, alt: "Total demand forecast versus actual on the outer holdout, comparing LightGBM with a seasonal-naive baseline", caption: "Forecast vs actual · outer holdout", featured: true },
    { src: shapFeatureImportance, alt: "SHAP feature importance showing 28-day and 91-day EWM demand features as the strongest predictors", caption: "SHAP feature importance" },
  ] },
  { id: "cherry", category: "ml", title: "Cherry leaf disease", field: "Computer vision", metric: "95%", description: "A classifier distinguishing healthy leaves from four disease categories using 3,280 images.", approach: "Prepared the data pipeline and compared an AlexNet baseline with a modified CNN across overall and class-level performance.", lesson: "The baseline misclassified 17 shot-hole examples as healthy, showing why class-level errors matter alongside headline accuracy.", tags: "TensorFlow · Keras · CNN · Classification", evidence: [
    { src: cherryConfusionMatrix, alt: "Confusion matrix for the cherry leaf disease classifier", caption: "Class-level confusion matrix" },
    { src: cherryAccuracyCurve, alt: "Training and validation accuracy curves for the cherry leaf model", caption: "Model accuracy by epoch" },
  ] },
  { id: "stocks", category: "ml", title: "LSTM stock price forecasting", field: "Deep learning", metric: "1.7834% MAPE", description: "A notebook study predicting next-day closing prices for Alphabet (GOOGL) and Intel (INTC) from five trading days of price history, using 3,932 and 10,098 historical records respectively.", approach: "Reserved the final year for testing, split training and validation chronologically, and fitted MinMaxScaler on training only. Compared a 50-unit ReLU LSTM with a 100-unit tanh model using dropout and early stopping.", lesson: "Architecture changes are not universally better: GOOGL MAPE fell from 2.8087% to 1.7834%, while INTC MAPE rose from 1.7539% to 1.8620%. Short-horizon price tracking also needs a persistence baseline before claiming practical forecasting value.", tags: "Python · pandas · NumPy · TensorFlow · Keras · LSTM · scikit-learn · Matplotlib", evidence: [
    { src: stockGooglPredictions, alt: "GOOGL actual closing prices compared with baseline and modified LSTM test predictions", caption: "GOOGL · predictions vs actual", featured: true },
    { src: stockIntcPredictions, alt: "INTC actual closing prices compared with baseline and modified LSTM test predictions", caption: "INTC · predictions vs actual", featured: true },
    { src: stockGooglHistory, alt: "Historical GOOGL closing prices from 2004 to 2020", caption: "GOOGL · historical closing prices" },
    { src: stockIntcHistory, alt: "Historical INTC closing prices from 1980 to 2020", caption: "INTC · historical closing prices" },
    { src: stockGooglSplit, alt: "Chronological GOOGL training data and final-year test split", caption: "GOOGL · train–test split" },
    { src: stockIntcSplit, alt: "Chronological INTC training data and final-year test split", caption: "INTC · train–test split" },
    { src: stockGooglBaselineLoss, alt: "GOOGL baseline LSTM training and validation loss curves", caption: "GOOGL · baseline learning curve" },
    { src: stockIntcBaselineLoss, alt: "INTC baseline LSTM training and validation loss curves", caption: "INTC · baseline learning curve" },
    { src: stockGooglModifiedLoss, alt: "GOOGL modified LSTM training and validation loss curves", caption: "GOOGL · modified learning curve" },
    { src: stockIntcModifiedLoss, alt: "INTC modified LSTM training and validation loss curves", caption: "INTC · modified learning curve" },
  ] },
  { id: "cgan", category: "ml", title: "Conditional satellite generation", field: "Generative modelling", metric: "101.66 FID", description: "A Conditional GAN generating 28 × 28 grayscale satellite images conditioned on stadium or oil-and-gas-field labels.", approach: "Compared a fully connected model with a convolutional alternative, with both principal models trained for 100 epochs.", lesson: "Image samples, loss curves, and FID provide different evidence; spatial structure improved results with a smaller model.", tags: "TensorFlow · Keras · CGAN · FID", evidence: [
    { src: cganGeneratedSamples, alt: "Generated stadium and oil field satellite image samples", caption: "Convolutional model outputs" },
    { src: cganLossCurves, alt: "Generator and discriminator loss curves for baseline and modified CGAN models", caption: "Baseline and modified loss curves" },
  ] },
  { id: "music", category: "ml", title: "Content based music recommendation", field: "Similarity search", metric: "5,000", description: "A notebook prototype supporting artist, album, track, and keyword search in an initial catalogue of 5,000 records.", approach: "Connected metadata cleaning with query handling and recommendation logic, returning ranked song details through one function.", lesson: "Different inputs trigger different branches; future evaluation should add labelled queries, Precision@K, and NDCG@K.", tags: "Python · pandas · TF-IDF · Cosine similarity", evidence: [
    { src: musicCorrelation, alt: "Correlation matrix of music recommendation features", caption: "Audio feature correlation matrix" },
    { src: musicRecommendOutput, alt: "Recommendation results for the query red showing track names, artists, album, and popularity", caption: "Sample output · recommend('red')" },
  ] },
  { id: "clustering", category: "ml", title: "Crime incident clustering", field: "Unsupervised", metric: "6,574", description: "An exploratory study grouping environmental, demographic, and infrastructure contexts across 6,574 incident records.", approach: "Handled missing values and outliers, selected features, applied clustering, and profiled the resulting groups with PCA support.", lesson: "Check which features drive separation before interpreting clusters; next steps include per-capita features and stability checks.", tags: "Python · pandas · scikit-learn · PCA · K-Means", evidence: [
    { src: clusteringSilhouette, alt: "Silhouette analysis across candidate cluster counts", caption: "Silhouette analysis" },
    { src: clusteringPca, alt: "PCA projection of the crime incident clusters", caption: "K-Means clusters · PCA projection" },
  ] },
  { id: "wildfires", category: "dashboard", title: "Indonesia wildfire hotspots", field: "Geospatial BI", metric: "2001–2026", description: "A five-page Tableau dashboard tracking satellite hotspot detections across Indonesian provinces from 2001 to September 2026, covering history, regional density, fire intensity, and current conditions.", approach: "Combined MODIS and VIIRS detections, marked El Niño years, normalised counts per 1,000 km² of provincial area, and summarised fire radiative power (FRP) by province, intensity class, and day versus night.", lesson: "The three highest years were all El Niño years: 2015 (149,819 detections), 2006 (137,004), and 2002 (112,275). Detections usually peak from August to October. By 28 September 2026, NOAA-21 had recorded 374,983 detections, about 5.5 times the same period of 2025.", tags: "Tableau · Geospatial analysis · Time series · Satellite data", link: { href: "https://public.tableau.com/app/profile/neilson.christopher/viz/Wildfires_Indonesia_Dashboard/Ringkasan", label: "Open on Tableau Public" }, evidence: [
    { src: wildfireSummary, alt: "Wildfire summary page with 83,282 hotspot detections in 2024, a province map, top ten provinces, and a monthly pattern", caption: "Summary · 2024 detections by province", featured: true },
    { src: wildfireHistory, alt: "Annual MODIS hotspot detections from 2001 to 2024 with El Niño years highlighted, and a month-by-year heatmap", caption: "Historical trend and El Niño years" },
    { src: wildfireRegions, alt: "Hotspot density per 1,000 square kilometres by province, with a density map and province ranking", caption: "Regional hotspot density" },
    { src: wildfireIntensity, alt: "Cumulative fire radiative power by province, intensity classes, and day versus night median FRP", caption: "Fire intensity (FRP)" },
    { src: wildfireCurrent, alt: "Cumulative monthly detections for 2024, 2025, and 2026 from VIIRS NOAA-21, with detections per province per year", caption: "Current conditions · 2024–2026" },
  ] },
  { id: "sales", category: "dashboard", title: "Starbucks sales dashboard", field: "Business intelligence", metric: "$156.6K", description: "An interactive Tableau view of revenue, order volume, product mix, and purchasing patterns.", approach: "Prepared sales fields, defined calculated measures, and arranged headline metrics with product and time comparisons.", lesson: "Latte led at $37.5K and activity peaked near 10:00, suggesting questions about product availability and staffing.", tags: "Tableau · KPI design · Sales analysis", link: { href: "https://public.tableau.com/app/profile/neilson.christopher/viz/ITDIVProject1/STARBUCKSDASHBOARD", label: "Open on Tableau Public" }, evidence: [
    { src: salesDashboard, alt: "Starbucks sales dashboard with revenue, product, hourly, and order charts", caption: "Interactive Tableau sales dashboard" },
  ] },
];

const groupMeta: { category: Category; id: string; tab: string; title: string; intro: string }[] = [
  { category: "ml", id: "intelligent-systems", tab: "Intelligent Systems", title: "Intelligent Systems", intro: "Models that learn from data to predict, classify, generate, recommend, and forecast." },
  { category: "dashboard", id: "visual-analytics", tab: "Visual Analytics", title: "Visual Analytics", intro: "Interactive dashboards that turn raw data into answers at a glance." },
];

// Each tab numbers its own projects from 01, since only one tab is visible at a time.
const groups = groupMeta.map(group => ({
  ...group,
  projects: projectList
    .filter(project => project.category === group.category)
    .map((project, index): Project => ({ ...project, no: String(index + 1).padStart(2, "0") })),
}));

const projects = groups.flatMap(group => group.projects);

// Which tab holds a URL hash such as #visual-analytics or #wildfires.
function categoryForHash(hash: string): Category | undefined {
  const id = hash.replace(/^#/, "");
  return groups.find(group => group.id === id || group.projects.some(project => project.id === id))?.category;
}

function Index() {
  const [active, setActive] = useState<Category>("ml");

  // A hash link (nav, index row, shared URL) opens the tab that holds its target, then scrolls to it
  // once the tab is visible: the browser cannot scroll to an element that is still hidden.
  useEffect(() => {
    const openHash = () => {
      const category = categoryForHash(window.location.hash);
      if (!category) return;
      setActive(category);
      setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 0);
    };
    openHash();
    window.addEventListener("hashchange", openHash);
    return () => window.removeEventListener("hashchange", openHash);
  }, []);

  // Switching collection from below the index jumps back to its top, so the new list starts in view.
  // The jump waits for the re-render, so it measures the layout of the new collection. The URL is left
  // alone: rewriting the hash here makes the router re-run the hash handler above, which scrolls again.
  const scrollToIndex = useRef(false);
  const switchTo = (category: Category) => {
    const index = document.getElementById("index");
    scrollToIndex.current = !!index && index.getBoundingClientRect().bottom < 0;
    setActive(category);
  };
  useEffect(() => {
    if (!scrollToIndex.current) return;
    scrollToIndex.current = false;
    document.getElementById("index")?.scrollIntoView();
  }, [active]);

  return (
    <div className="min-h-screen bg-background text-ink antialiased">
      <header className="sticky top-0 z-50 border-b border-line bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-8">
          <a href="#top" className="font-mono text-sm font-medium">NEILSON·CH</a>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 font-mono text-xs uppercase text-mute md:flex">
            <a href="#about" className="transition-colors hover:text-ink">About</a>
            <a href="#index" className="transition-colors hover:text-ink">Index</a>
            {groups.map(group => <a key={group.id} href={`#${group.id}`} className="transition-colors hover:text-ink">{group.tab}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <CvMenu />
            <a href="https://github.com/Neilson-Ch" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-mono text-xs uppercase text-paper transition-colors hover:bg-accent">
              GitHub <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[1280px] px-5 md:px-8">
        <section className="pb-16 pt-14 md:pt-20">
          <p className="animate-rise font-mono text-xs uppercase text-mute [letter-spacing:0.25em]">Data science · applied ML &amp; analytics</p>
          <h1 className="animate-rise mt-6 font-display text-[4.05rem] uppercase leading-[0.82] sm:text-[7rem] lg:text-[10rem] xl:text-[12rem] [animation-delay:80ms]">
            Neilson<br /><span className="text-accent">Christopher</span>
          </h1>
          <div id="about" className="mt-12 grid gap-8 md:grid-cols-12">
            <div className="animate-rise md:col-span-5 [animation-delay:160ms]">
              <div className="max-w-[68ch] space-y-5 text-lg leading-relaxed">
                <p>I am a Data Science student at BINUS University who enjoys turning technical experiments into something people can understand and use. My interests include predictive modelling, deep learning, explainable AI, and model deployment. I am especially curious about what happens after a model produces a result: how that result is explained, how someone interacts with it, and whether it helps address the problem that led to the project.</p>
                <p>This portfolio presents {projects.length} projects that I have completed. They range from a credit-score model deployed to the cloud to image classification, image generation, clustering, recommendation, demand and stock-price forecasting, and business intelligence dashboards. Together, they show how I am developing both the analytical skills to evaluate a solution and the awareness to make its results clear and usable.</p>
              </div>
              <a href="#index" className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase text-mute transition-colors hover:text-accent">Explore the work <ArrowDown className="size-3.5" /></a>
            </div>
            <div className="animate-rise grid grid-cols-3 gap-px border border-line bg-line md:col-span-7 [animation-delay:240ms]">
              {[[String(projects.length).padStart(2, '0'),'Case studies'],['95%','Best CV accuracy'],['2026','Academic work']].map(([value,label]) => <div key={label} className="bg-background p-4 md:p-5"><p className="font-display text-3xl md:text-4xl">{value}</p><p className="mt-1 font-mono text-[10px] uppercase text-mute md:text-[11px]">{label}</p></div>)}
            </div>
          </div>
        </section>

        <section className="border-t border-line py-14">
          <p className="mb-8 font-mono text-xs uppercase text-mute [letter-spacing:0.25em]">Core toolkit</p>
          <div className="flex flex-wrap gap-2">{['Python','pandas','NumPy','scikit-learn','TensorFlow','Keras','MLflow','Streamlit','AWS','Tableau'].map(tool => <span key={tool} className="rounded-full border border-line px-3 py-2 font-mono text-xs text-mute">{tool}</span>)}</div>
        </section>

        <div id="work">
        <section id="index" className="scroll-mt-16 border-t border-line pt-14">
          <div className="flex items-end justify-between"><h2 className="font-display text-4xl uppercase md:text-5xl">Project index</h2><span className="font-mono text-xs text-mute">{String(projects.length).padStart(2, '0')} entries</span></div>
          <p className="mt-3 max-w-[60ch] text-mute">My work is split into two collections. Pick one below to switch between them.</p>
        </section>

        {/* Sticky so the collection switch stays in view while reading case studies. */}
        <div className="sticky top-16 z-40 -mx-5 border-b border-line bg-background/95 px-5 py-3 backdrop-blur md:-mx-8 md:px-8">
          <div role="tablist" aria-label="Project collections" className="grid grid-cols-2 gap-2 md:gap-3">
            {groups.map((group, groupIndex) => {
              const selected = group.category === active;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  id={`tab-${group.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${group.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => switchTo(group.category)}
                  onKeyDown={event => {
                    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                    const next = groups[(groupIndex + (event.key === "ArrowRight" ? 1 : groups.length - 1)) % groups.length] ?? group;
                    switchTo(next.category);
                    document.getElementById(`tab-${next.id}`)?.focus();
                  }}
                  className={`group/tab flex min-w-0 flex-col items-start gap-1 rounded-2xl border-2 px-4 py-3 text-left transition-colors md:px-5 md:py-4 ${selected ? 'border-ink bg-ink text-paper' : 'border-line bg-paper hover:border-accent'}`}
                >
                  <span className="flex w-full items-center justify-between gap-2">
                    <span className="font-display text-lg uppercase leading-none md:text-3xl">{group.tab}</span>
                    <span className={`shrink-0 font-mono text-[10px] uppercase md:text-xs ${selected ? 'text-accent' : 'text-mute group-hover/tab:text-accent'}`}>
                      {selected ? '● Viewing' : 'Switch →'}
                    </span>
                  </span>
                  <span className={`hidden text-sm leading-snug md:block ${selected ? 'text-paper/70' : 'text-mute'}`}>{group.intro}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pb-14 pt-8">
          {groups.map(group => (
            <div key={group.id} role="tabpanel" id={`panel-${group.id}`} aria-labelledby={`tab-${group.id}`} hidden={group.category !== active} className="divide-y divide-line border-y border-line">
              {group.projects.map(project => <a key={project.id} href={`#${project.id}`} className="group -mx-2 flex items-center gap-3 px-2 py-6 transition-colors hover:bg-surface/60 md:gap-6"><span className="w-8 font-mono text-sm text-mute">{project.no}</span><span className="flex-1 font-display text-xl uppercase transition-transform group-hover:translate-x-2 md:text-3xl">{project.title}</span><span className="hidden font-mono text-xs text-mute md:block">{project.field}</span><span className="font-mono text-xs text-accent md:text-sm">{project.metric}</span></a>)}
            </div>
          ))}
        </div>

        {groups.map((group, groupIndex) => {
        const other = groups[(groupIndex + 1) % groups.length] ?? group;
        return (
        <div id={group.id} key={group.id} hidden={group.category !== active} className="scroll-mt-40">
          <div className="border-t-2 border-ink pb-4 pt-16 md:pt-24">
            <h2 className="font-display text-5xl uppercase leading-[0.9] md:text-7xl">{group.title}</h2>
            <p className="mt-4 max-w-[60ch] leading-relaxed text-mute">{group.intro}</p>
          </div>
          {group.projects.map((project, index) => (
            <section id={project.id} key={project.id} className="scroll-mt-40 border-t border-line py-16 md:py-24">
              <div className="grid items-start gap-10 md:grid-cols-12">
                <div className={`min-w-0 md:col-span-6 ${index % 2 ? 'md:order-2' : ''}`}>
                  <div className="mb-5 flex items-center gap-3"><span className="font-mono text-xs text-mute">Case {project.no}</span><span className="h-px flex-1 bg-line"/><span className="font-mono text-xs uppercase text-accent">{project.field}</span></div>
                  <h2 className="font-display text-4xl uppercase leading-[0.92] md:text-6xl">{project.title}</h2>
                  <p className="mt-5 max-w-[54ch] leading-relaxed text-mute">{project.description}</p>
                  <div className="mt-7 grid gap-px border border-line bg-line sm:grid-cols-2">
                    <div className="bg-background p-5"><p className="font-mono text-[11px] uppercase text-mute">Approach</p><p className="mt-2 text-sm leading-relaxed">{project.approach}</p></div>
                    <div className="bg-background p-5"><p className="font-mono text-[11px] uppercase text-mute">What I learned</p><p className="mt-2 text-sm leading-relaxed">{project.lesson}</p></div>
                  </div>
                  <p className="mt-5 font-mono text-[11px] leading-relaxed text-mute">{project.tags}</p>
                  {project.link && <a href={project.link.href} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-3 font-mono text-xs uppercase transition-colors hover:border-accent hover:text-accent">{project.link.label} <ArrowUpRight aria-hidden="true" className="size-3.5" /></a>}
                  {project.id === 'stocks' && <StockResults />}
                </div>
                <div className={`min-w-0 md:col-span-6 ${index % 2 ? 'md:order-1' : ''}`}>
                   <div className="grid gap-4 sm:grid-cols-2">
                     {project.evidence.map((item, evidenceIndex) => (
                       <figure key={item.caption} className={`overflow-hidden border border-line bg-paper p-3 ${item.featured ? "sm:col-span-2" : ""}`}>
                         <div className={`flex items-center justify-center overflow-hidden bg-surface ${item.featured ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
                           <img src={item.src} alt={item.alt} className="h-full w-full object-contain" loading="lazy" />
                         </div>
                         <figcaption className="mt-3 flex items-start justify-between gap-3 font-mono text-[10px] uppercase text-mute">
                           <span>{item.caption}</span><span className="shrink-0">{project.no}.{String(evidenceIndex + 1).padStart(2, "0")}</span>
                         </figcaption>
                       </figure>
                     ))}
                   </div>
                  {project.id === 'cherry' && <div className="mt-5 border border-line bg-paper p-6"><p className="font-mono text-[11px] uppercase text-mute">Classification accuracy</p><div className="mt-4 space-y-4">{[['Modified CNN','95%','w-[95%] bg-accent'],['AlexNet baseline','87%','w-[87%] bg-ink/40']].map(([name,value,width]) => <div key={name}><div className="mb-1.5 flex justify-between font-mono text-xs"><span>{name}</span><span>{value}</span></div><div className="h-2.5 overflow-hidden rounded-full bg-line"><div className={`animate-fill h-full origin-left ${width}`} /></div></div>)}</div><p className="mt-4 font-mono text-[11px] text-mute">Recorded on 492 test images</p></div>}
                </div>
              </div>
            </section>
          ))}
          <button type="button" onClick={() => switchTo(other.category)} className="group/next flex w-full flex-col items-start gap-3 border-t-2 border-ink py-12 text-left md:flex-row md:items-end md:justify-between md:py-16">
            <span>
              <span className="block font-mono text-xs uppercase text-mute [letter-spacing:0.25em]">Next collection</span>
              <span className="mt-3 block font-display text-4xl uppercase leading-[0.9] transition-colors group-hover/next:text-accent md:text-6xl">{other.title}</span>
              <span className="mt-3 block max-w-[60ch] text-mute">{other.intro}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-6 py-4 font-mono text-xs uppercase text-paper transition-colors group-hover/next:bg-accent">Switch collection <ArrowRight aria-hidden="true" className="size-4" /></span>
          </button>
        </div>
        );
        })}
        </div>

        <section className="border-t border-line py-16 md:py-24"><div className="grid items-center gap-10 md:grid-cols-12"><h2 className="font-display text-[clamp(2.75rem,7vw,6rem)] uppercase leading-[0.9] md:col-span-8">Interested in careful analysis and useful software?</h2><div className="md:col-span-4 md:text-right"><div className="flex flex-wrap items-center gap-3 md:justify-end"><a href="https://github.com/Neilson-Ch" target="_blank" rel="noreferrer" className="inline-flex max-w-full items-center gap-3 rounded-full bg-accent px-6 py-5 font-display text-lg uppercase text-paper transition-colors hover:bg-accent-deep md:px-8 md:text-xl">View GitHub <ArrowUpRight className="size-5" /></a>{CV_FILES.map(cv => <button key={cv.file} type="button" onClick={() => downloadCV(cv.file)} className="inline-flex items-center gap-2 rounded-full border border-ink px-6 py-4 font-mono text-xs uppercase transition-colors hover:border-accent hover:text-accent md:px-7 md:py-5 md:text-sm">CV · {cv.role} <Download aria-hidden="true" className="size-4" /></button>)}</div><p className="mt-4 font-mono text-xs text-mute">Repositories, notebooks &amp; walkthroughs</p></div></div></section>
      </main>

      <footer className="border-t border-line"><div className="mx-auto flex min-h-14 max-w-[1280px] flex-wrap items-center justify-between gap-2 px-5 py-4 font-mono text-xs text-mute md:px-8"><span>© 2026 Neilson Christopher</span><span>BINUS University · Jakarta</span></div></footer>
    </div>
  );
}
