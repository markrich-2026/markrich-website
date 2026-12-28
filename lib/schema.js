// JSON-LD structured data per page, from "Markrich schema - 16th nov".
// Rendered with <JsonLd data={...} /> (components/JsonLd.jsx).

import { blogPosts } from "./blogs";

const SITE = "https://www.markrich.in";
const ORG = { "@id": `${SITE}/#organization` };
const WEBSITE = { "@id": `${SITE}/#website` };
const DATE_MODIFIED = "2026-11-16";
const LOGO_URL = `${SITE}/images/logo.webp`;

const crumbs = (path, items) => ({
  "@type": "BreadcrumbList",
  "@id": `${SITE}${path}#breadcrumb`,
  itemListElement: items.map(([name, url], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE}${url}`,
  })),
});

// One page entry (WebPage / AboutPage / ContactPage / CollectionPage) + its breadcrumb
const page = (type, path, name, description, crumbItems, extra = {}) => [
  {
    "@type": type,
    "@id": `${SITE}${path}#webpage`,
    url: `${SITE}${path}`,
    name,
    description,
    isPartOf: WEBSITE,
    about: ORG,
    breadcrumb: { "@id": `${SITE}${path}#breadcrumb` },
    ...extra,
    inLanguage: "en-IN",
    dateModified: extra.dateModified || DATE_MODIFIED,
  },
  crumbs(path, crumbItems),
];

const offers = (names) =>
  names.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } }));

const graph = (...nodes) => ({ "@context": "https://schema.org", "@graph": nodes.flat() });

const HOME = ["Home", "/"];
const TRAINING = ["Training Solutions", "/training-solutions/"];

export const homeSchema = graph(
  {
    "@type": ["Organization", "EducationalOrganization"],
    "@id": `${SITE}/#organization`,
    name: "Markrich Solutions LLP",
    legalName: "Markrich Solutions LLP",
    alternateName: "Markrich",
    url: `${SITE}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE}/#logo`,
      url: LOGO_URL,
      contentUrl: LOGO_URL,
    },
    image: { "@id": `${SITE}/#logo` },
    description:
      "Markrich Solutions LLP provides customized corporate training solutions in Finance, Generative AI, Analytics, Leadership Development, and Business Excellence.",
    telephone: "+91-9702551632",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rose CHS, Bapuji Nagar, Thane West",
      addressLocality: "Thane",
      addressRegion: "Maharashtra",
      postalCode: "400601",
      addressCountry: "IN",
    },
    areaServed: { "@type": "Country", name: "India" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: "+91-9702551632",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [
      "https://www.linkedin.com/company/markrich-solutions-llp",
      "https://www.instagram.com/markrich.in/",
      "https://www.facebook.com/people/Markrich-Solutions-LLP/61557010641903/",
      "https://maps.app.goo.gl/Ee9dgv7shBsaiZjR7",
    ],
    founder: { "@type": "Person", name: "Mark Menezes" },
    employee: [{ "@type": "Person", name: "Richard Menezes" }],
    knowsAbout: [
      "Finance Training",
      "Generative AI Training",
      "Data Analytics Training",
      "Leadership Development",
      "Business Excellence",
      "Corporate Training",
    ],
  },
  {
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    url: `${SITE}/`,
    name: "Markrich Solutions LLP",
    alternateName: "Markrich",
    publisher: ORG,
    inLanguage: "en-IN",
  },
  {
    "@type": "WebPage",
    "@id": `${SITE}/#webpage`,
    url: `${SITE}/`,
    name: "Markrich Solutions LLP",
    description:
      "Customized corporate training in Finance, Generative AI, Analytics, Leadership Development and Business Excellence for organizations across India.",
    isPartOf: WEBSITE,
    about: ORG,
    mainEntity: ORG,
    primaryImageOfPage: { "@id": `${SITE}/#logo` },
    inLanguage: "en-IN",
    dateModified: DATE_MODIFIED,
  }
);

