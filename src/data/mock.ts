import { Project, TimelineItem, Solution, CaseStudy, Partner } from '../types/cms';

export const mockProjects: Project[] = [
  {
    id: "p0",
    name: "简历重构与跨行求职",
    logo: "UserSearch",
    imageUrl: "http://files.bitqai.com/website/proj-careerai-Logo.png",
    description: "基于真实招聘逻辑，帮助用户完成简历重构、跨行业转型包装与高通过率求职策略设计。",
    publishDate: "2026.05",
    trialUrl: "https://career.bitqai.com",
    detailVideoUrl: "http://files.bitqai.com/website/career-ai.mp4",
    detailImages: [
      "http://files.bitqai.com/website/proj-careerai-FrontCover.png",
      "http://files.bitqai.com/website/proj-careerai-Content.png",
      "http://files.bitqai.com/website/proj-careerai-Content6.png",
      "http://files.bitqai.com/website/proj-careerai-Content7.png",
      "http://files.bitqai.com/website/proj-careerai-Content1.png",
      "http://files.bitqai.com/website/proj-careerai-Content2.png",
      "http://files.bitqai.com/website/proj-careerai-Content3.png",
      "http://files.bitqai.com/website/proj-careerai-Content4.png",
      "http://files.bitqai.com/website/proj-careerai-Content5.png",
    ],
    tags: ["简历重构", "跨行业转型"]
  },
  {
    id: "p1",
    name: "PetCare AI 宠物问诊",
    logo: "HeartPulse",
    imageUrl: "http://files.bitqai.com/website/proj-petcarai-FrontCover.png",
    description: "提供 24 小时智能兽医服务，三步完成症状判断与风险评估。",
    publishDate: "2025.11",
    trialUrl: "https://pet.bitqai.com",
    detailVideoUrl: "http://files.bitqai.com/website/petcare-ai.mp4",
    detailImages: [
      "http://files.bitqai.com/website/proj-petcarai-Content6.png",
      "http://files.bitqai.com/website/proj-petcarai-Content7.png",
      "http://files.bitqai.com/website/proj-petcarai-Content1.png",
      "http://files.bitqai.com/website/proj-petcarai-Content2.png",
      "http://files.bitqai.com/website/proj-petcarai-Content3.png",
      "http://files.bitqai.com/website/proj-petcarai-Content4.png",
      "http://files.bitqai.com/website/proj-petcarai-Content5.png",
    ],
    tags: ["风险评估", "宠物医疗"]
  },
  {
    id: "p2",
    name: "EduCare AI 留学规划顾问",
    logo: "GraduationCap",
    imageUrl: "http://files.bitqai.com/website/proj-educareai-FrontCover.png",
    description: "基于学生背景自动生成留学方案与院校组合建议。",
    publishDate: "2026.4",
    trialUrl: "https://edu.bitqai.com",
    detailVideoUrl: "http://files.bitqai.com/website/educare-ai.mp4",
    detailImages: [
      "http://files.bitqai.com/website/proj-educareai-Content.png",
      "http://files.bitqai.com/website/proj-educareai-Content1.png",
      "http://files.bitqai.com/website/proj-educareai-Content3.png",
      "http://files.bitqai.com/website/proj-educareai-Content4.png",
    ],
    tags: ["留学规划", "智能推荐"]
  },
  {
    id: "p3",
    name: "RPA微信智能业务机器人",
    logo: "Bot",
    imageUrl: "http://files.bitqai.com/website/proj-RPA-FrontCover.jpg",
    description: "通过微信指令驱动RPA自动执行业务流程闭环。",
    publishDate: "2026.3",
    detailVideoUrl: "",
    detailImages: [
      "http://files.bitqai.com/website/proj-RPA-Content.png",
    ],
    tags: ["流程自动化", "RPA机器人"]
  },
  {
    id: "p4",
    name: "AI巡店智能审核助手",
    logo: "Camera",
    imageUrl: "http://files.bitqai.com/website/proj-openclawRobot-FrontCover.jpg",
    description: "基于AI视觉实现巡店数据自动审核与标准化处理。",
    publishDate: "2026.2",
    trialUrl: "http://files.bitqai.com/website/proj-openclawRobot-FrontCover2.jpg",
    detailVideoUrl: "",
    tags: ["视觉识别与OCR", "自动审核"]
  },
  {
    id: "p5",
    name: "工业视觉上位机通用平台",
    logo: "Cpu",
    imageUrl: "http://files.bitqai.com/website/proj-visionMaster-FrontCover.jpg",
    description: "支持多视觉方案加载的工业上位机通用平台。",
    publishDate: "2026.1",
    tags: ["工业视觉", "VisionMaster"],
    detailImages: [
      "http://files.bitqai.com/website/proj-VisionMaster-1.jpg",
      "http://files.bitqai.com/website/proj-VisionMaster-2.png",
      "http://files.bitqai.com/website/proj-VisionMaster-3.png",
    ],
  },
  {
    id: "p6",
    name: "策雄宠物门店 SaaS 系统",
    logo: "Store",
    imageUrl: "http://files.bitqai.com/website/proj-cexiong-FrontCover.png",
    description: "覆盖宠物门店全业务的SaaS数字化管理系统。",
    publishDate: "2024.11",
    tags: ["门店管理", "SaaS系统"],
    trialUrl: "https://petpospal.com",
    detailImages: [
      "http://files.bitqai.com/website/proj-petpospal-4.png",
      "http://files.bitqai.com/website/proj-petpospal-3.png",
      "http://files.bitqai.com/website/proj-petpospal-2.png",
      "http://files.bitqai.com/website/proj-petpospal-1.png",
    ],
  },
  {
    id: "p7",   
    name: "友阳宠医-宠物医疗平台",
    logo: "Stethoscope",
    imageUrl: "http://files.bitqai.com/website/proj-youyangpet-FrontCover.jpg",
    description: "连接兽医与用户的一站式在线宠物医疗平台。",
    publishDate: "2023.12",
    tags: ["在线问诊", "宠物医疗"],
    trialUrl: "http://files.bitqai.com/website/proj-youyangpet-QRcode.jpg",
    detailImages: [
      "http://files.bitqai.com/website/proj-youyangpet-4.jpg",
      "http://files.bitqai.com/website/proj-youyangpet-3.jpg",
      "http://files.bitqai.com/website/proj-youyangpet-1.jpg",
      "http://files.bitqai.com/website/proj-youyangpet-QRcode.jpg",
    ],
  },
  {
    id: "p8",
    name: "Elfin-6轴协作机器人预研",
    logo: "Cpu",
    imageUrl: "http://files.bitqai.com/website/proj-elfin-FrontCover.png",
    description: "6轴协作机器人视觉与控制系统研发项目。",
    publishDate: "2022.6",
    tags: ["机械视觉", "AGV控制"],
    detailImages: [
      "http://files.bitqai.com/website/proj-elfin-4.png",
      "http://files.bitqai.com/website/proj-elfin-3.png",
      "http://files.bitqai.com/website/proj-elfin-2.png",
      "http://files.bitqai.com/website/proj-elfin-1.png",
    ],
  },
  {
    id: "p9",
    name: "乳腺超声智能诊断系统",
    logo: "Activity",
    imageUrl: "http://files.bitqai.com/website/proj-ultrasound-FrontCover.jpg",
    description: "基于AI的医学影像分析与病灶识别系统。",
    publishDate: "2020.10",
    tags: ["医学影像", "AI诊断"],
    detailImages: [
      "http://files.bitqai.com/website/proj-ultrasound-1.jpg",
      "http://files.bitqai.com/website/proj-ultrasound-2.png",
      "http://files.bitqai.com/website/proj-ultrasound-3.jpg",
      "http://files.bitqai.com/website/proj-ultrasound-4.png",
    ],
  }
];

