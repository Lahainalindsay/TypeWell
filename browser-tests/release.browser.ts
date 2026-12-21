import { expect, test, type Page } from "@playwright/test";

const capture = (page: Page) => page.getByRole("textbox", { name: "Typing input area", exact: false }).first();

async function typePassage(page: Page, errors = 0) {
  const field = capture(page);
  await field.click();
  await expect(field).toBeFocused();
  for (let index = 0; index < 22; index += 1) {
    const expected = await page.locator(".typing-text .current").first().textContent();
    await field.press(index < errors ? "~" : expected === "\u00a0" || expected === " " ? "Space" : expected!);
    await page.clock.runFor(130);
  }
}

async function lastSession(page: Page) {
  return page.evaluate(() => JSON.parse(localStorage.getItem("wpmtest.progress.v1")!).sessions.at(-1));
}

for (const minutes of [1, 3, 5, 10]) {
  test(`standard ${minutes}-minute timer, scoring and focus`, async ({ page }) => {
    await page.goto("/");
    await page.clock.install();
    await page.getByRole("button", { name: `${minutes} min`, exact: true }).click();
    await typePassage(page, 2);
    await page.clock.fastForward(minutes * 60_000);
    const report = page.getByRole("dialog", { name: "Your typing results" });
    await expect(report).toBeVisible();
    const result = await lastSession(page);
    expect(result.metrics).toMatchObject({
      elapsedMs: minutes * 60_000,
      correctCharacters: 20,
      incorrectCharacters: 2,
      totalKeystrokes: 22,
      accuracy: 90.9,
      wpm: Math.round(40 / minutes) / 10,
    });
    expect(result.metrics.consistency).toBeGreaterThan(0);
    await expect(report.getByText("Correct-input pace during this test")).toBeVisible();
    await expect(report.getByText("Accuracy during this test")).toBeVisible();
    expect(await report.evaluate(node => node.scrollWidth <= node.clientWidth + 1)).toBe(true);
    await page.keyboard.press("Escape");
    await expect(report).toHaveCount(0);
    await expect(capture(page)).toBeFocused();
  });
}

test("pauses off-tab, compares matched runs and connects to the recorded keys", async ({ page }) => {
  await page.goto("/");
  await page.clock.install();
  await typePassage(page, 2);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(page.getByRole("status").filter({ hasText: "Test paused" })).toBeVisible();
  await page.clock.fastForward(90_000);
  await expect(page.getByRole("dialog", { name: "Your typing results" })).toHaveCount(0);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { configurable: true, value: false });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.clock.fastForward(60_000);
  await page.getByRole("button", { name: "Retake test", exact: true }).click();
  await typePassage(page, 1);
  await page.clock.fastForward(60_000);
  const report = page.getByRole("dialog", { name: "Your typing results" });
  await expect(report.getByText("Previous comparable test")).toBeVisible();
  await expect(report.getByText("Accuracy progression", { exact: true })).toBeVisible();
  await report.getByRole("link", { name: "Practice my missed keys" }).click();
  await expect(page).toHaveURL(/\/practice\/weak-keys\/#keys=/);
  const keys = await page.evaluate(() => JSON.parse(new URLSearchParams(location.hash.slice(1)).get("keys")!));
  await expect(page.locator(".typing-text").first()).toContainText(keys[0].repeat(3));
});

test("opens and downloads a certificate from the actual completed result", async ({ page }) => {
  await page.goto("/");
  await page.clock.install();
  await typePassage(page);
  await page.clock.fastForward(60_000);
  await page.getByRole("button", { name: /Get Your Test Certificate/ }).click();
  await page.getByRole("textbox", { name: "Your Name" }).fill("Browser Test");
  await page.getByRole("button", { name: /Generate My Certificate/ }).click();
  await expect(page.locator("#tw-certificate")).toContainText("100%");
  await expect(page.getByRole("button", { name: "Download", exact: true })).toBeVisible();
  const file = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download", exact: true }).click();
  expect((await file).suggestedFilename()).toBe("WPMTest-Certificate-Browser-Test.svg");
});