export const aiTrainingSchema = graph(
  page(
    "WebPage",
    "/ai-training-company-india/",
    "AI Training Company India | Markrich Solutions LLP",
    "Customized corporate AI training in India covering Generative AI, Agentic AI and Machine Learning for business, sales, marketing, HR and finance teams.",
    [HOME, TRAINING, ["AI Training Company India", "/ai-training-company-india/"]],
    { mainEntity: { "@id": `${SITE}/ai-training-company-india/#service` } }
  ),
  {
    "@type": "Service",
    "@id": `${SITE}/ai-training-company-india/#service`,
    name: "Corporate AI Training Services",
    serviceType: "Corporate AI Training",
    url: `${SITE}/ai-training-company-india/`,
    description:
      "Markrich Solutions LLP provides customized corporate AI training programs covering Generative AI, business productivity, sales, marketing, HR, finance, Agentic AI, and Machine Learning to help organizations develop practical AI skills and improve workforce capabilities.",
    provider: ORG,
    areaServed: { "@type": "Country", name: "India" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI Training Programs",
      itemListElement: offers([
        "Generative AI Basics",
        "Generative AI for Business Productivity",
        "Generative AI for Sales",
        "Generative AI for Marketing",
        "Generative AI for HR",
        "Generative AI for Finance",
        "Agentic AI",
        "Machine Learning",
      ]),
    },
  }
);

export const dataAnalyticsSchema = graph(
  page(
    "WebPage",
    "/data-analytics-training/",
    "Data Analytics Training | Markrich Solutions LLP",
    "Customized corporate data analytics training covering MS Excel, Business Analytics, Data Visualization, Power BI, Python and PySpark.",
    [HOME, TRAINING, ["Data Analytics Training", "/data-analytics-training/"]],
    { mainEntity: { "@id": `${SITE}/data-analytics-training/#service` } }
  ),
  {
    "@type": "Service",
    "@id": `${SITE}/data-analytics-training/#service`,
    name: "Corporate Data Analytics Training",
    serviceType: "Data Analytics Training",
    url: `${SITE}/data-analytics-training/`,
    description:
      "Markrich Solutions LLP provides customized data analytics training programs to help organizations develop analytical capabilities and make data-driven business decisions. Training covers MS Excel, Business Analytics, Data Visualization, Power BI, Python, PySpark, and industry-specific analytics.",
    provider: ORG,
    areaServed: { "@type": "Country", name: "India" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Data Analytics Training Programs",
      itemListElement: offers([
        "Basic MS Excel",
        "Advanced MS Excel",
        "Business Analytics",
        "Data Analytics for Data-Driven Decision Making",
        "Data Visualization",
        "Analytics for HR Professionals",
        "Analytics for Finance Professionals",
        "Customer Analytics",
        "Power BI",
        "Python",
        "PySpark Coding",
      ]),
    },
  }
);

export const deliverySchema = graph(
  page(
    "WebPage",
    "/delivery/",
    "Delivery | Markrich Solutions LLP",
    "Explore Markrich Solutions LLP's corporate training delivery methods, including customized training programs, offline sessions, virtual instructor-led training, interactive discussions, case studies, assessments, and quizzes.",
    [HOME, ["Delivery", "/delivery/"]]
  )
);

export const verifyCertificateSchema = graph(
  page(
    "WebPage",
    "/verify-certificate/",
    "Verify Certificate | Markrich Solutions LLP",
    "Verify certificates issued by Markrich Solutions LLP through its certificate verification page.",
    [HOME, ["Verify Certificate", "/verify-certificate/"]]
  )
);

export const trainingSolutionsSchema = graph(
  page(
    "CollectionPage",
    "/training-solutions/",
    "Training Solutions | Markrich Solutions LLP",
    "Explore Markrich Solutions' comprehensive corporate training programs in Finance, AI, Analytics, and Business Excellence, designed to enhance professional knowledge, skills, and organizational performance.",
    [HOME, TRAINING],
    { mainEntity: { "@id": `${SITE}/training-solutions/#training-list` } }
  ),
  {
    "@type": "ItemList",
    "@id": `${SITE}/training-solutions/#training-list`,
    name: "Markrich Training Solutions",
    description:
      "Explore Markrich Solutions LLP's training categories covering Finance, AI, Analytics, and Business Excellence.",
    itemListOrder: "https://schema.org/ItemListUnordered",
    numberOfItems: 4,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Finance Solutions" },
      { "@type": "ListItem", position: 2, name: "AI Solutions", url: `${SITE}/ai-training-company-india/` },
      { "@type": "ListItem", position: 3, name: "Analytics Solutions", url: `${SITE}/data-analytics-training/` },
      { "@type": "ListItem", position: 4, name: "Business Excellence Solutions" },
    ],
  }
);

