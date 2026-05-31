/* eslint-disable react-refresh/only-export-components */
import { evProjectDashboard } from "../data/evDashboardData";

interface ProjectsProps {
  onOpenInsights: (pid: number) => void;
  limit?: number;
  onViewAll?: () => void;
}

export type AccentTone = "accent" | "accent2" | "accent3" | "accent4";

export interface ProjectLink {
  label: string;
  href: string;
  ghost?: boolean;
}

export interface ProjectMetric {
  label: string;
  value: string;
  tone?: AccentTone;
  icon?: string;
}

export interface ProjectBarDatum {
  label: string;
  labelSuffix?: string;
  detail: string;
  barPercent: number;
  tone?: AccentTone;
}

export interface ProjectLinePoint {
  label: string;
  value: number;
  displayValue: string;
}

export interface ProjectLineSummary {
  label: string;
  value: string;
  tone?: AccentTone;
}

interface ProjectDashboardSectionBase {
  title: string;
  footnote?: string;
  tone?: AccentTone;
}

interface DashboardContent {
  metrics?: ProjectMetric[];
  gridSections?: ProjectDashboardSection[];
  wideSections?: ProjectDashboardSection[];
  layout?: "grid-first" | "wide-first";
}

export type ProjectDashboardContent = DashboardContent;

export interface ProjectDashboardResolverContext {
  selectedState: string;
  activeVariantKey: string;
  fallbackContent: ProjectDashboardContent;
}

export interface ProjectBarSection extends ProjectDashboardSectionBase {
  kind: "bars";
  items: ProjectBarDatum[];
  compact?: boolean;
}

export interface ProjectLineSection extends ProjectDashboardSectionBase {
  kind: "line";
  points: ProjectLinePoint[];
  summary?: ProjectLineSummary[];
  xAxisLabel?: string;
  yAxisLabels?: string[];
  yAxisMilestones?: number[];
}

export interface ProjectColumnDatum {
  label: string;
  value: number;
  displayValue: string;
  tone?: AccentTone;
}

export interface ProjectColumnSection extends ProjectDashboardSectionBase {
  kind: "columns";
  items: ProjectColumnDatum[];
  xAxisLabel?: string;
  yAxisLabels?: string[];
}

export interface ProjectDonutDatum {
  label: string;
  value: number;
  displayValue: string;
  tone?: AccentTone;
  isEmphasized?: boolean;
}

export interface ProjectDonutSection extends ProjectDashboardSectionBase {
  kind: "donut";
  segments: ProjectDonutDatum[];
  legendTitle?: string;
  totalLabel?: string;
  totalDisplayValue?: string;
}

export type ProjectDashboardSection =
  | ProjectBarSection
  | ProjectLineSection
  | ProjectColumnSection
  | ProjectDonutSection;

export interface ProjectDashboardVariant extends DashboardContent {
  key: string;
  label: string;
}

export interface ProjectDashboard extends DashboardContent {
  badge: string;
  heading: string;
  filtersLabel?: string;
  variants?: ProjectDashboardVariant[];
  helperText?: string;
  stateFilter?: {
    label: string;
    options: string[];
    defaultValue?: string;
  };
  resolveContent?: (
    context: ProjectDashboardResolverContext,
  ) => ProjectDashboardContent;
}

export interface ProjectInsightsContent {
  overview: string;
  technologies: string[];
  challenges: string;
  outcomes: string;
  dashboard?: ProjectDashboard;
}

export interface Project {
  id: number;
  featured: boolean;
  icon: string;
  iconClass: string;
  tag: string;
  name: string;
  desc: string;
  stack: string[];
  links: ProjectLink[];
  insights: ProjectInsightsContent;
}

