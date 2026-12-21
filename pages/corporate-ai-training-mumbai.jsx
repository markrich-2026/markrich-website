import JsonLd from "@/components/JsonLd";
import { corporateAiTrainingMumbaiSchema, corporateAiTrainingMumbaiHowTo } from "@/lib/schema";
import React, { useState } from "react";
import { NextSeo, FAQPageJsonLd } from "next-seo";
import Link from "next/link";
import SectionHero from "@/components/Section";
import Button from "@/components/Button";
import GoogleReviews from "@/components/GoogleReviews";
import { SectionHeading } from "@/components/TrainingPage";

const PAGE_URL = "https://www.markrich.in/corporate-ai-training-mumbai/";
const META_TITLE = "Corporate AI Training in Mumbai | Markrich Solutions";
const META_DESCRIPTION =
  "Corporate AI Training in Mumbai by Markrich Solutions. Help teams use Generative AI, prompt engineering and AI tools for productivity and better decisions.";
const CTA_TEXT = "Enquire About Corporate AI Training";

const whyNeeded = [
  ["Improve Workplace Productivity", "AI tools can assist employees with drafting emails, preparing reports, summarising documents, conducting research, and organising information. This helps teams reduce time spent on repetitive activities."],
  ["Automate Routine Business Tasks", "AI-powered applications can support repetitive workflows, document processing, data organisation, and other administrative activities, allowing employees to focus on more valuable responsibilities."],
  ["Make Better Business Decisions", "AI can help employees analyse information, identify patterns, summarise data, and generate insights. This can support more informed business decisions."],
  ["Strengthen Employee Skills", "Corporate AI training helps employees understand emerging technologies and develop practical skills that are increasingly relevant across industries."],
  ["Maintain a Competitive Advantage", "Businesses that understand how to use AI effectively may be better positioned to improve efficiency, respond to market changes, and explore new opportunities."],
];

const modules = [
  {
    title: "Introduction to Artificial Intelligence",
    items: [
      "Understanding Artificial Intelligence and Machine Learning.",
      "Introduction to Generative AI.",
      "Applications of AI in business.",
      "Understanding the opportunities and limitations of AI.",
    ],
  },
  {
    title: "Generative AI and Prompt Engineering",
    items: [
      "Using ChatGPT, Google Gemini, and Microsoft Copilot.",
      "Writing effective prompts.",
      "Improving AI-generated responses.",
      "Using AI for research, communication, and content creation.",
    ],
  },
  {
    title: "AI for Business Productivity",
    items: [
      "Drafting professional emails and reports.",
      "Preparing presentations.",
      "Summarising lengthy documents.",
      "Creating meeting notes and action points.",
      "Researching business information.",
    ],
  },
  {
    title: "AI for Data Analysis and Reporting",
    items: [
      "Analysing spreadsheets with AI assistance.",
      "Identifying trends and patterns.",
      "Generating data summaries.",
      "Supporting business reporting.",
      "Using AI alongside Excel and Power BI.",
    ],
  },
  {
    title: "AI for Finance and Business Operations",
    items: [
      "Financial reporting assistance.",
      "Budgeting and forecasting support.",
      "Invoice and document processing.",
      "Identifying unusual data patterns.",
      "Supporting operational workflows.",
    ],
  },
  {
    title: "Responsible AI and Data Security",
    items: [
      "Data privacy and confidentiality.",
      "Verifying AI-generated information.",
      "Understanding AI limitations and errors.",
      "Avoiding the use of sensitive company data in unauthorised tools.",
      "Following organisational AI policies.",
    ],
  },
];

