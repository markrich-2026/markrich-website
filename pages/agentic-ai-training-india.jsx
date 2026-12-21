import JsonLd from "@/components/JsonLd";
import { agenticAiTrainingSchema, agenticAiTrainingHowTo } from "@/lib/schema";
import React, { useState } from "react";
import { NextSeo, FAQPageJsonLd } from "next-seo";
import Link from "next/link";
import SectionHero from "@/components/Section";
import Button from "@/components/Button";
import GoogleReviews from "@/components/GoogleReviews";
import { SectionHeading } from "@/components/TrainingPage";

const PAGE_URL = "https://www.markrich.in/agentic-ai-training-india/";
const META_TITLE = "Agentic AI Training in India | Markrich Solutions";
const META_DESCRIPTION =
  "Agentic AI Training in India by Markrich Solutions. Learn how AI agents plan multi-step tasks, use approved tools and work safely with human oversight.";
const CTA_TEXT = "Enquire About Agentic AI Training";

const comparison = [
  ["Main purpose", "Creates content or responds to prompts.", "Works towards a goal through a sequence of steps and actions."],
  ["Typical interaction", "A user asks a question or gives an instruction.", "A user defines a goal; the agent plans and performs permitted steps."],
  ["Use of tools", "May use tools when prompted or enabled.", "Can select and use approved tools as part of a workflow."],
  ["Workflow", "Often focused on an individual response or task.", "Can coordinate multi-step processes across systems."],
  ["Human involvement", "Users review and apply the output.", "Human approval and oversight should be built into important actions."],
];

const whyNeeded = [
  ["Move Beyond Basic AI Assistance", "Employees can learn how AI agents differ from chat-based tools and how agents may support processes involving several connected steps."],
  ["Improve Workflow Efficiency", "Well-designed agentic workflows can help coordinate repetitive activities such as information gathering, document preparation, task routing, and status updates."],
  ["Support Better Access to Information", "Agents can be designed to retrieve and organise information from approved knowledge sources, helping employees find relevant material more efficiently."],
  ["Connect Business Tools and Processes", "With suitable integrations and permissions, agents can work across approved applications and help reduce manual hand-offs between tasks."],
  ["Build Future-Ready Skills", "Training helps employees, managers, and technology teams understand agentic systems, evaluate use cases, and participate in responsible adoption."],
];

const modules = [
  {
    title: "Fundamentals of Agentic AI",
    items: [
      "Understanding AI agents and agentic systems.",
      "How agents differ from traditional automation and generative AI.",
      "Goals, tasks, planning, memory, and tool use.",
      "Common agent architectures and use cases.",
      "Understanding the limitations of autonomous systems.",
    ],
  },
  {
    title: "Prompting and Task Design for AI Agents",
    items: [
      "Defining clear goals and expected outcomes.",
      "Breaking complex tasks into smaller steps.",
      "Providing context, constraints, and instructions.",
      "Designing useful inputs and output formats.",
      "Testing instructions for consistency and reliability.",
    ],
  },
  {
    title: "Tools, Integrations, and Knowledge Sources",
    items: [
      "Understanding how agents use approved tools and APIs.",
      "Connecting agents to authorised business information.",
      "Retrieval and knowledge-grounded responses.",
      "Permissions, access controls, and data boundaries.",
      "Understanding integrations with workplace applications.",
    ],
  },
  {
    title: "Building and Managing Agentic Workflows",
    items: [
      "Mapping a business process before automation.",
      "Designing multi-step workflows and decision points.",
      "Using human approval checkpoints.",
      "Handling errors, exceptions, and incomplete information.",
      "Testing workflows before wider deployment.",
    ],
  },
  {
    title: "Business Applications of Agentic AI",
    items: [
      "Research and information gathering.",
      "Document and report preparation support.",
      "Customer enquiry routing and service assistance.",
      "Internal knowledge and employee support.",
      "Task coordination and operational workflow assistance.",
    ],
  },
  {
    title: "Responsible AI, Security, and Governance",
    items: [
      "Data privacy and confidentiality.",
      "Least-privilege access and permission management.",
      "Human oversight for consequential actions.",
      "Monitoring, audit trails, and accountability.",
      "Testing for errors, bias, misuse, and unexpected behaviour.",
    ],
  },
];