test("Journal preserves the approved story link and accessible filters", async ({ page }) => {
  await page.goto("/blog/");
  await expect(page.getByText("Stay curious. Keep growing.")).toBeVisible();
  await expect(page.getByText(/Discover the inspiration behind our Language Revival Series/)).toBeVisible();
  await expect(page.getByRole("link", { name: "Read the story behind our series" })).toHaveAttribute("href",
    "https://wpmtest-language-revival.lahainalindsay9111.chatgpt.site/");
  await page.getByText("Keyboard Technology", { exact: true }).last().click();
  await expect(page.getByRole("status").filter({ hasText: /^4 articles$/ })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});

test("starts both games, pauses Word Tide and completes a Word Rush sprint", async ({ page }) => {
  await page.goto("/typing-games/");
  await page.clock.install();
  await page.getByRole("button", { name: "Start game", exact: true }).click();
  const tideInput = page.getByRole("textbox", { name: "Type a Word Tide word" });
  await expect(tideInput).toBeFocused();
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await expect(page.getByRole("button", { name: "Resume run", exact: true })).toBeVisible();
  await page.getByRole("button", { name: /Word Rush/ }).click();
  await page.getByRole("button", { name: "Start sprint", exact: true }).click();
  await expect(page.getByRole("textbox", { name: "Type the Word Rush word" })).toBeFocused();
  await page.clock.runFor(21_000);
  await expect(page.getByRole("button", { name: "Race again", exact: true })).toBeVisible();
});

test("loads a real recording and scores a transcription", async ({ page }) => {
  await page.goto("/transcription-typing-practice/");
  await expect.poll(() => page.locator("audio").evaluate((audio: HTMLAudioElement) => audio.readyState)).toBeGreaterThan(0);
  await page.getByRole("button", { name: "Replay from start" }).click();
  await expect(page.getByText(/Play starts: 1/)).toBeVisible();
  await page.getByRole("textbox", { name: "Type what you hear" }).fill("A sample transcription.");
  await page.getByRole("button", { name: "Submit transcript" }).click();
  await expect(page.getByRole("heading", { name: "Transcript result" })).toBeVisible();
});

test("checks visible navigation, theme persistence, rhythm and progress", async ({ page }) => {
  await page.goto("/settings/");
  const theme = page.getByRole("combobox", { name: "Color theme" });
  await theme.selectOption("dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.goto("/rhythm/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Start Timing", exact: true }).first().click();
  const rhythm = page.getByRole("textbox", { name: /Rhythm typing input/ });
  await expect(rhythm).toBeFocused();
  await rhythm.press("f");
  await expect(page.getByText("Rhythm Accuracy", { exact: true })).toBeVisible();
  await page.goto("/progress/");
  await expect(page.getByRole("heading", { name: "Compare similar tests" })).toBeVisible();
  await page.goto("/language-revival/");
  await expect(page.getByRole("main").locator("a[href*='/typing-test/']").first()).toBeAttached();
  await page.goto("/privacy/");
  await page.getByRole("button", { name: /Cookie Settings/ }).click();
  await expect(page.getByText(/Optional advertising is not enabled/)).toBeVisible();
});

test("scores browser text input, punctuation and numbers", async ({ page }) => {
  await page.goto("/typing-test-with-punctuation/");
  await page.clock.install();
  const field = capture(page);
  await field.click();
  for (const value of ["é", "ʻ", "!", "श", "3"]) {
    await page.keyboard.insertText(value);
    await page.clock.runFor(130);
  }
  await page.clock.fastForward(60_500);
  await expect(page.getByRole("dialog", { name: "Your typing results" })).toBeVisible();
  const result = await lastSession(page);
  expect(result.metrics.totalKeystrokes).toBe(5);
  expect(result.comparison.input).toBe("On-screen / text input");
  await page.goto("/typing-test-with-numbers/");
  await page.clock.install();
  await typePassage(page);
  await page.clock.fastForward(60_500);
  await expect(page.getByRole("dialog", { name: "Your typing results" })).toBeVisible();
  const numbers = await lastSession(page);
  expect(numbers.metrics.correctCharacters).toBe(22);
  expect(numbers.metrics.accuracy).toBe(100);
});

test("completes a structured assessment and a numeric keypad test", async ({ page }) => {
  await page.goto("/data-entry-typing-test/");
  const field = page.getByRole("textbox", { name: "Type the highlighted value" });
  for (let index = 0; index < 24; index += 1) {
    const expected = await page.locator(".data-field.active strong").textContent();
    await field.fill(index === 0 ? "example error" : expected!);
    await field.press("Enter");
  }
  await expect(page.getByRole("heading", { name: "Data entry test result" })).toBeVisible();
  await expect(page.locator(".data-entry-report")).toContainText("23/24");

  await page.goto("/10-key-typing-test/");
  await page.clock.install();
  const numeric = page.getByRole("textbox", { name: "Numeric keypad typing input" });
  await numeric.click();
  await numeric.pressSequentially("12345");
  await page.clock.fastForward(61_000);
  await expect(page.locator(".inline-result")).toContainText("KPH");

  await page.goto("/transcription-typing-practice/");
  await page.getByLabel("Type what you hear").fill("The schedule is ready.");
  await page.getByRole("button", { name: "Submit transcript" }).click();
  await expect(page.getByRole("heading", { name: "Transcript result" })).toBeVisible();

  await page.goto("/professionals/#my-performance");
  const saved = page.getByRole("table");
  await expect(saved.getByRole("row", { name: /data entry typing test/i })).toContainText("fields/min");
  await expect(saved.getByRole("row", { name: /10 key typing test/i })).toContainText("KPH");
  await expect(page.locator("#my-performance")).toContainText("% word accuracy");
});

test("preselected practice accepts accented and non-Latin target characters", async ({ page }) => {
  const encoded = encodeURIComponent(JSON.stringify(["é", "ش"]));
  await page.goto(`/practice/weak-keys/#keys=${encoded}`);
  await expect(page.locator(".typing-text").first()).toContainText("ééé ششش");
  await capture(page).click();
  for (const character of ["e\u0301", "é", "é", " ", "ش", "ش", "ش"]) await page.keyboard.insertText(character);
  await expect(page.locator(".typing-text .correct")).toHaveCount(7);
});

test("Word Rush accepts a direct tap before starting and after pausing", async ({ page }) => {
  await page.goto("/typing-games/");
  await page.getByRole("button", { name: /Word Rush/ }).click();
  const input = page.getByRole("textbox", { name: "Type the Word Rush word" });
  await expect(input).toBeEditable();
  await input.click();
  await expect(input).toBeFocused();
  await expect(page.getByRole("button", { name: "Pause", exact: true })).toBeVisible();
  const word = await page.locator("[data-game='rush'] [class*='rushWord']").getAttribute("aria-label");
  await page.keyboard.insertText(word + " ");
  await expect(input).toHaveValue("");
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await expect(input).toBeEditable();
  await input.click();
  await expect(input).toBeFocused();
  await expect(page.getByRole("button", { name: "Pause", exact: true })).toBeVisible();
});

test("completes and resumes a five-minute routine using actual sessions", async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto("/progress/");
  await page.getByRole("button", { name: "Start my routine", exact: true }).click();
  await page.reload();
  await page.getByRole("link", { name: "Continue baseline test", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: /five-minute routine/ })).toBeVisible();
  await page.clock.install();
  await typePassage(page, 3);
  await page.clock.fastForward(61_000);
  let report = page.getByRole("dialog", { name: "Your typing results" });
  await report.getByRole("link", { name: "Continue my routine" }).click();
  await expect(page.getByRole("status").filter({ hasText: /Focused practice/ })).toBeVisible();
  await page.clock.install();
  await typePassage(page);
  await page.clock.fastForward(181_000);
  report = page.getByRole("dialog", { name: "Your typing results" });
  await expect(report.getByText("Step saved.", { exact: false })).toBeVisible();
  await report.getByRole("link", { name: "Continue my routine" }).click();
  await expect(page.getByRole("status").filter({ hasText: /Retest/ })).toBeVisible();
  await page.clock.install();
  await typePassage(page);
  await page.clock.fastForward(61_000);
  await page.getByRole("link", { name: "View routine results" }).click();
  await expect(page.getByRole("heading", { name: "Routine complete" })).toBeVisible();
  const routine = await page.evaluate(() => JSON.parse(localStorage.getItem("wpmtest.progress.v1")!).routine);
  expect(routine.baseline.metrics.elapsedMs).toBe(60_000);
  expect(routine.retest.metrics.elapsedMs).toBe(60_000);
  expect(routine.baseline.metrics.correctCharacters).toBe(19);
  expect(routine.retest.metrics.correctCharacters).toBe(22);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Routine complete" })).toBeVisible();
});

