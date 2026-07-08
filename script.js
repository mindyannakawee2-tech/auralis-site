/*
  AURALIS OS STATIC SITE CONFIG
  1. Publish your Google Sheet as CSV.
  2. Replace the CSV URLs below.
  3. Change ADMIN_CODE before uploading.

  Downloads sheet columns:
  name,version,size,type,description,url

  Blog sheet columns:
  title,tag,date,content
*/

const ADMIN_EMAIL = "mindyannakawee.2@gmail.com";
const ADMIN_CODE = "auralis-owner-152"; // Change this before publishing.

const DOWNLOADS_CSV_URL = ""; // Example: https://docs.google.com/spreadsheets/d/e/.../pub?gid=0&single=true&output=csv
const BLOG_CSV_URL = "";      // Example: https://docs.google.com/spreadsheets/d/e/.../pub?gid=123&single=true&output=csv

const fallbackDownloads = [
  {
    name: "Auralis OS 1.52 Absolute+",
    version: "1.52",
    size: "Coming soon",
    type: "ISO",
    description: "Main desktop image for PCs with Auralis KDE styling and custom tools.",
    url: "#"
  },
  {
    name: "Auralis Recovery Tools",
    version: "0.1",
    size: "Coming soon",
    type: "Toolkit",
    description: "Repair scripts, branding fixer, boot tools, and repo setup helpers.",
    url: "#"
  },
  {
    name: "Auralis LUMA Package Demo",
    version: "dev",
    size: "Coming soon",
    type: "Package",
    description: "Experimental Auralis package format and installer runner demo.",
    url: "#"
  }
];

const fallbackPosts = [
  {
    title: "Auralis OS website is online",
    tag: "Devlog",
    date: new Date().toISOString().slice(0, 10),
    content: "This website is ready for GitHub Pages and can load downloads and posts from Google Sheets."
  }
];

const $ = (id) => document.getElementById(id);

function parseCSV(text) {
  const rows = [];
  let row = [], cell = "", quote = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i], n = text[i + 1];
    if (c === '"' && quote && n === '"') { cell += '"'; i++; }
    else if (c === '"') quote = !quote;
    else if (c === ',' && !quote) { row.push(cell.trim()); cell = ""; }
    else if ((c === '\n' || c === '\r') && !quote) {
      if (cell || row.length) { row.push(cell.trim()); rows.push(row); row = []; cell = ""; }
      if (c === '\r' && n === '\n') i++;
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell.trim()); rows.push(row); }
  const headers = rows.shift()?.map(h => h.toLowerCase()) || [];
  return rows.filter(r => r.length).map(r => Object.fromEntries(headers.map((h, i) => [h, r[i] || ""])));
}

async function loadCSV(url, fallback) {
  if (!url) return fallback;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("CSV fetch failed");
    const data = parseCSV(await res.text());
    return data.length ? data : fallback;
  } catch (err) {
    console.warn(err);
    return fallback;
  }
}

function renderDownloads(items) {
  $("downloadsGrid").innerHTML = items.map(item => `
    <article class="download-card">
      <span class="badge">${escapeHTML(item.type || "Download")}</span>
      <h3>${escapeHTML(item.name || "Auralis Download")}</h3>
      <p>${escapeHTML(item.description || "No description yet.")}</p>
      <div class="download-meta">
        <span class="badge">v${escapeHTML(item.version || "dev")}</span>
        <span class="badge">${escapeHTML(item.size || "Unknown size")}</span>
      </div>
      <a class="primary-btn" href="${escapeAttr(item.url || "#")}" target="_blank" rel="noreferrer">Download</a>
    </article>
  `).join("");
}

function getLocalPosts() {
  return JSON.parse(localStorage.getItem("auralisPosts") || "[]");
}

function saveLocalPost(post) {
  const posts = getLocalPosts();
  posts.unshift(post);
  localStorage.setItem("auralisPosts", JSON.stringify(posts));
}

function renderPosts(items) {
  const localPosts = getLocalPosts();
  const merged = [...localPosts, ...items];
  $("postsList").innerHTML = merged.map(post => `
    <article class="post-card">
      <div class="post-top">
        <span class="badge">${escapeHTML(post.tag || "Update")}</span>
        <span class="post-date">${escapeHTML(post.date || "")}</span>
      </div>
      <h3>${escapeHTML(post.title || "Untitled post")}</h3>
      <p>${escapeHTML(post.content || "")}</p>
    </article>
  `).join("");
}

function isAdminLoggedIn() {
  return localStorage.getItem("auralisAdminEmail") === ADMIN_EMAIL;
}

function updateLoginState() {
  const logged = isAdminLoggedIn();
  $("adminPanel").classList.toggle("hidden", !logged);
  $("loginBtn").textContent = logged ? "Logout" : "Login";
}

function escapeHTML(str) {
  return String(str).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
}
function escapeAttr(str) { return escapeHTML(str); }

async function boot() {
  $("year").textContent = new Date().getFullYear();
  renderDownloads(await loadCSV(DOWNLOADS_CSV_URL, fallbackDownloads));
  renderPosts(await loadCSV(BLOG_CSV_URL, fallbackPosts));
  updateLoginState();
}

$("loginBtn").addEventListener("click", () => {
  if (isAdminLoggedIn()) {
    localStorage.removeItem("auralisAdminEmail");
    updateLoginState();
    return;
  }
  $("loginModal").classList.remove("hidden");
});

$("closeLogin").addEventListener("click", () => $("loginModal").classList.add("hidden"));

$("doLogin").addEventListener("click", () => {
  const email = $("emailInput").value.trim().toLowerCase();
  const code = $("codeInput").value;
  if (email === ADMIN_EMAIL && code === ADMIN_CODE) {
    localStorage.setItem("auralisAdminEmail", email);
    $("loginModal").classList.add("hidden");
    $("loginMessage").textContent = "";
    updateLoginState();
  } else {
    $("loginMessage").textContent = "Wrong email or admin code.";
  }
});

$("publishPostBtn").addEventListener("click", async () => {
  if (!isAdminLoggedIn()) return;
  const title = $("postTitle").value.trim();
  const tag = $("postTag").value.trim() || "Update";
  const content = $("postContent").value.trim();
  if (!title || !content) return alert("Title and content are required.");
  saveLocalPost({ title, tag, content, date: new Date().toISOString().slice(0, 10) });
  $("postTitle").value = "";
  $("postTag").value = "";
  $("postContent").value = "";
  renderPosts(await loadCSV(BLOG_CSV_URL, fallbackPosts));
});

boot();