export const successStoriesSchema = graph(
  page(
    "CollectionPage",
    "/success-stories/",
    "Success Stories | Markrich Solutions LLP",
    "Explore Markrich Solutions LLP's training galleries, corporate engagement highlights, client testimonials, and certified professionals who have successfully completed training programs.",
    [HOME, ["Success Stories", "/success-stories/"]],
    { mainEntity: { "@id": `${SITE}/success-stories/#success-list` } }
  ),
  {
    "@type": "ItemList",
    "@id": `${SITE}/success-stories/#success-list`,
    name: "Markrich Solutions Success Stories",
    description:
      "Explore Markrich Solutions' training galleries, client testimonials, and certified professionals.",
    itemListOrder: "https://schema.org/ItemListUnordered",
    numberOfItems: 3,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Training Gallery" },
      { "@type": "ListItem", position: 2, name: "Client Testimonials" },
      { "@type": "ListItem", position: 3, name: "Certified Professionals" },
    ],
  }
);

export const aboutSchema = graph(
  page(
    "AboutPage",
    "/about-us/",
    "About Us | Markrich Solutions LLP",
    "Learn about Markrich Solutions LLP, its vision, mission, leadership, and commitment to providing corporate training solutions in Finance, Generative AI, Analytics, and Business Excellence.",
    [HOME, ["About Us", "/about-us/"]],
    { mainEntity: ORG }
  )
);

export const contactSchema = graph(
  page(
    "ContactPage",
    "/contact-us/",
    "Contact Us | Markrich Solutions LLP",
    "Get in touch with Markrich Solutions LLP for enquiries about corporate training programs, Finance, Generative AI, Data Analytics, Leadership Development, and Business Excellence solutions.",
    [HOME, ["Contact Us", "/contact-us/"]],
    { mainEntity: ORG }
  )
);

// Blog listing page and blog posts (posts are listed in lib/blogs.js)
const BLOG = ["Blog", "/blog/"];

export const blogIndexSchema = graph(
  page(
    "CollectionPage",
    "/blog/",
    "Blog | Markrich Solutions",
    "Read the Markrich Solutions blog for practical articles on generative AI, corporate training and workforce upskilling for businesses in India.",
    [HOME, BLOG],
    { dateModified: blogPosts[0].date }
  )
);

export const blogPostSchema = (post) => {
  const path = `/blog/${post.slug}/`;
  const publisher = { "@type": "Organization", ...ORG, name: "Markrich Solutions", url: `${SITE}/` };
  return graph(
    page("WebPage", path, post.metaTitle, post.description, [HOME, BLOG, [post.title, path]], {
      dateModified: post.publishedAt || post.date,
    }),
    {
      "@type": "BlogPosting",
      "@id": `${SITE}${path}#article`,
      headline: post.title,
      description: post.description,
      image: (post.schemaImages || [post.image]).map((src) => `${SITE}${src}`),
      datePublished: post.publishedAt || post.date,
      dateModified: post.publishedAt || post.date,
      author: publisher,
      publisher: { ...publisher, logo: { "@type": "ImageObject", url: LOGO_URL } },
      mainEntityOfPage: { "@id": `${SITE}${path}#webpage` },
      inLanguage: "en-IN",
    }
  );
};

// Training pages added after the 16th Nov schema doc, built in the same format
// as the AI Training and Data Analytics pages (WebPage + Breadcrumb + Service).
const trainingPage = ({ path, pageName, pageDescription, crumb, service, areaServed }) =>
  graph(
    page("WebPage", path, pageName, pageDescription, [HOME, TRAINING, [crumb, path]], {
      mainEntity: { "@id": `${SITE}${path}#service` },
    }),
    {
      "@type": "Service",
      "@id": `${SITE}${path}#service`,
      name: service.name,
      serviceType: service.type,
      url: `${SITE}${path}`,
      description: service.description,
      provider: ORG,
      areaServed: areaServed || { "@type": "Country", name: "India" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: service.catalogName,
        itemListElement: offers(service.offers),
      },
    }
  );

