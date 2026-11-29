import { expect, test } from "@playwright/test";

const route = "/projects/mifo";
const sections = [
  ["project-overview", "Project Overview"],
  ["background-problem", "Background & Problem"],
  ["product-goals", "Product Goals"],
  ["product-structure", "Product Structure"],
  ["system-architecture", "System Architecture"],
  ["database-design", "Database Design"],
  ["engineering-decisions", "Engineering Decisions"],
  ["development-workflow", "Development Workflow"],
  ["progress-roadmap", "Project Progress & Roadmap"],
] as const;

test("MIFO opens from the first slide and can be refreshed", async ({ page, request }) => {
  await page.goto("/#work");
  const carousel = page.getByRole("region", { name: "Selected projects" });
  await carousel.getByRole("button", { name: "Show project 1: MIFO Website" }).click();
  const card = carousel.getByRole("group", { name: "1 of 4: MIFO Website" });
  const caseStudy = card.getByRole("link", { name: "View Case Study" });
  await expect(caseStudy).toHaveAttribute("href", route);
  await expect(card.getByRole("link")).toHaveCount(1);
  await caseStudy.click();
  await expect(page).toHaveURL(new RegExp(`${route}$`));
  await expect(page.getByRole("heading", { level: 1, name: "MIFO Website" })).toBeVisible();
  expect((await page.reload())?.status()).toBe(200);
  expect((await request.get(route)).status()).toBe(200);
  await expect(page).toHaveTitle(/MIFO Website.*Case Study/);
  await expect(page.getByRole("link", { name: "View Application" })).toHaveCount(0);
});

test("MIFO diagrams present planned architecture and conceptual content", async ({ page }) => {
  await page.goto(route);
  await expect(page.getByRole("list", { name: "Conceptual system architecture" }).getByRole("listitem"))
    .toHaveText(["Public Website / Admin Dashboard", "Next.js, React, TypeScript", "NestJS REST API", "Prisma ORM", "Neon PostgreSQL"]);
  await expect(page.getByRole("list", { name: "Conceptual Content Model" }).getByRole("listitem"))
    .toHaveText(["Users", "Posts", "Categories", "Tags", "Series", "Seasons", "Episodes"]);
  await expect(page.getByRole("list", { name: "Episodic content hierarchy" }).getByRole("listitem"))
    .toHaveText(["Series", "Season", "Episode"]);
  await expect(page.getByRole("list", { name: "Development process" }).getByRole("listitem"))
    .toHaveText(["Product Discovery", "Requirements", "System Design", "Implementation", "Testing", "Deployment"]);
  await expect(page.getByText(/JWT authentication and Argon2 password hashing are planned/i)).toBeVisible();
  await expect(page.getByText(/testing and deployment are future milestones/i)).toBeVisible();
});

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`MIFO section navigation and responsive content at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(route);
    const main = page.getByRole("main");
    const navigation = main.getByRole("navigation", { name: "Case study sections" });
    await expect(navigation.getByRole("link")).toHaveCount(9);
    await expect(navigation).toHaveCSS("position", width >= 1024 ? "sticky" : "static");
    await expect(main.getByRole("heading", { level: 2 })).toHaveText(sections.map(([, title]) => title));
    for (const [id, title] of sections) {
      await expect(navigation.getByRole("link", { name: title, exact: true })).toHaveAttribute("href", `#${id}`);
    }
    for (const [id, title] of [sections[4], sections[8]]) {
      await navigation.getByRole("link", { name: title, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(main.getByRole("heading", { level: 2, name: title, exact: true })).toBeInViewport();
      expect(await page.locator(`#${id}`).evaluate((heading) =>
        heading.getBoundingClientRect().top >= document.querySelector("body > header")!.getBoundingClientRect().bottom
      )).toBe(true);
    }
    const regular = main.getByRole("heading", { name: "MIFO Regular", exact: true });
    const series = main.getByRole("heading", { name: "MIFO SERIES", exact: true });
    const [left, right] = await Promise.all([regular.boundingBox(), series.boundingBox()]);
    if (width >= 1024) expect(right!.x).toBeGreaterThan(left!.x);
    else expect(right!.y).toBeGreaterThan(left!.y);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  });
}