const steps = [
  ["Identify Business Requirements", "Begin by understanding where AI can create value within the organisation. Identify tasks that involve repetitive work, documentation, reporting, research, or data analysis."],
  ["Assess Employee Training Needs", "Different departments require different AI skills. For example, finance teams may need AI-assisted reporting, while marketing teams may benefit from content generation and research tools."],
  ["Select Relevant AI Tools", "Choose tools based on business requirements, existing technology, security policies, and employee responsibilities. Examples include ChatGPT, Microsoft Copilot, Google Gemini, and AI-powered productivity applications."],
  ["Develop a Structured Training Programme", "Create a training plan that covers AI fundamentals, practical applications, prompt engineering, and responsible AI usage."],
  ["Conduct Hands-On Workshops", "Practical exercises help employees understand how to apply AI tools to real workplace activities. Training should include demonstrations, guided exercises, and department-specific examples."],
  ["Establish Responsible AI Guidelines", "Organisations should establish clear guidelines regarding data privacy, accuracy checks, confidentiality, and acceptable AI usage."],
  ["Measure Training Outcomes", "Evaluate the effectiveness of the programme through employee feedback, practical assessments, adoption levels, and improvements in selected workflows."],
];

const industries = [
  ["Banking and Finance", "Financial analysis, reporting, risk monitoring and documentation"],
  ["Human Resources", "Recruitment support, job descriptions and employee communication"],
  ["Marketing and Advertising", "Content creation, campaign research and customer insights"],
  ["Manufacturing", "Process monitoring, quality analysis and operational reporting"],
  ["Retail and E-commerce", "Customer insights, product descriptions and demand analysis"],
  ["IT and Technology", "Coding assistance, documentation and workflow support"],
  ["Consulting and Professional Services", "Research, report preparation and information analysis"],
  ["Education and Training", "Learning materials, assessments and administrative support"],
];

const employeeBenefits = [
  "Develop practical knowledge of AI tools.",
  "Improve everyday productivity.",
  "Strengthen research and analytical skills.",
  "Reduce time spent on repetitive tasks.",
  "Build confidence in using emerging technologies.",
];

const organisationBenefits = [
  "Encourage responsible AI adoption.",
  "Improve operational efficiency.",
  "Support data-driven decision-making.",
  "Identify opportunities for process improvement.",
  "Prepare employees for changing workplace requirements.",
];

const whyMarkrich = [
  "Understand practical applications of AI.",
  "Develop employee confidence through hands-on learning.",
  "Explore AI applications across departments.",
  "Connect AI skills with business objectives.",
  "Build a workforce prepared for changing business needs.",
];

const faqs = [
  {
    question: "What is Corporate AI Training?",
    answer:
      "Corporate AI training is a structured learning programme that helps employees understand and use Artificial Intelligence tools in their professional roles. It covers AI fundamentals, practical applications, productivity tools, and responsible AI usage.",
  },
  {
    question: "Why is AI training important for companies in Mumbai?",
    answer:
      "Mumbai has businesses across finance, banking, technology, retail, manufacturing, and professional services. AI training helps employees develop relevant skills and understand how AI can improve workplace productivity and business processes.",
  },
  {
    question: "Who should attend corporate AI training?",
    answer:
      "AI training can benefit employees, managers, team leaders, finance professionals, HR teams, marketing professionals, analysts, and senior management.",
  },
  {
    question: "Do employees need a technical background to learn AI?",
    answer:
      "No. Many workplace AI tools can be used without programming knowledge. Basic training can help non-technical employees understand AI and apply it to everyday tasks.",
  },
  {
    question: "Which AI tools are covered in corporate training?",
    answer:
      "Depending on the training objectives, programmes may include tools such as ChatGPT, Google Gemini, Microsoft Copilot, and AI-powered applications for productivity, research, content creation, and data analysis.",
  },
  {
    question: "Can AI training be customised for different departments?",
    answer:
      "Yes. Training can be structured around the requirements of individual departments, including finance, HR, marketing, operations, analytics, and management.",
  },
  {
    question: "How long does a corporate AI training programme take?",
    answer:
      "The duration depends on the organisation's objectives, employee skill levels, and topics covered. Training may be organised as a short workshop, a full-day programme, or a structured learning series.",
  },
  {
    question: "How can businesses measure the impact of AI training?",
    answer:
      "Businesses can evaluate training through employee assessments, feedback, adoption of approved AI tools, time saved on selected tasks, and improvements in relevant workflows.",
  },
];