export const corporateAiTrainingSchema = trainingPage({
  path: "/corporate-ai-training-india/",
  pageName: "Corporate AI Training India | Markrich Solutions LLP",
  pageDescription:
    "Corporate AI training in India that helps employees use Generative AI, prompt engineering and AI tools responsibly to improve productivity.",
  crumb: "Corporate AI Training India",
  service: {
    name: "Corporate AI Training",
    type: "Corporate AI Training",
    description:
      "Markrich Solutions LLP provides corporate AI training that helps employees understand artificial intelligence and apply Generative AI, prompt engineering and AI tools to business productivity, data analysis, reporting and automation, with a focus on responsible use and data security.",
    catalogName: "Corporate AI Training Programs",
    offers: [
      "Introduction to Artificial Intelligence",
      "Generative AI and Prompt Engineering",
      "AI Tools for Business Productivity",
      "AI for Data Analysis and Reporting",
      "AI for Business Automation",
      "Responsible AI and Data Security",
    ],
  },
});

export const aiFinanceTrainingSchema = trainingPage({
  path: "/ai-training-in-finance/",
  pageName: "AI Training in Finance | Markrich Solutions LLP",
  pageDescription:
    "AI training for finance teams covering reporting, forecasting, Excel, GST reconciliation and the responsible use of financial data.",
  crumb: "AI Training in Finance",
  service: {
    name: "AI Training in Finance",
    type: "Corporate AI Training for Finance Teams",
    description:
      "Markrich Solutions LLP provides AI training for finance professionals, covering AI fundamentals, AI-assisted reporting, financial analysis and forecasting, AI with Advanced Excel, Generative AI tools, workflow automation and the responsible handling of confidential financial data.",
    catalogName: "AI Training in Finance Programs",
    offers: [
      "AI Fundamentals for Finance Professionals",
      "AI-Powered Reporting and Documentation",
      "Financial Analysis and Forecasting",
      "AI with Advanced Excel",
      "Generative AI Tools for Finance Teams",
      "Workflow Automation",
      "Responsible AI, Privacy and Data Security",
    ],
  },
});

export const generativeAiTrainingSchema = trainingPage({
  path: "/generative-ai-training-india/",
  pageName: "Generative AI Training in India | Markrich Solutions",
  pageDescription:
    "Develop generative AI skills with Markrich Solutions through training in India covering AI tools, content, ideation, workplace tasks, start learning now.",
  crumb: "Generative AI Training India",
  service: {
    name: "Generative AI Training in India",
    type: "Corporate Generative AI Training",
    description:
      "Markrich Solutions provides corporate Generative AI training that helps employees understand how Generative AI works, write effective prompts, use AI tools for workplace productivity, marketing, sales, finance, operations and data analysis, and adopt AI responsibly with attention to data privacy and accuracy.",
    catalogName: "Generative AI Training Programs",
    offers: [
      "Introduction to Generative AI",
      "Prompt Engineering",
      "Generative AI Tools for Workplace Productivity",
      "Generative AI for Marketing and Sales",
      "Generative AI for Finance and Business Operations",
      "AI for Data Analysis and Decision Support",
      "Responsible AI and Data Security",
    ],
  },
});

