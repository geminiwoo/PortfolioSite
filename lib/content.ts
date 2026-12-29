// Site content. Read by the integration layer (components/app) and passed
// down to the presentation layer as props. Copy here comes from design-src/.

export type Tone = "blue" | "green" | "orange" | "pink" | "neutral";

export interface TagItem {
  label: string;
  tone: Tone;
}

// ---------- Home ----------

export const profile = {
  name: "吳承翰",
  nameLatin: "Cheng-Han Wu",
  roles: [
    { label: "DevOps Engineer", tone: "blue" },
    { label: "Platform Engineer", tone: "green" },
    { label: "Kubernetes", tone: "neutral" },
    { label: "AWS", tone: "orange" },
    { label: "MLOps", tone: "pink" },
  ] satisfies TagItem[],
  intro: [
    "我專注於打造穩定、可擴展、安全與成本優化的基礎設施平台，讓開發團隊能專注在產品。",
    "臺大資管碩士，約 6 年軟體與 DevOps 經驗。曾擔任團隊唯一的 DevOps & Platform Engineer，從零建構 AWS 雲端架構與 EKS 叢集，並建置 MLOps 平台，自動化團隊軟體部署與流程優化。",
  ],
  // 閱讀完整自傳: shown under the intro, collapsed by default.
  bio: [
    {
      title: "從零打造 AWS 平台",
      body: "在 Calyx 擔任團隊唯一的 DevOps & Platform 工程師，從零建構並維運整個 AWS 基礎設施，管理 4 座 EKS 叢集（Tokyo 負責對外服務，Oregon 負責 AI 影像 data pipeline，各分 staging / production），讓前後端與 ML 工程師的服務自動部署到對應環境。",
    },
    {
      title: "安全與穩定",
      body: "把 staging 與 production 共用的 VPC 拆成獨立環境、EKS API endpoint 改為私有存取、以 VPN 保護內部服務、以 PrivateLink 連線 MongoDB，降低攻擊面並符合 ISO 27001。同時負責 MongoDB Atlas 與 AWS MSK 的日常維運。",
    },
    {
      title: "成本優化",
      body: "S3 Gateway Endpoint 每月省下約 NT$200,000 的 NAT 傳輸費；Intelligent-Tiering 與 Lifecycle Policy 降低約 58% 長期儲存成本；KEDA + Karpenter 讓 GPU 算力隨 pipeline 流量擴縮，避免閒置。",
    },
    {
      title: "MLOps 平台",
      body: "以 Flyte、MLflow、Ray 獨立建置平台，把原本要人工到 CloudWatch 盯 consumer lag、再手動啟動訓練的流程，整合成一條自動 pipeline：feature extraction 以 Ray 分散式運算，完成後直接接續訓練，模型通過評估才註冊，實驗可重現。也規劃了以 GitOps 統一模型上線：MLflow 核准後更新 manifest repo，由 Argo CD 部署至 Ray Serve。",
    },
    {
      title: "職涯方向",
      body: "從台達電的地端 K8s 維運，到 Calyx 的雲端架構、Terraform、GitOps 與可觀測性，我想往 Platform / Infra Engineer 發展，打造穩定、可擴展且安全的平台，讓團隊更有效率，而不是被動救火。",
    },
    {
      title: "個人特質",
      body: "目標明確、積極進取，下班後持續修國外課程精進自己，也樂於把新知分享給團隊。我相信找到志同道合的團隊，一群人可以走得更遠。",
    },
  ],
  // Served from public/. When the file is missing the design's placeholder shows.
  photoFile: "profile.jpg",
};

export interface Job {
  period: string;
  title: string;
  meta?: string;
  bullets?: string[];
  summary?: string;
}

