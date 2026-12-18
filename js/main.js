// 作品カードを描画する（通常は編集不要。作品の追加は works.js へ）

function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);
}

// 画像がない作品用に、タイトルから決まる色の仮サムネイルを作る
function placeholderHue(text) {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.codePointAt(0)) % 360;
  return h;
}

function isExternal(url) {
  return /^https?:\/\//.test(url);
}

function renderCard(work) {
  const title = escapeHtml(work.title);
  const url = escapeHtml(work.url || "#");
  const target = isExternal(work.url) ? ' target="_blank" rel="noopener"' : "";

  const thumb = work.image
    ? `<img src="${escapeHtml(work.image)}" alt="" loading="lazy">`
    : `<div class="thumb-placeholder" style="--hue:${placeholderHue(work.title)}">${title.charAt(0)}</div>`;

  const tags = (work.tags || [])
    .map((t) => `<li>${escapeHtml(t)}</li>`)
    .join("");

  const repo = work.repo
    ? `<a class="card-repo" href="${escapeHtml(work.repo)}" target="_blank" rel="noopener">Source</a>`
    : "";

  return `
    <article class="card">
      <a class="card-thumb" href="${url}"${target} tabindex="-1" aria-hidden="true">${thumb}</a>
      <div class="card-body">
        <h3 class="card-title"><a href="${url}"${target}>${title}</a></h3>
        <p class="card-desc">${escapeHtml(work.description)}</p>
        <ul class="tags">${tags}</ul>
        ${repo}
      </div>
    </article>`;
}

function renderList(id, works) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = works.length
    ? works.map(renderCard).join("")
    : '<p class="empty">準備中です。</p>';
}

renderList("services-list", typeof SERVICES !== "undefined" ? SERVICES : []);
renderList("games-list", typeof GAMES !== "undefined" ? GAMES : []);
document.getElementById("year").textContent = new Date().getFullYear();
