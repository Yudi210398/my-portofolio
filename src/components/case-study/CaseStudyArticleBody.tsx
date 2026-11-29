import type { CaseStudyArticle } from "@/types/project";
import { CaseStudySection } from "./CaseStudySection";

type Diagram = NonNullable<CaseStudyArticle["sections"][number]["blocks"][number]["diagram"]>;

function ArticleDiagram({ label, items, unordered }: Diagram) {
  const List = unordered ? "ul" : "ol";

  return (
    <figure className="my-4 space-y-3">
      <figcaption className="text-sm font-semibold text-foreground">{label}</figcaption>
      <List
        aria-label={label}
        role="list"
        className={unordered ? "flex flex-wrap gap-2" : "flex flex-col gap-2 sm:flex-row sm:flex-wrap"}
      >
        {items.map((item, index) => (
          <li key={item} className="flex min-w-0 flex-col items-start gap-2 sm:flex-row sm:items-center">
            {!unordered && index > 0 && (
              <span aria-hidden="true" className="text-accent-blue before:content-['↓'] sm:before:content-['→']" />
            )}
            <span className="rounded-md border border-border bg-surface px-3 py-2 text-sm leading-snug text-foreground">
              {item}
            </span>
          </li>
        ))}
      </List>
    </figure>
  );
}

export function CaseStudyArticleBody({ article }: { article: CaseStudyArticle }) {
  const sections = article.sections.map(({ id, title, blocks, columns }, index) => (
    <CaseStudySection
      key={id}
      number={String(index + 1).padStart(2, "0")}
      id={id}
      title={title}
      stacked={article.sectionNavigation}
    >
      <div className={columns ? "grid gap-4 lg:grid-cols-2" : "space-y-6"}>
        {blocks.map(({ title: blockTitle, paragraphs, points, diagram }) => (
          <div
            key={blockTitle ?? paragraphs?.[0] ?? points?.[0] ?? diagram?.label}
            className={columns ? "min-w-0 space-y-3 rounded-xl border border-border bg-surface p-5" : "space-y-3"}
          >
            {blockTitle && <h3 className="text-lg font-semibold leading-snug text-foreground">{blockTitle}</h3>}
            {paragraphs?.map((paragraph) => <p key={paragraph} className={article.sectionNavigation ? "max-w-[65ch]" : undefined}>{paragraph}</p>)}
            {points && (
              <ul className="list-disc space-y-2 pl-5">
                {points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            )}
            {diagram && <ArticleDiagram {...diagram} />}
          </div>
        ))}
      </div>
    </CaseStudySection>
  ));

  if (!article.sectionNavigation) return <>{sections}</>;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] lg:gap-12">
      <nav
        aria-label="Case study sections"
        className="self-start rounded-xl border border-border bg-surface p-4 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto"
      >
        <p className="px-2 text-xs font-semibold tracking-[0.12em] text-muted uppercase">On this page</p>
        <ul className="mt-3 space-y-1">
          {article.sections.map(({ id, title }) => (
            <li key={id}>
              <a href={`#${id}`} className="block rounded-md px-2 py-2 text-sm leading-snug text-foreground underline-offset-4 hover:underline">
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="min-w-0">{sections}</div>
    </div>
  );
}