export const jobs: Job[] = [
  {
    period: "2025/05 – 2026/09 · 1 年 5 個月",
    title: "DevOps Engineer · 台灣百應生物科技（Calyx）",
    meta: "團隊唯一的 DevOps & Platform 工程師 · 台北市中正區",
    bullets: [
      "以 Terraform 從零建構 AWS 架構：多叢集 EKS、VPC Peering、ALB、VPN、Route53、PrivateLink。",
      "維運 4 座 EKS（Tokyo 對外服務、Oregon AI 影像 data pipeline），各分 staging / production。",
      "以 ArgoCD + GitHub Actions + ECR 建立 GitOps CI/CD，跨叢集宣告式部署。",
      "拆分共用 VPC、私有化 EKS API endpoint、PrivateLink 連線 MongoDB，落實 ISO 27001。",
      "維運 MongoDB Atlas 與 AWS MSK（權限控管、cluster tier、partition reassignment）。",
    ],
  },
  {
    period: "2024/02 – 2025/05 · 1 年 4 個月",
    title: "DevOps Engineer · 台達電子 智慧製造（DSM）",
    meta: "系統工程師 · 台北市內湖區",
    bullets: [
      "導入 K8s 叢集統一管理實體與虛擬主機，提供一致的開發、測試、上線環境。",
      "以 Helm Chart + GitLab 版控建置 Dagster、InfluxDB、MongoDB、MinIO、PostgreSQL、MLflow、Grafana 等服務。",
      "規劃多人協作的 MLOps 流程，解耦 DevOps、資料科學家、資料工程師與軟體工程師的任務相依。",
      "在刀具壽命預測（PdM）專案導入 CI/CD，一鍵部署到工廠端生產環境。",
    ],
  },
  {
    period: "2021/03 – 2024/02 · 3 年",
    title: "Software Engineer · 台達研究院",
    meta: "軟體工程師 · 台北市內湖區",
    bullets: [
      "將設備預測性維護的機器學習方案，以軟體系統形式導入產品單位。",
      "Django / Flask 後端，Celery、Django-Q 處理非同步任務，RabbitMQ 串接微服務。",
      "以 MLflow 管理實驗與模型版本，InfluxDB 儲存感測器時序資料與推論結果。",
    ],
  },
  {
    period: "2019/07 – 2019/08 · 2 個月",
    title: "R&D Intern · 台達電子 知識管理部門",
    summary: "研究文字檢索論文，以 Solr 與 Word2Vec 優化內部知識管理系統的搜尋結果。",
  },
];

export const skills: { title: string; body: string }[] = [
  { title: "Cloud & IaC", body: "AWS (EKS, VPC, ALB, MSK, Route53, PrivateLink, VPN) · Terraform" },
  { title: "Container", body: "Kubernetes (EKS, MicroK8s, K3s) · Helm · Docker · KEDA · Karpenter" },
  { title: "CI/CD", body: "ArgoCD · GitHub Actions · GitLab CI/CD" },
  { title: "Observability", body: "Prometheus · Grafana · Loki · CloudWatch" },
  { title: "Data & MLOps", body: "Kafka (MSK) · Flyte · MLflow · Ray" },
  { title: "Security", body: "ISO 27001 實務：IAM、MFA、最小權限、網路隔離、TLS" },
];

export type ContactIcon = "github" | "linkedin" | "mail";

// TODO: real GitHub / LinkedIn URLs (the design leaves them as "#").
export const contacts: { label: string; href: string; icon: ContactIcon }[] = [
  { label: "GitHub", href: "#", icon: "github" },
  { label: "LinkedIn", href: "#", icon: "linkedin" },
  { label: "r07725029@ntu.edu.tw", href: "mailto:r07725029@ntu.edu.tw", icon: "mail" },
];

export const copyright = "© 2026 吳承翰 Cheng-Han Wu. All rights reserved.";

// ---------- Experience ----------

export interface Project {
  company: string;
  title: string;
  // 專案內容
  description: string;
  // 成效: a short headline (shown large) and one sentence.
  outcome: { headline: string; body: string };
  tags: TagItem[];
}