const steps = [
  ["Identify Suitable Business Processes", "Look for workflows involving repeated steps, clear rules, structured information, and measurable outcomes. Avoid beginning with highly sensitive or high-impact processes."],
  ["Map the Current Workflow", "Document each step, the people involved, the systems used, common exceptions, and the decisions that require human judgement."],
  ["Define the Agent's Role and Boundaries", "Specify the agent's objective, permitted actions, data sources, tools, and restrictions. Decide which actions require human approval."],
  ["Choose the Right Technology", "Evaluate platforms and tools based on security, integration requirements, scalability, governance, and the skills available within the organisation."],
  ["Build and Test a Small Pilot", "Start with a limited use case. Test normal scenarios, unusual inputs, errors, and situations where the agent should stop and ask for help."],
  ["Train Employees and Establish Governance", "Help employees understand how to supervise agents, verify outputs, handle exceptions, and report problems. Set clear policies for access and data use."],
  ["Monitor Performance and Improve", "Measure accuracy, completion rates, time saved, exception rates, user feedback, and safety incidents. Refine the workflow before expanding its use."],
];

const industries = [
  ["Banking and Financial Services", "Internal research support, document workflows, customer service routing, and compliance preparation with human review."],
  ["Human Resources", "Candidate information organisation, onboarding task coordination, and employee query support."],
  ["Marketing and Sales", "Campaign research, lead information organisation, content workflow coordination, and CRM task assistance."],
  ["Manufacturing", "Maintenance information retrieval, production workflow coordination, and operational reporting support."],
  ["Retail and E-commerce", "Product information workflows, customer enquiry routing, and order-status support."],
  ["IT and Technology", "IT service desk triage, software documentation assistance, and controlled development workflow support."],
  ["Consulting and Professional Services", "Research coordination, document preparation, knowledge retrieval, and project administration."],
  ["Education and Training", "Learning resource organisation, administrative support, and learner query routing."],
];

const employeeBenefits = [
  "Understand how AI agents work and where they can be useful.",
  "Learn to define tasks, goals, and constraints clearly.",
  "Develop skills to supervise and evaluate AI-assisted workflows.",
  "Improve confidence in working with emerging AI systems.",
  "Recognise when human judgement and approval are essential.",
];

const organisationBenefits = [
  "Identify suitable opportunities for workflow automation.",
  "Reduce manual coordination in selected processes.",
  "Improve consistency in repeatable business workflows.",
  "Support employees with faster access to approved information.",
  "Build a foundation for responsible and measurable AI adoption.",
];

const whyMarkrich = [
  "Understand the business potential and limitations of AI agents.",
  "Identify practical use cases across departments.",
  "Build employee awareness of agent supervision and responsible usage.",
  "Connect AI learning with workflow and business objectives.",
  "Develop a foundation for informed AI adoption.",
];