export const mockTimeline: TimelineItem[] = [
  {
    id: "t1",
    projectId: "p9",
    logo: "Code2",
    date: "2020.10",
    description: "国内首款基于神经网络架构搜索算法（NAS）的 AI 医学影像分析系统，旨在对超声视频进行病灶检测与良恶性识别。"
  },
  {
    id: "t2",
    projectId: "p8",
    logo: "ShieldCheck",
    date: "2022.6",
    description: "Elfin 系列 6 轴协作机器人的视觉算法与后端集成项目开发工作，项目目标为实现 AGV 自主导航与机器人协作的智能化升级。"
  },
  {
    id: "t3",
    projectId: "p7",
    logo: "Cloud",
    date: "2023.12",
    description: "Introduced our flagship Nexus Cloud Platform for automated DevSecOps."
  },
  {
    id: "t4",
    projectId: "p6",
    logo: "Smartphone",
    date: "2024.11",
    description: "Established a dedicated mobile division focusing on cross-platform frameworks."
  },
  {
    id: "t5",
    projectId: "p1",
    logo: "Brain",
    date: "2025.6",
    description: "Integrated custom LLMs and machine learning into our data analytics offerings."
  },
  {
    id: "t5",
    projectId: "p5",
    logo: "Brain",
    date: "2026.1",
    description: "Integrated custom LLMs and machine learning into our data analytics offerings."
  },
  {
    id: "t5",
    projectId: "p4",
    logo: "Brain",
    date: "2026.2",
    description: "Integrated custom LLMs and machine learning into our data analytics offerings."
  },
  {
    id: "t5",
    projectId: "p3",
    logo: "Brain",
    date: "2026.3",
    description: "Integrated custom LLMs and machine learning into our data analytics offerings."
  },
  {
    id: "t5",
    projectId: "p2",
    logo: "Brain",
    date: "2026.4",
    description: "Integrated custom LLMs and machine learning into our data analytics offerings."
  },
   {
    id: "t5",
    projectId: "p0",
    logo: "Brain",
    date: "2026.5",
    description: "Integrated custom LLMs and machine learning into our data analytics offerings."
  }
  
];

