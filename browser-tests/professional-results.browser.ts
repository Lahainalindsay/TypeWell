import { expect, test, type Page } from "@playwright/test";

async function completeProse(page: Page, path: string, seconds = 300) {
  await page.goto(path);
  await page.clock.install();
  const typing = page.getByRole("textbox", { name: /typing input area/i }).first();
  await typing.click();
  for (let index = 0; index < 30; index++) {
    const target = (await page.locator(".typing-text .current").first().textContent())!.replaceAll("\u00a0", " ");
    await page.keyboard.insertText(index % 6 === 0 ? (target === "~" ? "@" : "~") : target);
    await page.clock.runFor(440);
  }
  await page.clock.fastForward(seconds * 1000 + 500);
  return page.getByRole("dialog", { name: "Your performance report" });
}

test("employment report contains measured results, opens its certificate and transfers the exact workout", async ({ page }) => {
  const report = await completeProse(page, "/typing-test-for-employment/");
  await expect(report).toContainText("Employment Typing Test");
  await expect(report.getByRole("img", { name: /cumulative correct-input pace/i })).toBeVisible();
  await expect(report.getByRole("group", { name: "US QWERTY keyboard heatmap" })).toBeVisible();
  await expect(report.getByRole("table", { includeHidden: true })).toHaveCount(2);
  await expect(report.getByRole("table", { includeHidden: true }).first()).not.toBeVisible();
  await report.getByText("Detailed scoring breakdown", { exact: true }).click();
  await expect(report.getByRole("table").first()).toBeVisible();
  await expect(report.getByRole("button", { name: "Close performance report" })).toBeInViewport();

  const certificate = report.getByRole("button", { name: "Get certificate" });
  await certificate.click();
  await expect(page.getByRole("dialog", { name: "Create your certificate" })).toBeVisible();
  await page.keyboard.press("Escape");
  const workout = report.getByRole("link", { name: "Start my personalized workout" });
  const url = new URL((await workout.getAttribute("href"))!, page.url());
  const keys: string[] = JSON.parse(url.searchParams.get("keys")!);
  expect(keys.length).toBeGreaterThan(0);
  await workout.click();
  await expect(page.getByText("Target characters from your assessment")).toContainText(keys.join(" · "));
  await expect(page.getByLabel("Workout duration")).toHaveValue("5");
  await page.getByRole("button", { name: "Start timed workout" }).click();
  for (const key of keys) await expect(page.locator("#professional-drill-source")).toContainText(key);
});

test("business and customer service reports preserve retake and return controls", async ({ page }) => {
  test.setTimeout(65_000);
  let report = await completeProse(page, "/5-minute-typing-test/?assessment=business");
  await expect(report).toContainText("Business Typing Assessment");
  await report.getByRole("button", { name: "Close performance report" }).click();
  await expect(report).toHaveCount(0);
  report = await completeProse(page, "/customer-service-typing-test/");
  await expect(report).toContainText("Customer Service Typing Test");
  await expect(report.getByRole("link", { name: "My Performance", exact: true })).toHaveAttribute("href", "/professionals/#my-performance");
  await report.getByRole("button", { name: "Retake assessment" }).click();
  await expect(report).toHaveCount(0);
});

test("KPH and alphanumeric reports keep their own units and layouts", async ({ page }) => {
  await page.goto("/kph-typing-test/");
  await page.clock.install();
  const numeric = page.getByLabel("Numeric keypad typing input");
  await numeric.click();
  await numeric.pressSequentially("999999999999999999999999999999999999");
  await page.clock.fastForward(181_000);
  let report = page.getByRole("article", { name: "Your performance report" });
  await expect(report).toContainText("KPH");
  await expect(report.getByRole("group", { name: "Numeric keypad heatmap" })).toBeVisible();
  await expect(report.getByRole("img", { name: /WPM/ })).toHaveCount(0);
  await expect(report.getByRole("link", { name: "Start my personalized workout" })).toHaveAttribute("href", /workout=numeric/);

  await page.goto("/data-entry-practice/alphanumeric/");
  const field = page.getByLabel("Type the highlighted value");
  for (let index = 0; index < 16; index++) {
    const expected = (await page.locator(".data-field.active strong").textContent())!;
    await field.fill(index ? expected : "Incorrect");
    await field.press("Enter");
  }
  report = page.getByRole("article", { name: "Data entry practice result" });
  await expect(report).toContainText("93.8%");
  await expect(report).toContainText("15/16");
  await expect(report.getByRole("button", { name: "Get certificate" })).toHaveCount(0);
  await expect(report.getByRole("link", { name: "Start my personalized workout" })).toHaveAttribute("href", /workout=records/);
});
