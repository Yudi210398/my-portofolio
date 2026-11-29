import type { CaseStudyArticle } from "@/types/project";

export const mifoCaseStudy: CaseStudyArticle = {
  subtitle: "Digital Media & Storytelling Platform",
  summary: "A digital content platform designed to bring reflective standalone content and episodic storytelling into a centralized publishing and content management experience.",
  statusLabel: "In Progress",
  stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "React"],
  sourceNote: "This case study describes the product design, intended architecture, and current development milestones.",
  sectionNavigation: true,
  sections: [
    {
      id: "project-overview",
      title: "Project Overview",
      blocks: [{
        paragraphs: [
          "MIFO is a personal digital media project focused on everyday psychology, human behavior, relationships, and reflective storytelling.",
          "The website is designed to become a centralized platform for discovering and managing MIFO content.",
        ],
      }],
    },
    {
      id: "background-problem",
      title: "Background & Problem",
      blocks: [{
        paragraphs: [
          "MIFO relies on social media platforms for content distribution. The website is intended to provide an independent content archive, a more structured browsing experience, and greater control over content presentation.",
        ],
      }],
    },
    {
      id: "product-goals",
      title: "Product Goals",
      blocks: [{
        points: [
          "Establish an independent digital home for MIFO.",
          "Organize reflective content into a structured experience.",
          "Support standalone content and episodic storytelling.",
          "Provide centralized editorial content management.",
          "Establish a maintainable foundation for future development.",
        ],
      }],
    },
    {
      id: "product-structure",
      title: "Product Structure",
      columns: true,
      blocks: [
        {
          title: "MIFO Regular",
          paragraphs: ["Standalone reflective content focused on everyday psychology and human behavior."],
          diagram: {
            label: "Standalone reading",
            items: ["Browse content", "Open a post"],
          },
        },
        {
          title: "MIFO SERIES",
          paragraphs: ["Story-based episodic content with a structured viewing experience."],
          diagram: {
            label: "Series structure",
            items: ["Series", "Season", "Episode"],
          },
        },
      ],
    },
    {
      id: "system-architecture",
      title: "System Architecture",
      blocks: [
        {
          paragraphs: ["The intended architecture separates public discovery, editorial management, business rules, and data persistence."],
          diagram: {
            label: "Conceptual system architecture",
            items: ["Public Website / Admin Dashboard", "Next.js, React, TypeScript", "NestJS REST API", "Prisma ORM", "Neon PostgreSQL"],
          },
        },
        { title: "Public website and admin dashboard", paragraphs: ["The Next.js, React, and TypeScript frontend is planned to support content discovery for readers and editorial tools for administrators."] },
        { title: "REST API", paragraphs: ["NestJS is intended to expose content queries and editorial actions, validate requests, and enforce permissions."] },
        { title: "Data access and storage", paragraphs: ["Prisma is intended to handle application queries and migrations. Neon PostgreSQL is the planned relational store for content and its relationships."] },
        {
          title: "Planned backend domains",
          paragraphs: ["JWT authentication and Argon2 password hashing are planned for the admin security approach."],
          diagram: {
            label: "Backend modules",
            unordered: true,
            items: ["Authentication", "Users", "Posts", "Categories", "Tags", "Series", "Seasons", "Episodes"],
          },
        },
      ],
    },
    {
      id: "database-design",
      title: "Database Design",
      blocks: [
        {
          paragraphs: ["The conceptual model covers user accounts, standalone posts and their editorial classification, and the hierarchy for episodic content."],
          diagram: {
            label: "Conceptual Content Model",
            unordered: true,
            items: ["Users", "Posts", "Categories", "Tags", "Series", "Seasons", "Episodes"],
          },
        },
        {
          diagram: {
            label: "Episodic content hierarchy",
            items: ["Series", "Season", "Episode"],
          },
        },
      ],
    },
    {
      id: "engineering-decisions",
      title: "Engineering Decisions",
      blocks: [
        {
          title: "Separate presentation, rules, and persistence",
          paragraphs: ["Keeping editorial rules in the API gives the public and admin interfaces a shared source of behavior. The frontend can change its presentation while persistence stays behind the data access layer."],
        },
        {
          title: "Keep backend responsibilities modular",
          paragraphs: ["NestJS modules provide boundaries between identity, content classification, and episodic content. Each domain can evolve and be tested within a smaller scope."],
        },
        {
          title: "Model content relationships explicitly",
          paragraphs: ["A relational model fits the series hierarchy and editorial classifications. It gives the API a basis for validating how content is grouped and ordered as features are added."],
        },
        {
          title: "Enforce editorial rules at the API boundary",
          paragraphs: ["The intended design uses authentication to identify administrators and authorization to decide which actions they can take. Centralizing publishing and ordering rules in the backend makes validation consistent across editorial operations."],
        },
      ],
    },
    {
      id: "development-workflow",
      title: "Development Workflow",
      blocks: [{
        paragraphs: [
          "Development is human-led and AI-assisted. The developer owns product requirements, technical decisions, implementation review, and verification.",
          "The timeline shows the development process from discovery through deployment.",
        ],
        diagram: {
          label: "Development process",
          items: ["Product Discovery", "Requirements", "System Design", "Implementation", "Testing", "Deployment"],
        },
      }],
    },
    {
      id: "progress-roadmap",
      title: "Project Progress & Roadmap",
      blocks: [
        {
          title: "Foundation",
          points: [
            "Product concept and requirements defined.",
            "Content structure designed.",
            "Backend scaffold established.",
            "Application architecture planned.",
          ],
        },
        {
          title: "Development priorities",
          paragraphs: [
            "Public access and admin content management are the development priorities. The episodic content system is planned.",
            "Testing and deployment are future milestones.",
          ],
        },
      ],
    },
  ],
};
