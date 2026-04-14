"use client";

export function Experience() {
  const experiences = [
    {
      company: "Gim Info Solutions Pvt Ltd. (GimBooks)",
      position: "SDE1",
      period: "August 2024 - Present",
      description:
        "Leading business accounting app with 40L+ downloads, 1Cr+ invoices, 7L+ E-Way bills, and 5K+ GST returns.",
      projects: [
        {
          name: "GimBooks Platform",
          tech: ["Nuxt.js", "Vuetify", "Vuex"],
          modules: [
            "Invoice ↔ Challan Conversion",
            "Document Restore : Permanent Delete",
            "Refund Vouchers",
            "E-WayBill 2FA",
            "Balance Sheet and P&L",
            "Third Party Integrations - Digital Signature (eMudhra) Integration, Ryze Implementation",
            "Upgrade UI to Version 2 : Payment Receipt, Payments Made, Purchase",
            "Implemented Logout from All Devices",
          ],
        },
        {
          name: "Jewellery CRM",
          tech: ["React", "Next.js", "Tailwind CSS", "ShadCN UI"],
          description:
            "CRM system for jewellery stores to manage customers, sales, visits, leads, and referrals. Implemented an inbox section with WebSocket integration, enabling seamless real-time two-way communication for instant messaging and notifications.",
        },
      ],
    },
    {
      company: "CodeNicely Software Services LLP",
      position: "Associate Software Developer",
      period: "January 2024 - August 2024",
      projects: [
        {
          name: "KwikLoan",
          tech: ["Vue.js", "Vuex"],
          description:
            "Loan facilitation platform connecting banks and borrowers.",
        },
        {
          name: "Aarang - Nursery Management System",
          tech: ["Vue.js", "Vuex"],
          description:
            "System for managing nursery operations and inventory.",
        },
        {
          name: "BodSquad",
          tech: ["Nuxt.js"],
          description: "Gym Management System.",
        },
      ],
    },
  ];

  return (
    <section id="experience" className="container py-20">
      <div className="w-[60%] mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-12">Work Experience</h2>
        <div className="space-y-12 ml-4 md:ml-6 lg:ml-8">
        {experiences.map((exp, idx) => (
          <div key={idx} className="border-l-2 border-primary pl-6 relative">
            <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-primary"></div>
            <div className="space-y-2">
              <h3 className="text-2xl md:text-3xl font-semibold">{exp.position}</h3>
              <p className="text-xl md:text-2xl lg:text-3xl text-yellow-400 font-medium">{exp.company}</p>
              <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground font-bold">{exp.period}</p>
              {exp.description && (
                <p className="text-muted-foreground mt-4 text-lg md:text-xl lg:text-2xl">{exp.description}</p>
              )}
              <div className="mt-6 space-y-6">
                {exp.projects.map((project, pIdx) => (
                  <div key={pIdx} className="space-y-3">
                    <h4 className="font-semibold text-2xl md:text-3xl lg:text-4xl mb-2">{project.name}</h4>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.tech.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-lg md:text-xl"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.description && (
                      <p className="text-muted-foreground text-lg md:text-xl lg:text-2xl">
                        {project.description}
                      </p>
                    )}
                    {'modules' in project && project.modules && (
                      <ul className="list-disc list-inside text-lg md:text-xl lg:text-2xl text-muted-foreground mt-2 space-y-1">
                        {project.modules.map((module: string, mIdx: number) => (
                          <li key={mIdx}>{module}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}

