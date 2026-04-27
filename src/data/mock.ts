import { Project, TimelineItem, Solution, CaseStudy, Partner } from '../types/cms';

export const mockProjects: Project[] = [
  {
    id: "p1",
    name: "Nexus Cloud Platform",
    logo: "Cloud",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    description: "Enterprise-grade cloud infrastructure management and deployment automation toolkit.",
    publishDate: "2020-03-15",
    tags: ["DevOps", "Cloud", "SaaS"]
  },
  {
    id: "p2",
    name: "FinTech Core Banking",
    logo: "ShieldCheck",
    imageUrl: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=800&auto=format&fit=crop",
    description: "Secure, high-transaction core banking system module for digital banks.",
    publishDate: "2019-11-20",
    tags: ["FinTech", "Security", "Backend"]
  },
  {
    id: "p3",
    name: "OmniHealth App",
    logo: "Smartphone",
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
    description: "Cross-platform mobile application for telemedicine and patient record management.",
    publishDate: "2021-08-10",
    tags: ["Mobile", "HealthTech", "UI/UX"]
  },
  {
    id: "p4",
    name: "AI Insights Engine",
    logo: "Brain",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=800&auto=format&fit=crop",
    description: "Machine learning platform for real-time predictive analytics and business intelligence.",
    publishDate: "2022-05-12",
    tags: ["Big Data", "AI", "Analytics"]
  },
  {
    id: "p5",
    name: "Retail Connect CRM",
    logo: "Users",
    imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop",
    description: "A comprehensive customer relationship management system designed for omnichannel retailers.",
    publishDate: "2018-09-30",
    tags: ["CRM", "Retail", "Enterprise"]
  },
  {
    id: "p6",
    name: "SwiftLogistics API",
    logo: "Truck",
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop",
    description: "Robust API gateway for supply chain routing and fleet management optimization.",
    publishDate: "2023-01-20",
    tags: ["API", "Logistics", "Routing"]
  }
];

export const mockTimeline: TimelineItem[] = [
  {
    id: "t1",
    projectId: "p5",
    logo: "Code2",
    date: "2018",
    description: "Founded the studio and launched our first enterprise CRM product."
  },
  {
    id: "t2",
    projectId: "p2",
    logo: "ShieldCheck",
    date: "2019",
    description: "Expanded into secure financial systems, delivering core banking modules."
  },
  {
    id: "t3",
    projectId: "p1",
    logo: "Cloud",
    date: "2020",
    description: "Introduced our flagship Nexus Cloud Platform for automated DevSecOps."
  },
  {
    id: "t4",
    projectId: "p3",
    logo: "Smartphone",
    date: "2021",
    description: "Established a dedicated mobile division focusing on cross-platform frameworks."
  },
  {
    id: "t5",
    projectId: "p4",
    logo: "Brain",
    date: "2022",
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
];

export const mockProcessSteps = [
  {
    id: "step-1",
    icon: "ClipboardList",
    title: "Demand Analysis",
    titleZh: "需求沟通 / 分析",
    description: "Deep dive into your business requirements, define the scope, and establish clear technical specifications and KPIs.",
  },
  {
    id: "step-2",
    icon: "PenTool",
    title: "Prototype & UI/UX",
    titleZh: "原型设计 / UI设计",
    description: "Creating wireframes, interactive prototypes, and high-fidelity visual designs to ensure a seamless user experience.",
  },
  {
    id: "step-3",
    icon: "Code",
    title: "Development & Integration",
    titleZh: "编码开发 / 接口对接",
    description: "Agile development employing robust architectures, secure coding practices, and seamless third-party API integration.",
  },
  {
    id: "step-4",
    icon: "SearchCheck",
    title: "Testing & QA",
    titleZh: "测试验收 / 修改完善",
    description: "Rigorous automated and manual testing, performance profiling, and user acceptance testing (UAT).",
  },
  {
    id: "step-5",
    icon: "Rocket",
    title: "Deployment & Launch",
    titleZh: "部署上线 / 交付",
    description: "Smooth production deployment, data migration, and comprehensive handover with complete technical documentation.",
  },
  {
    id: "step-6",
    icon: "Wrench",
    title: "Maintenance & Support",
    titleZh: "售后维护 / 迭代",
    description: "Ongoing technical support, performance monitoring, security patching, and continuous feature iteration.",
  }
];

export const mockAboutStrengths = [
  {
    id: "strength-1",
    icon: "Code2",
    title: "Custom Software Engineering",
    description: "Developing scalable, secure, and high-performance bespoke software and platforms tailored to complex business logic.",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "strength-2",
    icon: "CloudCog",
    title: "Cloud & DevSecOps",
    description: "Architecting zero-downtime, cloud-native environments and automating deployment pipelines for rapid delivery.",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "strength-3",
    icon: "Smartphone",
    title: "Mobile & Product Design",
    description: "Crafting intuitive cross-platform applications and engaging digital product experiences with user-centric UI/UX.",
    imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop"
  }
];

export const mockContactInfo = {
  email: "hello@studiodev.com",
  phone: "+86 571 8502 2088",
  address: "Hangzhou, China"
};

export const mockSocialLinks = [
  {
    id: "social-douyin",
    name: "抖音",
    url: "#",
    icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" class=\"w-4 h-4\"><path d=\"M19.589 6.686a4.793 4.793 0 0 1-3.97-1.53m0 0a4.578 4.578 0 0 1-1.168-3.146V2h-3.32v12.635a2.532 2.532 0 1 1-2.532-2.532c.16 0 .316.015.467.043v-3.41a5.862 5.862 0 1 0 5.385 5.862V8.672a8.033 8.033 0 0 0 5.138 1.83V7.1a4.935 4.935 0 0 1-.004-.3V6.686z\"/></svg>",
    hoverColor: "#000000",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=douyin"
  },
  {
    id: "social-xiaohongshu",
    name: "小红书",
    url: "#",
    icon: "<span class=\"font-bold font-serif text-lg leading-none\">小</span>",
    hoverColor: "#ff2442",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=xiaohongshu"
  },
  {
    id: "social-wechat-video",
    name: "视频号",
    url: "#",
    icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" class=\"w-5 h-5\"><path d=\"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z\"/></svg>",
    hoverColor: "#fa9d3b",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=wechat-video"
  },
  {
    id: "social-wechat-oa",
    name: "公众号",
    url: "#",
    icon: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/></svg>",
    hoverColor: "#07C160",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=wechat-oa"
  },
  {
    id: "social-1",
    name: "X (Twitter)",
    url: "#",
    icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" class=\"w-4 h-4\"><path d=\"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z\"/></svg>",
    hoverColor: "#000000"
  },
  {
    id: "social-2",
    name: "Facebook",
    url: "#",
    icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" class=\"w-4 h-4\"><path d=\"M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.394.995-.394 1.724v2.009h3.82l-.564 3.667h-3.256v7.98h-4.334z\"/></svg>",
    hoverColor: "#1877F2"
  },
  {
    id: "social-3",
    name: "LinkedIn",
    url: "#",
    icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" class=\"w-4 h-4\"><path d=\"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z\"/></svg>",
    hoverColor: "#0A66C2"
  },
  {
    id: "social-4",
    name: "YouTube",
    url: "#",
    icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" class=\"w-5 h-5\"><path d=\"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z\"/></svg>",
    hoverColor: "#FF0000"
  }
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