const faqs = [
  {
    question: "What is Agentic AI Training?",
    answer:
      "Agentic AI training in India helps employees and organisations understand AI agents, how they plan and perform multi-step tasks, how they use approved tools, and how to supervise them responsibly.",
  },
  {
    question: "How is Agentic AI different from Generative AI?",
    answer:
      "Generative AI primarily creates content such as text, images, or summaries in response to prompts. Agentic AI focuses on pursuing a goal through a sequence of steps, potentially using tools and connected systems to complete a workflow.",
  },
  {
    question: "Who should attend Agentic AI training?",
    answer:
      "Business leaders, managers, operations teams, analysts, IT professionals, process owners, and employees involved in digital transformation can benefit. The technical depth should match the participants' roles.",
  },
  {
    question: "Do employees need coding knowledge?",
    answer:
      "Not necessarily. Business-focused training can introduce agent concepts and workflow design without requiring programming. More technical sessions may cover APIs, integrations, and agent development.",
  },
  {
    question: "What tasks can AI agents perform?",
    answer:
      "Depending on their design and permissions, agents may retrieve information, organise documents, prepare drafts, route requests, coordinate tasks, and interact with approved business tools. Important actions should include suitable human review.",
  },
  {
    question: "Is Agentic AI safe for business use?",
    answer:
      "It can be used more responsibly when organisations apply access controls, limited permissions, testing, monitoring, audit trails, data protection, and human approval for consequential actions. No AI system should be assumed to be error-free.",
  },
  {
    question: "Can Agentic AI be used across different departments?",
    answer:
      "Potential applications exist in finance, HR, marketing, sales, IT, customer service, operations, and administration. Each use case should be assessed for suitability, risk, and data requirements.",
  },
  {
    question: "How long does an Agentic AI training programme take?",
    answer:
      "Duration depends on the participants, learning objectives, and technical depth. It may be delivered as an introductory workshop, a practical programme, or a multi-session learning series.",
  },
  {
    question: "How can an organisation measure the impact of Agentic AI?",
    answer:
      "Organisations can track workflow completion, accuracy, exception rates, time saved, employee feedback, cost implications, and safety or compliance incidents.",
  },
  {
    question: "What is the first step towards adopting Agentic AI?",
    answer:
      "Start by selecting a well-defined, low-risk workflow with measurable outcomes. Map the process, set clear permissions and approval points, and test a limited pilot before expanding.",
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

const AgenticAITrainingIndia = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <>
      <JsonLd data={agenticAiTrainingSchema} />
      <JsonLd data={agenticAiTrainingHowTo} id="howto-schema" />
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
        metaTitle="Agentic AI Training India"
        subText="Artificial Intelligence is moving beyond answering questions and generating content. A newer development, known as Agentic AI, enables AI systems to work towards defined goals by planning steps, using approved tools, accessing relevant information, and carrying out multi-step tasks with varying levels of human supervision."
      >
        <span className="text-[#F58A07]">Agentic AI Training India:</span>{" "}
        Preparing Businesses for the Next Generation of Intelligent Automation
      </SectionHero>

      {/* Intro */}
      <section className="px-12 pb-16 lg:px-4">
        <div className="container mx-auto max-w-[900px] flex flex-col gap-6 text-[#18181B] leading-relaxed">
          <p>
            For businesses in India, Agentic AI creates opportunities to
            rethink how work gets done. Instead of using AI only to draft an
            email or summarise a document, organisations can explore AI agents
            that coordinate workflows, retrieve information, prepare outputs,
            and support processes across different business functions.
          </p>
          <p>
            However, adopting Agentic AI requires more than access to
            technology. Employees and decision-makers need to understand how
            agents work, where they are useful, how to set boundaries, and when
            human approval is necessary.
          </p>
          <p>
            Agentic AI Training in India can help organisations build this
            understanding through structured learning and practical exercises.
            Markrich Solutions focuses on corporate learning and business skill
            development across AI, analytics, finance, leadership, and business
            excellence.
          </p>
          <div>
            <Button text={CTA_TEXT} highlight link={"/contact-us"} />
          </div>
        </div>
      </section>

      {/* What is it */}
      <section className="px-12 py-20 bg-[#FAFAFA] lg:px-4">
        <div className="container mx-auto max-w-[900px] flex flex-col gap-6">
          <SectionHeading eyebrow="Overview">
            What Is <span className="text-[#F58A07]">Agentic AI?</span>
          </SectionHeading>
          <p className="text-[#18181B] leading-relaxed">
            Agentic AI refers to AI systems designed to pursue a goal by
            carrying out a sequence of actions. Depending on their design and
            permissions, AI agents may break a task into smaller steps, use
            connected tools, retrieve information, evaluate results, and decide
            what action to take next.
          </p>
          <p className="text-[#18181B] leading-relaxed">
            For example, a conventional generative AI tool may draft a meeting
            summary when prompted. An AI agent-based workflow could, within
            approved permissions, retrieve meeting notes, identify action
            items, prepare follow-up drafts, and request a person&apos;s
            approval before sending them.
          </p>
          <p className="text-[#18181B] leading-relaxed">
            Agentic AI does not mean that a system should operate without
            supervision. Its actions must be limited by clear permissions,
            reliable data access, testing, monitoring, and human review.
          </p>
        </div>
      </section>

      {/* Comparison table */}
      <section className="px-12 py-20 lg:px-4">
        <div className="container mx-auto max-w-[1200px] flex flex-col gap-10">
          <SectionHeading eyebrow="Comparison">
            Generative AI vs Agentic AI:{" "}
            <span className="text-[#F58A07]">What Is the Difference?</span>
          </SectionHeading>

          <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[#F58A07] text-white">
                <tr>
                  <th className="p-4 font-semibold">Area</th>
                  <th className="p-4 font-semibold">Generative AI</th>
                  <th className="p-4 font-semibold">Agentic AI</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(([area, generative, agentic], index) => (
                  <tr key={area} className={index % 2 ? "bg-[#FFF7ED]" : "bg-white"}>
                    <td className="p-4 font-semibold text-[#18181B]">{area}</td>
                    <td className="p-4 text-slate-600">{generative}</td>
                    <td className="p-4 text-slate-600">{agentic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why needed */}
      <section className="px-12 py-20 bg-[#FAFAFA] lg:px-4">
        <div className="container mx-auto max-w-[1200px] flex flex-col gap-12">
          <div className="flex flex-col gap-4 max-w-[900px]">
            <SectionHeading eyebrow="Why it matters">
              Why Do Businesses in India Need{" "}
              <span className="text-[#F58A07]">Agentic AI Training?</span>
            </SectionHeading>
            <p className="text-[#18181B] leading-relaxed">
              Organisations across India are exploring automation, digital
              transformation, and more efficient ways to manage information and
              business processes. Agentic AI may support these goals when
              applied to suitable workflows with appropriate safeguards.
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
              <span className="text-[#F58A07]">Agentic AI Training</span>{" "}
              Include?
            </SectionHeading>
            <p className="text-[#18181B] leading-relaxed">
              A corporate Agentic AI training programme should explain the
              concepts behind AI agents and demonstrate how they can be applied
              to practical business workflows. The depth of technical content
              can be adjusted for business users, managers, analysts, and
              technical teams.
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

          <div>
            <Button text={CTA_TEXT} highlight link={"/contact-us"} />
          </div>
        </div>
      </section>

      {/* Implementation steps */}
      <section className="px-12 py-20 bg-[#FAFAFA] lg:px-4">
        <div className="container mx-auto max-w-[1200px] flex flex-col gap-12">
          <div className="flex flex-col gap-4 max-w-[900px]">
            <SectionHeading eyebrow="Step by step">
              How to Implement Agentic AI in{" "}
              <span className="text-[#F58A07]">Your Organisation</span>
            </SectionHeading>
            <p className="text-[#18181B] leading-relaxed">
              Successful adoption begins with a clear business problem, not with
              choosing an AI tool first. Organisations should start with a
              manageable workflow, assess the risks, and introduce agentic
              capabilities in stages.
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
        </div>
      </section>

      {/* Industries table */}
      <section className="px-12 py-20 lg:px-4">
        <div className="container mx-auto max-w-[1200px] flex flex-col gap-10">
          <div className="flex flex-col gap-4 max-w-[900px]">
            <SectionHeading eyebrow="Industries">
              Industries That Can Benefit from{" "}
              <span className="text-[#F58A07]">Agentic AI in India</span>
            </SectionHeading>
            <p className="text-[#18181B] leading-relaxed">
              Agentic AI may support different industries, depending on the
              nature of their processes, technology environment, and regulatory
              obligations. Examples include:
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="bg-[#F58A07] text-white">
                <tr>
                  <th className="p-4 font-semibold">Industry</th>
                  <th className="p-4 font-semibold">Potential Applications</th>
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
            Benefits of Agentic AI Training in India for{" "}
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
              for Agentic AI Training?
            </SectionHeading>
            <p className="text-[#18181B] leading-relaxed">
              Agentic AI training should connect emerging technology with real
              business requirements. Employees need to understand not only what
              AI agents can do, but also how to define suitable tasks, manage
              risks, and maintain human oversight.
            </p>
            <p className="text-[#18181B] leading-relaxed">
              Markrich Solutions focuses on corporate learning and business
              skill development across areas such as finance, analytics,
              leadership, and business excellence.
            </p>
          </div>
          <div className="flex flex-col gap-5 bg-[#FFF7ED] rounded-2xl p-8 w-full md:p-6">
            <p className="font-medium text-[#18181B]">
              A business-focused Agentic AI learning approach can help
              organisations:
            </p>
            <CheckList items={whyMarkrich} />
            <p className="text-slate-600 leading-relaxed">
              Training topics and practical exercises should be aligned with the
              organisation&apos;s technology environment, employee roles, and
              learning objectives.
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
            Prepare Your Organisation for the{" "}
            <span className="text-[#F58A07]">Agentic AI Era</span>
          </h2>
          <p className="max-w-[800px] text-[#18181B]">
            Agentic AI represents an important development in how organisations
            may use artificial intelligence. By helping systems coordinate
            multi-step tasks and interact with approved tools, it creates new
            possibilities for business process support and workflow
            automation.
          </p>
          <p className="max-w-[800px] text-[#18181B]">
            However, successful adoption depends on clear objectives, suitable
            technology, employee understanding, strong governance, and human
            oversight. Training can help organisations evaluate opportunities
            and build the capabilities needed to use agentic systems
            responsibly.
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

export default AgenticAITrainingIndia;