export const projects: Project[] = [
  {
    company: "Calyx",
    title: "AWS 成本優化",
    description:
      "盤點 NAT Gateway 的資料傳輸費，導入 S3 Gateway Endpoint 讓流量走 AWS 骨幹網路；長期儲存改用 S3 Intelligent-Tiering 與 Lifecycle Policy。",
    outcome: { headline: "NT$200K / 月", body: "省下 NAT Gateway 資料傳輸費，長期儲存成本再降約 58%。" },
    tags: [
      { label: "S3", tone: "blue" },
      { label: "VPC Endpoint", tone: "blue" },
    ],
  },
  {
    company: "Calyx",
    title: "Data Pipeline 自動擴縮",
    description: "以 KEDA 依 MSK 的 workload 擴縮 pipeline consumer，搭配 Karpenter 讓 GPU 節點跟著流量動態增減。",
    outcome: { headline: "NT$40,000 / 月", body: "GPU 算力依流量調整，避免資源閒置的浪費。" },
    tags: [
      { label: "KEDA", tone: "orange" },
      { label: "Karpenter", tone: "green" },
      { label: "Kafka (MSK)", tone: "neutral" },
    ],
  },
  {
    company: "Calyx",
    title: "EKS Blue-Green 升級",
    description: "新舊叢集並行建置，逐一處理 Karpenter、KEDA、EKS addons 的相容性，以及 AL2 → AL2023 AMI 遷移。",
    outcome: { headline: "4 座叢集零停機", body: "EKS 1.32 → 1.35 升級完成，全程保留完整 rollback 能力。" },
    tags: [
      { label: "Kubernetes", tone: "blue" },
      { label: "EKS", tone: "blue" },
      { label: "Karpenter", tone: "green" },
      { label: "AL2023", tone: "neutral" },
    ],
  },
  {
    company: "Calyx",
    title: "MLOps 平台",
    description:
      "獨立以 Flyte、MLflow、Ray 建置平台：feature extraction 以 Ray 分散式運算後直接接續訓練，模型通過評估才註冊；MLflow 核准後經 GitOps 自動部署到 Ray Serve。",
    outcome: {
      headline: "訓練與上線全自動",
      body: "不再需要人工盯 CloudWatch 的 consumer lag、手動觸發訓練；三種模型更新方式統一成一條 GitOps 流程，線上版本可在 Git 追蹤。",
    },
    tags: [
      { label: "Flyte", tone: "neutral" },
      { label: "MLflow", tone: "pink" },
      { label: "Ray", tone: "blue" },
      { label: "ArgoCD", tone: "orange" },
    ],
  },
  {
    company: "Calyx",
    title: "AWS 基礎架構與資安",
    description:
      "以 Terraform 建構多叢集 EKS、VPC Peering、ALB、VPN、Route53 與 PrivateLink；將共用的 VPC 拆成 staging / production，EKS API endpoint 改為私有存取，以 PrivateLink 連線 MongoDB。",
    outcome: { headline: "ISO 27001 合規", body: "降低攻擊面，落實 IAM MFA、最小權限、網路隔離與 TLS。" },
    tags: [
      { label: "Terraform", tone: "neutral" },
      { label: "AWS VPC", tone: "blue" },
      { label: "PrivateLink", tone: "blue" },
      { label: "IAM", tone: "green" },
    ],
  },
  {
    company: "Calyx",
    title: "GitOps CI/CD",
    description: "以 ArgoCD、GitHub Actions 與 ECR 打造宣告式部署流程，跨多座 EKS 叢集自動部署。",
    outcome: { headline: "部署全面自動化", body: "前後端與 ML 工程師的服務自動上線到對應環境，各角色專注在自己的開發。" },
    tags: [
      { label: "ArgoCD", tone: "orange" },
      { label: "GitHub Actions", tone: "neutral" },
      { label: "ECR", tone: "blue" },
    ],
  },
  {
    company: "Calyx",
    title: "Pipeline 可觀測性",
    description:
      "以 Prometheus、Grafana、Loki、CloudWatch 建置監控與日誌系統，並為 MSK consumer 匯出每個 pod 的 throughput 與 latency 指標。",
    outcome: { headline: "即時掌握 pipeline", body: "在 Grafana 上即時觀察跨公司、跨 topic 的處理量與延遲。" },
    tags: [
      { label: "Prometheus", tone: "orange" },
      { label: "Grafana", tone: "orange" },
      { label: "Loki", tone: "neutral" },
      { label: "CloudWatch", tone: "blue" },
    ],
  },
  {
    company: "台達電子",
    title: "地端 K8s 平台與 CI/CD",
    description:
      "導入 6 節點 K8s 叢集統一管理實體與虛擬主機，以 Helm 部署 Dagster、MLflow、GitLab 等基礎服務，並為每個專案建置 GitLab CI/CD。",
    outcome: { headline: "部署人力 −90%", body: "省下手動部署到各環境所需的人力與時間，資料科學家可直接使用基礎服務。" },
    tags: [
      { label: "MicroK8s", tone: "blue" },
      { label: "Helm", tone: "neutral" },
      { label: "GitLab CI", tone: "orange" },
    ],
  },
];

// ---------- Notes ----------

export interface DiagramGroup {
  title: string;
  description: string;
  tone: Tone;
  // Excalidraw SVG exports in public/diagrams/. Each has a WebP thumbnail of the
  // same base name in public/diagrams/thumbs/ (scripts/diagram-thumbs.mjs).
  diagrams: { title: string; file: string }[];
}

export const notesIntro =
  "我用 Excalidraw 整理系統設計、基礎設施元件與自己專案的架構，邊學邊畫，也當作面試前的複習地圖。";