test("Resources sections and sponsored gear remain accessible", async ({ page }) => {
  await page.goto("/resources/");
  await page.getByRole("link", { name: "Typing gear", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Gear for typing practice and desk setup" })).toBeInViewport();
  await expect(page.locator('main a[rel="sponsored"]')).toHaveCount(6);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  await page.getByRole("link", { name: "Tools & guides", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Understand your score" })).toBeInViewport();
});

test("localized and revival reports retain measured scores and certificates", async ({ page }) => {
  await page.goto("/fr/test-de-vitesse-de-frappe/");
  await page.clock.install();
  const field = page.locator("textarea.typing-capture-input");
  await field.click();
  await page.keyboard.insertText("école ");
  await page.clock.fastForward(61_000);
  const localized = page.locator('section[aria-label]').filter({ has: page.locator('button').filter({ hasText: /certificat/i }) }).last();
  await expect(localized).toBeVisible();
  expect(await localized.evaluate(element => getComputedStyle(element).backgroundColor)).toBe("rgb(255, 250, 240)");
  expect(await localized.evaluate(element => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
  await localized.getByRole("button", { name: /certificat/i }).click();
  await expect(page.getByRole("dialog")).toBeVisible();

  await page.goto("/language-revival/cherokee/typing-test/");
  await page.clock.install();
  await page.getByRole("textbox", { name: "Type the displayed text", exact: true }).fill("ᎣᏏᏲ");
  await page.clock.fastForward(61_000);
  const revival = page.getByRole("region", { name: "Your copying result" });
  await expect(revival).toBeVisible();
  await expect(revival).toContainText("Copy accuracy");
  await revival.getByRole("button", { name: "Create certificate", exact: true }).click();
  await expect(page.getByRole("dialog", { name: "Typing certificate" })).toBeVisible();
});

test("keeps the active 10-key character visible through wrapped rows and prompt updates", async ({ page }, testInfo) => {
  await page.clock.install();
  await page.goto("/10-key-typing-test/");
  const prompt = page.locator(".numeric-prompt");
  const input = page.getByRole("textbox", { name: "Numeric keypad typing input" });
  await input.click();
  const mobile = testInfo.project.use.isMobile;
  if (mobile) {
    await page.evaluate(() => {
      const viewport = window.visualViewport!;
      Object.defineProperty(viewport, "height", { configurable: true, value: 235 });
      viewport.dispatchEvent(new Event("resize"));
    });
  }

  const current = prompt.locator(".current");
  let followedRows = false;
  for (let index = 0; index < 112; index += 1) {
    const character = await current.textContent();
    if (index % 4 === 0 || character === "·") {
      const position = await prompt.locator("[data-typing-follow]").evaluate((caret) => {
        const viewport = caret.closest(".numeric-prompt")!;
        const box = viewport.getBoundingClientRect();
        const active = caret.getBoundingClientRect();
        return {
          inside: active.left >= box.left - 1 && active.right <= box.right + 1 &&
            active.top >= box.top - 1 && active.bottom <= box.bottom + 1,
          scrollTop: viewport.scrollTop,
        };
      });
      expect(position.inside, `active character ${index + 1} is visible`).toBe(true);
      followedRows ||= position.scrollTop > 0;
    }
    if (mobile) {
      const key = character === "·"
        ? await prompt.locator("[data-typing-follow]").textContent()
        : character;
      await page.keyboard.insertText(key!);
    } else {
      await input.press(character === "·" ? "Space" : character!);
    }
  }
  if (mobile) expect(followedRows).toBe(true);
  await expect(input).toBeFocused();
  await expect(page.locator(".numeric-prompt .incorrect")).toHaveCount(0);
  await expect(page.locator(".inline-result")).toHaveCount(0);
  await page.clock.fastForward(61_000);
  await expect(page.locator(".inline-result").getByText("Copy accuracy", { exact: true })).toBeVisible();
  await expect(page.locator(".inline-result").getByText("100%", { exact: true })).toBeVisible();
});
