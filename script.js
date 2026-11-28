// ============================================================================
// EUREKA GEEKS (EGCS) - Pure Vanilla JavaScript Interactivity
// ============================================================================
const EGCS_DATA = {
  "heroVideoSlides": [
    {
      "id": 0,
      "clipLabel": "Clip 1 / 5 • Eureka Geeks Official Showcase",
      "tagPill": "Featured EGCS Video",
      "pillGrad": "from-sky-500 via-blue-600 to-cyan-500",
      "eyebrow": "✦ OFFICIAL EUREKA GEEKS (EGCS) SHOWCASE",
      "title": "Engineering Ideas. Building Intelligent Futures.",
      "subtitle": "Eureka Geeks Consulting Services (EGCS) — combining artificial intelligence, software engineering, cloud technologies, and connected systems to build scalable digital solutions.",
      "videoUrl": "videos/egcs-intro.mp4",
      "posterUrl": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",
      "tabTitle": "01. EGCS Official Intro",
      "tabSub": "Featured starting video",
      "metrics": [
        {
          "label": "Business Verticals",
          "value": "6 Core Units",
          "delta": "AI • SaaS • Cloud"
        },
        {
          "label": "Cloud & FinOps",
          "value": "-42.8% Cost",
          "delta": "AWS Scaling"
        },
        {
          "label": "Enterprise SLA",
          "value": "99.99%",
          "delta": "Production Ready"
        }
      ]
    },
    {
      "id": 1,
      "clipLabel": "Clip 2 / 5 • Cloud Infrastructure & Cost Optimization",
      "tagPill": "AWS FinOps & Cost Graphs",
      "pillGrad": "from-sky-500 to-cyan-500",
      "eyebrow": "✦ CLOUD ARCHITECTURE & FINOPS BRIEFING",
      "title": "Explaining Cloud Infrastructure & 42% AWS Cost Optimization",
      "subtitle": "Senior cloud architect in formals presenting multi-cloud resource utilization graphs, FinOps cost reduction, and reserved instance strategies in the executive meeting room.",
      "videoUrl": "https://assets.mixkit.co/videos/42648/42648-1080.mp4",
      "posterUrl": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",
      "tabTitle": "02. Cloud & FinOps",
      "tabSub": "AWS cost optimization",
      "metrics": [
        {
          "label": "Cloud Cost Saved",
          "value": "-42.8%",
          "delta": "AWS FinOps"
        },
        {
          "label": "Cluster Efficiency",
          "value": "99.98%",
          "delta": "Auto-Scaled"
        },
        {
          "label": "Multi-Cloud ROI",
          "value": "3.4x",
          "delta": "AWS • Azure • GCP"
        }
      ]
    },
    {
      "id": 2,
      "clipLabel": "Clip 3 / 5 • Explaining Auto-Scaling in AWS",
      "tagPill": "AWS EKS & Architecture Screen",
      "pillGrad": "from-blue-600 to-sky-500",
      "eyebrow": "✦ AWS SCALING & KUBERNETES TOPOLOGY",
      "title": "Explaining High-Availability Auto-Scaling Architecture in AWS",
      "subtitle": "Principal systems engineer presenting live AWS EKS Kubernetes scaling, load balancing, and zero-downtime CI/CD deployment metrics from a large display screen.",
      "videoUrl": "https://assets.mixkit.co/videos/42650/42650-1080.mp4",
      "posterUrl": "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=85",
      "tabTitle": "03. Scaling in AWS",
      "tabSub": "Live screen architecture",
      "metrics": [
        {
          "label": "AWS Auto-Scaling",
          "value": "6 to 64 Nodes",
          "delta": "Dynamic EKS"
        },
        {
          "label": "Peak Throughput",
          "value": "1.4M req/s",
          "delta": "<14ms Latency"
        },
        {
          "label": "Uptime SLA",
          "value": "99.99%",
          "delta": "Multi-AZ HA"
        }
      ]
    },
    {
      "id": 3,
      "clipLabel": "Clip 4 / 5 • Corporate Employee Training in Formals",
      "tagPill": "Corporate Office Training",
      "pillGrad": "from-cyan-500 to-teal-500",
      "eyebrow": "✦ ENTERPRISE AI & ENGINEERING TRAINING",
      "title": "Training Employees in Corporate Office on AI & Product Engineering",
      "subtitle": "Formal corporate training session where engineering leads coach employees in business attire on Generative AI copilots, SaaS architecture, and DevSecOps workflows.",
      "videoUrl": "https://assets.mixkit.co/videos/12892/12892-720.mp4",
      "posterUrl": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1400&q=85",
      "tabTitle": "04. Corporate Training",
      "tabSub": "Employees in formals",
      "metrics": [
        {
          "label": "Engineers Trained",
          "value": "450+ Staff",
          "delta": "Enterprise AI"
        },
        {
          "label": "Productivity Lift",
          "value": "+74%",
          "delta": "Copilot Adoption"
        },
        {
          "label": "Delivery Speed",
          "value": "3.2x Faster",
          "delta": "Agile Pods"
        }
      ]
    },
    {
      "id": 4,
      "clipLabel": "Clip 5 / 5 • Giving Presentation & Interviews",
      "tagPill": "Meeting Hall & Interviews",
      "pillGrad": "from-sky-600 to-indigo-500",
      "eyebrow": "✦ EXECUTIVE MEETING HALL PRESENTATION & INTERVIEWS",
      "title": "Giving Presentation in Meeting Hall & Interviewing Professionals",
      "subtitle": "Executive technology presentation in a formal corporate conference hall showcasing SaaS MVP roadmaps and interviewing senior engineering professionals.",
      "videoUrl": "https://assets.mixkit.co/videos/42643/42643-1080.mp4",
      "posterUrl": "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=85",
      "tabTitle": "05. Meeting Hall Pitch",
      "tabSub": "Executive presentations",
      "metrics": [
        {
          "label": "Enterprise Clients",
          "value": "100% SLA",
          "delta": "Board Approved"
        },
        {
          "label": "SaaS Platforms",
          "value": "Multi-Tenant",
          "delta": "Global Scale"
        },
        {
          "label": "UX Engagement",
          "value": "+185%",
          "delta": "Brand Systems"
        }
      ]
    }
  ],
  "businessModels": [
    {
      "id": "product-business",
      "title": "PRODUCT BUSINESS",
      "tag": "01 // PROPRIETARY PLATFORMS",
      "badge": "Executive SaaS Presentation",
      "accent": "from-sky-500 via-cyan-400 to-blue-500",
      "borderAccent": "border-sky-200",
      "badgeBg": "bg-sky-600 text-white",
      "video": "https://assets.mixkit.co/videos/42666/42666-1080.mp4",
      "image": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=85",
      "secondaryImage": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      "imageCaption": "Presenting Proprietary SaaS & AI Product Roadmap in Meeting Hall",
      "modes": [
        "SaaS Presentation",
        "AI-Native Apps",
        "Subscription"
      ],
      "description": "Building scalable, high-margin proprietary software ecosystems and intelligent SaaS platforms engineered for recurring enterprise value.",
      "items": [
        {
          "title": "Proprietary SaaS platforms",
          "detail": "Multi-tenant cloud platforms built for high availability, global scale, and seamless enterprise onboarding."
        },
        {
          "title": "AI-powered applications",
          "detail": "Native LLM and machine learning applications that automate decision-making and unlock predictive insights."
        },
        {
          "title": "Industry-specific software",
          "detail": "Verticalized software solutions tailored for manufacturing, fintech, healthcare, and logistics workflows."
        },
        {
          "title": "Subscription-based solutions",
          "detail": "Turnkey recurring licensing models with continuous feature delivery, telemetry, and SLA guarantees."
        }
      ]
    },
    {
      "id": "technology-services",
      "title": "TECHNOLOGY SERVICES",
      "tag": "02 // CORE ENGINEERING",
      "badge": "Cloud & Cost Optimization",
      "accent": "from-sky-600 via-blue-500 to-cyan-400",
      "borderAccent": "border-sky-200",
      "badgeBg": "bg-blue-600 text-white",
      "video": "https://assets.mixkit.co/videos/42648/42648-1080.mp4",
      "image": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
      "secondaryImage": "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
      "imageCaption": "Explaining AWS Scaling, Cloud Infrastructure & Cost Optimization",
      "modes": [
        "AWS Scaling",
        "Cost Optimization",
        "AI & SecOps"
      ],
      "description": "End-to-end engineering execution across artificial intelligence, cloud infrastructure, connected IoT ecosystems, and zero-trust security.",
      "items": [
        {
          "title": "AI & Automation",
          "detail": "Custom copilots, autonomous agents, RAG pipelines, and intelligent process automation."
        },
        {
          "title": "Product Engineering",
          "detail": "Full-cycle SaaS architecture, startup MVP acceleration, and distributed systems engineering."
        },
        {
          "title": "Cloud & DevOps",
          "detail": "Multi-cloud orchestration on AWS, Azure & GCP with automated CI/CD and Kubernetes."
        },
        {
          "title": "IoT Solutions",
          "detail": "Real-time telemetry, industrial sensor networks, and smart edge-to-cloud device management."
        },
        {
          "title": "Cybersecurity",
          "detail": "Application hardening, cloud security posture management, and automated threat monitoring."
        },
        {
          "title": "Digital Transformation",
          "detail": "Legacy system modernization, microservice migration, and enterprise workflow digitization."
        }
      ]
    },
    {
      "id": "brand-digital-experience",
      "title": "BRAND & DIGITAL EXPERIENCE",
      "tag": "03 // EXPERIENCE DESIGN",
      "badge": "Corporate Interviews & Strategy",
      "accent": "from-cyan-500 via-sky-500 to-indigo-500",
      "borderAccent": "border-sky-200",
      "badgeBg": "bg-cyan-600 text-white",
      "video": "https://assets.mixkit.co/videos/46022/46022-720.mp4",
      "image": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85",
      "secondaryImage": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
      "imageCaption": "Executive Discovery Interviews, UI/UX & Brand Identity Workshops",
      "modes": [
        "Stakeholder Interviews",
        "Product UI/UX",
        "Corporate Web"
      ],
      "description": "Translating complex engineering systems into intuitive, authoritative digital products and cohesive corporate brand identities.",
      "items": [
        {
          "title": "Brand identity",
          "detail": "Cohesive visual systems, design tokens, and technical brand guidelines built for modern tech companies."
        },
        {
          "title": "UI/UX",
          "detail": "Human-centric product interfaces, interactive prototypes, and high-density data dashboards."
        },
        {
          "title": "Corporate websites",
          "detail": "High-conversion, ultra-fast web architectures with interactive engineering visualizations."
        },
        {
          "title": "Digital experiences",
          "detail": "Omnichannel customer portals and seamless digital touchpoints engineered for performance."
        }
      ]
    }
  ],
  "primaryVerticals": [
    {
      "number": "01",
      "id": "ai-automation",
      "title": "Artificial Intelligence & Automation",
      "shortTitle": "AI & Automation",
      "badge": "Corporate AI Training",
      "priority": 1,
      "initialFocus": "AI assistants and business automation",
      "color": "#0284C7",
      "gradient": "from-sky-500 via-cyan-500 to-blue-600",
      "image": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=85",
      "secondaryImage": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85",
      "galleryImages": [
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80"
      ],
      "videoUrl": "https://assets.mixkit.co/videos/12892/12892-720.mp4",
      "mediaCaption": "Training Corporate Employees in Formals on Enterprise AI Copilots & Automation",
      "modes": [
        "Corporate AI Training",
        "Autonomous Agents",
        "ML Analytics"
      ],
      "summary": "Deploying production-grade Generative AI, autonomous agents, and executive employee training programs to multiply operational velocity.",
      "capabilities": [
        "Generative AI solutions",
        "AI agents and copilots",
        "Machine learning",
        "Business process automation",
        "AI chatbots",
        "Intelligent data analytics"
      ],
      "outcomes": [
        "74% reduction in manual operational workflows via autonomous AI agents",
        "Hands-on corporate training for employees in formals on enterprise AI copilots",
        "24/7 intelligent customer & internal employee copilots with strict guardrails",
        "Real-time predictive analytics dashboards for executive decision-making"
      ],
      "metrics": {
        "label": "Automation Efficiency Gain",
        "value": "74%",
        "latency": "38ms Inference",
        "stack": [
          "PyTorch",
          "LangGraph",
          "OpenAI / Gemini",
          "Vector DBs",
          "FastAPI"
        ]
      },
      "architectureSnippet": "// Autonomous Enterprise Agent Pipeline\nconst agentWorkflow = new EGCSAgentCluster({\n  orchestrator: \"Multi-Agent-RAG-v4\",\n  guardrails: [\"PII-Redaction\", \"RBAC-Policy\"],\n  telemetry: \"RealTime-Prometheus\"\n});\nawait agentWorkflow.executeTask({\n  vertical: \"Enterprise-Automation\",\n  confidenceThreshold: 0.985\n});"
    },
    {
      "number": "02",
      "id": "product-engineering",
      "title": "Product Engineering & Development",
      "shortTitle": "Product Engineering",
      "badge": "Meeting Hall Presentation",
      "priority": 2,
      "initialFocus": "SaaS and startup MVP development",
      "color": "#0369A1",
      "gradient": "from-sky-600 via-sky-500 to-cyan-400",
      "image": "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=85",
      "secondaryImage": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
      "galleryImages": [
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
      ],
      "videoUrl": "https://assets.mixkit.co/videos/42643/42643-1080.mp4",
      "mediaCaption": "Giving Formal SaaS Product & MVP Architecture Presentation in Meeting Hall",
      "modes": [
        "Meeting Hall Pitch",
        "Startup MVPs",
        "SaaS Platforms"
      ],
      "summary": "Architecting resilient SaaS platforms, high-velocity startup MVPs, and mission-critical web & mobile applications from boardroom concept to scale.",
      "capabilities": [
        "SaaS product development",
        "MVP development for startups",
        "Web application development",
        "Mobile application development",
        "API development and integrations",
        "Enterprise software solutions"
      ],
      "outcomes": [
        "3.2x faster MVP-to-market launch cycles for funded startups & enterprises",
        "Interactive boardroom presentations and sprint demos with stakeholders",
        "Cross-platform iOS, Android, and responsive web applications",
        "High-throughput REST, GraphQL, and gRPC API integration hubs"
      ],
      "metrics": {
        "label": "Time-to-Market Acceleration",
        "value": "3.2x",
        "latency": "99.99% Uptime SLA",
        "stack": [
          "React / Next.js",
          "Node.js / Go",
          "PostgreSQL",
          "GraphQL / gRPC",
          "React Native"
        ]
      },
      "architectureSnippet": "// Multi-Tenant SaaS Core Engine\nexport async function provisionTenantWorkspace(tenantId, tier) {\n  const cluster = await ShardRouter.allocate({ region: \"global-edge\", tier });\n  await EventBus.publish(\"tenant.provisioned\", {\n    tenantId,\n    isolationLevel: \"Dedicated-Schema\",\n    apiRateLimit: \"50,000 req/min\"\n  });\n  return cluster.endpoint;\n}"
    },
    {
      "number": "03",
      "id": "cloud-devops",
      "title": "Cloud Computing & DevOps",
      "shortTitle": "Cloud & DevOps",
      "badge": "AWS Scaling & Cost FinOps",
      "priority": 3,
      "initialFocus": "AWS, cloud deployment and CI/CD",
      "color": "#0EA5E9",
      "gradient": "from-sky-500 via-blue-500 to-cyan-500",
      "image": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
      "secondaryImage": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85",
      "galleryImages": [
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80"
      ],
      "videoUrl": "https://assets.mixkit.co/videos/42648/42648-1080.mp4",
      "mediaCaption": "Explaining Cloud Infrastructure, AWS Auto-Scaling & 42% Cost Optimization Graphs",
      "modes": [
        "AWS Auto-Scaling",
        "Cost Optimization",
        "Kubernetes CI/CD"
      ],
      "summary": "Modernizing cloud topologies across AWS, Azure, and GCP with declarative Infrastructure as Code, FinOps cost optimization, and Kubernetes scaling.",
      "capabilities": [
        "AWS, Azure and GCP",
        "Cloud architecture",
        "CI/CD automation",
        "Kubernetes and Docker",
        "Infrastructure as Code",
        "Cloud migration and optimization"
      ],
      "outcomes": [
        "Up to 42% reduction in monthly AWS cloud spend via FinOps & auto-scaling",
        "Executive briefings explaining cloud infrastructure & cost optimization charts",
        "100% reproducible Terraform & Kubernetes infrastructure across AWS regions",
        "Zero-downtime blue/green & canary deployments via automated CI/CD pipelines"
      ],
      "metrics": {
        "label": "Cloud Cost & Deployment Velocity",
        "value": "-42% Cost",
        "latency": "14min Full Deploy",
        "stack": [
          "AWS / Azure / GCP",
          "Kubernetes",
          "Terraform",
          "Docker",
          "GitHub Actions"
        ]
      },
      "architectureSnippet": "# Declarative Multi-Cloud Kubernetes Cluster\nmodule \"egcs_production_eks\" {\n  source          = \"./modules/cloud-native-k8s\"\n  cluster_version = \"1.31\"\n  ha_multi_az     = true\n  auto_scaling    = { min_nodes = 6, max_nodes = 64 }\n  service_mesh    = \"istio-mtls-strict\"\n}"
    },
    {
      "number": "04",
      "id": "iot-smart-tech",
      "title": "IoT & Smart Technology",
      "shortTitle": "IoT",
      "badge": "Live Screen Telemetry",
      "priority": 5,
      "initialFocus": "Monitoring and connected systems",
      "color": "#0284C7",
      "gradient": "from-cyan-500 via-sky-500 to-teal-500",
      "image": "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=85",
      "secondaryImage": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=85",
      "galleryImages": [
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80"
      ],
      "videoUrl": "https://assets.mixkit.co/videos/42650/42650-1080.mp4",
      "mediaCaption": "Engineer Explaining Connected IoT Telemetry & Scaling Dashboards on Screen",
      "modes": [
        "Screen Telemetry",
        "Industrial IoT",
        "Connected Devices"
      ],
      "summary": "Bridging physical hardware and cloud intelligence through industrial IoT networks, real-time sensor telemetry, and smart monitoring dashboards.",
      "capabilities": [
        "IoT application development",
        "Smart monitoring systems",
        "Industrial IoT solutions",
        "Sensor integration",
        "Real-time data dashboards",
        "Connected device management"
      ],
      "outcomes": [
        "1.4M+ concurrent sensor messages ingested per second with <12ms edge sync",
        "Live command-center screen walkthroughs of connected industrial telemetry",
        "Interactive digital twins and live operational command dashboards",
        "Secure OTA firmware updates and fleet-wide connected device management"
      ],
      "metrics": {
        "label": "Concurrent Telemetry Throughput",
        "value": "1.4M msg/s",
        "latency": "<12ms Edge Sync",
        "stack": [
          "MQTT / Kafka",
          "TimescaleDB",
          "Edge AI",
          "Digital Twins",
          "WebSockets"
        ]
      },
      "architectureSnippet": "// Industrial IoT Edge-to-Cloud Stream\niotGateway.on(\"telemetry.batch\", async (payload) => {\n  const anomalies = await EdgeAnomalyDetector.evaluate(payload.metrics);\n  await TimeSeriesStore.ingest(payload.deviceId, payload.metrics);\n  if (anomalies.detected) {\n    await AlertDispatcher.triggerRealtime(payload.deviceId, anomalies);\n  }\n});"
    },
    {
      "number": "05",
      "id": "cybersecurity",
      "title": "Cybersecurity & IT Infrastructure",
      "shortTitle": "Cybersecurity",
      "badge": "Data Center & SecOps",
      "priority": 4,
      "initialFocus": "Application and cloud security",
      "color": "#0369A1",
      "gradient": "from-sky-600 via-blue-600 to-cyan-500",
      "image": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",
      "secondaryImage": "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=85",
      "galleryImages": [
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80"
      ],
      "videoUrl": "https://assets.mixkit.co/videos/23375/23375-720.mp4",
      "mediaCaption": "Engineers Auditing Enterprise Cloud Data Centers & Zero-Trust Cybersecurity",
      "modes": [
        "Cloud SecOps",
        "Data Center Audit",
        "Zero-Trust IAM"
      ],
      "summary": "Hardening enterprise applications, cloud server infrastructure, and network perimeters with proactive security assessments and automated compliance.",
      "capabilities": [
        "Security assessments",
        "Cloud security",
        "Application security",
        "Infrastructure monitoring",
        "Network security solutions",
        "Security automation"
      ],
      "outcomes": [
        "99.97% automated threat detection and real-time SecOps remediation",
        "On-site and cloud data-center infrastructure security audits by specialists",
        "Zero-trust network segmentation with strict mutual TLS (mTLS)",
        "Automated compliance readiness for SOC2 Type II, ISO 27001, and GDPR"
      ],
      "metrics": {
        "label": "Threat Detection & Remediation",
        "value": "99.97%",
        "latency": "Zero-Trust mTLS",
        "stack": [
          "Zero Trust IAM",
          "SIEM / SOAR",
          "OWASP Hardening",
          "Cloud Posture",
          "Automated DevSecOps"
        ]
      },
      "architectureSnippet": "// Automated DevSecOps Policy Enforcement\nsecurityPipeline.enforce({\n  sastScanning: \"strict-blocking\",\n  containerSigning: \"cosign-verified\",\n  runtimeProtection: \"eBPF-Kernel-Monitor\",\n  complianceStandards: [\"SOC2-Type-II\", \"ISO-27001\", \"GDPR\"]\n});"
    },
    {
      "number": "06",
      "id": "digital-transformation",
      "title": "Digital Transformation & Brand Experience",
      "shortTitle": "Digital Experience",
      "badge": "Professional Interviews",
      "priority": 6,
      "initialFocus": "Website, UI/UX and brand identity",
      "color": "#0EA5E9",
      "gradient": "from-sky-500 via-cyan-500 to-blue-500",
      "image": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85",
      "secondaryImage": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85",
      "galleryImages": [
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80"
      ],
      "videoUrl": "https://assets.mixkit.co/videos/46022/46022-720.mp4",
      "mediaCaption": "Taking Interviews of Corporate Professionals & Consulting on Digital Transformation",
      "modes": [
        "Professional Interviews",
        "Enterprise Consulting",
        "UI/UX & Brand"
      ],
      "summary": "Conducting executive stakeholder interviews, reimagining enterprise workflows, product UI/UX, and corporate brand identity systems.",
      "capabilities": [
        "Business process digitization",
        "Enterprise technology consulting",
        "UI/UX and product experience",
        "Corporate website development",
        "Brand identity systems",
        "Digital business solutions"
      ],
      "outcomes": [
        "+185% lift in user engagement and enterprise conversion velocity",
        "In-depth stakeholder & professional interviews to align digital strategy",
        "100/100 Lighthouse performance corporate websites and customer portals",
        "Complete digitization of legacy paper and manual enterprise workflows"
      ],
      "metrics": {
        "label": "User Engagement & Conversion Lift",
        "value": "+185%",
        "latency": "100/100 Lighthouse",
        "stack": [
          "Design Systems",
          "Figma Tokens",
          "React / WebGL",
          "Enterprise UX",
          "Brand Architecture"
        ]
      },
      "architectureSnippet": "// Unified Design System & Digital Experience Tokens\nexport const EGCSBrandSystem = {\n  theme: {\n    canvas: \"#FFFFFF\",\n    skySurface: \"#F0F9FF\",\n    primarySkyBlue: \"#0284C7\",\n    accentCyan: \"#06B6D4\"\n  },\n  typography: {\n    headings: \"Manrope / Inter\",\n    technical: \"JetBrains Mono\"\n  }\n};"
    }
  ],
  "mediaShowcaseItems": [
    {
      "id": "media-egcs-intro",
      "vertical": "00. Official EGCS Showcase",
      "title": "Eureka Geeks (EGCS) — Official Technology & Product Engineering Intro",
      "description": "Our featured starting showcase: combining AI & automation, SaaS product engineering, AWS cloud infrastructure, and digital transformation.",
      "videoUrl": "videos/egcs-intro.mp4",
      "posterUrl": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",
      "tag": "FEATURED STARTING VIDEO // EUREKA GEEKS",
      "stats": "6 Core Engineering Verticals"
    },
    {
      "id": "media-cloud-cost",
      "vertical": "03. Cloud Infrastructure & FinOps",
      "title": "Explaining Cloud Infrastructure & 42% Cost Optimization",
      "description": "Senior cloud architect in formal attire presenting multi-cloud budget optimization charts, AWS resource efficiency, and FinOps cost reduction in a corporate meeting room.",
      "videoUrl": "https://assets.mixkit.co/videos/42648/42648-1080.mp4",
      "posterUrl": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",
      "tag": "CLIP 01 // CLOUD INFRASTRUCTURE & COST OPTIMIZATION",
      "stats": "-42.8% AWS Cloud Spend"
    },
    {
      "id": "media-aws-scaling",
      "vertical": "03. AWS Auto-Scaling & DevOps",
      "title": "Explaining High-Availability Scaling in AWS from Live Screen",
      "description": "Principal engineer explaining elastic AWS EKS Kubernetes scaling, multi-region load balancing, and real-time telemetry dashboards on a boardroom presentation monitor.",
      "videoUrl": "https://assets.mixkit.co/videos/42650/42650-1080.mp4",
      "posterUrl": "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=85",
      "tag": "CLIP 02 // EXPLAINING SCALING IN AWS",
      "stats": "6 to 64 Auto-Scaled Nodes"
    },
    {
      "id": "media-corporate-training",
      "vertical": "01. Corporate AI & Engineering Training",
      "title": "Training Employees in Corporate Office in Formals",
      "description": "Structured corporate training lecture in a formal conference hall equipping employees with Generative AI copilots, automated testing, and cloud-native engineering practices.",
      "videoUrl": "https://assets.mixkit.co/videos/12892/12892-720.mp4",
      "posterUrl": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1400&q=85",
      "tag": "CLIP 03 // TRAINING EMPLOYEES IN CORPORATE OFFICE",
      "stats": "74% Faster Process Velocity"
    },
    {
      "id": "media-meeting-presentation",
      "vertical": "02. Product Engineering & SaaS",
      "title": "Giving Executive Presentation in Corporate Meeting Hall",
      "description": "Formal boardroom presentation walking stakeholders through SaaS MVP architecture, sprint delivery milestones, and enterprise software scalability.",
      "videoUrl": "https://assets.mixkit.co/videos/42643/42643-1080.mp4",
      "posterUrl": "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=85",
      "tag": "CLIP 04 // PRESENTATION IN MEETING HALL",
      "stats": "3.2x Faster MVP Delivery"
    },
    {
      "id": "media-interviews",
      "vertical": "06. Technical Vetting & Consulting",
      "title": "Taking Interviews of Senior Engineering Professionals",
      "description": "Corporate interview panel in business formals evaluating senior software architects and consulting with enterprise leaders on digital transformation requirements.",
      "videoUrl": "https://assets.mixkit.co/videos/46022/46022-720.mp4",
      "posterUrl": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1400&q=85",
      "tag": "CLIP 05 // TAKING INTERVIEWS OF PROFESSIONALS",
      "stats": "Top 1% Vetted Engineers"
    },
    {
      "id": "media-datacenter",
      "vertical": "05. Cloud Data Center & Cybersecurity",
      "title": "Setting Up & Hardening Cloud Data Center Infrastructure",
      "description": "Infrastructure specialists configuring high-density server racks, zero-trust network segmentation, and live cloud security posture monitoring.",
      "videoUrl": "https://assets.mixkit.co/videos/23375/23375-720.mp4",
      "posterUrl": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=85",
      "tag": "CLIP 06 // CLOUD DATA CENTER & SECOPS",
      "stats": "99.99% High-Availability SLA"
    }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  // Fix all videos to auto-play muted on load
  document.querySelectorAll('video').forEach(v => {
    v.muted = true;
    v.play().catch(() => {});
  });

  // --------------------------------------------------------------------------
  // 1. NAVBAR ACTIVE LINK & MOBILE MENU
  // --------------------------------------------------------------------------
  const header = document.querySelector('header');
  if (header) {
    const navLinks = header.querySelectorAll('nav[aria-label="Primary"] a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.forEach(l => {
          l.className = 'px-3 xl:px-3.5 py-2 rounded-full text-[13px] xl:text-[14px] font-semibold whitespace-nowrap shrink-0 transition-all duration-200 text-[#475569] hover:bg-[#EEF2FF] hover:text-[#4338CA]';
        });
        link.className = 'px-3 xl:px-3.5 py-2 rounded-full text-[13px] xl:text-[14px] font-semibold whitespace-nowrap shrink-0 transition-all duration-200 bg-[#EEF2FF] text-[#4338CA] font-bold shadow-xs';
      });
    });

    // Enquire Now button in Navbar
    const enquireBtns = header.querySelectorAll('button');
    enquireBtns.forEach(btn => {
      if (btn.textContent.includes('Enquire Now')) {
        btn.addEventListener('click', () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    });

    // Mobile Menu Toggle
    const mobileToggleBtn = header.querySelector('button[aria-label="Toggle Menu"]');
    if (mobileToggleBtn) {
      const hamburgerIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>';
      const closeIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M18 6 6 18M6 6l12 12"></path></svg>';

      let mobileNav = document.createElement('nav');
      mobileNav.className = 'mobile-drawer lg:hidden';
      mobileNav.setAttribute('aria-label', 'Mobile Navigation');
      mobileNav.innerHTML = Array.from(navLinks).map(a =>
        `<a href="${a.getAttribute('href')}" class="mobile-drawer-link"><span>${a.textContent}</span><span class="text-[#4338CA] text-xs">&rarr;</span></a>`
      ).join('') + `<a href="#contact" class="mt-2 btn-norea-primary w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap">Enquire Now &rarr;</a>`;
      header.firstElementChild.appendChild(mobileNav);

      mobileToggleBtn.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('open');
        mobileToggleBtn.innerHTML = isOpen ? closeIcon : hamburgerIcon;
        mobileToggleBtn.setAttribute('aria-expanded', String(isOpen));
      });
      mobileNav.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
          mobileNav.classList.remove('open');
          mobileToggleBtn.innerHTML = hamburgerIcon;
          mobileToggleBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  // --------------------------------------------------------------------------
  // 2. HERO VIDEO SLIDER CAROUSEL (5 Clips)
  // --------------------------------------------------------------------------
  const heroSection = document.getElementById('home');
  if (heroSection) {
    let heroIndex = 0;
    const slides = EGCS_DATA.heroVideoSlides;
    const tabGradients = [
      'from-[#F43F5E] to-[#F59E0B]',
      'from-[#4F46E5] to-[#0EA5E9]',
      'from-[#0D9488] to-[#22C55E]',
      'from-[#7C3AED] to-[#EC4899]',
      'from-[#0284C7] to-[#38BDF8]',
    ];

    const videoEl = heroSection.querySelector('video');
    const sliderFrame = heroSection.querySelector('.video-slider-frame');
    const topBadgesWrap = sliderFrame?.querySelector('.absolute.top-3\\.5.left-3\\.5');
    const captionWrap = sliderFrame?.querySelector('.absolute.inset-x-0.bottom-0');
    const playPauseBtn = sliderFrame?.querySelector('button[aria-label="Play or Pause Video"]');
    const prevBtn = sliderFrame?.querySelector('button[aria-label="Previous video clip"]');
    const nextBtn = sliderFrame?.querySelector('button[aria-label="Next video clip"]');
    const tabBtns = sliderFrame?.querySelectorAll('.grid button');

    // Quick Enquiry button in Hero
    heroSection.querySelectorAll('button').forEach(btn => {
      if (btn.textContent.includes('Quick Enquiry')) {
        btn.addEventListener('click', () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    });

    function updateHeroSlide(idx) {
      heroIndex = (idx + slides.length) % slides.length;
      const s = slides[heroIndex];
      const grad = tabGradients[heroIndex % tabGradients.length];

      if (videoEl) {
        videoEl.src = s.videoUrl;
        videoEl.poster = s.posterUrl;
        videoEl.muted = true;
        videoEl.play().catch(() => {});
      }

      if (topBadgesWrap) {
        topBadgesWrap.innerHTML = `
          <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10.5px] font-extrabold uppercase tracking-wider text-white bg-gradient-to-r ${grad} shadow-lg">
            <span class="live-dot"></span>
            <span>${s.clipLabel}</span>
          </span>
          <span class="hidden sm:inline-block px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#1E1B4B] text-[11px] font-extrabold shadow-md">
            ${s.tagPill}
          </span>
        `;
      }

      if (captionWrap) {
        captionWrap.innerHTML = `
          <span class="inline-block text-[10.5px] font-extrabold tracking-[0.14em] uppercase text-[#FCD34D]">${s.eyebrow}</span>
          <h3 class="font-display-serif font-bold text-xl sm:text-[23px] text-white mt-0.5 leading-tight">${s.title}</h3>
          <p class="text-xs text-white/90 mt-1 line-clamp-2 leading-snug">${s.subtitle}</p>
        `;
      }

      if (tabBtns) {
        tabBtns.forEach((btn, i) => {
          if (i === heroIndex) {
            btn.className = 'flex items-center gap-2.5 px-3 py-2.5 rounded-[14px] border-2 text-left transition-all border-[#F43F5E] bg-gradient-to-br from-[#FFF1F2] to-[#EEF2FF] shadow-md';
          } else {
            btn.className = 'flex items-center gap-2.5 px-3 py-2.5 rounded-[14px] border-2 text-left transition-all border-transparent bg-white hover:border-[#C7D2FE] shadow-xs';
          }
        });
      }
    }

    prevBtn?.addEventListener('click', () => updateHeroSlide(heroIndex - 1));
    nextBtn?.addEventListener('click', () => updateHeroSlide(heroIndex + 1));
    playPauseBtn?.addEventListener('click', () => {
      if (!videoEl) return;
      if (videoEl.paused) {
        videoEl.play();
      } else {
        videoEl.pause();
      }
    });
    tabBtns?.forEach((btn, i) => {
      btn.addEventListener('click', () => updateHeroSlide(i));
    });
  }

  // --------------------------------------------------------------------------
  // 3. BUSINESS PILLARS (WHAT WE DO) VIDEO / PHOTO TOGGLE & ENQUIRE
  // --------------------------------------------------------------------------
  const pillarsSection = document.getElementById('pillars');
  if (pillarsSection) {
    const articles = pillarsSection.querySelectorAll('article');
    articles.forEach((article, idx) => {
      const pillar = EGCS_DATA.businessModels[idx];
      if (!pillar) return;
      const mediaStage = article.querySelector('.aspect-\\[4\\/3\\]');
      const toggleButtons = mediaStage?.querySelectorAll('button');
      if (toggleButtons && toggleButtons.length === 2) {
        const [videoBtn, photoBtn] = toggleButtons;
        videoBtn.addEventListener('click', () => {
          const existingImg = mediaStage.querySelector('img');
          if (existingImg) {
            const v = document.createElement('video');
            v.src = pillar.video;
            v.poster = pillar.image;
            v.autoplay = true;
            v.loop = true;
            v.muted = true;
            v.playsInline = true;
            v.className = 'w-full h-full object-cover vibrant-media group-hover:scale-105 transition-transform duration-700';
            existingImg.replaceWith(v);
            v.play().catch(() => {});
          }
          videoBtn.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase transition-all bg-sky-500 text-white shadow';
          photoBtn.className = 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase transition-all text-white/80 hover:text-white';
        });

        photoBtn.addEventListener('click', () => {
          const existingVid = mediaStage.querySelector('video');
          if (existingVid) {
            const img = document.createElement('img');
            img.src = pillar.image;
            img.alt = pillar.title;
            img.className = 'w-full h-full object-cover vibrant-media group-hover:scale-105 transition-transform duration-700';
            existingVid.replaceWith(img);
          }
          photoBtn.className = 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase transition-all bg-sky-500 text-white shadow';
          videoBtn.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase transition-all text-white/80 hover:text-white';
        });
      }

      // Bottom Enquire Button
      const enquireBtn = article.querySelector('.px-6.pb-6 button');
      enquireBtn?.addEventListener('click', () => {
        selectVerticalAndScroll(pillar.title);
      });
    });
  }

  // --------------------------------------------------------------------------
  // 4. SIX PRIMARY VERTICALS (OUR SERVICES) MODAL & ENQUIRE
  // --------------------------------------------------------------------------
  const verticalsSection = document.getElementById('verticals');
  let modalOverlay = document.createElement('div');
  modalOverlay.className = 'fixed inset-0 z-50 hidden items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs';
  document.body.appendChild(modalOverlay);

  function openVerticalModal(vertical) {
    modalOverlay.innerHTML = `
      <div class="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-[28px] shadow-2xl" id="modalBox">
        <div class="norea-rainbow-bar"></div>
        <button type="button" id="closeModalTop" class="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] flex items-center justify-center shadow text-xl font-bold">&times;</button>
        <div class="relative aspect-[16/9] w-full bg-[#1E1B4B] overflow-hidden">
          <video src="${vertical.videoUrl}" poster="${vertical.image}" autoplay loop muted playsinline controls class="w-full h-full object-cover vibrant-media"></video>
        </div>
        <div class="p-6 sm:p-8 space-y-6">
          <div>
            <span class="inline-block px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4338CA] text-xs font-extrabold uppercase">
              PRIORITY #${vertical.priority} • ${vertical.initialFocus}
            </span>
            <h3 class="font-display-serif font-bold text-3xl sm:text-4xl text-[#1E1B4B] mt-2">
              ${vertical.number}. ${vertical.title}
            </h3>
            <p class="text-[#475569] text-base mt-2 leading-relaxed">${vertical.summary}</p>
          </div>
          <div class="grid sm:grid-cols-3 gap-4">
            ${vertical.galleryImages.map((img, i) => `
              <div class="rounded-2xl overflow-hidden border border-[#E0E7FF] shadow-sm h-40">
                <img src="${img}" alt="${vertical.title} ${i + 1}" class="w-full h-full object-cover vibrant-media" />
              </div>
            `).join('')}
          </div>
          <div class="grid sm:grid-cols-2 gap-5">
            <div class="p-5 rounded-2xl bg-[#EEF2FF]/60 border border-[#C7D2FE]">
              <h4 class="font-display-serif font-bold text-xl text-[#1E1B4B] mb-2.5">Core Capabilities</h4>
              <ul class="space-y-2 text-sm text-[#334155]">
                ${vertical.capabilities.map(c => `<li class="flex items-center gap-2"><span class="text-[#10B981] font-extrabold">✓</span><span>${c}</span></li>`).join('')}
              </ul>
            </div>
            <div class="p-5 rounded-2xl bg-[#FFF1F2]/60 border border-[#FECDD3]">
              <h4 class="font-display-serif font-bold text-xl text-[#1E1B4B] mb-2.5">Enterprise Outcomes</h4>
              <ul class="space-y-2 text-sm text-[#334155]">
                ${vertical.outcomes.map(o => `<li class="flex items-start gap-2"><span class="text-[#10B981] font-extrabold">✓</span><span>${o}</span></li>`).join('')}
              </ul>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" id="closeModalBottom" class="px-5 py-3 rounded-xl font-bold text-sm text-[#475569] hover:bg-[#EEF2FF]">Close</button>
            <button type="button" id="modalEnquireBtn" class="btn-norea-primary px-7 py-3 rounded-xl font-bold text-sm flex items-center gap-2">
              <span>Enquire About ${vertical.shortTitle} &rarr;</span>
            </button>
          </div>
        </div>
      </div>
    `;
    modalOverlay.classList.remove('hidden');
    modalOverlay.classList.add('flex');
    const vid = modalOverlay.querySelector('video');
    if (vid) {
      vid.muted = true;
      vid.play().catch(() => {});
    }

    const closeModal = () => {
      modalOverlay.classList.add('hidden');
      modalOverlay.classList.remove('flex');
      modalOverlay.innerHTML = '';
    };

    modalOverlay.querySelector('#closeModalTop')?.addEventListener('click', closeModal);
    modalOverlay.querySelector('#closeModalBottom')?.addEventListener('click', closeModal);
    modalOverlay.querySelector('#modalEnquireBtn')?.addEventListener('click', () => {
      closeModal();
      selectVerticalAndScroll(vertical.title);
    });
    modalOverlay.querySelector('#modalBox')?.addEventListener('click', e => e.stopPropagation());
  }

  modalOverlay.addEventListener('click', () => {
    modalOverlay.classList.add('hidden');
    modalOverlay.classList.remove('flex');
    modalOverlay.innerHTML = '';
  });

  if (verticalsSection) {
    const articles = verticalsSection.querySelectorAll('article');
    articles.forEach((article, idx) => {
      const vertical = EGCS_DATA.primaryVerticals[idx];
      if (!vertical) return;
      const mediaStage = article.querySelector('.aspect-\\[4\\/3\\]');
      mediaStage?.addEventListener('click', () => openVerticalModal(vertical));

      const btns = article.querySelectorAll('.px-6.pb-6 button');
      if (btns.length === 2) {
        btns[0].addEventListener('click', () => openVerticalModal(vertical));
        btns[1].addEventListener('click', () => selectVerticalAndScroll(vertical.title));
      }
    });
  }

  // --------------------------------------------------------------------------
  // 5. MEDIA SHOWCASE (VIDEOS & WORK) CINEMA THEATER
  // --------------------------------------------------------------------------
  const mediaSection = document.getElementById('media-showcase');
  if (mediaSection) {
    let mediaIdx = 0;
    const items = EGCS_DATA.mediaShowcaseItems;
    const pillGrads = [
      'from-[#F43F5E] to-[#F59E0B]',
      'from-[#4F46E5] to-[#0EA5E9]',
      'from-[#0D9488] to-[#22C55E]',
      'from-[#7C3AED] to-[#EC4899]',
      'from-[#F59E0B] to-[#F97316]',
      'from-[#0284C7] to-[#38BDF8]',
    ];

    const sliderFrame = mediaSection.querySelector('.video-slider-frame');
    const videoEl = sliderFrame?.querySelector('video');
    const topBadges = sliderFrame?.querySelector('.absolute.top-4.left-4.right-4');
    const bottomCaption = sliderFrame?.querySelector('.absolute.inset-x-0.bottom-0');
    const prevBtn = sliderFrame?.querySelector('button[aria-label="Previous vertical video"]');
    const nextBtn = sliderFrame?.querySelector('button[aria-label="Next vertical video"]');
    const tabBtns = sliderFrame?.querySelectorAll('.grid button');

    function updateMediaTheater(idx) {
      mediaIdx = (idx + items.length) % items.length;
      const item = items[mediaIdx];
      const grad = pillGrads[mediaIdx % pillGrads.length];

      if (videoEl) {
        videoEl.src = item.videoUrl;
        videoEl.poster = item.posterUrl;
        videoEl.muted = true;
        videoEl.play().catch(() => {});
      }

      if (topBadges) {
        topBadges.innerHTML = `
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r ${grad} text-white text-xs font-extrabold uppercase tracking-wider shadow-xl">
            <span class="live-dot"></span>
            <span>${item.tag}</span>
          </span>
          <span class="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#1E1B4B] text-xs font-extrabold shadow-lg">
            ${item.stats}
          </span>
        `;
      }

      if (bottomCaption) {
        const titleEl = bottomCaption.querySelector('h3');
        const eyeEl = bottomCaption.querySelector('span');
        const descEl = bottomCaption.querySelector('p');
        if (eyeEl) eyeEl.textContent = '✦ ' + item.vertical;
        if (titleEl) titleEl.textContent = item.title;
        if (descEl) descEl.textContent = item.description;
      }

      tabBtns?.forEach((btn, i) => {
        if (i === mediaIdx) {
          btn.className = 'flex items-center gap-2 p-2.5 rounded-[14px] border-2 text-left transition-all border-[#F43F5E] bg-gradient-to-br from-[#FFF1F2] to-[#EEF2FF] shadow-md';
        } else {
          btn.className = 'flex items-center gap-2 p-2.5 rounded-[14px] border-2 text-left transition-all border-transparent bg-white hover:border-[#C7D2FE]';
        }
      });
    }

    prevBtn?.addEventListener('click', () => updateMediaTheater(mediaIdx - 1));
    nextBtn?.addEventListener('click', () => updateMediaTheater(mediaIdx + 1));
    tabBtns?.forEach((btn, i) => {
      btn.addEventListener('click', () => updateMediaTheater(i));
    });

    const enquireBtn = bottomCaption?.querySelector('button');
    enquireBtn?.addEventListener('click', () => {
      selectVerticalAndScroll(items[mediaIdx].vertical);
    });
  }

  // --------------------------------------------------------------------------
  // 6. PRIORITY MATRIX & ARCHITECTURE INTERACTIVITY (MOBILE + DESKTOP)
  // --------------------------------------------------------------------------
  const prioritySection = document.getElementById('priority');
  if (prioritySection) {
    prioritySection.querySelectorAll('article, tbody tr button').forEach(el => {
      el.addEventListener('click', () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  const archSection = document.getElementById('architecture');
  if (archSection) {
    const layersData = [
      {
        tag: 'LAYER 01 // CONNECTED SYSTEMS & CLIENT INTERFACES',
        title: 'Edge IoT, Enterprise Portals & SaaS Interfaces',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
        description: 'High-frequency sensor networks, mobile applications, and React/Next.js SaaS workspaces connected through low-latency WebSockets, MQTT brokers, and global CDN edge nodes.',
        specs: [
          'Industrial IoT Sensor Gateways (MQTT / Modbus / OPC-UA)',
          'Multi-Tenant SaaS Web & Mobile Applications',
          'Real-Time Telemetry Dashboards & Digital Twins',
          'Sub-15ms Edge Caching & TLS 1.3 Termination'
        ],
        metrics: ['1.4M msg/sec', '99.995%', 'Zero-Trust Edge']
      },
      {
        tag: 'LAYER 02 // AI & PRODUCT ENGINEERING CORE',
        title: 'Autonomous AI Agents, Microservices & API Mesh',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
        description: 'Our core product engineering layer combines containerized microservices (Node.js, Go, Python) with multi-agent LLM orchestration, RAG pipelines, and event-driven Kafka streams.',
        specs: [
          'Autonomous AI Copilots & Multi-Agent RAG Workflows',
          'Domain-Driven Microservices with gRPC & GraphQL Federation',
          'High-Throughput Event Streaming & Business Process Automation',
          'Automated DevSecOps, SAST/DAST & RBAC Policy Guardrails'
        ],
        metrics: ['38ms AI Inference', '99.99% SLA', 'SOC2 / ISO27001']
      },
      {
        tag: 'LAYER 03 // CLOUD, DEVOPS & CYBERSECURITY FOUNDATION',
        title: 'Multi-Cloud Kubernetes, Terraform IaC & Data Lakehouse',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
        description: 'Declarative cloud infrastructure across AWS, Azure, and GCP powered by Kubernetes auto-scaling, vector databases, time-series telemetry stores, and continuous security monitoring.',
        specs: [
          'AWS, Azure & GCP Multi-Region Kubernetes (EKS / AKS / GKE)',
          '100% Terraform Infrastructure-as-Code & GitOps CI/CD Pipelines',
          'PostgreSQL, Vector Databases & TimescaleDB IoT Storage',
          'Continuous Cloud Security Posture & eBPF Runtime Protection'
        ],
        metrics: ['48 Deploys / Day', 'Multi-AZ HA', 'Strict mTLS Mesh']
      }
    ];

    const leftCol = archSection.querySelector('.lg\\:col-span-7');
    const rightCol = archSection.querySelector('.lg\\:col-span-5');
    const layerCards = leftCol?.querySelectorAll('.cursor-pointer.p-5');

    layerCards?.forEach((card, idx) => {
      card.addEventListener('click', () => {
        const d = layersData[idx];
        if (!d || !rightCol) return;

        layerCards.forEach((c, i) => {
          c.className = i === idx
            ? 'cursor-pointer p-5 rounded-2xl border-2 transition-all bg-white border-sky-500 shadow-lg shadow-sky-500/15'
            : 'cursor-pointer p-5 rounded-2xl border-2 transition-all bg-white/80 border-sky-200 hover:border-sky-400';
        });

        const imgEl = rightCol.querySelector('img');
        const tagEl = rightCol.querySelector('.relative.h-44 span');
        const titleEl = rightCol.querySelector('h3');
        const descEl = rightCol.querySelector('p');
        const specEls = rightCol.querySelectorAll('.space-y-2\\.5 .flex.items-start span');
        const metricEls = rightCol.querySelectorAll('.grid-cols-3 .font-extrabold');

        if (imgEl) { imgEl.src = d.image; imgEl.alt = d.title; }
        if (tagEl) tagEl.textContent = d.tag;
        if (titleEl) titleEl.textContent = d.title;
        if (descEl) descEl.textContent = d.description;
        specEls.forEach((el, sIdx) => { if (d.specs[sIdx]) el.textContent = d.specs[sIdx]; });
        metricEls.forEach((el, mIdx) => { if (d.metrics[mIdx]) el.textContent = d.metrics[mIdx]; });
      });
    });
  }

  // --------------------------------------------------------------------------
  // 7. CONTACT FORM SUBMISSION
  // --------------------------------------------------------------------------
  const contactSection = document.getElementById('contact');
  function selectVerticalAndScroll(verticalTitle) {
    const selectEl = contactSection?.querySelector('select');
    if (selectEl && verticalTitle) {
      Array.from(selectEl.options).forEach(opt => {
        if (opt.value.toLowerCase().includes(verticalTitle.toLowerCase()) || verticalTitle.toLowerCase().includes(opt.value.toLowerCase())) {
          selectEl.value = opt.value;
        }
      });
    }
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  }

  const form = contactSection?.querySelector('form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('input[type="text"]');
      const selectInput = form.querySelector('select');
      const partnerName = nameInput?.value || 'Partner';
      const verticalName = selectInput?.value || 'Artificial Intelligence & Automation';

      const formParent = form.parentElement;
      const formBackup = form.outerHTML;

      formParent.innerHTML = `
        <div class="norea-rainbow-bar absolute top-0 left-0 right-0"></div>
        <div class="py-10 text-center space-y-4">
          <div class="w-16 h-16 rounded-full bg-[#D1FAE5] text-[#059669] flex items-center justify-center mx-auto text-3xl font-extrabold">✓</div>
          <h3 class="font-display-serif font-bold text-3xl text-[#1E1B4B]">Thank You! Enquiry Received</h3>
          <p class="text-[#475569] text-sm max-w-md mx-auto">
            Thank you, <span class="text-[#4338CA] font-bold">${partnerName}</span>. Our principal solutions architect for <span class="text-[#1E1B4B] font-bold">${verticalName}</span> has received your project brief.
          </p>
          <button type="button" id="resetEnquiryBtn" class="mt-4 px-6 py-2.5 rounded-xl font-bold text-xs bg-[#EEF2FF] text-[#4338CA] hover:bg-[#E0E7FF]">
            Submit Another Enquiry
          </button>
        </div>
      `;

      formParent.querySelector('#resetEnquiryBtn')?.addEventListener('click', () => {
        window.location.reload();
      });
    });
  }
});
