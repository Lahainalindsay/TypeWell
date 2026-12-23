import { expect, test } from "@playwright/test";

test("keeps the typing test first and links to professional tools and approved Language Revival content", async ({ page }) => {
  await page.goto("/");
  const testInput = page.getByRole("textbox", { name: /Typing input area/ }).first();
  const work = page.getByRole("region", { name: "Professional Typing & Career Skills" });
  const revival = page.getByRole("region", { name: "Language Revival Series" });
  await expect(testInput).toBeAttached();
  await expect(work).toBeVisible();
  await expect(revival).toContainText("Every language has a story worth telling and a future worth protecting.");
  await expect(revival.getByRole("link", { name: "How this started" })).toHaveAttribute("href", /wpmtest-language-revival\.lahainalindsay9111\.chatgpt\.site/);
  await expect(revival.getByRole("img")).toHaveAttribute("src", /living-languages-1200\.webp/);
  const locations = await page.locator(".home-flagship-grid > section").evaluateAll(nodes =>
    nodes.map(node => ({ id: node.getAttribute("aria-labelledby"), top: node.getBoundingClientRect().top, height: node.getBoundingClientRect().height })),
  );
  expect(locations.map(item => item.id)).toEqual(["home-work-heading", "living-languages-heading"]);
  if (page.viewportSize()!.width <= 720) expect(locations[0].top).toBeLessThan(locations[1].top);
  else {
    expect(locations[0].top).toBe(locations[1].top);
    expect(locations[0].height).toBeCloseTo(locations[1].height);
  }

  const toggle = page.getByRole("button", { name: "Menu", exact: true });
  if (await toggle.isVisible()) await toggle.click();
  const workMenu = page.locator("summary").filter({ hasText: /^For Work$/ });
  await workMenu.press("Enter");
  for (const name of ["Professional Assessments", "Workplace Simulations", "My Performance"]) {
    await expect(workMenu.locator("..").getByRole("link", { name, exact: true })).toBeVisible();
  }
  await page.getByRole("link", { name: "Professional Typing & Career Skills", exact: true }).click();
  await expect(page).toHaveURL(/\/professionals\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Professional Typing Tests & Workplace Skills");
  await expect(page.locator(".pc-marketing-headline")).toHaveText("Your skills. Your career. Your next opportunity.");
  const jump = page.getByRole("navigation", { name: "Professional training options" });
  for (const name of ["Assessments", "Career Pathways", "Workplace Simulations", "Personalized Training", "My Performance"]) {
    const link = jump.getByRole("link", { name, exact: true });
    const fragment = await link.getAttribute("href");
    await link.click();
    expect(new URL(page.url()).hash).toBe(fragment);
    await expect(page.locator(fragment!)).toBeVisible();
  }
  const sections = await page.locator("main > section[id]").evaluateAll(nodes => nodes.map(node => node.id));
  expect(sections).toEqual(["professional-tests", "career-pathways", "workplace-simulations", "personalized-training", "my-performance"]);
  await expect(page.locator("#career-pathways article")).toHaveCount(8);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});

test("scores typed text, focuses a targeted retry, and rotates numeric exercises", async ({ page }) => {
  await page.goto("/professionals/");
  const source = page.locator("#professional-drill-source");
  const input = page.getByRole("textbox", { name: /Copy the text exactly/ });
  const check = page.getByRole("button", { name: "Check accuracy" });
  await expect(check).toBeDisabled();
  const original = (await source.textContent())!;
  await input.fill(original.slice(1));
  await check.click();
  await expect(page.getByRole("status").filter({ hasText: "copy accuracy" })).toContainText("1 missing · 0 incorrect · 0 extra");
  await page.getByRole("button", { name: "Practice these mistakes" }).press("Enter");
  await expect(input).toBeFocused();
  await expect(input).toHaveValue("");
  await expect(page.getByText("Target characters from this exercise")).toBeVisible();

  await page.getByRole("combobox", { name: "Practice focus" }).selectOption("numeric");
  const numeric = (await source.textContent())!;
  expect(numeric).toMatch(/^[0-9.\s]+$/);
  await page.getByRole("button", { name: "New exercise" }).click();
  await expect(source).not.toHaveText(numeric);
  const next = (await source.textContent())!;
  await input.fill(next + "1");
  await input.press("End");
  await input.press("Backspace");
  await check.click();
  await expect(page.getByText("100% copy accuracy")).toBeVisible();
});

test("recovers from invalid history and uses returning visitors' saved mistakes", async ({ page }) => {
  await page.goto("/professionals/");
  await page.evaluate(() => localStorage.setItem("wpmtest.progress.v1", "{"));
  await page.reload();
  await expect(page.getByText(/Start with a baseline drill/)).toBeVisible();
  await page.evaluate(() => localStorage.setItem("wpmtest.progress.v1", JSON.stringify({
    version: 1,
    completedLessons: [],
    sessions: [],
    strokes: [null, { expected: 7 }, ...Array.from({ length: 3 }, () => ({
      expected: "@", actual: "2", correct: false, timestamp: 0,
    }))],
  })));
  await page.reload();
  await page.getByRole("combobox", { name: "Practice focus" }).selectOption("records");
  await expect(page.getByText("Target characters from saved typing history")).toContainText("@");
  await expect(page.locator("#professional-drill-source")).toContainText("@");
});

test("opens all eight career paths and completes a career-specific copy exercise", async ({ page }) => {
  await page.goto("/professionals/");
  const cards = page.locator("#career-pathways article");
  await expect(cards).toHaveCount(8);
  const paths = new Set<string>();
  const sources = new Set<string>();
  async function checkPhoto(photo: ReturnType<typeof page.locator>, loading: "lazy" | "eager") {
    await expect(photo).toHaveAttribute("alt", /\S/);
    await expect(photo).toHaveAttribute("width", "1600");
    await expect(photo).toHaveAttribute("height", "900");
    await expect(photo).toHaveAttribute("loading", loading);
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(1600);
    const box = (await photo.boundingBox())!;
    expect(Math.abs(box.height - box.width * 9 / 16)).toBeLessThan(1);
  }
  for (let index = 0; index < 8; index++) {
    const card = cards.nth(index);
    const cardPhoto = card.getByRole("img");
    await checkPhoto(cardPhoto, "lazy");
    const src = (await cardPhoto.getAttribute("src"))!;
    sources.add(src);
    const link = card.getByRole("link", { name: "Start career training" });
    paths.add((await link.getAttribute("href"))!);
    await link.click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/typing practice/i);
    const heroPhoto = page.locator(".pc-career-hero").getByRole("img");
    await expect(heroPhoto).toHaveAttribute("src", src);
    await checkPhoto(heroPhoto, "eager");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const assessment = await page.getByRole("link", { name: /start baseline assessment/i }).getAttribute("href");
    expect((await page.request.get(assessment!)).ok()).toBe(true);
    await expect(page.getByRole("heading", { name: "Source document" })).toBeVisible();
    if (index < 7) await page.goto("/professionals/#career-pathways");
  }
  expect(paths.size).toBe(8);
  expect(sources.size).toBe(8);
  await page.getByLabel("Copy the passage exactly").fill((await page.locator("#career-copy-source").textContent())!);
  await page.getByRole("button", { name: "Check copy accuracy" }).click();
  await expect(page.getByRole("heading", { name: "100% copy accuracy" })).toBeVisible();
});