export const diagramGroups: DiagramGroup[] = [
  {
    title: "系統設計案例",
    description: "System Design 面試題型的完整架構推演",
    tone: "blue",
    diagrams: [
      { title: "Google News", file: "GoogleNewsDesign.svg" },
      { title: "Ad Click Aggregator", file: "AdClickAggregator.svg" },
      { title: "AI System Design", file: "AISystemDesign.svg" },
      { title: "Hybrid Cloud Architecture", file: "HybridCloudArch.svg" },
      { title: "Hybrid Cloud & Edge Operations", file: "HybridCloudEdgeOps.svg" },
    ],
  },
  {
    title: "設計模式",
    description: "System Design 常見問題的通用解法",
    tone: "neutral",
    diagrams: [
      { title: "Contention", file: "Contention.svg" },
      { title: "Realtime Updates", file: "RealtimeUpdates.svg" },
      { title: "Multistep Process", file: "MultistepProcess.svg" },
      { title: "Handle Large Blob", file: "HandleLargeBlob.svg" },
      { title: "Long Running Task", file: "LongRunningTask.svg" },
    ],
  },
  {
    title: "基礎元件與工具",
    description: "常用元件的內部運作與架構重點",
    tone: "green",
    diagrams: [
      { title: "Kafka", file: "Kafka.svg" },
      { title: "Redis", file: "Redis.svg" },
      { title: "Cassandra", file: "Cassandra.svg" },
      { title: "Elasticsearch", file: "Elasticsearch.svg" },
      { title: "PostgreSQL", file: "PostgreSQL.svg" },
      { title: "Docker", file: "Docker.svg" },
      { title: "Kubernetes", file: "Kubernetes.svg" },
      { title: "Ansible", file: "Ansible.svg" },
    ],
  },
  {
    title: "DevOps / MLOps",
    description: "部署流程、資安與機器學習平台",
    tone: "orange",
    diagrams: [
      { title: "Edge Device CI/CD", file: "EdgeDeviceCICD.svg" },
      { title: "DevSecOps", file: "DevSecOps.svg" },
      { title: "MLOps", file: "MLOps.svg" },
      { title: "AI Workflow", file: "AIWorkflow.svg" },
      { title: "Air-gapped Deploy", file: "AirgappedDeploy.svg" },
      { title: "AI Platform Operation", file: "AIPlatformOperation.svg" },
    ],
  },
  {
    title: "Side Projects",
    description: "自己的專案架構",
    tone: "pink",
    diagrams: [
      { title: "Expense Tracker · DevSecOps", file: "ExpenseTracker-DevSecOps.svg" },
      { title: "Course Match", file: "CourseMatch.svg" },
    ],
  },
];

// ---------- Side Projects ----------

export const sideProjectsIntro = "工作之外自己動手做的專案，每個都有線上展示可以直接試用。";

export interface SideProject {
  title: string;
  description: string;
  demoUrl: string;
  // Screenshot in public/side-projects/ (WebP, converted from design-src/assets/).
  screenshot: { file: string; alt: string };
  // Architecture diagram in public/diagrams/ (one of diagramGroups' files, which
  // gives the viewer its title); the 架構圖 button opens it in the viewer on
  // /side-projects.
  diagram?: string;
}

export const sideProjects: SideProject[] = [
  {
    title: "Course Match",
    description: "補習班老師與家長的課程時段媒合系統。家長幫孩子勾選可上課的時段，報名人數達到門檻就自動開班。",
    demoUrl: "https://course-demo.shunikit.com/",
    screenshot: { file: "course-match.webp", alt: "Course Match 首頁：選擇家長或老師身份" },
    diagram: "CourseMatch.svg",
  },
  {
    title: "Expense Tracker",
    description: "兩人共用的記帳 web app「薯妮記帳系統」，一起記錄日常收支。",
    demoUrl: "https://app.shunikit.com/",
    screenshot: { file: "expense-tracker.webp", alt: "Expense Tracker 登入畫面：薯妮記帳系統" },
    diagram: "ExpenseTracker-DevSecOps.svg",
  },
  {
    title: "Task Management",
    description: "個人的任務排程與專案管理工具，用甘特圖檢視未來三週的專案、任務與週期性任務。",
    demoUrl: "https://pm.shunikit.com/",
    screenshot: { file: "task-management.webp", alt: "Task Management 甘特圖：未來三週的專案與任務" },
    diagram: "AISystemDesign.svg",
  },
];