// AI Training in HR: from the client doc "Markrich Schema - 26th Nov".
// The FAQPage part of that doc is rendered on the page itself (FAQPageJsonLd), from the same
// answers shown in the FAQ section, so the schema always matches the visible text.
export const aiHrTrainingSchema = graph(
  {
    "@type": "WebPage",
    "@id": `${SITE}/ai-training-in-hr/#webpage`,
    url: `${SITE}/ai-training-in-hr/`,
    name: "AI Training in HR",
    description:
      "Explore AI training for HR professionals to improve recruitment, employee engagement, workforce planning and human resource management.",
    isPartOf: { "@type": "WebSite", "@id": `${SITE}/#website` },
    about: { "@id": `${SITE}/ai-training-in-hr/#service` },
    breadcrumb: { "@id": `${SITE}/ai-training-in-hr/#breadcrumb` },
    inLanguage: "en-IN",
  },
  {
    "@type": "Service",
    "@id": `${SITE}/ai-training-in-hr/#service`,
    name: "AI Training in HR",
    serviceType: "Corporate AI Training for Human Resource Professionals",
    description:
      "AI training for HR professionals covering recruitment, talent acquisition, employee engagement, performance management, workforce planning, HR automation and responsible AI adoption.",
    provider: {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Markrich Solutions",
      url: `${SITE}/`,
    },
    areaServed: { "@type": "Country", name: "India" },
    url: `${SITE}/ai-training-in-hr/`,
  },
  crumbs("/ai-training-in-hr/", [HOME, TRAINING, ["AI Training in HR", "/ai-training-in-hr/"]])
);

// HowTo schema from the client's schema doc (Dec 2026) for the "How to implement" step sections.
const howTo = (path, name, description, steps, typedPage = false) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  "@id": `${SITE}${path}#howto`,
  name,
  description,
  mainEntityOfPage: typedPage
    ? { "@type": "WebPage", "@id": `${SITE}${path}#webpage` }
    : { "@id": `${SITE}${path}#webpage` },
  step: steps.map(([stepName, text], i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: stepName,
    text,
  })),
});

export const dataAnalyticsHowTo = howTo(
  "/data-analytics-training/",
  "How to Implement Data Analytics Skills Across Your Organisation",
  "A seven-step approach to implementing data analytics skills across an organisation, from defining business objectives and collecting relevant data to analysing insights and measuring results.",
  [
    ["Define Your Business Objectives", "Identify the decisions you want data to support, such as improving sales performance, reducing costs, or understanding customer behaviour."],
    ["Identify and Collect Relevant Data", "List the data sources you already have, including spreadsheets, CRM systems, and financial records, and gather the information that supports your objectives."],
    ["Clean and Organise Your Data", "Remove duplicates, correct errors, and standardise formats so your analysis is based on accurate and consistent information."],
    ["Choose the Right Tools", "Select tools that match the needs and skill level of your team, such as Excel for everyday analysis, Power BI or Tableau for dashboards, and Python for advanced analytics."],
    ["Train Your Team", "Provide practical Data Analytics Training so employees can confidently analyse data, build reports, and interpret results within their own roles."],
    ["Analyse Data and Visualise Insights", "Identify trends and patterns, then present findings through clear dashboards and reports that decision-makers can easily understand."],
    ["Act on Insights and Measure Results", "Apply insights to business decisions, track outcomes against your goals, and refine your approach over time."],
  ]
);

export const corporateAiTrainingHowTo = howTo(
  "/corporate-ai-training-india/",
  "How to Implement Corporate AI Training in Your Organisation",
  "A seven-step guide to implementing corporate AI training, from identifying employee training needs and selecting AI tools to monitoring results and continuing upskilling.",
  [
    ["Identify Your Organisation's AI Training Needs", "Understand how employees currently work and identify repetitive tasks, operational challenges and areas where AI could make a meaningful difference across departments."],
    ["Identify the Right AI Tools for Your Employees", "Select AI applications based on operational requirements and employee responsibilities, focusing on tools that solve relevant business problems."],
    ["Develop a Structured Corporate AI Training Programme", "Create a learning programme aligned with employee skill levels and responsibilities, covering AI fundamentals, Generative AI, prompt engineering, practical tool training and responsible AI practices."],
    ["Conduct Hands-On AI Training Workshops", "Organise practical sessions where employees experiment with AI tools and complete tasks relevant to their roles, such as content planning, document preparation, report summarisation and proposal development."],
    ["Establish AI Usage Guidelines", "Establish clear guidelines covering approved AI tools, confidential information, customer and employee data, accuracy, intellectual property and human verification."],
    ["Integrate AI into Everyday Workflows", "Encourage employees to apply their AI skills to actual workplace responsibilities, starting with small, low-risk applications before expanding into more complex processes."],
    ["Monitor Results and Continue Upskilling", "Evaluate employee adoption and training outcomes by monitoring repetitive task completion time, reporting efficiency, employee confidence, work quality and improvements in selected workflows."],
  ]
);


