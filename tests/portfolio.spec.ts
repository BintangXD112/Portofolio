import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { navigation, profile } from "../content/profile";
import { projects } from "../content/projects";

test("keyboard and header navigation reach the primary pages", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();

  const nav = page.getByRole("navigation", { name: "Main navigation" });
  for (const { label, href } of navigation) {
    await nav.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));
    await expect(page.getByRole("heading", { level: 1, name: href === "/" ? profile.name : label })).toBeVisible();
  }
  await expect(page.getByRole("link", { name: /Email bintang/ })).toHaveAttribute("href", `mailto:${profile.email}`);
});

test("all case studies render, and an unknown case study has a recovery link", async ({ page }) => {
  await page.goto("/projects");
  for (const project of projects) {
    await page.getByRole("link", { name: new RegExp(project.name) }).click();
    await expect(page.getByRole("heading", { level: 1, name: project.name })).toBeVisible();
    await expect(page.getByRole("heading", { name: project.sections[0].title })).toBeVisible();
    if (project.privateRepository) {
      await expect(page.getByText(`${project.repository} (private)`)).toBeVisible();
    } else {
      const details = page.getByRole("complementary", { name: "Project details" });
      await expect(details.getByRole("link", { name: project.repository, exact: true })).toHaveAttribute("href", `${profile.github}/${project.repository}`);
    }
    await page.getByRole("link", { name: "All projects" }).click();
  }
  const missing = await page.goto("/projects/unknown-project");
  expect(missing?.status()).toBe(404);
  await page.getByRole("link", { name: "Browse projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
});

test("social metadata, icons and crawl routes are served", async ({ page, request }) => {
  await page.goto("/projects/cbt-webapp");
  await expect(page).toHaveTitle("CBT Web App · Bintang Caesar");
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", projects[1].summary);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/opengraph-image/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");

  for (const asset of ["/icon", "/opengraph-image"]) {
    const response = await request.get(asset);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("image/png");
  }
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("User-Agent: *");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  const xml = await sitemap.text();
  expect(xml).toContain("<urlset");
  if (process.env.SITE_URL) {
    const origin = new URL(process.env.SITE_URL).origin;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${origin}/projects/cbt-webapp`);
    expect(await robots.text()).toContain(`${origin}/sitemap.xml`);
    for (const { slug } of projects) expect(xml).toContain(`<loc>${origin}/projects/${slug}</loc>`);
  }
});

test("each page fits at its viewport and passes the automated accessibility scan", async ({ page }, testInfo) => {
  const paths = [...navigation.map(({ href }) => href), ...projects.map(({ slug }) => `/projects/${slug}`)];
  if (testInfo.project.name === "mobile") await page.setViewportSize({ width: 320, height: 740 });

  for (const path of paths) {
    await page.goto(path);
    const viewport = await page.locator("html").evaluate((html) => ({ visible: html.clientWidth, content: html.scrollWidth }));
    expect(viewport.content, path).toBeLessThanOrEqual(viewport.visible);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(results.violations, path).toEqual([]);

    if (process.env.CAPTURE_REVIEW && ["/", "/projects/sentosa-pos", "/lab"].includes(path)) {
      await page.screenshot({ path: `test-results/${testInfo.project.name}-${path.split("/").at(-1) || "home"}.png`, fullPage: true });
    }
  }
});
