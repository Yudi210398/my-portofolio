import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { BatikCaseStudyIntro, BatikClosingPanel } from "@/components/case-study/BatikCaseStudyIntro";
import { CaseStudyArticleBody } from "@/components/case-study/CaseStudyArticleBody";
import { CaseStudySection } from "@/components/case-study/CaseStudySection";
import { CatalogCaseStudyIntro } from "@/components/case-study/CatalogCaseStudyIntro";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { getPublishedProjects } from "@/data/projects";
import { technologyLogos } from "@/data/technology-logos";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function caseStudyProjects() {
  return getPublishedProjects().filter((project) => project.caseStudy);
}

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudyProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudyProjects().find((item) => item.slug === slug);

  if (!project) notFound();

  const title = `${project.title} | Case Study | Yudi Runat Masneno`;
  const description = project.caseStudy && "sections" in project.caseStudy
    ? project.caseStudy.summary ?? project.summary
    : project.summary;

  return {
    title,
    description,
    openGraph: {
      type: "article",
      siteName: "Yudi Runat Masneno",
      title,
      description,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function ProjectCaseStudy({ params }: PageProps) {
  const { slug } = await params;
  const project = caseStudyProjects().find((item) => item.slug === slug);

  if (!project?.caseStudy) notFound();

  const { caseStudy } = project;
  const article = "sections" in caseStudy ? caseStudy : undefined;
  const standard = "businessProblem" in caseStudy ? caseStudy : undefined;
  const engineeringShowcase = standard?.engineeringShowcase;
  const applicationLink = engineeringShowcase
    ? project.links?.find(({ label }) => label === "View Application")
    : undefined;

  return (
    <main id="main-content" className="pb-16 sm:pb-24">
      <Container>
        <nav aria-label="Case study navigation" className="pt-8 sm:pt-10">
          <Link
            href="/#work"
            className="inline-flex min-h-11 items-center rounded-md text-sm font-medium text-muted underline decoration-border underline-offset-8 hover:text-foreground hover:decoration-accent-blue"
          >
            Back to selected work
          </Link>
        </nav>

        {engineeringShowcase ? (
          <BatikCaseStudyIntro project={project} showcase={engineeringShowcase} applicationLink={applicationLink} />
        ) : standard?.catalogShowcase ? (
          <CatalogCaseStudyIntro project={project} showcase={standard.catalogShowcase} />
        ) : (
        <header className="grid gap-10 border-b border-border pb-14 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.6fr)] lg:gap-20">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.16em] text-accent-blue uppercase sm:text-sm">
              Project case study
            </p>
            <h1 className="mt-6 max-w-[16ch] text-[clamp(2.75rem,6vw,5.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-foreground">
              {project.title}
            </h1>
            {article && <p className="mt-4 text-lg font-medium text-foreground sm:text-xl">{article.subtitle}</p>}
            <p className="mt-7 max-w-[60ch] text-base leading-relaxed text-muted sm:text-xl">
              {article?.summary ?? project.summary}
            </p>
          </div>

          <div className="self-end border-t border-border pt-7 lg:border-t-0 lg:border-l lg:pb-1 lg:pl-8">
            <dl className="grid gap-6">
              <div>
                <dt className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                  Role
                </dt>
                <dd className="mt-2 font-medium text-foreground">{project.role}</dd>
              </div>
              {article?.projectType && (
                <div>
                  <dt className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">Project Type</dt>
                  <dd className="mt-2 font-medium text-foreground">{article.projectType}</dd>
                </div>
              )}
              <div>
                <dt className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                  Status
                </dt>
                <dd className="mt-2 font-medium text-accent-blue">
                  {article?.statusLabel ?? (project.status === "in-progress" ? "In Progress" : project.status === "pre-release" ? "Pre-release" : "Completed")}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                  {article?.sectionNavigation ? "Planned stack" : "Stack"}
                </dt>
                <dd className="mt-2 leading-relaxed text-foreground">
                  {article?.sectionNavigation ? (
                    <ul aria-label="Planned technology stack" className="flex flex-wrap gap-2">
                      {article.stack.map((technology) => {
                        const logo = technologyLogos[technology];
                        return (
                          <li key={technology} className="inline-flex min-h-9 items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1.5 text-sm font-medium text-foreground">
                            {logo && <Image src={logo} alt="" width={18} height={18} unoptimized className="size-[18px] object-contain" />}
                            {technology}
                          </li>
                        );
                      })}
                    </ul>
                  ) : (article?.stack ?? project.stack).join(" · ")}
                </dd>
              </div>
            </dl>
          </div>
        </header>
        )}

        <p className="max-w-[75ch] py-8 text-sm leading-relaxed text-muted sm:py-10">
          {caseStudy.sourceNote ?? "Implementation details below are reported by the project owner. The separate backend repository has not been independently reviewed for this case study."}
        </p>

        {article && <CaseStudyArticleBody article={article} />}

        {standard && <>
        <CaseStudySection number="01" id="business-problem" title="Business Problem">
          <ScrollReveal>
            <p>{standard.businessProblem}</p>
          </ScrollReveal>
        </CaseStudySection>

        <CaseStudySection
          number="02"
          id="role-responsibilities"
          title="Role & Responsibilities"
        >
          <ScrollReveal>
            <ul className="space-y-4">
              {standard.responsibilities.map((item) => (
                <li key={item} className="border-l border-accent-blue/50 pl-5">
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </CaseStudySection>

        <CaseStudySection number="03" id="system-architecture" title="System Architecture">
          {engineeringShowcase && (
            <a className="mb-5 block w-fit rounded-sm text-sm underline underline-offset-4 hover:text-foreground" href="#architecture-overview">
              Return to the architecture diagram
            </a>
          )}
          {standard.architectureFlow && (
            <ol aria-label="System architecture flow" className="mb-8 space-y-3 text-sm">
              {standard.architectureFlow.map((step, index, steps) => (
                <li key={step} className="flex items-start gap-4">
                  <span aria-hidden="true" className="shrink-0 font-mono text-accent-blue">{String(index + 1).padStart(2, "0")}</span>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">{step}</p>
                    {index < steps.length - 1 && <svg aria-hidden="true" className="mt-3 text-muted" width="16" height="20" viewBox="0 0 16 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 1v16m-5-5 5 5 5-5" /></svg>}
                  </div>
                </li>
              ))}
            </ol>
          )}
          <ScrollReveal>
            <ul className="space-y-5">
              {standard.architecture.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ScrollReveal>
        </CaseStudySection>

        <CaseStudySection
          number="04"
          id="engineering-decisions"
          title="Engineering Decisions & Trade-offs"
        >
          <div className="space-y-8">
            {standard.decisions.map((decision, index) => (
              <ScrollReveal key={decision.title} delay={index * 0.05}>
                <h3 className="text-lg font-semibold leading-snug text-foreground">
                  {decision.title}
                </h3>
                <p className="mt-2">{decision.detail}</p>
              </ScrollReveal>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection
          number="05"
          id="failure-testing"
          title="Failure Handling & Testing"
        >
          <ScrollReveal>
            <ul className="space-y-5">
              {standard.failureAndTesting.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ScrollReveal>
        </CaseStudySection>

        <CaseStudySection
          number="06"
          id="current-results"
          title={engineeringShowcase || project.closureNote ? "Current Results" : "Current Results & Remaining Work"}
        >
          {standard.results && (
            <ul className="mb-10 space-y-4">
              {standard.results.map((result) => <li key={result}>{result}</li>)}
            </ul>
          )}
          {!engineeringShowcase && (project.milestones?.length ? (
            <ol className="space-y-6">
              {project.milestones.map((milestone, index) => (
                <ScrollReveal as="li" key={milestone.title} delay={index * 0.05}>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-semibold text-foreground">
                      {milestone.title}
                    </h3>
                    <span className="text-sm font-medium text-accent-blue">
                      {milestone.status === "completed" ? "Completed" : "Pending"}
                    </span>
                  </div>
                  <p className="mt-1">{milestone.detail}</p>
                </ScrollReveal>
              ))}
            </ol>
          ) : (
            project.progress && (
              <ScrollReveal>
                <p>{project.progress}</p>
              </ScrollReveal>
            )
          ))}
          {project.closureNote && <p className="mt-6">{project.closureNote}</p>}
          {standard.remainingWork && (
            <div className="mt-10">
              <h3 className="text-lg font-semibold text-foreground">Remaining work before release</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {standard.remainingWork.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          )}
        </CaseStudySection>
        </>}

        {engineeringShowcase && (
          <BatikClosingPanel summary={engineeringShowcase.closingSummary} applicationLink={applicationLink} />
        )}

        <div className="border-t border-border pt-8">
          <Link
            href="/#work"
            className="inline-flex min-h-11 items-center rounded-md font-medium text-foreground underline decoration-accent-blue underline-offset-8 hover:text-accent-blue"
          >
            Back to selected work
          </Link>
        </div>
      </Container>
    </main>
  );
}