const projects: Project[] = [
  {
    id: 0,
    featured: true,
    icon: "⚡",
    iconClass: "bg-accent2/10",
    tag: "Data Analytics Project",
    name: "The Rise of Electric Vehicles in India",
    desc: "Built an end-to-end Power BI dashboard to analyze the EV transition in India (2015-2024). Focused on adoption patterns, category shifts, and manufacturer leadership.",
    stack: ["Power BI", "SQL", "Excel", "DAX"],
    links: [],
    insights: {
      overview:
        "A comprehensive analysis of the electric vehicle market in India, aiming to uncover growth trends, state-wise adoption rates, and the shift in consumer preferences between 2015 and 2024.",
      technologies: [
        "Power BI for dynamic data visualization and dashboarding",
        "SQL for data extraction and cleaning",
        "Excel for initial data exploration",
        "DAX for complex calculated measures",
      ],
      challenges:
        "Handling missing geographic data across various states required mapping custom regions. Optimizing DAX queries for a large dataset (over 1M rows) to ensure the dashboard remained responsive was a significant hurdle. Furthermore, aligning public data sources with differing formats demanded rigorous ETL processes.",
      outcomes: `
• EV adoption remained minimal until 2019, followed by a sharp acceleration post-2021, indicating a strong policy and infrastructure push.

• 2023 marks the peak adoption year, while 2024 shows a controlled slowdown rather than decline.

• Over 95% of EV adoption comes from two- and three-wheelers, highlighting India’s focus on affordable and commercial mobility rather than passenger cars.

• Market leadership is concentrated among a few manufacturers, suggesting early consolidation in the EV ecosystem.
`,
      dashboard: evProjectDashboard,
    },
  },
  {
    id: 1,
    featured: false,
    icon: "🏥",
    iconClass: "bg-accent/10",
    tag: "SQL Analytics",
    name: "Hospital Management Analytics",
    desc: "Designed a relational database for hospital operations. Conducted extensive demographics, appointment, and revenue analysis using SQL Window Functions and Joins.",
    stack: ["MySQL", "Database Design", "Data Analytics"],
    links: [
      {
        label: "→ View Queries",
        href: "https://github.com/abhishek-200309/Hospital-Management/blob/master/project_analysis.sql",
      },
      {
        label: "GitHub",
        href: "https://github.com/abhishek-200309/Hospital-Management",
        ghost: true,
      },
    ],
    insights: {
      overview:
        "Architected a comprehensive relational database system to streamline hospital administration. The project focused on transforming raw operational data into actionable clinical and financial insights based on a 200-patient dataset.",
      technologies: [
        "MySQL for relational modeling and data storage",
        "Complex Joins & CTEs for multi-table reporting",
        "Window Functions for ranking doctor performance and revenue tracking",
        "ER Diagramming for database normalization (3NF)",
      ],
      challenges:
        'A key challenge was calculating "Patient Stay Duration" accurately while handling null discharge dates for currently admitted patients (20% of cases). This was solved using COALESCE with CURDATE(). Additionally, I implemented a robust billing logic that joins the Admission, Treatment, and Medical Test tables to compute accurate totals per patient stay.',
      outcomes:
        "Achieved a perfectly balanced 1:1 gender ratio across 200 patients. Successfully tracked 320 appointments and 140 admissions across 20 specialized departments. The analysis identified Jan-May 2025 as the busiest period, with a total hospital revenue of $2.32M and a 60% billing collection rate.",
      dashboard: {
        badge: "SQL",
        heading: "Core Project Analytics",
        gridSections: [
          {
            kind: "bars",
            title: "Patient Gender Composition",
            items: [
              {
                label: "MALE",
                labelSuffix: "50%",
                detail: "100 pts",
                barPercent: 50,
                tone: "accent",
              },
              {
                label: "FEMALE",
                labelSuffix: "50%",
                detail: "100 pts",
                barPercent: 50,
                tone: "accent3",
              },
            ],
            footnote:
              "Derived from 200 patient registration records across the defined modulo logic.",
          },
          {
            kind: "line",
            title: "Monthly Admission Pipeline",
            tone: "accent",
            points: [
              { label: "JAN", value: 31, displayValue: "31" },
              { label: "FEB", value: 28, displayValue: "28" },
              { label: "MAR", value: 31, displayValue: "31" },
              { label: "APR", value: 30, displayValue: "30" },
              { label: "MAY", value: 20, displayValue: "20" },
            ],
            footnote: "Trend analysis of 140 admissions (Q1-Q2 2025).",
          },
        ],
        wideSections: [
          {
            kind: "bars",
            title: "Top 5 Departments (Utilization)",
            compact: true,
            tone: "accent",
            items: [
              { label: "Cardiology", detail: "7 admissions", barPercent: 90 },
              { label: "Neurology", detail: "7 admissions", barPercent: 90 },
              { label: "Orthopedics", detail: "7 admissions", barPercent: 90 },
              { label: "Pediatrics", detail: "7 admissions", barPercent: 90 },
              { label: "Oncology", detail: "7 admissions", barPercent: 90 },
            ],
            footnote:
              "Verification note: each of the 20 departments (Building A-T) reached peak consistency with 7 admissions each.",
          },
          {
            kind: "line",
            title: "Monthly Revenue Trends (2025)",
            tone: "accent2",
            points: [
              { label: "JAN", value: 513, displayValue: "$513K" },
              { label: "FEB", value: 464, displayValue: "$464K" },
              { label: "MAR", value: 513, displayValue: "$513K" },
              { label: "APR", value: 497, displayValue: "$497K" },
              { label: "MAY", value: 331, displayValue: "$331K" },
            ],
            summary: [
              { label: "Total Revenue", value: "$2,320,000", tone: "accent2" },
              { label: "Collection Rate", value: "60.0%", tone: "accent" },
            ],
            footnote:
              "Financial performance data aggregated across 140 admissions and outpatient billing.",
          },
        ],
      },
    },
  },
  {
    id: 2,
    featured: true,
    icon: "⚕️",
    iconClass: "bg-accent3/10",
    tag: "Machine Learning",
    name: "Healthcare Risk Stratification",
    desc: "Built a patient risk prediction workflow using SQL, Python, and Streamlit. The project predicts low or high risk from age, stay length, treatment cost, and abnormal lab counts.",
    stack: ["Python", "SQL", "Scikit-learn", "Streamlit"],
    links: [
      {
        label: "→ Live App",
        href: "https://healthcare-risk-stratification-project.streamlit.app/",
      },
      {
        label: "README",
        href: "https://github.com/abhishek-200309/Healthcare-Risk-Stratification-Project#readme",
        ghost: true,
      },
      {
        label: "GitHub",
        href: "https://github.com/abhishek-200309/Healthcare-Risk-Stratification-Project",
        ghost: true,
      },
    ],
    insights: {
      overview:
        "A healthcare analytics and machine learning project that converts patient, diagnosis, outcome, and lab records into a simple risk screening workflow. The model predicts whether a patient falls into a low-risk or high-risk group.",
      technologies: [
        "Python and Pandas for data preparation and feature engineering",
        "SQL for healthcare data exploration and patient-level analysis",
        "Scikit-learn pipeline with StandardScaler and Logistic Regression",
        "Streamlit app for interactive patient risk prediction",
      ],
      challenges:
        "The main challenge was turning basic hospital data into model-ready features. I engineered length of stay from admission and discharge dates, counted abnormal lab results using simplified thresholds, and handled class imbalance with a balanced logistic regression model.",
      outcomes: `\n• Created a reusable workflow for merging patient, diagnosis, outcome, and lab datasets.\n\n• Engineered practical model features including age, length of stay, treatment cost, and abnormal lab count.\n\n• Trained and saved a balanced logistic regression model for low-risk vs high-risk prediction.\n\n• Built a Streamlit app that accepts patient inputs and returns a risk label with high-risk probability.\n`,
      dashboard: {
        badge: "ML",
        heading: "Risk Model Summary",
        metrics: [
          { label: "Risk Classes", value: "2", tone: "accent" },
          { label: "Model Features", value: "4", tone: "accent2" },
          { label: "Threshold", value: "0.60", tone: "accent3" },
        ],
        gridSections: [
          {
            kind: "bars",
            title: "Prediction Inputs",
            items: [
              { label: "Age", detail: "Patient age", barPercent: 85 },
              {
                label: "Length of Stay",
                detail: "Admission to discharge days",
                barPercent: 75,
                tone: "accent2",
              },
              {
                label: "Treatment Cost",
                detail: "Total treatment cost",
                barPercent: 65,
                tone: "accent3",
              },
              {
                label: "Abnormal Labs",
                detail: "Count of abnormal results",
                barPercent: 90,
                tone: "accent4",
              },
            ],
            footnote:
              "Inputs are passed into the saved scikit-learn model through the Streamlit app.",
          },
          {
            kind: "donut",
            title: "Risk Label Logic",
            segments: [
              {
                label: "Low Risk",
                value: 60,
                displayValue: "< 0.60",
                tone: "accent",
              },
              {
                label: "High Risk",
                value: 40,
                displayValue: ">= 0.60",
                tone: "accent3",
                isEmphasized: true,
              },
            ],
            totalLabel: "High-risk threshold",
            totalDisplayValue: "0.60",
            footnote:
              "The app labels predictions as high risk when the model probability reaches 0.60 or above.",
          },
        ],
        wideSections: [
          {
            kind: "bars",
            title: "Abnormal Lab Rules",
            compact: true,
            items: [
              {
                label: "Blood Sugar",
                detail: "> 120 counted abnormal",
                barPercent: 80,
              },
              {
                label: "Cholesterol",
                detail: "> 200 counted abnormal",
                barPercent: 70,
                tone: "accent2",
              },
              {
                label: "Hemoglobin",
                detail: "< 13 counted abnormal",
                barPercent: 60,
                tone: "accent3",
              },
            ],
            footnote:
              "Rules are simplified for a learning/demo project and are not medical advice.",
          },
        ],
      },
    },
  },

];