export const mockSolutions: Solution[] = [
  {
    id: "s1",
    title: "Legacy System Modernization",
    problem: "Outdated monolithic applications causing slow release cycles and high maintenance costs.",
    description: "We refactor legacy codebases into scalable microservices architectures deployed to the cloud.",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop",
    features: ["Microservices Migration", "Automated CI/CD Pipelines", "Containerization"],
    relatedProjectIds: ["p1", "p6"]
  },
  {
    id: "s2",
    title: "AI-Powered Data Analytics",
    problem: "Organizations struggle to extract actionable insights from vast amounts of unstructured data.",
    description: "Custom-trained machine learning models providing predictive insights and real-time dashboards.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    features: ["Predictive Modeling", "Custom Dashboards", "Data Pipeline Architecture"],
    relatedProjectIds: ["p4"]
  },
  {
    id: "s3",
    title: "Custom FinTech Portals",
    problem: "Generic payment solutions lack the security and custom workflows needed for specialized brokers.",
    description: "Highly secure, compliant, and bespoke financial portals with real-time settlement APIs.",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
    features: ["PCI-DSS Compliance", "Real-time Processing", "Secure Identity Verification"],
    relatedProjectIds: ["p2"]
  }
];

export const mockCaseStudies: CaseStudy[] = [
  {
    id: "c1",
    clientName: "Global Auto Brands",
    logo: "Car",
    imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop",
    industry: "Manufacturing",
    problem: "Legacy supply chain visibility caused 15-day delays in parts distribution.",
    solution: "Developed a custom web portal and mobile app for tracking shipments with real-time API sync.",
    resultMetrics: [
      { label: "Deployment Speed", value: "300%", isUp: true },
      { label: "Infrastructure Cost", value: "45%", isUp: false }
    ]
  },
  {
    id: "c2",
    clientName: "Mega Retail Group",
    logo: "Store",
    imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop",
    industry: "Retail & FMCG",
    problem: "Inability to handle peak traffic during annual global sales events due to monolithic systems.",
    solution: "Re-architected backend to use serverless cloud functions and edge caching.",
    resultMetrics: [
      { label: "System Uptime", value: "99.99%", isUp: true },
      { label: "Downtime Incidents", value: "100%", isUp: false }
    ]
  },
  {
    id: "c3",
    clientName: "Southeast Asia Pay",
    logo: "ShieldCheck",
    imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=800&auto=format&fit=crop",
    industry: "Financial Services",
    problem: "High failure rates in cross-border transactions and slow settlement times in their app.",
    solution: "Rewrote their transaction core in Go and deployed distributed message queues.",
    resultMetrics: [
      { label: "Processing Speed", value: "500%", isUp: true },
      { label: "Timeout Errors", value: "95%", isUp: false }
    ]
  }
];

