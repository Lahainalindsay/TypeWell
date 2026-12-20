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
  await page.getByRole("link", { name: "Professional Typing & Career Skills", exact: true }).click();
  await expect(page).toHaveURL(/\/professionals\/$/);
  for (const name of ["By test", "By profession", "By skill"]) {
    const link = page.getByRole("link", { name, exact: true });
    const fragment = await link.getAttribute("href");
    await link.click();
    expect(new URL(page.url()).hash).toBe(fragment);
    await expect(page.locator(fragment!)).toBeVisible();
  }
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
