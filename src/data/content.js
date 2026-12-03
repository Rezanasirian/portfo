// Keep the portfolio data in a JavaScript module. CRA/Webpack's production
// JSON-module optimization can rename nested JSON keys without updating
// destructured property reads, which makes the optimized bundle crash.
const content = {
  profile: {
    name: "Reza Nasirian",
    // Persian spelling, shown on the page so searches for it match this site.
    name_fa: "رضا نصیریان",
    role: "AI Engineer",
    tagline:
      "I build LLM agents that let people talk to their data - and the data platforms underneath them.",
    status: "Open to remote & relocation roles",
    email: "rezanasirian18@gmail.com",
    cv_link:
      "https://drive.google.com/file/d/1jJdppnKPn-Dwu6PvmLkQchF-l8TzfOaO/view?usp=sharing",
    stats: [
      { value: "4 yrs", label: "BI & data modelling" },
      { value: "2", label: "Agent systems" },
      { value: "M.Sc.", label: "University of Tehran" },
    ],
    about_text:
      "Most people who build AI systems have never had to answer for a wrong number in a board report. I have. I spent three years as a BI developer - modelling cubes, writing the queries behind dashboards, and learning exactly how messy real enterprise data is before it reaches a chart.\n\nThat is why I moved into AI engineering rather than starting there. When I build a multi-agent system that writes MDX against a production cube, I already know where the joins lie and which numbers users will not forgive being wrong. The retrieval problems I care about - a tax statute whose meaning depends on its position in a hierarchy - are structural problems, not embedding problems.\n\nRight now most of my time goes to CubeAgent - extending what it can do, and building the evaluation setup around it. An agent that is right most of the time is only useful once you can prove which times those are.",
    socials: {
      github: "https://github.com/Rezanasirian",
      linkedin: "https://linkedin.com/in/reza-nasirian",
      telegram: "https://t.me/Reza_Nasirian",
      email: "rezanasirian18@gmail.com",
    },
  },
  projects: [
    {
      title: "TaxSage - Graph-based RAG for Tax Law",
      year: "2025",
      problem:
        "Iranian tax law is a hierarchy: articles carry notes, notes carry amendments, and a clause often means nothing without its parent. Flat vector search returns passages that read similarly but sit in the wrong branch, so the chatbot cites the wrong rule.",
      approach:
        "Modelled the statute as a graph so retrieval follows the legal hierarchy before ranking, backed by a Qdrant vector store and orchestrated with LangChain. Served over FastAPI to taxpayers and the general public.",
      url: "http://taxsage.son.ir/",
      tech: ["LangChain", "Qdrant", "FastAPI", "Python", "Graph RAG"],
      img: "project-tax.webp",
    },
    {
      title: "CubeAgent - Conversational Multi-Agent BI",
      year: "2025",
      problem:
        "Business users needed answers from OLAP cubes but could not write MDX, so every question became a ticket for an analyst - and the analyst became the bottleneck.",
      approach:
        "Built a multi-agent framework where specialized agents split the work: one interprets the question, one generates and validates MDX against the cube schema, one chooses the visualization. Orchestration runs on LangGraph and retrieval on a Qdrant vector store, with a modular design so agents can be swapped without touching the core.",
      url: "http://cubeagent.son.ir/",
      tech: [
        "LangGraph",
        "LangChain",
        "Qdrant",
        "FastAPI",
        "Python",
        "MDX",
      ],
      img: "project-cube.webp",
    },
  ],
  experience: [
    {
      title: "AI Engineer - LLM Agents",
      company: "SON Corporate Group",
      company_note: "Enterprise software and data group",
      duration: "April 2025 - Present",
      current: true,
      description:
        "• Built and shipped a multi-agent system that lets business users query OLAP cubes in plain language, with specialized agents for interpretation, MDX generation and visualization orchestrated through LangGraph.\n• Designed a graph-based RAG system over Iranian tax law, modelling the statute hierarchy as a graph so retrieval follows legal structure rather than flat similarity.\n• Kept the orchestration layer modular, so new agents can be added or swapped without changes to the core.\n• Currently extending CubeAgent with new capabilities and building the evaluation setup that measures how reliably the agents answer.",
      tags: [
        "LangGraph",
        "LangChain",
        "FastAPI",
        "Python",
        "RAG",
        "Qdrant",
        "MDX",
      ],
    },
    {
      title: "Business Intelligence Developer",
      company: "SON Corporate Group",
      company_note: "Enterprise software and data group",
      duration: "July 2021 - April 2025",
      description:
        "• Designed and shipped interactive dashboards in Dundas BI that the group used for day-to-day decision-making.\n• Built an API generator that produces REST endpoints - including filter conditions - from arbitrary database tables without writing code.\n• Modelled multi-dimensional OLAP cubes in SSAS and wrote the MDX and SQL behind the reporting layer.\n• Extended dashboard behaviour with custom JavaScript beyond what the platform offered out of the box.\n• Integrated third-party web services with Python to widen the range of reportable data sources.",
      tags: [
        "Dundas BI",
        "SSAS",
        "SQL",
        "MDX",
        "Python",
        "JavaScript",
        "REST",
      ],
    },
  ],
  stack: [
    {
      group: "LLM & AI",
      items: [
        "LangGraph",
        "LangChain",
        "RAG",
        "Graph RAG",
        "Multi-agent systems",
        "Qdrant",
        "LLM evaluation",
        "Prompt engineering",
      ],
    },
    {
      group: "Data & BI",
      items: ["SQL", "SSAS", "MDX", "OLAP cubes", "Dundas BI", "Data modeling"],
    },
    { group: "Backend", items: ["FastAPI", "REST APIs", "Postman"] },
    { group: "Languages", items: ["Python", "SQL", "JavaScript"] },
  ],
  education: [
    {
      degree: "M.Sc. Industrial Engineering",
      field: "Systems modeling and data analysis",
      institution: "University of Tehran",
      duration: "2023 - Present",
      current: true,
      description:
        "Focus on advanced data analysis, optimization, and modeling of complex systems. Research involves applying machine learning and LLMs in industrial contexts.",
    },
    {
      degree: "B.Sc. Industrial Engineering",
      field: "Industrial Engineering",
      institution: "Iran University of Science and Technology (IUST)",
      duration: "2018 - 2023",
      description:
        "Operations research, production planning, quality control, and information systems.",
    },
  ],
};

export default content;
