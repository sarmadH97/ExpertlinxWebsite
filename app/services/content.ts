type TitledCopy = { title: string; text: string };
type RelatedWork = TitledCopy & { href: string; action?: string };

export const diamondCase = {
  tag: "Manufacturing · Business Central",
  title: "Diamond Architectural Openings, Markham",
  text: "A door, frame and hardware manufacturer moved off its old accounting system onto Business Central, covering finance, sales, purchasing, banking and project costing.",
  href: "/#work-distribution",
  scope: ["Finance", "Sales", "Purchasing", "Banking", "Project costing"],
};

export type Service = {
  slug: "azure-infrastructure" | "microsoft-365" | "dynamics-365" | "business-applications" | "erp-integration" | "custom-software";
  label: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  heading: string;
  intro: string;
  audienceTitle: string;
  audience: string[];
  offeringsTitle: string;
  offeringsIntro: string;
  offerings: TitledCopy[];
  processTitle: string;
  steps: TitledCopy[];
  deliverablesTitle: string;
  deliverables: string[];
  related: RelatedWork[];
  faqs: { question: string; answer: string }[];
  closingTitle: string;
  closingText: string;
  scopeNote?: string;
};

export const services: Service[] = [
  {
    "slug": "azure-infrastructure",
    "label": "Azure Infrastructure",
    "summary": "Set up, migrate and manage your Azure environment",
    "seoTitle": "Azure Infrastructure & Management · ExpertLinx",
    "seoDescription": "Azure setup, migration, security, backup and cost management, plus ongoing support from a Microsoft partner.",
    "eyebrow": "Azure Infrastructure",
    "heading": "A well-run Azure environment, without the guesswork.",
    "intro": "We help you plan, set up and manage Azure so it stays secure, organised and within budget, whether you're moving your first workload or tidying up an environment that has grown over time.",
    "audienceTitle": "Sound familiar?",
    "audience": [
      "You're planning to move servers or apps to Azure and want it done in the right order.",
      "Your Azure bill keeps growing and nobody is quite sure why.",
      "Your environment was set up quickly and now needs proper structure and security.",
      "You need someone to look after Azure day to day so your team can focus elsewhere."
    ],
    "offeringsTitle": "How we help with Azure",
    "offeringsIntro": "We pick up wherever you are, from first setup to ongoing management.",
    "offerings": [
      {
        "title": "Azure foundations",
        "text": "We set up subscriptions, networking, access and policies so your environment has a clear structure from the start."
      },
      {
        "title": "Migration to Azure",
        "text": "We move servers, databases and applications in planned stages, testing each step before switching over."
      },
      {
        "title": "Security & identity",
        "text": "We configure role-based access, Microsoft Entra ID and Microsoft Defender for Cloud to reduce common risks."
      },
      {
        "title": "Backup & recovery",
        "text": "We set up Azure Backup and Site Recovery and test that restores actually work."
      },
      {
        "title": "Cost management",
        "text": "We review what you're paying for, remove waste and set budgets and alerts."
      },
      {
        "title": "Managed Azure support",
        "text": "We monitor, patch and maintain your environment and keep you updated on what's changed."
      }
    ],
    "processTitle": "How a typical Azure engagement runs",
    "steps": [
      {
        "title": "Review",
        "text": "We look at your current setup, costs and goals."
      },
      {
        "title": "Plan",
        "text": "We agree a design, priorities and a fixed scope with you."
      },
      {
        "title": "Build or migrate",
        "text": "We make the changes in stages, with minimal disruption."
      },
      {
        "title": "Hand over or manage",
        "text": "We document everything and either train your team or keep managing it for you."
      }
    ],
    "deliverablesTitle": "What you'll have at the end",
    "deliverables": [
      "A documented Azure setup your team can understand",
      "Access, security and backup configured and tested",
      "Cost budgets and alerts in place",
      "A short list of recommended next steps"
    ],
    "related": [],
    "faqs": [
      {
        "question": "Can you work with an Azure setup someone else built?",
        "answer": "Yes. We start by reviewing what's there, keep what works and fix what doesn't."
      },
      {
        "question": "Will a migration cause downtime?",
        "answer": "Some moves need a short switch-over window. We plan these with you in advance and schedule them at quiet times where possible."
      },
      {
        "question": "Can you help reduce our Azure costs?",
        "answer": "Usually, yes. A cost review often finds unused or oversized resources. We'll tell you what we find before changing anything."
      }
    ],
    "closingTitle": "Not sure where your Azure setup stands?",
    "closingText": "Book a free consultation and we'll talk through your environment and what we'd look at first."
  },
  {
    "slug": "microsoft-365",
    "label": "Microsoft 365 Tenants",
    "summary": "Tenant setup, security and migration",
    "seoTitle": "Microsoft 365 Tenant Setup & Security · ExpertLinx",
    "seoDescription": "Microsoft 365 tenant setup, migration, Entra ID, MFA, Intune and Copilot readiness for growing businesses.",
    "eyebrow": "Microsoft 365 Tenants",
    "heading": "Microsoft 365, set up, customize and integrate securely.",
    "intro": "We set up, customize and integrate Microsoft 365 tenants so your team can sign in, share files and work together, with sensible protection for your data and devices.",
    "audienceTitle": "Sound familiar?",
    "audience": [
      "You're setting up Microsoft 365 for a new business or moving from Google Workspace or another tenant.",
      "Your tenant grew without a plan and permissions are now hard to follow.",
      "You know you need MFA and device policies but aren't sure where to start.",
      "You're considering Copilot and want your data and permissions in order first."
    ],
    "offeringsTitle": "How we help with Microsoft 365",
    "offeringsIntro": "From a brand-new tenant to one that needs a clean-up.",
    "offerings": [
      {
        "title": "Tenant setup",
        "text": "We configure your tenant, domains and users so everything starts in the right place."
      },
      {
        "title": "Email & data migration",
        "text": "We move mailboxes and files from your current system in planned batches."
      },
      {
        "title": "Identity & access",
        "text": "We set up Microsoft Entra ID, multi-factor authentication and conditional access."
      },
      {
        "title": "Device management",
        "text": "We use Intune to manage laptops and phones and apply basic security policies."
      },
      {
        "title": "Teams & SharePoint",
        "text": "We organise Teams and SharePoint so files are easy to find and shared with the right people."
      },
      {
        "title": "Copilot readiness",
        "text": "We review permissions and data sharing so Copilot only surfaces what each person should see."
      }
    ],
    "processTitle": "How a typical Microsoft 365 project runs",
    "steps": [
      {
        "title": "Review",
        "text": "We check your current tenant, licences and security settings."
      },
      {
        "title": "Plan",
        "text": "We agree the setup, migration order and timing with you."
      },
      {
        "title": "Configure & migrate",
        "text": "We make changes in stages and keep your team informed."
      },
      {
        "title": "Hand over",
        "text": "We document the setup and show your admins how to manage it."
      }
    ],
    "deliverablesTitle": "What you'll have at the end",
    "deliverables": [
      "A tenant configured to Microsoft's recommended baseline [confirm wording]",
      "MFA and access policies switched on for your users",
      "Devices enrolled and managed (if in scope)",
      "Clear documentation and admin guidance"
    ],
    "related": [],
    "faqs": [
      {
        "question": "Can you move us from Google Workspace?",
        "answer": "Yes. We plan the move in batches so email and files carry over with as little disruption as possible."
      },
      {
        "question": "Will our staff need training?",
        "answer": "We provide short guidance for users and admins. Larger training programmes can be added if needed."
      }
    ],
    "closingTitle": "Want a second opinion on your tenant?",
    "closingText": "Book a free consultation and we'll walk through your setup with you."
  },
  {
    "slug": "dynamics-365",
    "label": "Dynamics Business Systems",
    "summary": "Business Central and Dynamics 365 rollouts",
    "seoTitle": "Business Central & Dynamics 365 · ExpertLinx",
    "seoDescription": "Business Central and Dynamics 365 rollouts for finance, inventory and customer service, with training and support.",
    "eyebrow": "Dynamics 365 & Business Central",
    "heading": "Business systems that fit how your team works.",
    "intro": "We implement Microsoft Dynamics 365 Business Central and Dynamics 365 apps for finance, inventory and customer service, set up around your processes rather than the other way round.",
    "audienceTitle": "Sound familiar?",
    "audience": [
      "You've outgrown QuickBooks, spreadsheets or an older ERP.",
      "Finance and inventory live in separate systems that never quite match.",
      "Customer requests come in through email and phone with no single place to track them.",
      "You already use Dynamics but it was never fully set up or adopted."
    ],
    "offeringsTitle": "How we help with Dynamics",
    "offeringsIntro": "We focus on the parts of Dynamics most businesses rely on every day.",
    "offerings": [
      {
        "title": "Business Central: finance",
        "text": "We set up your chart of accounts, banking, payables, receivables and reporting."
      },
      {
        "title": "Business Central: inventory",
        "text": "We configure items, locations, purchasing and stock tracking to match how you operate."
      },
      {
        "title": "Dynamics 365 Customer Service",
        "text": "We set up case management so requests are logged, assigned and followed up in one place."
      },
      {
        "title": "Data migration",
        "text": "We move and check your customers, vendors, items and opening balances from your old system."
      },
      {
        "title": "Training & go-live support",
        "text": "We train your users and stay close during the first weeks after go-live."
      },
      {
        "title": "Ongoing support",
        "text": "We help with fixes, changes and improvements as your business grows."
      }
    ],
    "processTitle": "How a typical Dynamics project runs",
    "steps": [
      {
        "title": "Discover",
        "text": "We learn how your finance, inventory or service teams work today."
      },
      {
        "title": "Design & configure",
        "text": "We set up the system and review it with your team as we go."
      },
      {
        "title": "Migrate & test",
        "text": "We load your data and test real scenarios before go-live."
      },
      {
        "title": "Go live & support",
        "text": "We switch over on an agreed date and support your team afterwards."
      }
    ],
    "deliverablesTitle": "What you'll have at the end",
    "deliverables": [
      "A configured system tested with your own data",
      "Users trained on the tasks they do every day",
      "Documentation of key setups and processes",
      "Post go-live support for an agreed period"
    ],
    "related": [
      {
        "title": "Inner City Health Associates, Toronto",
        "text": "Business Central rollout covering finance and inventory.",
        "href": "/#work-icha"
      },
      {
        "title": diamondCase.title,
        "text": "Business Central rollout covering finance, sales, purchasing, banking and project costing.",
        "href": diamondCase.href
      },
      {
        "title": "Nomad Nexus",
        "text": "Dynamics 365 Customer Service setup.",
        "href": "/#work-nomad"
      }
    ],
    "faqs": [
      {
        "question": "How long does a Business Central rollout take?",
        "answer": "It depends on scope. A focused finance rollout is usually shorter than one covering inventory and integrations. We'll give you a timeline after the discovery stage."
      },
      {
        "question": "Can you move our data from QuickBooks or another ERP?",
        "answer": "Yes. We migrate the data you need and agree with you what historical data to bring across."
      },
      {
        "question": "Can Dynamics connect to our other systems?",
        "answer": "Usually, yes. See our ERP Integration service for how we connect Business Central to other tools."
      }
    ],
    "closingTitle": "Thinking about Business Central or Dynamics 365?",
    "closingText": "Book a free consultation and we'll help you work out whether it's the right fit."
  },
  {
    "slug": "business-applications",
    "label": "Business Applications",
    "summary": "Power Apps, Power Automate and Power BI",
    "seoTitle": "Power Apps, Power Automate & Power BI · ExpertLinx",
    "seoDescription": "Practical apps, automated approvals and reports on Microsoft Power Platform to replace spreadsheets and manual work.",
    "eyebrow": "Power Apps · Power Automate · Power BI",
    "heading": "Simple apps and automations for the work spreadsheets can't handle.",
    "intro": "We build practical business apps, approval flows and reports on Microsoft Power Platform, using the Microsoft 365 licences many businesses already have.",
    "audienceTitle": "Sound familiar?",
    "audience": [
      "Important processes run on spreadsheets and email chains.",
      "Approvals get stuck in someone's inbox.",
      "Staff copy the same data between systems by hand.",
      "Managers wait days for reports that should be available on demand."
    ],
    "offeringsTitle": "How we help with business apps",
    "offeringsIntro": "Small, focused tools that solve one problem well.",
    "offerings": [
      {
        "title": "Power Apps",
        "text": "We build simple apps for forms, requests, inspections or tracking, usable on desktop and mobile."
      },
      {
        "title": "Power Automate",
        "text": "We automate approvals, notifications and routine data entry between your systems."
      },
      {
        "title": "Power BI reporting",
        "text": "We build dashboards that pull from your business systems so key figures are easy to see."
      },
      {
        "title": "Dataverse & data setup",
        "text": "We structure your data so apps and reports stay reliable as you add more."
      },
      {
        "title": "Governance",
        "text": "We set sensible rules on who can build and share apps, so things don't get out of hand."
      }
    ],
    "processTitle": "How a typical project runs",
    "steps": [
      {
        "title": "Pick the process",
        "text": "We start with one process that causes the most friction."
      },
      {
        "title": "Build a first version",
        "text": "We build quickly and review it with the people who'll use it."
      },
      {
        "title": "Refine & roll out",
        "text": "We adjust based on feedback and roll it out to the team."
      },
      {
        "title": "Support & extend",
        "text": "We support it and help you decide what to build next."
      }
    ],
    "deliverablesTitle": "What you'll have at the end",
    "deliverables": [
      "A working app, flow or report used by your team",
      "Short user guidance and admin notes",
      "A list of other processes worth improving"
    ],
    "related": [],
    "faqs": [
      {
        "question": "Do we need extra licences?",
        "answer": "Some apps run on standard Microsoft 365 licences; others need Power Apps or Power BI licences. We'll check this with you before building."
      },
      {
        "question": "Can our own staff maintain the apps?",
        "answer": "Often, yes. We keep builds simple and show your team how to make small changes."
      },
      {
        "question": "When is Power Platform not the right choice?",
        "answer": "For complex or high-volume systems, a custom application may suit better. We'll tell you honestly which fits."
      }
    ],
    "closingTitle": "Have a process that needs fixing?",
    "closingText": "Tell us about it in a free consultation and we'll suggest a practical first step.",
    "scopeNote": "Power Platform scope to be confirmed."
  },
  {
    "slug": "erp-integration",
    "label": "Software Development & ERP Integration",
    "summary": "Connect your ERP to the rest of your systems",
    "seoTitle": "ERP Integration & Software Development · ExpertLinx",
    "seoDescription": "Integrations between Business Central, Dynamics, QuickBooks, Acumatica and your other business systems.",
    "eyebrow": "ERP Integration",
    "heading": "Get your ERP and your other systems talking.",
    "intro": "We build integrations between your ERP and the other tools you rely on, so orders, invoices, expenses and stock move between systems without re-typing.",
    "audienceTitle": "Sound familiar?",
    "audience": [
      "Your team keys the same data into two or three systems.",
      "Your ERP, e-commerce, CRM or expense tool don't share information.",
      "Month-end means exporting, fixing and importing spreadsheets.",
      "An existing integration breaks and nobody knows how it works."
    ],
    "offeringsTitle": "How we help with integration",
    "offeringsIntro": "We've built these integrations for our own product, so we know what it takes to keep them running.",
    "offerings": [
      {
        "title": "ERP integrations",
        "text": "We connect Business Central, Dynamics 365, QuickBooks and Acumatica with other business systems."
      },
      {
        "title": "API development",
        "text": "We build and document APIs so your systems can exchange data securely."
      },
      {
        "title": "Workflow & data sync",
        "text": "We set up one-way or two-way sync for records such as customers, orders, invoices and GL entries."
      },
      {
        "title": "Error handling & monitoring",
        "text": "We add logging and alerts so failed syncs are spotted and fixed, not discovered weeks later."
      },
      {
        "title": "Fixing existing integrations",
        "text": "We review integrations someone else built, document them and make them more reliable."
      }
    ],
    "processTitle": "How a typical integration project runs",
    "steps": [
      {
        "title": "Map the data",
        "text": "We agree what moves between which systems, and when."
      },
      {
        "title": "Design",
        "text": "We choose the right approach, such as APIs, Azure Logic Apps or Azure Functions."
      },
      {
        "title": "Build & test",
        "text": "We build the integration and test it against real scenarios and edge cases."
      },
      {
        "title": "Go live & monitor",
        "text": "We switch it on carefully and keep an eye on it after launch."
      }
    ],
    "deliverablesTitle": "What you'll have at the end",
    "deliverables": [
      "A working integration tested with your data",
      "Documentation of what syncs, how and when",
      "Alerts for failed or delayed syncs",
      "Optional ongoing support and maintenance"
    ],
    "related": [
      {
        "title": "ExpenseLinx (our own product)",
        "text": "Two-way sync with Dynamics, QuickBooks and Acumatica, including GL mapping.",
        "href": "/#expenselinx",
        "action": "Explore ExpenseLinx"
      }
    ],
    "faqs": [
      {
        "question": "Which systems can you integrate?",
        "answer": "Most systems with an API. We work most often with Business Central, Dynamics 365, QuickBooks and Acumatica. We'll check your systems before quoting."
      },
      {
        "question": "What happens if a sync fails?",
        "answer": "We build in logging and alerts so problems are flagged quickly and can be fixed or re-run."
      },
      {
        "question": "Can you support an integration after it's built?",
        "answer": "Yes. We offer ongoing support to keep it running as your systems are updated."
      }
    ],
    "closingTitle": "Tired of re-typing data?",
    "closingText": "Book a free consultation and tell us which systems need to connect."
  },
  {
    "slug": "custom-software",
    "label": "Custom Web & Software Solutions",
    "summary": "Web apps, portals and software built to fit",
    "seoTitle": "Custom Web & Software Development · ExpertLinx",
    "seoDescription": "Web apps, customer portals and business software designed, built and supported by ExpertLinx.",
    "eyebrow": "Custom Web & Software",
    "heading": "Software built around your business, not the other way round.",
    "intro": "When off-the-shelf tools don't fit, we design and build web applications, portals and business software that do, and we support them after launch.",
    "audienceTitle": "Sound familiar?",
    "audience": [
      "You've tried off-the-shelf tools and none quite fit your process.",
      "Your customers or partners need a portal to place orders, track jobs or see documents.",
      "You rely on an old in-house system that's hard to change.",
      "You have a product idea and need a team to build it properly."
    ],
    "offeringsTitle": "What we build",
    "offeringsIntro": "We build software the same way we built our own product, ExpenseLinx.",
    "offerings": [
      {
        "title": "Web applications",
        "text": "We build secure, browser-based apps for internal teams or customers."
      },
      {
        "title": "Customer & partner portals",
        "text": "We create portals where users can log in, submit requests and see their information."
      },
      {
        "title": "Legacy modernisation",
        "text": "We rebuild older systems on modern technology, in stages, without losing what works."
      },
      {
        "title": "Cloud hosting on Azure",
        "text": "We host and run applications on Azure with backups and monitoring in place."
      },
      {
        "title": "UX & interface design",
        "text": "We design clear screens and test them with real users before building."
      },
      {
        "title": "Support & enhancements",
        "text": "We fix issues and add features after launch as your needs change."
      }
    ],
    "processTitle": "How a typical build runs",
    "steps": [
      {
        "title": "Scope",
        "text": "We agree the problem, the users and what the first version must do."
      },
      {
        "title": "Design",
        "text": "We map screens and workflows and review them with you before coding."
      },
      {
        "title": "Build in stages",
        "text": "We deliver working pieces regularly so you can see progress and give feedback."
      },
      {
        "title": "Launch & support",
        "text": "We release the software and support it afterwards."
      }
    ],
    "deliverablesTitle": "What you'll have at the end",
    "deliverables": [
      "Working software that you own [confirm IP ownership terms]",
      "Source code and technical documentation",
      "Hosting and deployment set up",
      "A plan for the next round of improvements"
    ],
    "related": [
      {
        "title": "ExpenseLinx (our own product)",
        "text": "An expense management platform we designed, built and run, with multi-level approvals, live budget tracking and GL mapping.",
        "href": "/#expenselinx",
        "action": "Explore ExpenseLinx"
      }
    ],
    "faqs": [
      {
        "question": "How much does custom software cost?",
        "answer": "It depends on scope. We start with a short scoping stage, then give you a fixed quote for the first version. [confirm pricing approach]"
      },
      {
        "question": "Which technologies do you use?",
        "answer": "Mainly Microsoft technologies such as .NET and Azure, alongside modern web frameworks. [confirm stack]"
      },
      {
        "question": "Can you take over software someone else built?",
        "answer": "Often, yes. We review the code first and tell you honestly what we find."
      }
    ],
    "closingTitle": "Have something you need built?",
    "closingText": "Book a free consultation and we'll help you shape a realistic first version."
  }
];

export function servicePath(slug: string) {
  return `/services/${slug}`;
}

export function offeringId(slug: Service["slug"], title: string) {
  const prefix = slug === "azure-infrastructure" ? "azure" : slug;
  return `${prefix}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`;
}