// HowTo schema from the client doc "Markrich schema - 21st Dec" (page link includes @type WebPage).

export const aiTrainingHowTo = howTo(
  "/ai-training-company-india/",
  "How to Choose the Right Corporate Training Programme for Your Organisation",
  "A six-step guide to selecting the right corporate training programme by identifying employee skill gaps, defining learning objectives, selecting relevant training areas, considering employee roles, determining training formats and evaluating learning outcomes.",
  [
    ["Identify Your Organisation's Skill Gaps", "Evaluate employees' existing skills and identify the capabilities they need to develop. Consider manager feedback, performance observations, changing job responsibilities and business requirements to determine priorities in finance, AI, analytics, leadership or communication."],
    ["Define Clear Learning Objectives", "Establish what participants should understand or be able to do after completing the programme. Set objectives such as interpreting financial statements, using Power BI, understanding Generative AI applications or developing project management capabilities."],
    ["Select the Relevant Training Area", "Match identified skill gaps with the appropriate training programme. Consider Finance, Analytics, AI or Business Excellence training according to the organisation's learning priorities and employee development requirements."],
    ["Consider Employee Roles and Existing Knowledge", "Select training that matches participants' responsibilities, experience and technical knowledge. Determine whether employees require foundational training or more advanced programmes based on their existing capabilities."],
    ["Determine the Training Format and Scope", "Choose between in-person training and live virtual instructor-led sessions. Establish programme duration, group size, topics, exercises and expected interaction according to the learning objectives and available time."],
    ["Evaluate Learning and Gather Feedback", "Assess learning through practical exercises, quizzes, assessments or discussions. Gather post-training feedback to identify areas requiring further development and improve future training initiatives."],
  ],
  true
);

export const aiHrTrainingHowTo = howTo(
  "/ai-training-in-hr/",
  "How to Implement AI Training in HR Departments",
  "A six-step guide to implementing AI training in HR departments, covering process identification, employee skill assessment, AI tool selection, practical training, data privacy guidelines and performance measurement.",
  [
    ["Identify HR Processes That Can Benefit from AI", "Evaluate existing HR operations and identify repetitive activities such as resume screening, employee query management, report preparation and workforce data analysis where AI applications may improve efficiency."],
    ["Assess the Existing Skill Gap", "Understand the current level of AI awareness among HR professionals. Identify whether employees require basic AI knowledge, practical tool training or advanced data analytics skills."],
    ["Select Relevant AI Tools", "Choose AI tools according to organisational requirements. Consider tools such as ChatGPT and Microsoft Copilot for content creation and administrative activities, alongside specialised HR platforms for recruitment and workforce management."],
    ["Conduct Practical Corporate AI Training", "Organise structured training sessions demonstrating AI applications in HR activities. Include practical exercises such as creating job descriptions, analysing employee feedback, preparing interview questions and generating HR reports."],
    ["Establish AI Governance and Data Privacy Guidelines", "Establish guidelines covering employee data privacy, confidentiality, potential bias in AI-generated recommendations and the importance of human review before making employment-related decisions."],
    ["Monitor Performance and Measure Results", "Evaluate AI implementation by measuring recruitment turnaround time, administrative efficiency, employee satisfaction and overall HR productivity. Continue learning to help HR professionals adapt as AI technologies evolve."],
  ],
  true
);