test("retries an exact-field error and persists only the full attempt", async ({ page }) => {
  await page.goto("/professionals/");
  await page.getByLabel("Choose a workplace task").selectOption("inventory");
  const record = page.locator(".pc-source");
  const fields = await record.locator("dl > div").evaluateAll(rows => rows.map(row => ({
    name: row.querySelector("dt")!.textContent!, value: row.querySelector("dd")!.textContent!,
  })));
  for (const { name, value } of fields) {
    await page.getByRole("textbox", { name, exact: true }).fill(name === "Quantity" ? String(Number(value)) : value);
  }
  await page.getByRole("button", { name: "Submit record" }).click();
  await expect(page.getByRole("heading", { name: "80% field accuracy" })).toBeVisible();
  await page.getByRole("button", { name: "Retry missed fields" }).click();
  await page.getByRole("textbox", { name: "Quantity" }).fill(fields.find(field => field.name === "Quantity")!.value);
  await page.getByRole("button", { name: "Submit record" }).click();
  await expect(page.getByRole("heading", { name: "100% field accuracy" })).toBeVisible();
  await page.getByRole("button", { name: "Next record" }).click();
  await expect(record).toContainText("record · 2");
  await page.getByLabel("My career focus").selectOption("data-entry-specialist");
  await page.reload();
  await expect(page.getByLabel("My career focus")).toHaveValue("data-entry-specialist");
  await expect(page.locator("#my-performance ol li")).toHaveCount(1);
  await expect(page.locator("#my-performance ol li")).toContainText("80%");
  await page.evaluate(() => {
    window.print = () => {
      document.body.dataset.testPrinted = String(document.querySelector("#my-performance.pc-print-target") !== null);
    };
  });
  await page.getByRole("button", { name: "Print performance summary" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-test-printed", "true");
  await page.emulateMedia({ media: "print" });
  await page.evaluate(() => {
    document.body.classList.add("pc-print-report");
    document.querySelector("#my-performance")!.classList.add("pc-print-target");
  });
  await expect(page.locator("#my-performance")).toBeVisible();
  await expect(page.locator("#workplace-simulations")).toBeHidden();
});

test("expires a timed workout with partial work and supports reset", async ({ page }) => {
  await page.clock.install();
  await page.goto("/professionals/");
  const duration = page.getByLabel("Workout duration");
  expect(await duration.locator("option").evaluateAll(options => options.map(option => (option as HTMLOptionElement).value))).toEqual(["1", "3", "5", "10"]);
  await duration.selectOption("1");
  const input = page.getByLabel(/Copy the text exactly/);
  await page.getByRole("button", { name: "Start timed workout" }).click();
  await expect(input).toBeFocused();
  await input.fill((await page.locator("#professional-drill-source").textContent())!.slice(0, 20));
  await page.clock.fastForward(60001);
  await expect(page.getByRole("heading", { name: "Workout report" })).toBeVisible();
  await expect(page.getByText(/one partial round/)).toContainText("20 correct characters");
  await expect(input).toBeDisabled();
  await page.getByRole("button", { name: "Start timed workout" }).click();
  await expect(input).toBeFocused();
  await page.getByRole("button", { name: "Reset workout" }).click();
  await expect(input).toHaveValue("");
  await expect(duration).toBeEnabled();
});
