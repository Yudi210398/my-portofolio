import { expect, test } from "@playwright/test";

for (const width of [320, 360, 390, 639, 640, 768, 1023, 1024, 1280, 1440]) {
  test(`project carousel at ${width}px`, async ({ page, request }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#work");
    await page.evaluate(() => document.fonts.ready);
    const carousel = page.getByRole("region", { name: "Selected projects" });
    const twoColumns = width >= 1024;
    async function expectProgressLayout() {
      const card = carousel.getByRole("article");
      const progress = card.getByText(/^Project (progress|outcomes)$/i);
      if (twoColumns) {
        await expect(progress).toBeVisible();
      } else {
        await expect(progress).toBeHidden();
        const bottomSpace = await card.evaluate((element) => {
          const links = Array.from(element.querySelectorAll("a"));
          if (links.length === 0) throw new Error("Expected a project CTA");
          const padding = parseFloat(getComputedStyle(element).paddingBottom);
          const linksBottom = Math.max(...links.map((link) => link.getBoundingClientRect().bottom));
          return element.getBoundingClientRect().bottom - linksBottom - padding;
        });
        expect(bottomSpace).toBeLessThanOrEqual(2);
      }
    }
    const counter = carousel.locator('[aria-live="polite"]');
    const indicators = carousel.getByRole("button", { name: /^Show project / });
    await expect(indicators).toHaveCount(4);
    await expect(counter).toContainText("1 / 4");
    const whatsapp = carousel.getByRole("heading", { name: "WhatsApp Notification Service" });
    const dina = carousel.getByRole("heading", { name: "Dina Cake" });
    await expect(whatsapp).toBeHidden();
    await expect(dina).toBeHidden();
    const before = await carousel.boundingBox();
    const mifo = carousel.getByRole("group", { name: "1 of 4: MIFO Website" });
    await expect(mifo.getByRole("heading", { name: "MIFO Website" })).toBeVisible();
    await expect(indicators.first()).toHaveAttribute("aria-current", "true");
    const highlightHeading = mifo.getByRole("heading", { name: "Project highlights" });
    await expect(highlightHeading).toBeVisible();
    // Read all viewport-relative positions together while the anchor can still be scrolling.
    const layout = await mifo.getByRole("article").evaluate((card) => {
      const stack = card.querySelector('[aria-label="Technology stack"]');
      const heading = card.querySelector("h4");
      const highlights = card.querySelector('[aria-label="Project highlights"]');
      if (!stack || !heading || !highlights) throw new Error("Missing MIFO card layout elements");

      const stackBox = stack.getBoundingClientRect();
      const headingBox = heading.getBoundingClientRect();
      return {
        columnGap: headingBox.left - stackBox.right,
        rowGap: headingBox.top - stackBox.bottom,
        highlightsBottom: highlights.getBoundingClientRect().bottom,
        cardBottom: card.getBoundingClientRect().bottom,
      };
    });
    if (twoColumns) {
      expect(layout.columnGap).toBeGreaterThan(0);
    } else {
      expect(layout.rowGap).toBeGreaterThan(0);
    }
    expect(layout.highlightsBottom).toBeLessThanOrEqual(layout.cardBottom);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);

    await carousel.getByRole("button", { name: "Next project" }).click();
    const batik = carousel.getByRole("group", { name: "2 of 4: Batik App" });
    await expect(batik.getByRole("heading", { name: "Batik App" })).toBeVisible();
    await expect(carousel.getByRole("article")).toHaveCount(1);
    await expect(counter).toContainText("2 / 4");
    await expectProgressLayout();
    if (twoColumns) expect(Math.abs((await carousel.boundingBox())!.height - before!.height)).toBeLessThan(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    await expect(batik.getByText("Completed", { exact: true })).toBeVisible();
    const lastMilestone = batik.getByText("Cloud-hosted and used in daily business operations.", { exact: false });
    if (twoColumns) {
      const { milestoneBottom, cardBottom } = await lastMilestone.evaluate((milestone) => {
        const card = milestone.closest("article");
        if (!card) throw new Error("Missing Batik project card");
        return {
          milestoneBottom: milestone.getBoundingClientRect().bottom,
          cardBottom: card.getBoundingClientRect().bottom,
        };
      });
      expect(milestoneBottom).toBeLessThanOrEqual(cardBottom);
    } else {
      await expect(lastMilestone).toBeHidden();
    }

    await carousel.getByRole("button", { name: "Previous project" }).focus();
    await page.keyboard.press("Enter");
    await expect(mifo).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(batik).toBeVisible();
    await expect(carousel.getByRole("button", { name: "Show project 2: Batik App" }))
      .toHaveAttribute("aria-current", "true");

    await carousel.getByRole("button", { name: "Next project" }).click();
    await expect(whatsapp).toBeVisible();
    await expectProgressLayout();
    await expect(carousel.getByRole("link", { name: "View Case Study" })).toHaveAttribute(
      "href", "/projects/whatsapp-notification-service",
    );
    await expect(counter).toContainText("3 / 4");

    await carousel.getByRole("button", { name: "Next project" }).click();
    await expect(dina).toBeVisible();
    await expect(whatsapp).toBeHidden();
    await expect(counter).toContainText("4 / 4");
    await expect(indicators.last()).toHaveAttribute("aria-current", "true");
    await expect(carousel.getByRole("link", { name: "View Case Study" })).toBeVisible();
    await expect(carousel.getByRole("link", { name: "View Case Study" })).toHaveAttribute("href", "/projects/dina-cake");
    await expect(carousel).toContainText("Pre-release");
    await expect(carousel).toContainText("Implemented — Landing page");
    await expectProgressLayout();
    await expect(carousel).not.toContainText("Netlify");
    const after = await carousel.boundingBox();
    if (twoColumns) expect(Math.abs(after!.height - before!.height)).toBeLessThan(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    expect((await request.get("/projects/dina-cake")).status()).toBe(200);

    await carousel.getByRole("button", { name: "Next project" }).click();
    await expect(mifo).toBeVisible();
    await expect(carousel.getByRole("article")).toHaveCount(1);
    await expect(counter).toContainText("1 / 4");
    if (twoColumns) expect(Math.abs((await carousel.boundingBox())!.height - before!.height)).toBeLessThan(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);

    await carousel.getByRole("button", { name: "Previous project" }).click();
    await expect(dina).toBeVisible();
    await carousel.getByRole("button", { name: "Previous project" }).click();
    await expect(whatsapp).toBeVisible();
    await carousel.getByRole("button", { name: "Show project 4: Dina Cake" }).click();
    await expect(dina).toBeVisible();
  });
}

test("Batik card shows approved milestones, local logos, and both CTAs", async ({ page, request }) => {
  await page.goto("/#work");
  const carousel = page.getByRole("region", { name: "Selected projects" });
  const indicator = carousel.getByRole("button", { name: "Show project 2: Batik App" });
  await indicator.click();
  await expect(indicator).toHaveAttribute("aria-current", "true");
  const batik = carousel.getByRole("group", { name: "2 of 4: Batik App" });
  const badges = batik.getByRole("list", { name: "Technology stack" });
  await expect(badges.getByRole("listitem")).toHaveText([
    "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Next.js", "React",
  ]);
  const logos = badges.locator("img");
  await expect(logos).toHaveCount(6);
  await expect.poll(() => logos.evaluateAll((images) =>
    images.every((image) => image.getAttribute("src")?.startsWith("/images/tech/") &&
      (image as HTMLImageElement).naturalWidth > 0),
  )).toBe(true);

  const milestones = batik.locator("ol > li");
  await expect(milestones).toHaveCount(3);
  for (const [index, title] of [
    "Core Inventory & Supplier Traceability",
    "Security & Data Integrity",
    "Deployment & Operational Use",
  ].entries()) {
    await expect(milestones.nth(index)).toContainText(title);
    await expect(milestones.nth(index)).toContainText(/Completed — /);
    await expect(milestones.nth(index).locator('svg path')).toHaveCount(1);
  }

  const application = batik.getByRole("link", { name: "View Application", exact: true });
  const caseStudy = batik.getByRole("link", { name: "View Case Study" });
  await expect(batik.getByRole("link")).toHaveCount(2);
  await expect(caseStudy).toHaveAttribute("href", "/projects/batik-app");
  await expect(application).toHaveAttribute("href", "https://batik-web-staging.vercel.app");
  await expect(application).toHaveAttribute("target", "_blank");
  await expect(application).toHaveAttribute("rel", "noopener noreferrer");
  await carousel.getByRole("button", { name: "Show project 4: Dina Cake" }).focus();
  await page.keyboard.press("Tab");
  await expect(carousel.getByRole("button", { name: "Next project" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(caseStudy).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(application).toBeFocused();
  expect(await application.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe("none");
  expect((await request.get("/projects/batik-app")).status()).toBe(200);
});

test("carousel respects reduced motion", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/#work");
  const carousel = page.getByRole("region", { name: "Selected projects" });
  await carousel.getByRole("button", { name: "Show project 4: Dina Cake" }).click();
  const slide = carousel.locator('[aria-roledescription="slide"][aria-hidden="false"]');
  expect(await slide.evaluate((element) => getComputedStyle(element).transitionDuration)).toBe("0s");
  await context.close();
});

test("MIFO uses the shared card with ordered local logos, highlights, and only a case-study CTA", async ({ page, request }) => {
  await page.goto("/#work");
  const carousel = page.getByRole("region", { name: "Selected projects" });
  const indicator = carousel.getByRole("button", { name: "Show project 1: MIFO Website" });
  await indicator.click();
  await expect(indicator).toHaveAttribute("aria-current", "true");
  const slide = carousel.getByRole("group", { name: "1 of 4: MIFO Website" });
  await expect(slide.getByText("In Progress", { exact: true })).toBeVisible();
  await expect(slide.getByText("Full-Stack Developer · Personal Product Project")).toBeVisible();
  await expect(slide.getByText("A digital content platform for MIFO, designed to publish reflective standalone content and episodic series with a structured viewing experience and admin content management.")).toBeVisible();

  const stack = slide.getByRole("list", { name: "Technology stack" });
  await expect(stack.getByRole("listitem")).toHaveText(["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "React"]);
  const logos = stack.locator("img");
  await expect(logos).toHaveCount(6);
  await expect.poll(() => logos.evaluateAll((images) =>
    images.every((image) => image.getAttribute("src")?.startsWith("/images/tech/") &&
      (image as HTMLImageElement).naturalWidth > 0),
  )).toBe(true);

  const highlights = slide.getByRole("list", { name: "Project highlights" });
  const items = highlights.getByRole("listitem");
  await expect(items).toHaveCount(3);
  for (const [index, [title, detail]] of [
    ["Dual Content Experience", "Designed to support standalone content and story-based series in one platform."],
    ["Series Navigation System", "Structured around Series → Season → Episode for a clearer viewing experience."],
    ["Admin Content Management", "Designed for content publishing, categorization, and editorial management."],
  ].entries()) {
    await expect(items.nth(index).getByText(title, { exact: true })).toBeVisible();
    await expect(items.nth(index).getByText(detail, { exact: true })).toBeVisible();
  }
  await expect(highlights.locator("svg")).toHaveCount(3);
  await expect(slide.getByRole("heading", { name: "Project progress" })).toHaveCount(0);
  await expect(slide.getByRole("link")).toHaveCount(1);
  await expect(slide.getByRole("link", { name: "View Case Study" })).toHaveAttribute("href", "/projects/mifo");
  await expect(slide.getByRole("button")).toHaveCount(0);
  expect((await request.get("/projects/mifo")).status()).toBe(200);
});