export const generativeAiTrainingHowTo = howTo(
  "/generative-ai-training-india/",
  "How to Implement Generative AI Training in Your Organisation",
  "A seven-step guide to implementing Generative AI training in organisations, from identifying business requirements and assessing employee skills to selecting AI tools, conducting practical workshops, establishing responsible AI guidelines and measuring training outcomes.",
  [
    ["Identify Business Requirements", "Identify departments and business processes that could benefit from Generative AI. Consider applications in marketing, HR, finance, sales and operations, based on their everyday activities and organisational requirements."],
    ["Assess Employee Skills and Training Needs", "Evaluate employees' existing understanding of AI tools. Determine whether they require foundational AI awareness, practical tool knowledge or advanced prompt engineering and department-specific applications."],
    ["Select Suitable AI Tools", "Identify AI tools that align with business requirements, existing software, budgets and security policies. Involve relevant IT, information security and business teams in the selection process."],
    ["Develop a Structured Training Programme", "Combine foundational AI knowledge with practical workplace applications. Customise the training programme according to employee roles, existing skill levels and organisational objectives."],
    ["Conduct Hands-On Workshops", "Include practical exercises involving structured prompts, email and report drafting, document summarisation, marketing content creation and spreadsheet tasks. Use fictional, anonymised or explicitly approved information during exercises."],
    ["Establish Responsible AI Guidelines", "Explain which AI platforms employees are permitted to use, what information can be shared, how AI-generated content should be verified and which activities require human approval."],
    ["Measure Training Outcomes", "Monitor employee confidence, time taken for selected tasks, quality of AI-assisted work, adoption of approved tools, workflow improvements and employee feedback. Conduct regular reviews and refresher training sessions."],
  ],
  true
);

export const corporateAiTrainingMumbaiHowTo = howTo(
  "/corporate-ai-training-mumbai/",
  "How to Implement Corporate AI Training in Your Organisation",
  "A seven-step guide to implementing corporate AI training, covering business requirements, employee training needs, AI tool selection, structured programme development, practical workshops, responsible AI guidelines and training outcome measurement.",
  [
    ["Identify Business Requirements", "Understand where AI can create value within the organisation. Identify repetitive tasks, documentation activities, reporting requirements, research processes and data analysis workflows that may benefit from AI applications."],
    ["Assess Employee Training Needs", "Identify the AI skills required across different departments. Consider department-specific requirements, such as AI-assisted reporting for finance teams and content generation and research tools for marketing teams."],
    ["Select Relevant AI Tools", "Choose AI tools according to business requirements, existing technology, security policies and employee responsibilities. Consider tools such as ChatGPT, Microsoft Copilot, Google Gemini and suitable AI-powered productivity applications."],
    ["Develop a Structured Training Programme", "Create a training plan covering AI fundamentals, practical workplace applications, prompt engineering and responsible AI usage. Align the programme with employee responsibilities and organisational objectives."],
    ["Conduct Hands-On Workshops", "Organise practical exercises demonstrating how employees can apply AI tools to workplace activities. Include demonstrations, guided exercises and department-specific examples to improve practical understanding."],
    ["Establish Responsible AI Guidelines", "Establish clear organisational guidelines covering data privacy, accuracy checks, confidentiality and acceptable AI usage. Help employees understand the importance of verifying AI-generated information."],
    ["Measure Training Outcomes", "Evaluate programme effectiveness through employee feedback, practical assessments, AI adoption levels and improvements in selected workflows. Use the findings to identify further learning requirements."],
  ],
  true
);

export const agenticAiTrainingHowTo = howTo(
  "/agentic-ai-training-india/",
  "How to Implement Agentic AI in Your Organisation",
  "A seven-step guide to implementing Agentic AI in organisations, covering business process identification, workflow mapping, agent boundaries, technology selection, pilot testing, employee training, governance and performance monitoring.",
  [
    ["Identify Suitable Business Processes", "Identify workflows involving repetitive steps, clear rules, structured information and measurable outcomes. Prioritise manageable processes and avoid beginning with highly sensitive or high-impact activities."],
    ["Map the Current Workflow", "Document each stage of the existing business process, including the people involved, systems used, common exceptions and decisions that require human judgement."],
    ["Define the Agent's Role and Boundaries", "Specify the AI agent's objectives, permitted actions, authorised data sources, connected tools and operational restrictions. Determine which activities require human approval."],
    ["Choose the Right Technology", "Evaluate Agentic AI platforms and tools based on security, integration requirements, scalability, governance requirements and the technical skills available within the organisation."],
    ["Build and Test a Small Pilot", "Start with a limited business use case and test normal scenarios, unusual inputs, errors and situations where the agent should stop and request human assistance before expanding its capabilities."],
    ["Train Employees and Establish Governance", "Train employees to supervise AI agents, verify outputs, handle exceptions and report problems. Establish clear organisational policies covering access permissions, data usage and human oversight."],
    ["Monitor Performance and Improve", "Measure agent accuracy, task completion rates, time saved, exception rates, user feedback and safety incidents. Refine the workflow based on performance before expanding its use across the organisation."],
  ],
  true
);

