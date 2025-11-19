"use client";

export function Experience() {
  const experiences = [
    {
      company: "GimBooks",
      position: "Frontend Developer",
      period: "August 2024 - Present",
      description:
        "Leading business accounting app with 40L+ downloads, 1Cr+ invoices, 7L+ E-Way bills, and 5K+ GST returns.",
      projects: [
        {
          name: "GimBooks Platform",
          tech: ["Nuxt.js", "Vuetify", "Vuex"],
          modules: [
            "Invoice ↔ Challan Conversion",
            "Document Restore, Refund Vouchers",
            "E-WayBill 2FA, Balance Sheet, P&L",
            "Third Party Integrations - Digital Signature (eMudhra) Integration, Ryze Implementation",
          ],
        },
        {
          name: "Jewellery CRM",
          tech: ["React", "Next.js", "Tailwind CSS", "ShadCN UI"],
          description:
            "CRM system for jewellery stores to manage customers, sales, visits, leads, and referrals.",
        },
      ],
    },
    {
      company: "CodeNicely Software Services LLP",
      position: "Frontend Developer",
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
      <h2 className="text-3xl md:text-4xl font-bold mb-12">Work Experience</h2>
      <div className="space-y-12">
        {experiences.map((exp, idx) => (
          <div key={idx} className="border-l-2 border-primary pl-6 relative">
            <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-primary"></div>
            <div className="space-y-2">
              <h3 className="text-2xl font-semibold">{exp.position}</h3>
              <p className="text-lg text-primary font-medium">{exp.company}</p>
              <p className="text-sm text-muted-foreground">{exp.period}</p>
              {exp.description && (
                <p className="text-muted-foreground mt-4">{exp.description}</p>
              )}
              <div className="mt-6 space-y-6">
                {exp.projects.map((project, pIdx) => (
                  <div key={pIdx} className="bg-card p-4 rounded-lg border">
                    <h4 className="font-semibold text-lg mb-2">{project.name}</h4>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.tech.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.description && (
                      <p className="text-muted-foreground text-sm">
                        {project.description}
                      </p>
                    )}
                    {project.modules && (
                      <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
                        {project.modules.map((module, mIdx) => (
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
    </section>
  );
}