export const mockPartners: Partner[] = [
  { id: "partner-1", name: "AWS", logo: "Cloud" },
  { id: "partner-2", name: "Google Cloud", logo: "Globe" },
  { id: "partner-3", name: "Microsoft Azure", logo: "Server" },
  { id: "partner-4", name: "Vercel", logo: "Code2" },
  { id: "partner-5", name: "Stripe", logo: "CreditCard" },
  { id: "partner-6", name: "MongoDB", logo: "Database" },
  { id: "partner-7", name: "Docker", logo: "Box" },
  { id: "partner-8", name: "GitHub", logo: "Github" },
  { id: "partner-9", name: "Alibaba", logo: "Alibaba" },
  { id: "partner-10", name: "VisionMaster", logo: "VisionMaster" },
  { id: "partner-11", name: "Gemini", logo: "Gemini" },
  { id: "partner-12", name: "ChatGPT", logo: "ChatGPT" },
  { id: "partner-13", name: "Tencent", logo: "Tencent" },
  { id: "partner-14", name: "Claude", logo: "Claude" },
  { id: "partner-15", name: "Openclaw", logo: "Openclaw" },
  { id: "partner-16", name: "Vue", logo: "Vue" },
  { id: "partner-17", name: "Uni-app", logo: "Uni-app" },
  { id: "partner-18", name: "Flutter", logo: "Flutter" },
  { id: "partner-19", name: "Python", logo: "Python" },
  { id: "partner-20", name: "C++", logo: "C++" },
  { id: "partner-21", name: "PHP", logo: "PHP" },
  { id: "partner-22", name: "Navicat", logo: "Navicat" },
  { id: "partner-23", name: "Apifox", logo: "Apifox" },
  { id: "partner-24", name: "OpenCV", logo: "OpenCV" },
  { id: "partner-25", name: "Hikvision", logo: "Hikvision" },
  { id: "partner-26", name: "Payload", logo: "Payload" }, 
  { id: "partner-27", name: "Redis", logo: "Redis" },
  { id: "partner-28", name: "Cursor", logo: "Cursor" },
  { id: "partner-29", name: "Kubernetes", logo: "Kubernetes" },
  { id: "partner-30", name: "TypeScript", logo: "TypeScript" },
  { id: "partner-31", name: "React", logo: "React" },
  { id: "partner-32", name: "Next.js", logo: "Next.js" },
  { id: "partner-33", name: "MySQL", logo: "MySQL" },
  { id: "partner-34", name: "PostgreSQL", logo: "PostgreSQL" },
  { id: "partner-35", name: "Tailwind CSS", logo: "Tailwind CSS" },
  { id: "partner-36", name: "RPA", logo: "RPA" },
  { id: "partner-37", name: "Visual Studio Code", logo: "Visual Studio Code" },
  { id: "partner-38", name: "JavaScript", logo: "JavaScript" },
  { id: "partner-39", name: "Qt", logo: "Qt" },
  { id: "partner-40", name: "Google", logo: "Google" },
  { id: "partner-41", name: "Ubuntu", logo: "Ubuntu" },
  { id: "partner-42", name: "Linux", logo: "Linux" },
];

export const mockProcessSteps = [
  {
    id: "step-1",
    icon: "ClipboardList",
    title: "需求沟通与分析",
    titleZh: "目标梳理 / 方案确认",
    description: "深入了解业务目标与核心场景，明确项目范围、功能优先级、技术方案和阶段性目标。",
  },
  {
    id: "step-2",
    icon: "PenTool",
    title: "原型与UI设计",
    titleZh: "信息架构 / 交互规划",
    description: "输出信息架构、低保真原型与高保真视觉稿，统一交互规范，确保体验清晰易用。",
  },
  {
    id: "step-3",
    icon: "Code",
    title: "开发实现与系统集成",
    titleZh: "功能实现 / 联调集成",
    description: "按迭代计划进行前后端开发，完成接口联调、第三方服务接入与核心业务流程落地。",
  },
  {
    id: "step-4",
    icon: "SearchCheck",
    title: "测试验收与优化",
    titleZh: "质量验证 / 细节优化",
    description: "开展功能测试、兼容性测试、性能测试与用户验收测试，修复问题并持续优化细节。",
  },
  {
    id: "step-5",
    icon: "Rocket",
    title: "部署上线与交付",
    titleZh: "环境发布 / 文档交接",
    description: "完成生产环境部署、数据迁移与灰度发布，提供完整交付文档与操作说明。",
  },
  {
    id: "step-6",
    icon: "Wrench",
    title: "运维支持与迭代",
    titleZh: "运行保障 / 持续迭代",
    description: "提供持续运维、性能监控、安全更新和功能迭代，保障系统稳定运行并长期演进。",
  }
];

export const mockAboutStrengths = [
  {
    id: "strength-1",
    icon: "Code2",
    title: "定制化软件工程",
    description: "围绕业务场景进行架构设计与工程实现，交付高性能、高可用、可持续演进的定制化系统。",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "strength-2",
    icon: "CloudCog",
    title: "AI 应用与智能化落地",
    description: "结合大模型与业务数据构建智能能力，覆盖问答助手、流程自动化、知识库检索与场景化 AI 集成。",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "strength-3",
    icon: "Smartphone",
    title: "移动端与产品体验",
    description: "打造跨平台应用与一致化交互体验，从用户路径到视觉细节全面提升产品可用性与转化效率。",
    imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop"
  }
];

