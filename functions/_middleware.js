export async function onRequest(context) {
  const res = await context.next();
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return res;

  const url = new URL(context.request.url);
  const rawTo = url.searchParams.get("to");
  if (!rawTo) return res;

  const guest = rawTo
    .replace(/_/g, " ")
    .trim()
    .slice(0, 80)
    .replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  if (!guest) return res;

  const ogTitle = `Kính gửi ${guest} / Lễ Vu Quy Duy Tuấn &amp; Linh Giang (TG-0901)`;
  let html = await res.text();
  html = html.replace(
    /<meta property="og:title" content="[^"]*">/,
    `<meta property="og:title" content="${ogTitle}">`
  );
  html = html.replace(
    /<title>[^<]*<\/title>/,
    `<title>${ogTitle}</title>`
  );

  return new Response(html, {
    status: res.status,
    statusText: res.statusText,
    headers: res.headers,
  });
}
