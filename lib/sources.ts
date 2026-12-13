// The IFRS Foundation pages and documents used as sources on this site.
// If the Foundation moves a page, correct its address here once.
export const sources = {
  standardPage: {
    name: "IFRS 18 standard page",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  },
  implementationPage: {
    name: "IFRS 18 supporting material page",
    url: "https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/",
  },
  projectSummary: {
    name: "IFRS 18 Project Summary (PDF, April 2024)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf",
  },
  effectsAnalysis: {
    name: "IFRS 18 Effects Analysis (PDF, April 2024)",
    url: "https://www.ifrs.org/content/dam/ifrs/publications/amendments/english/2024/effect-analysis-ifrs18-april2024.pdf",
  },
  feedbackStatement: {
    name: "IFRS 18 Feedback Statement (PDF, April 2024)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/feedbackstatement-ifrs18-april2024.pdf",
  },
  pakistanProfile: {
    name: "Pakistan jurisdiction profile",
    url: "https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/pakistan/",
  },
};

// The short names above, for example "projectSummary"
export type SourceName = keyof typeof sources;
