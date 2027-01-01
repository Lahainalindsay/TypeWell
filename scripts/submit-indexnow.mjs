// Run after production deploy: node scripts/submit-indexnow.mjs /changed-page/
const origin = "https://wpmtest.app";
const key = "dcae1044836d515ca2c81be16ca56d3d";
const keyLocation = `${origin}/${key}.txt`;
const endpoint = "https://www.bing.com/indexnow";

async function submit() {
  const paths = process.argv.slice(2);
  if (!paths.length || paths.length > 10_000) {
    throw new Error("Pass 1 to 10,000 changed production paths.");
  }

  const urls = paths.map((path) => {
    const url = new URL(path, origin);
    if (!path.startsWith("/") || path.startsWith("//") || url.origin !== origin ||
        url.search || url.hash || url.href !== origin + path) {
      throw new Error(`Expected a production path without a query or fragment: ${path}`);
    }
    return url.href;
  });

  const verification = await fetch(keyLocation, {
    redirect: "error",
    signal: AbortSignal.timeout(15_000),
  });
  if (!verification.ok || (await verification.text()).trim() !== key) {
    throw new Error("The matching IndexNow key file is not live on production.");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    redirect: "error",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(origin).host,
      key,
      keyLocation,
      urlList: [...new Set(urls)],
    }),
    signal: AbortSignal.timeout(15_000),
  });

  if (response.status === 200 || response.status === 202) {
    console.log(response.status === 200
      ? "Bing accepted the IndexNow submission."
      : "Bing received the submission. Key validation is pending.");
    return;
  }
  throw new Error(`Bing IndexNow returned HTTP ${response.status}.`);
}

submit().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