export const aiFinanceTrainingHowTo = howTo(
  "/ai-training-in-finance/",
  "How to Implement AI Training in Your Finance Department",
  "A seven-step guide to planning and implementing AI training in finance departments, from identifying skill gaps and selecting suitable tools to measuring outcomes and continuing employee learning.",
  [
    ["Identify Finance Processes and Skill Gaps", "Review finance activities such as monthly reporting, reconciliations, budgeting, forecasting and financial analysis. Identify time-consuming tasks and areas where additional AI knowledge could help."],
    ["Identify Suitable AI Tools", "Assess AI tools based on existing systems, security requirements, budgets and business objectives. Involve IT, information security, compliance and finance leaders where appropriate."],
    ["Design Role-Specific Training", "Adapt the training programme for accountants, financial analysts, finance managers and senior leaders according to their responsibilities, technical knowledge and practical requirements."],
    ["Use Hands-On Exercises", "Include practical exercises based on realistic finance scenarios. Use fictional, anonymised or explicitly approved data instead of exposing confidential company or customer information."],
    ["Establish Responsible-Use Guidelines", "Explain which AI tools are approved, what information employees may enter, how AI outputs should be checked and when human review or escalation is necessary."],
    ["Apply Learning to Low-Risk Workflows", "Start applying AI skills to suitable tasks, such as drafting non-sensitive summaries or exploring sample datasets. Validate the results before expanding into more important workflows."],
    ["Measure Outcomes and Continue Learning", "Track time spent on selected tasks, report preparation efficiency, output quality and employee confidence. Update training materials as AI tools, finance processes and organisational requirements evolve."],
  ],
  true
);

export const corporateAiTrainingMumbaiSchema = trainingPage({
  path: "/corporate-ai-training-mumbai/",
  pageName: "Corporate AI Training in Mumbai | Markrich Solutions",
  pageDescription:
    "Corporate AI Training in Mumbai by Markrich Solutions. Help teams use Generative AI, prompt engineering and AI tools for productivity and better decisions.",
  crumb: "Corporate AI Training Mumbai",
  areaServed: { "@type": "City", name: "Mumbai" },
  service: {
    name: "Corporate AI Training in Mumbai",
    type: "Corporate AI Training",
    description:
      "Markrich Solutions provides corporate AI training for organisations in Mumbai, covering AI fundamentals, Generative AI and prompt engineering, AI for business productivity, data analysis and reporting, finance and business operations, and responsible AI and data security.",
    catalogName: "Corporate AI Training Programs",
    offers: [
      "Introduction to Artificial Intelligence",
      "Generative AI and Prompt Engineering",
      "AI for Business Productivity",
      "AI for Data Analysis and Reporting",
      "AI for Finance and Business Operations",
      "Responsible AI and Data Security",
    ],
  },
});

export const agenticAiTrainingSchema = trainingPage({
  path: "/agentic-ai-training-india/",
  pageName: "Agentic AI Training in India | Markrich Solutions",
  pageDescription:
    "Agentic AI Training in India by Markrich Solutions. Learn how AI agents plan multi-step tasks, use approved tools and work safely with human oversight.",
  crumb: "Agentic AI Training India",
  service: {
    name: "Agentic AI Training in India",
    type: "Corporate Agentic AI Training",
    description:
      "Markrich Solutions provides corporate Agentic AI training that helps organisations understand AI agents, design tasks and multi-step workflows, connect approved tools and knowledge sources, apply agents to business processes, and adopt them responsibly with human oversight, security and governance.",
    catalogName: "Agentic AI Training Programs",
    offers: [
      "Fundamentals of Agentic AI",
      "Prompting and Task Design for AI Agents",
      "Tools, Integrations, and Knowledge Sources",
      "Building and Managing Agentic Workflows",
      "Business Applications of Agentic AI",
      "Responsible AI, Security, and Governance",
    ],
  },
});