const CheckList = ({ items }) => (
  <ul className="flex flex-col gap-3">
    {items.map((item) => (
      <li key={item} className="flex gap-3 items-start text-[#18181B]">
        <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[#F58A07] text-white text-xs flex items-center justify-center">
          ✓
        </span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const CorporateAITrainingMumbai = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <>
      <JsonLd data={corporateAiTrainingMumbaiSchema} />
      <JsonLd data={corporateAiTrainingMumbaiHowTo} id="howto-schema" />
      <NextSeo
        title={META_TITLE}
        description={META_DESCRIPTION}
        canonical={PAGE_URL}
        openGraph={{
          url: PAGE_URL,
          title: META_TITLE,
          description: META_DESCRIPTION,
          siteName: "Markrichsolutions",
        }}
      />
      <FAQPageJsonLd
        mainEntity={faqs.map((faq) => ({
          questionName: faq.question,
          acceptedAnswerText: faq.answer,
        }))}
      />

      <SectionHero
        background
        metaTitle="Corporate AI Training Mumbai"
        subText="Artificial Intelligence is transforming the way businesses operate, communicate, analyse information, and make decisions. From automating routine tasks to improving customer experiences, AI is becoming an important part of modern business operations."
      >
        <span className="text-[#F58A07]">Corporate AI Training Mumbai:</span>{" "}
        Empowering Businesses with Artificial Intelligence
      </SectionHero>

      {/* Intro */}
      <section className="px-12 pb-16 lg:px-4">
        <div className="container mx-auto max-w-[900px] flex flex-col gap-6 text-[#18181B] leading-relaxed">
          <p>
            For organisations in Mumbai, one of India&apos;s leading financial
            and commercial centres, adopting AI is increasingly important to
            remain competitive. However, successful AI adoption requires more
            than simply introducing new tools. Employees need the knowledge and
            practical skills to use these technologies effectively.
          </p>
          <p>
            Corporate AI Training in Mumbai helps organisations prepare their
            workforce for this changing business environment. Through
            structured training and hands-on learning, employees can understand
            AI applications, improve workplace productivity, and identify
            opportunities to use AI in their daily responsibilities.
          </p>
          <p>
            Markrich Solutions aims to support organisations in developing
            practical business skills through corporate training in AI,
            analytics, finance, leadership, and business excellence.
          </p>
          <div>
            <Button text={CTA_TEXT} highlight link={"/contact-us"} />
          </div>
        </div>
      </section>

      {/* Why needed */}
      <section className="px-12 py-20 bg-[#FAFAFA] lg:px-4">
        <div className="container mx-auto max-w-[1200px] flex flex-col gap-12">
          <div className="flex flex-col gap-4 max-w-[900px]">
            <SectionHeading eyebrow="Why it matters">
              Why Do Businesses in Mumbai Need{" "}
              <span className="text-[#F58A07]">Corporate AI Training?</span>
            </SectionHeading>
            <p className="text-[#18181B] leading-relaxed">
              Mumbai has a diverse business environment, with organisations
              across banking, financial services, consulting, manufacturing,
              retail, media, technology, and professional services. As
              businesses increasingly explore AI-powered solutions, employees
              need to understand how these tools can support their work.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 lg:grid-cols-2 md:grid-cols-1">
            {whyNeeded.map(([title, text], index) => (
              <div
                key={title}
                className="flex flex-col gap-4 bg-white rounded-2xl p-8 shadow-sm border border-[#E5E7EB] md:p-6"
              >
                <span className="h-10 w-10 rounded-full bg-[#F58A07] text-white font-semibold flex items-center justify-center">
                  {index + 1}
                </span>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="text-slate-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training modules */}
      <section className="px-12 py-20 lg:px-4">
        <div className="container mx-auto max-w-[1200px] flex flex-col gap-12">
          <div className="flex flex-col gap-4 max-w-[900px]">
            <SectionHeading eyebrow="Programme">
              What Does{" "}
              <span className="text-[#F58A07]">Corporate AI Training</span>{" "}
              Include?
            </SectionHeading>
            <p className="text-[#18181B] leading-relaxed">
              A structured corporate AI training programme should combine AI
              fundamentals with practical workplace applications. The training
              can be adapted according to an organisation&apos;s industry,
              employee roles, and business objectives.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 lg:grid-cols-2 md:grid-cols-1">
            {modules.map((module) => (
              <div
                key={module.title}
                className="flex flex-col gap-4 bg-white rounded-2xl p-8 shadow-sm border border-[#E5E7EB] md:p-6"
              >
                <h3 className="text-xl font-semibold">{module.title}</h3>
                <ul className="flex flex-col gap-2 list-disc pl-5 text-slate-600 leading-relaxed">
                  {module.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation steps */}
      <section className="px-12 py-20 bg-[#FAFAFA] lg:px-4">
        <div className="container mx-auto max-w-[1200px] flex flex-col gap-12">
          <div className="flex flex-col gap-4 max-w-[900px]">
            <SectionHeading eyebrow="Step by step">
              How to Implement Corporate AI Training in{" "}
              <span className="text-[#F58A07]">Your Organisation</span>
            </SectionHeading>
            <p className="text-[#18181B] leading-relaxed">
              Introducing AI training requires a structured approach.
              Organisations should identify their business requirements and
              ensure employees receive practical training relevant to their
              responsibilities.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 lg:grid-cols-2 md:grid-cols-1">
            {steps.map(([title, text], index) => (
              <div
                key={title}
                className="flex flex-col gap-4 bg-white rounded-2xl p-6 shadow-sm border border-[#E5E7EB]"
              >
                <span className="h-10 w-10 rounded-full bg-[#F58A07] text-white font-semibold flex items-center justify-center">
                  {index + 1}
                </span>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <div>
            <Button text={CTA_TEXT} highlight link={"/contact-us"} />
          </div>
        </div>
      </section>

      {/* Industries table */}
      <section className="px-12 py-20 lg:px-4">
        <div className="container mx-auto max-w-[1200px] flex flex-col gap-10">
          <div className="flex flex-col gap-4 max-w-[900px]">
            <SectionHeading eyebrow="Industries">
              Industries That Can Benefit from{" "}
              <span className="text-[#F58A07]">Corporate AI Training in Mumbai</span>
            </SectionHeading>
            <p className="text-[#18181B] leading-relaxed">
              AI is relevant across a wide range of industries. Corporate AI
              training can help employees understand how to apply AI tools to
              their specific business functions.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="bg-[#F58A07] text-white">
                <tr>
                  <th className="p-4 font-semibold">Industry</th>
                  <th className="p-4 font-semibold">Potential AI Applications</th>
                </tr>
              </thead>
              <tbody>
                {industries.map(([industry, use], index) => (
                  <tr key={industry} className={index % 2 ? "bg-[#FFF7ED]" : "bg-white"}>
                    <td className="p-4 font-semibold text-[#18181B]">{industry}</td>
                    <td className="p-4 text-slate-600">{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="px-12 py-20 bg-[#FAFAFA] lg:px-4">
        <div className="container mx-auto max-w-[1200px] flex flex-col gap-10">
          <SectionHeading eyebrow="Benefits">
            Benefits of Corporate AI Training for{" "}
            <span className="text-[#F58A07]">Employees and Organisations</span>
          </SectionHeading>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-1">
            <div className="flex flex-col gap-5 bg-[#F3FBFF] rounded-2xl p-8 md:p-6">
              <h3 className="text-2xl font-semibold">Benefits for Employees</h3>
              <CheckList items={employeeBenefits} />
            </div>
            <div className="flex flex-col gap-5 bg-[#FFF7ED] rounded-2xl p-8 md:p-6">
              <h3 className="text-2xl font-semibold">Benefits for Organisations</h3>
              <CheckList items={organisationBenefits} />
            </div>
          </div>
        </div>
      </section>

      {/* Why Markrich */}
      <section className="px-12 py-20 lg:px-4">
        <div className="container mx-auto max-w-[1200px] flex gap-16 items-start lg:flex-col lg:gap-10">
          <div className="flex flex-col gap-4 max-w-[480px] lg:max-w-none">
            <SectionHeading eyebrow="Markrich">
              Why Choose <span className="text-[#F58A07]">Markrich Solutions</span>{" "}
              for Corporate AI Training in Mumbai?
            </SectionHeading>
            <p className="text-[#18181B] leading-relaxed">
              Organisations need training that connects technology with real
              business requirements. AI training should not focus only on
              explaining tools; it should also demonstrate how employees can use
              them in their professional roles.
            </p>
            <p className="text-[#18181B] leading-relaxed">
              Markrich Solutions focuses on corporate learning and business
              skill development across areas such as finance, analytics,
              leadership, and business excellence.
            </p>
          </div>
          <div className="flex flex-col gap-5 bg-[#FFF7ED] rounded-2xl p-8 w-full md:p-6">
            <p className="font-medium text-[#18181B]">
              A business-focused AI training approach can help organisations:
            </p>
            <CheckList items={whyMarkrich} />
            <p className="text-slate-600 leading-relaxed">
              Training programmes can be aligned with organisational
              requirements, employee skill levels, and relevant business
              functions.
            </p>
          </div>
        </div>
      </section>

      <GoogleReviews />

      {/* FAQs */}
      <section className="py-20 px-6 bg-[#FAFAFA]">
        <div className="max-w-[900px] mx-auto">
          <h2 className="text-4xl md:text-3xl font-semibold text-black mb-10 text-center">
            Frequently Asked <span className="text-[#F58A07]">Questions</span>
          </h2>
          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-[20px] border border-[#E5E7EB] overflow-hidden"
              >
                <button
                  onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                  className="w-full flex justify-between items-center gap-4 p-6 text-left"
                >
                  <h3
                    className={`text-lg font-medium transition-colors duration-300 ${
                      activeIndex === index ? "text-[#F58A07]" : "text-[#18181B]"
                    }`}
                  >
                    {faq.question}
                  </h3>
                  <span className="text-2xl text-[#F58A07]">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </button>
                {activeIndex === index && (
                  <div className="px-6 pb-6 text-[#52525B] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-12 py-20 lg:px-4">
        <div className="container mx-auto max-w-6xl rounded-2xl bg-gradient-to-br from-[#FFF7ED] to-[#F1F9FF] p-14 flex flex-col gap-6 items-center text-center md:p-8 md:items-start md:text-left">
          <h2 className="text-4xl font-semibold tracking-tight md:text-3xl">
            Prepare Your Workforce for the{" "}
            <span className="text-[#F58A07]">AI-Driven Future</span>
          </h2>
          <p className="max-w-[800px] text-[#18181B]">
            Artificial Intelligence is changing the way businesses work, and
            employees need the right skills to adapt. Corporate AI training can
            help organisations move beyond awareness and develop practical
            capabilities that support productivity, innovation, and better
            business decisions.
          </p>
          <p className="max-w-[800px] text-[#18181B]">
            For organisations looking to build AI capabilities across their
            workforce, Markrich Solutions can help explore corporate training
            requirements aligned with business needs.
          </p>
          <div className="flex gap-4 md:flex-col">
            <Button text={CTA_TEXT} highlight link={"/contact-us"} />
            <Link href="/training-solutions" className="self-center text-[#ED3630] font-semibold">
              View all training solutions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default CorporateAITrainingMumbai;