export const mockContactInfo = {
  email: "support@bitqai.com",
  phone: "15323411996",
  address: "Hangzhoui, China",
  wechat: "BitQAI"
};

export const mockSocialLinks = [
  {
    id: "social-douyin",
    name: "抖音",
    url: "#",
    icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" class=\"w-4 h-4\"><path d=\"M19.589 6.686a4.793 4.793 0 0 1-3.97-1.53m0 0a4.578 4.578 0 0 1-1.168-3.146V2h-3.32v12.635a2.532 2.532 0 1 1-2.532-2.532c.16 0 .316.015.467.043v-3.41a5.862 5.862 0 1 0 5.385 5.862V8.672a8.033 8.033 0 0 0 5.138 1.83V7.1a4.935 4.935 0 0 1-.004-.3V6.686z\"/></svg>",
    hoverColor: "#000000",
    // qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=douyin"
  },
  {
    id: "social-xiaohongshu",
    name: "小红书",
    url: "#",
    icon: "<svg t=\"1777353404618\" class=\"icon w-5 h-5\" viewBox=\"0 0 1024 1024\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" p-id=\"2986\"><path d=\"M996.152 56.513c-7.986-10.852-17.61-20.885-28.871-28.87C944.143 10.442 916.09 0 885.377 0H138.419c-30.715 0-59.176 10.443-82.314 27.642-10.852 7.986-20.885 17.61-28.87 28.87C10.444 79.448 0.001 107.703 0.001 138.623v746.957c0 30.715 10.442 59.176 27.641 81.905 7.986 10.852 17.61 20.885 28.871 28.87 23.138 17.2 51.19 27.643 81.904 27.643h746.959c30.714 0 59.175-10.443 81.904-27.642 10.852-7.986 20.885-17.61 28.87-28.87 17.2-23.139 27.643-51.19 27.643-81.905V138.622c0-30.92-10.852-59.175-27.642-82.11z m-629.633 410.54c16.38-36.241 34.81-71.87 52.213-107.497h59.995c-14.743 29.28-31.124 57.947-41.566 85.794 24.366-1.433 46.48-2.662 72.484-4.095-13.923 27.847-26.209 52.623-38.494 77.398-1.639 3.276-3.277 6.757-4.915 10.033-12.9 25.8-12.9 26.004 15.767 26.62 3.071 0 5.938 0.41 11.466 1.022-7.985 15.767-15.152 30.1-22.728 44.228-1.229 2.253-4.71 4.915-6.962 4.915-21.09 0-42.385 0.614-63.475-1.639-15.152-1.638-21.09-13.309-15.152-27.642 7.166-17.814 15.766-35.219 23.752-52.828 2.662-6.143 5.528-12.08 9.42-21.09-11.673 0-20.272 0.206-28.872 0-24.776-1.023-33.17-12.285-22.933-35.218zM76.171 658.299c-12.695-22.114-24.16-42.59-35.832-63.065 0-2.458 22.933-72.485 17.814-151.726h63.065s2.253 148.45-45.047 214.791z m147.222-7.985c0.614 37.061-24.98 37.061-24.98 37.061H162.17l-38.085-50.37h39.928v-277.45h59.994c0 90.915-0.204 199.846-0.614 290.76z m87.227 4.71c-28.666-25.186-44.227-100.333-43.818-211.925h59.175c-4.504 58.765 14.538 137.187 14.538 137.187s-17.404 38.495-29.895 74.737z m129.817 26.004c-1.638 3.071-6.757 5.938-10.443 6.142-27.847 0.41-55.9 0.205-87.842 0.205 12.081-24.16 22.114-43.818 30.92-61.018h95.621c-10.647 20.885-19.042 38.085-28.256 54.67z m244.481 6.552h-215.2c10.442-20.68 29.075-57.537 29.075-57.537h61.428V441.87h-38.29v-58.766h138.622v57.947h-37.88v189.196h62.245v57.333z m284.615-43.409c0 43.409-42.385 42.18-42.385 42.18h-55.285l-23.138-49.756 59.995 0.205s0.614-45.047 0-60.609c-0.41-13.105-7.576-21.5-20.886-21.704-26.618-0.615-53.442-0.205-82.722-0.205v132.274h-59.38V555.1h-59.995v-61.222h58.356v-51.804h-38.7v-57.947h39.315v-24.571h59.994l0.41 24.57h47.708s44.024-1.023 44.228 41.77c0.205 12.697 0.41 54.263 0.41 68.187 50.575-0.205 72.075 10.033 72.075 45.25V644.17z m-25.39-200.46H912.2v-30.507c0-11.057 5.528-21.295 14.947-27.233 10.647-6.757 25.39-11.057 39.314 2.252 0.614 0.41 1.024 1.024 1.433 1.638 19.247 20.27 4.095 53.852-23.752 53.852z\" fill=\"currentColor\" p-id=\"2987\"></path><path d=\"M805.521 493.878h39.723v-52.01h-40.132z\" fill=\"currentColor\" p-id=\"2988\"></path></svg>",
    hoverColor: "#ff2442",
    // qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=xiaohongshu"
  },
  {
    id: "social-wechat-video",
    name: "视频号",
    url: "#",
    icon: "<svg t=\"1777353484650\" class=\"icon w-5 h-5\" viewBox=\"0 0 1024 1024\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" p-id=\"3991\"><path d=\"M787.932 204.529c81.854 0 102.79 149.097 79.819 340.208-23.044 191.402-80.256 333.445-164.289 333.445-61.499 0-117.182-66.733-201.652-216.19l-19.335 30.094c-84.762 129.903-138.119 186.096-191.84 186.096-79.236 0-125.251-134.992-137.827-318.907l-1.889-32.202c-8.434-183.624 20.864-322.544 98.062-322.544 57.648 0 92.249 43.981 200.418 243.526l55.319 103.077 63.534-103.514 37.075-59.101c92.103-144.299 131.647-183.988 182.605-183.988z m0 55.828c-27.987 0-76.982 63.243-181.37 231.675l-71.021 115.875 16.648 29.584c70.511 123.435 120.233 184.862 151.2 184.862 39.765 0 89.632-123.727 108.898-284.307 18.173-151.564 0.578-277.689-24.355-277.689z m-538.951 0c-25.443 0-50.158 126.489-41.432 279.364 8.939 158.473 49.066 282.705 83.014 282.705 28.352 0 81.417-61.718 161.381-186.314l18.898-29.876-62.515-116.458-32.347-58.663c-70.007-125.397-104.173-170.758-126.999-170.758z m0 0\" fill=\"currentColor\" p-id=\"3992\"></path></svg>",
    hoverColor: "#fa9d3b",
    // qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=wechat-video"
  },
  {
    id: "social-bilibili",
    name: "B站",
    url: "#",
    icon: "<svg t=\"1777353859194\" class=\"icon w-5 h-5\" viewBox=\"0 0 1071 1024\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" p-id=\"6156\"><path d=\"M887.365188 952.783894H184.455499C82.758914 952.783894 0 876.72402 0 783.272408V336.111466c0-93.477378 82.758914-169.537251 184.455499-169.537252h704.043373c51.969094 0 101.67082 20.225949 136.377002 55.498973A159.256801 159.256801 0 0 1 1071.846453 336.420652V783.272408c0 93.451613-82.758914 169.511486-184.481265 169.511486zM184.455499 251.600495c-54.829069 0-99.429218 37.901109-99.429218 84.510971V783.272408c0 46.609861 44.600149 84.51097 99.429218 84.51097H887.365188c54.829069 0 99.429218-37.901109 99.429218-84.51097V335.415796a74.539706 74.539706 0 0 0-22.570613-53.72115c-18.808844-19.11803-46.377972-30.09415-75.750687-30.094151z\" fill=\"currentColor\" p-id=\"6157\"></path><path d=\"M397.794168 495.316736L219.651226 535.923226a36.355177 36.355177 0 0 1-15.175903-71.112889l178.142942-40.55496a35.8141 35.8141 0 0 1 43.131513 27.955611c4.302845 19.169562-8.786049 38.854434-27.95561 43.157279zM674.052285 495.316736c-19.169562-4.302845-32.258456-23.987717-27.955611-43.157279a35.8141 35.8141 0 0 1 43.131514-27.955611l178.142941 40.55496a36.355177 36.355177 0 0 1-15.175902 71.112889l-178.142942-40.554959zM268.811876 1023.999845a56.684187 56.684187 0 0 1-56.684187-56.813015v-42.590437a56.684187 56.684187 0 1 1 113.600264 0v42.590437a56.684187 56.684187 0 0 1-56.684187 56.813015zM803.034577 1023.999845a56.684187 56.684187 0 0 1-56.813015-56.813015v-42.590437a56.684187 56.684187 0 1 1 113.600264 0v42.590437a56.684187 56.684187 0 0 1-56.684187 56.813015z\" fill=\"currentColor\" p-id=\"6158\"></path><path d=\"M248.918821 42.946487m26.538343-29.671097l0 0q26.538343-29.671097 56.20944-3.132755l185.900469 166.272595q29.671097 26.538343 3.132754 56.20944l0 0q-26.538343 29.671097-56.20944 3.132755l-185.900468-166.272595q-29.671097-26.538343-3.132755-56.20944Z\" fill=\"currentColor\" p-id=\"6159\"></path><path d=\"M577.629382 262.330313m-26.538343-29.671098l0 0q-26.538343-29.671097 3.132755-56.20944l185.900468-166.272595q29.671097-26.538343 56.209441 3.132755l0 0q26.538343 29.671097-3.132755 56.20944l-185.900468 166.272595q-29.671097 26.538343-56.209441-3.132755Z\" fill=\"currentColor\" p-id=\"6160\"></path><path d=\"M595.621982 756.373184a39.447041 39.447041 0 0 1-30.738289-14.686357L533.346672 702.677799l-32.438814 38.467951a39.730462 39.730462 0 0 1-55.473207 5.153108l-44.316729-36.535535a23.188986 23.188986 0 1 1 29.501543-35.762569l39.163621 32.258455 33.495202-39.601634a39.6274 39.6274 0 0 1 61.038563 0.566842l32.722236 40.323069 45.424646-33.933215A23.188986 23.188986 0 1 1 669.904033 710.665117l-50.655051 37.798047a39.369745 39.369745 0 0 1-23.627 7.91002z\" fill=\"currentColor\" p-id=\"6161\"></path></svg>",
    hoverColor: "#00A4EF",
    qrCodeUrl: null
  },
  {
    id: "social-weibo",
    name: "微博",
    url: "#",
    icon: "<svg t=\"1777353501941\" class=\"icon w-5 h-5\" viewBox=\"0 0 1024 1024\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" p-id=\"5008\"><path d=\"M851.4 590.193c-22.196-66.233-90.385-90.422-105.912-91.863-15.523-1.442-29.593-9.94-19.295-27.505 10.302-17.566 29.304-68.684-7.248-104.681-36.564-36.14-116.512-22.462-173.094 0.866-56.434 23.327-53.39 7.055-51.65-8.925 1.89-16.848 32.355-111.02-60.791-122.395C311.395 220.86 154.85 370.754 99.572 457.15 16 587.607 29.208 675.873 29.208 675.873h0.58c10.009 121.819 190.787 218.869 412.328 218.869 190.5 0 350.961-71.853 398.402-169.478 0 0 0.143-0.433 0.575-1.156 4.938-10.506 8.71-21.168 11.035-32.254 6.668-26.205 11.755-64.215-0.728-101.66z m-436.7 251.27c-157.71 0-285.674-84.095-285.674-187.768 0-103.671 127.82-187.76 285.674-187.76 157.705 0 285.673 84.089 285.673 187.76 0 103.815-127.968 187.768-285.673 187.768z\" fill=\"currentColor\" p-id=\"5009\"></path><path d=\"M803.096 425.327c2.896 1.298 5.945 1.869 8.994 1.869 8.993 0 17.7-5.328 21.323-14.112 5.95-13.964 8.993-28.793 8.993-44.205 0-62.488-51.208-113.321-114.181-113.321-15.379 0-30.32 3.022-44.396 8.926-11.755 4.896-17.263 18.432-12.335 30.24 4.933 11.662 18.572 17.134 30.465 12.238 8.419-3.46 17.268-5.33 26.41-5.33 37.431 0 67.752 30.241 67.752 67.247 0 9.068-1.735 17.857-5.369 26.202a22.832 22.832 0 0 0 12.335 30.236l0.01 0.01z\" fill=\"currentColor\" p-id=\"5010\"></path><path d=\"M726.922 114.157c-25.969 0-51.65 3.744-76.315 10.942-18.423 5.472-28.868 24.622-23.5 42.91 5.509 18.29 24.804 28.657 43.237 23.329a201.888 201.888 0 0 1 56.578-8.064c109.253 0 198.189 88.271 198.189 196.696 0 19.436-2.905 38.729-8.419 57.16-5.508 18.289 4.79 37.588 23.212 43.053 3.342 1.014 6.817 1.442 10.159 1.442 14.943 0 28.725-9.648 33.37-24.48 7.547-24.906 11.462-50.826 11.462-77.175-0.143-146.588-120.278-265.813-267.973-265.813z\" fill=\"currentColor\" p-id=\"5011\"></path><path d=\"M388.294 534.47c-84.151 0-152.34 59.178-152.34 132.334 0 73.141 68.189 132.328 152.34 132.328 84.148 0 152.337-59.182 152.337-132.328 0-73.15-68.19-132.334-152.337-132.334zM338.53 752.763c-29.454 0-53.39-23.755-53.39-52.987 0-29.228 23.941-52.989 53.39-52.989 29.453 0 53.39 23.76 53.39 52.989 0 29.227-23.937 52.987-53.39 52.987z m99.82-95.465c-6.382 11.086-19.296 15.696-28.726 10.219-9.43-5.323-11.75-18.717-5.37-29.803 6.386-11.09 19.297-15.7 28.725-10.224 9.43 5.472 11.755 18.864 5.37 29.808z\" fill=\"currentColor\" p-id=\"5012\"></path></svg>",
    hoverColor: "#E6162D",
    qrCodeUrl: null
  },
  {
    id: "social-zhihu",
    name: "知乎",
    url: "#",
    icon: "<svg t=\"1777352932285\" class=\"icon w-5 h-5\" viewBox=\"0 0 1024 1024\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" p-id=\"1959\"><path d=\"M532.97206393 543.45714117s0-45.43788062-22.13686035-47.76938295c-22.13686035-2.33150231-90.87639773 0-90.87639775 1e-8v-139.8099406h102.52627139s-1.16479642-46.60395004-20.97206394-46.60395004h-166.60725961l27.96147892-74.56479245s-41.94349138 2.33150231-57.08902725 29.12691183-62.91428231 160.78264103-62.91428231 160.78264103 16.31160529 6.99068798 43.10765128-12.81530654c26.79731901-19.80535803 36.11696332-54.76007092 36.11696333-54.76007094l48.93354286-2.33150232 1.1647964 142.14080642s-85.04986967-1.16479642-102.52627136 0c-17.4764017 1.16479642-26.79731901 47.76938294-26.797319 47.76938294h129.32549986s-11.65241963 79.2252511-44.2730842 136.31555136c-33.78864349 57.08902725-96.70292581 102.52627137-96.70292579 102.52627137s45.43788062 18.64119811 89.71287431-6.99068798c44.2730842-26.79731901 76.89629478-142.14080641 76.89629478-142.14080642l103.69361377 129.32549988s9.32028082-61.7488494-1.16479639-79.22525111c-11.65241963-17.4764017-72.23647263-87.3807355-72.23647263-87.38073549l-26.79731901 23.30038375 18.64119811-76.89629477h113.01198508zM559.76938294 305.78011485l-1.16479641 420.5952547h41.94349138l15.14553587 52.42856858 73.40190555-52.42856858h103.69361378v-420.59525468h-233.01720417zM746.18136407 679.77141951h-48.93354286l-61.7488494 47.76938294-13.98073946-47.76938294h-12.81530654v-326.22383122h137.47843826v326.22383122z\" fill=\"currentColor\" p-id=\"1960\"></path></svg>",
    hoverColor: "#0084FF",
    qrCodeUrl: null
  },
  {
    id: "social-X (Twitter)",
    name: "X (Twitter)",
    url: "#",
    icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" class=\"w-4 h-4\"><path d=\"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z\"/></svg>",
    hoverColor: "#000000"
  },
  {
    id: "social-Facebook",
    name: "Facebook",
    url: "#",
    icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" class=\"w-4 h-4\"><path d=\"M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.394.995-.394 1.724v2.009h3.82l-.564 3.667h-3.256v7.98h-4.334z\"/></svg>",
    hoverColor: "#1877F2"
  },
  {
    id: "social-YouTube",
    name: "YouTube",
    url: "#",
    icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" class=\"w-5 h-5\"><path d=\"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z\"/></svg>",
    hoverColor: "#FF0000"
  },
  {
    id: "social-github",
    name: "GitHub",
    url: "#",
    icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" class=\"w-5 h-5\"><path d=\"M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z\"/></svg>",
    hoverColor: "#181717",
    qrCodeUrl: null
  },

]

export const mockFooterLinks = [
  {
    title: "Innovation",
    links: [
      { name: "Cloud Computing", url: "#" },
      { name: "Artificial Intelligence", url: "#" },
      { name: "Global Logistics", url: "#" },
      { name: "Digital Finance", url: "#" }
    ]
  },
  {
    title: "Company",
    links: [
      { name: "About Us", url: "#" },
      { name: "Investor Relations", url: "#" },
      { name: "Sustainability", url: "#" },
      { name: "Careers", url: "#" }
    ]
  }
];