export default function Projects({
  onOpenInsights,
  limit,
  onViewAll,
}: ProjectsProps) {
  const displayedProjects = limit ? projects.slice(0, limit) : projects;

  return (
    <section
      id="projects"
      className="relative z-[1] py-24 px-12 max-w-[1200px] mx-auto transition-all duration-500"
    >
      <div className="flex justify-between items-end mb-0">
        <div>
          <div className="section-label">Selected work</div>
          <h2 className="font-serif text-[clamp(18px,3.5vw,48px)] leading-[1.1] tracking-[-0.01em] mb-0">
            {limit ? "Featured Projects" : "All Projects"}
          </h2>
        </div>
        <div className="font-mono text-[12px] text-text-muted text-right leading-[1.7] pb-1.5 hidden md:block">
          Projects showcase <span className="text-accent">real analysis</span>
          <br />
          and interactive dashboards
        </div>
      </div>

      <div className="h-8" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {displayedProjects.map((project, index) => (
          <div
            key={project.id}
            data-pid={project.id}
            className={`project-card bg-surface border border-border rounded-2xl p-8 flex flex-col gap-4 transition-all duration-300 relative overflow-hidden hover:border-accent/30 hover:-translate-y-1 hover:scale-[1.02] fade-up visible`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-11 h-11 rounded-[10px] flex items-center justify-center text-[20px] flex-shrink-0 ${project.iconClass}`}
              >
                {project.icon}
              </div>
              <span className="font-mono text-[10px] text-text-dim tracking-[0.08em] uppercase">
                {project.tag}
              </span>
            </div>

            <div className="font-serif text-[22px] text-text leading-[1.2]">
              {project.name}
            </div>

            <p className="text-text-muted text-[14px] leading-[1.7] flex-1">
              {project.desc}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((item) => (
                <span key={item} className="stack-pill">
                  {item}
                </span>
              ))}
            </div>

            <div className="relative z-10 flex items-center gap-3 mt-1 w-full justify-between">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`project-link ${link.ghost ? "text-text-muted" : ""}`}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
              <button
                onClick={() => onOpenInsights(project.id)}
                className="ml-auto inline-flex items-center gap-2 font-mono text-[11px] text-text rounded-full px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all duration-300"
              >
                Insights <span className="opacity-70">✦</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {limit && onViewAll && (
        <div
          className="mt-16 flex justify-center animate-fade-in"
          style={{ animationDelay: "0.4s" }}
        >
          <button
            onClick={onViewAll}
            className="group relative inline-flex items-center gap-3 bg-surface border border-border px-8 py-4 rounded-full font-mono text-[13px] tracking-[0.05em] text-text hover:border-accent/50 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-accent/10"
          >
            <span className="relative z-10 uppercase">View All Projects</span>
            <span className="relative z-10 text-accent group-hover:translate-x-1 transition-transform duration-300">
              →
            </span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent/5 to-accent2/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
      )}
    </section>
  );
}

export { projects };
